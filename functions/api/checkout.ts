import { consumeDailyBudget, json, readBoundedJson, SITE_ORIGIN } from '../_shared';

interface Body {
  token?: unknown;
  /** The visitor's anonymous analytics id, carried to the webhook so the purchase joins their funnel. */
  visitor?: unknown;
  /** Which paywall the checkout came from, carried to the purchase event. */
  variant?: unknown;
}

const isToken = (value: unknown): value is string =>
  typeof value === 'string' && /^[0-9a-f]{32}$/.test(value);

/**
 * The product has a price in each of these currencies (USD 4.99, EUR 4.49,
 * GBP 3.99, PLN 19.99, BRL 17.90, SEK 49 and so on), all with tax included.
 * Polar does not geolocate a checkout made from a server, so without a currency
 * every buyer was charged in USD; the visitor's country from Cloudflare picks
 * the local price instead. EU members without a dedicated local price pay in
 * euros.
 */
const EUR_COUNTRIES = new Set(
  (
    'AT BE BG HR CY CZ DK EE FI FR DE GR HU IE IT LV LT LU MT NL PT RO SK SI ES ' +
    'AD MC SM VA ME XK'
  ).split(' '),
);
const LOCAL_CURRENCY: Record<string, string> = {
  GB: 'gbp',
  JP: 'jpy',
  CN: 'cny',
  AU: 'aud',
  CA: 'cad',
  CH: 'chf',
  LI: 'chf',
  HK: 'hkd',
  NZ: 'nzd',
  SG: 'sgd',
  PL: 'pln',
  BR: 'brl',
  SE: 'sek',
};

function currencyFor(country: unknown): string {
  if (typeof country !== 'string') return 'usd';
  const code = country.toUpperCase();
  if (EUR_COUNTRIES.has(code)) return 'eur';
  return LOCAL_CURRENCY[code] ?? 'usd';
}

/** Generous: someone comparing seasons may open a few, but not hundreds. */
const CHECKOUTS_PER_DAY = 30;

const apiBase = (env: Env): string => (env.POLAR_API_BASE ?? 'https://api.polar.sh').replace(/\/+$/, '');

/**
 * Whether the paid plan is open at all. The upgrade button asks this before it
 * offers anything, so an unconfigured environment says "not open yet" instead
 * of leading somewhere broken.
 */
export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  const configured = Boolean(env.POLAR_ACCESS_TOKEN && env.POLAR_PRODUCT_ID && env.DB);
  if (configured) return json({ available: true });
  if (env.POLAR_CHECKOUT_URL) {
    // Older setup: a hosted link with no token. It still sells, but the result
    // cannot be reopened from the receipt email.
    return json({ available: true, url: env.POLAR_CHECKOUT_URL, tokenless: true });
  }
  return json({ available: false, reason: 'checkout-not-configured' });
};

/**
 * Opens a Polar checkout for one parked result. The token rides along in the
 * checkout's metadata, so when the paid-order webhook arrives we know which
 * result was bought without ever having asked the visitor to make an account.
 * The checkout id is written back to the row as a second way to find it.
 */
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const parsed = await readBoundedJson<Body>(request, 4096);
  if (!parsed.ok) {
    return json({ error: parsed.status === 413 ? 'Body too large.' : 'Expected a JSON body.' }, parsed.status);
  }
  const body = parsed.data;

  if (!isToken(body.token)) return json({ error: 'Unknown result.' }, 400);

  if (!env.POLAR_ACCESS_TOKEN || !env.POLAR_PRODUCT_ID || !env.DB) {
    return json({ available: false, reason: 'checkout-not-configured' }, 503);
  }

  const token = body.token;
  const visitor =
    typeof body.visitor === 'string' && /^[\w.$:-]{1,80}$/.test(body.visitor) ? body.visitor : null;
  const variant = typeof body.variant === 'string' && /^[\w.-]{1,40}$/.test(body.variant) ? body.variant : null;
  try {
    // Each checkout is a call to Polar on our key; a script looping on one
    // token should not be able to make thousands of them.
    if (!(await consumeDailyBudget(env.DB, request, 'checkout', CHECKOUTS_PER_DAY))) {
      return json({ available: false, reason: 'daily-limit-reached' }, 429);
    }
    const existing = await env.DB.prepare('SELECT token, paid_at, refunded_at FROM results WHERE token = ?')
      .bind(token)
      .first<{ token: string; paid_at: string | null; refunded_at: string | null }>();
    if (!existing) return json({ error: 'Unknown result.' }, 404);
    if (existing.paid_at && !existing.refunded_at) {
      return json({ available: false, reason: 'already-paid' }, 409);
    }
  } catch {
    return json({ available: false, reason: 'storage-unavailable' }, 503);
  }

  // Polar substitutes {CHECKOUT_ID}; the token in the path means the success
  // page can show the result even before the webhook has landed.
  const successUrl = `${SITE_ORIGIN}/result/?t=${token}&checkout_id={CHECKOUT_ID}`;
  const customerIp = request.headers.get('cf-connecting-ip');

  let created: { id?: unknown; url?: unknown };
  try {
    const response = await fetch(`${apiBase(env)}/v1/checkouts/`, {
      method: 'POST',
      // A hung provider should end in a clear error, not a spinner.
      signal: AbortSignal.timeout(15_000),
      headers: {
        authorization: `Bearer ${env.POLAR_ACCESS_TOKEN}`,
        accept: 'application/json',
        'content-type': 'application/json',
        'user-agent': 'colormatch/1.0 (+https://getcolormatch.com)',
      },
      body: JSON.stringify({
        products: [env.POLAR_PRODUCT_ID],
        currency: currencyFor(request.cf?.country),
        ...(customerIp ? { customer_ip_address: customerIp } : {}),
        success_url: successUrl,
        metadata: { token, ...(visitor ? { visitor } : {}), ...(variant ? { variant } : {}) },
      }),
    });
    if (!response.ok) return json({ available: false, reason: 'checkout-provider-error' }, 502);
    created = (await response.json()) as { id?: unknown; url?: unknown };
  } catch {
    return json({ available: false, reason: 'checkout-provider-error' }, 502);
  }

  let validPolarUrl = false;
  if (typeof created.url === 'string') {
    try {
      const parsedUrl = new URL(created.url);
      validPolarUrl =
        parsedUrl.protocol === 'https:' &&
        (parsedUrl.hostname === 'polar.sh' || parsedUrl.hostname.endsWith('.polar.sh'));
    } catch {
      validPolarUrl = false;
    }
  }
  if (!validPolarUrl) {
    return json({ available: false, reason: 'checkout-provider-error' }, 502);
  }

  if (typeof created.id === 'string') {
    try {
      await env.DB.prepare('UPDATE results SET checkout_id = ? WHERE token = ?').bind(created.id, token).run();
    } catch {
      // The metadata path still identifies the row, so a failed write here is
      // not worth refusing a sale over.
    }
  }

  return json({ available: true, url: created.url });
};
