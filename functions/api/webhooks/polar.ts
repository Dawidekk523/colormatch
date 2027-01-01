import { isEmail, json, SITE_ORIGIN } from '../../_shared';
import { sendEmail, sender } from '../../mail';
import { verifyStandardWebhook } from '../../standard-webhooks';

interface PolarEvent {
  type?: unknown;
  data?: Record<string, unknown>;
}

const PAID_EVENTS = new Set(['order.paid', 'order.created', 'checkout.updated']);

const str = (value: unknown): string | null => (typeof value === 'string' && value ? value : null);

const record = (value: unknown): Record<string, unknown> | null =>
  value && typeof value === 'object' && !Array.isArray(value) ? (value as Record<string, unknown>) : null;

/** The token can arrive on the order or on the checkout that produced it. */
function tokenOf(data: Record<string, unknown>): string | null {
  const candidates = [
    record(data.metadata)?.token,
    record(record(data.checkout)?.metadata)?.token,
    record(record(data.subscription)?.metadata)?.token,
  ];
  for (const candidate of candidates) {
    const value = str(candidate);
    if (value && /^[0-9a-f]{32}$/.test(value)) return value;
  }
  return null;
}

function emailOf(data: Record<string, unknown>): string | null {
  const candidates = [
    record(data.customer)?.email,
    data.customer_email,
    record(data.user)?.email,
    record(record(data.checkout)?.customer)?.email,
  ];
  for (const candidate of candidates) {
    if (isEmail(candidate)) return candidate;
  }
  return null;
}

/** `checkout.updated` fires on every step; only a confirmed one counts. */
function isPaid(type: string, data: Record<string, unknown>): boolean {
  if (type === 'order.paid') return true;
  if (type === 'checkout.updated') return str(data.status) === 'succeeded';
  if (type === 'order.created') return str(data.status) === 'paid';
  return false;
}

/**
 * The sale, server-side, for the shared PostHog funnel. Only rows this site
 * parked get here, so another app's order on the shared Polar organisation can
 * never be counted. The visitor id from checkout joins it to the visit; without
 * one the sale stands alone, never under the report's token.
 */
async function capturePurchase(type: string, data: Record<string, unknown>, row: ResultRow): Promise<void> {
  const cents = [data.total_amount, data.net_amount, data.amount].find((v) => typeof v === 'number') as number | undefined;
  const meta = (key: string) => str(record(data.metadata)?.[key]) ?? str(record(record(data.checkout)?.metadata)?.[key]);
  const visitor = meta('visitor') ?? crypto.randomUUID();
  try {
    await fetch('https://eu.i.posthog.com/i/v0/e/', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        api_key: 'phc_oefH8qAXsjNKGyATiEUBs49yeecsxjUjyqxFVmzdynp8',
        event: 'purchase',
        distinct_id: visitor,
        properties: {
          app: 'getcolormatch.com',
          $lib: 'colormatch-server',
          amount: cents === undefined ? null : cents / 100,
          currency: (str(data.currency) ?? 'usd').toUpperCase(),
          product: 'full_report',
          // On checkout.updated `id` is the checkout's, which stays out of analytics.
          order_id: type.startsWith('order.') ? str(data.id) : null,
          billing_reason: str(data.billing_reason) ?? 'purchase',
          season: row.season,
          variant: meta('variant') ?? null,
        },
      }),
      signal: AbortSignal.timeout(5_000),
    });
  } catch {
    // The sale is recorded in D1 and Polar; analytics is best effort.
  }
}

interface ResultRow {
  token: string;
  season: string;
  paid_at: string | null;
  refunded_at: string | null;
  email: string | null;
}

const ROW_COLUMNS = 'token, season, paid_at, refunded_at, email';

/**
 * By token when the metadata survived the trip, by checkout id when it did not.
 * Returns null only when there is truly no such row; a D1 failure throws, so the
 * caller can ask Polar to deliver again instead of dropping a paid order.
 */
async function findResult(
  db: D1Database,
  token: string | null,
  checkoutId: string | null,
): Promise<ResultRow | null> {
  if (token) return db.prepare(`SELECT ${ROW_COLUMNS} FROM results WHERE token = ?`).bind(token).first<ResultRow>();
  if (checkoutId) {
    return db.prepare(`SELECT ${ROW_COLUMNS} FROM results WHERE checkout_id = ?`).bind(checkoutId).first<ResultRow>();
  }
  return null;
}

/** A send that failed for a reason that may pass; worth asking Polar to deliver again. */
const isTransientMailFailure = (reason: string | undefined): boolean =>
  reason === 'ses-error' || reason === 'resend-error';

/**
 * Polar delivers order and subscription events here. The endpoint verifies the
 * signature before it looks at the body, and it refuses everything when no
 * secret is configured rather than accepting unsigned traffic.
 *
 * A paid event is what turns a parked result into a bought one: it carries the
 * result token in the checkout metadata and the buyer's email from the receipt,
 * which together are the whole account system this product has.
 *
 * Every step is safe to run twice, so the handler is idempotent by the state of
 * the row rather than by an "already seen" gate: `paid_at` is set only while it
 * is NULL, and the email is claimed through `emailed_at`. That is what lets a
 * failure answer 5xx — Polar delivers again and the next attempt picks up
 * exactly where this one stopped. Three paid events (`checkout.updated`,
 * `order.created`, `order.paid`) arrive for one sale, often together; the
 * conditional updates make sure only one of them counts the sale and only one
 * sends the email.
 */
export const onRequestPost: PagesFunction<Env> = async ({ request, env, waitUntil }) => {
  const raw = await request.text();
  const verified = await verifyStandardWebhook(request.headers, raw, env.POLAR_WEBHOOK_SECRET);

  if (!verified.ok) {
    const status = verified.reason === 'not-configured' ? 503 : 401;
    return json({ error: 'Webhook rejected.', reason: verified.reason }, status);
  }

  let event: PolarEvent;
  try {
    event = JSON.parse(raw) as PolarEvent;
  } catch {
    return json({ error: 'Body was signed but is not JSON.' }, 400);
  }

  const type = typeof event.type === 'string' ? event.type : 'unknown';

  if (!env.DB) return json({ error: 'Storage unavailable.' }, 503);
  if (!env.POLAR_PRODUCT_ID) return json({ error: 'Product not configured.' }, 503);
  const db = env.DB;

  const data = event.data ?? {};
  // Only a full refund takes the report back; a partial one is a goodwill
  // gesture that leaves the purchase standing.
  const refund = type === 'order.refunded' && str(data.status) === 'refunded';
  const paidEvent = PAID_EVENTS.has(type) && isPaid(type, data);

  const logEvent = db
    .prepare('INSERT OR IGNORE INTO billing_events (event_id, payload_type) VALUES (?, ?)')
    .bind(verified.id, type);

  if (!refund && !paidEvent) {
    try {
      await logEvent.run();
    } catch {
      // Nothing depends on this row; it is only a log.
    }
    return json({ received: true, type });
  }

  const productId =
    str(data.product_id) ?? str(record(data.product)?.id) ?? str(record(data.checkout)?.product_id);
  if (productId !== env.POLAR_PRODUCT_ID) {
    try {
      await logEvent.run();
    } catch {
      // Only a log.
    }
    return json({ received: true, type, matched: false });
  }

  const token = tokenOf(data);
  const checkoutId = str(data.checkout_id) ?? str(record(data.checkout)?.id);
  const email = emailOf(data);

  let row: ResultRow | null;
  try {
    row = await findResult(db, token, checkoutId);
  } catch {
    return json({ error: 'Storage unavailable.' }, 503);
  }

  if (!row) {
    // The Polar organisation is shared with other apps: a sale that is not one
    // of ours is acknowledged, or Polar would retry it forever.
    try {
      await logEvent.run();
    } catch {
      // Only a log.
    }
    return json({ received: true, type, matched: false });
  }

  if (refund) {
    try {
      await db.batch([
        db.prepare("UPDATE results SET refunded_at = COALESCE(refunded_at, datetime('now')) WHERE token = ?").bind(row.token),
        logEvent,
      ]);
    } catch {
      return json({ error: 'Storage unavailable.' }, 503);
    }
    return json({ received: true, type, matched: true, refunded: true });
  }

  let firstPayment = false;
  try {
    const [marked] = await db.batch<{ token: string }>([
      db
        .prepare("UPDATE results SET paid_at = datetime('now') WHERE token = ? AND paid_at IS NULL RETURNING token")
        .bind(row.token),
      db
        .prepare('UPDATE results SET email = COALESCE(?, email), checkout_id = COALESCE(?, checkout_id) WHERE token = ?')
        .bind(email, checkoutId, row.token),
      logEvent,
    ]);
    firstPayment = (marked?.results?.length ?? 0) > 0;
  } catch {
    return json({ error: 'Storage unavailable.' }, 503);
  }

  if (firstPayment) waitUntil?.(capturePurchase(type, data, row));

  const to = email ?? row.email;
  const from = sender(env);
  if (!to || !from || row.refunded_at) return json({ received: true, type, matched: true, emailed: false });

  // Claim the email before sending, so the other paid events for the same sale
  // do not send it too. A failed send gives the claim back.
  let claimed = false;
  try {
    const claim = await db
      .prepare("UPDATE results SET emailed_at = datetime('now') WHERE token = ? AND emailed_at IS NULL RETURNING token")
      .bind(row.token)
      .first<{ token: string }>();
    claimed = claim !== null;
  } catch {
    return json({ error: 'Storage unavailable.' }, 503);
  }
  if (!claimed) return json({ received: true, type, matched: true, emailed: false });

  const link = `${SITE_ORIGIN}/result/?t=${row.token}`;
  const season = row.season.charAt(0).toUpperCase() + row.season.slice(1);
  const send = async () => {
    const outcome = await sendEmail(env, {
      from,
      to,
      subject: `Your ${season} colour report`,
      text: [
        `Thank you — your full colour report is ready.`,
        ``,
        `Open it here, on any device:`,
        link,
        ``,
        `Keep this email or save the link: it opens your report on any device.`,
        `We never saw your photo — it was read in your own browser and never uploaded.`,
      ].join('\n'),
    });
    if (!outcome.sent) {
      try {
        await db.prepare('UPDATE results SET emailed_at = NULL WHERE token = ?').bind(row.token).run();
      } catch {
        // The claim stays; the buyer still has the success page.
      }
    }
    return outcome;
  };
  // Kept alive even if Polar hangs up first, so a failed send always gets to
  // give its claim back.
  const sending = send();
  waitUntil?.(sending);
  const sent = await sending;

  if (!sent.sent && isTransientMailFailure(sent.reason)) {
    // Polar delivers again, and the next attempt sends it.
    return json({ error: 'Email not sent.', reason: sent.reason }, 502);
  }

  return json({ received: true, type, matched: true, emailed: sent.sent });
};

export const onRequestGet: PagesFunction<Env> = async ({ env }) =>
  json({ configured: Boolean(env.POLAR_WEBHOOK_SECRET) });
