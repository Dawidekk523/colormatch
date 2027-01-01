import { consumeDailyBudget, json, randomToken, readBoundedJson, SEASON_IDS, SOURCES, UNDERTONES } from '../../_shared';

interface Body {
  season?: unknown;
  undertone?: unknown;
  source?: unknown;
  confidence?: unknown;
  card?: unknown;
}

/**
 * The browser already holds the palette, so it sends the finished card with the
 * result and the server just keeps it. Freezing it here is the point: a card
 * someone bought should not change if the palettes are later revised. It is
 * only ever handed back to whoever holds the token, and only after payment.
 */
const MAX_CARD_BYTES = 8000;

/**
 * The swatch lists are what later reaches the lookbook's image prompt, so they
 * are held to the shape the site itself produces: plain colour names and hex
 * codes. A card that does not fit is not kept, and the bought report is then
 * drawn from the palettes on the site instead.
 */
const isSwatchList = (value: unknown): boolean =>
  Array.isArray(value) &&
  value.length <= 24 &&
  value.every((item) => {
    const swatch = item as { name?: unknown; hex?: unknown } | null;
    return (
      Boolean(swatch) &&
      typeof swatch === 'object' &&
      typeof swatch!.name === 'string' &&
      /^[A-Za-z][A-Za-z '-]{0,39}$/.test(swatch!.name) &&
      typeof swatch!.hex === 'string' &&
      /^#[0-9a-f]{6}$/i.test(swatch!.hex)
    );
  });

function cardJson(value: unknown): string | null {
  if (!value || typeof value !== 'object') return null;
  const card = value as { wear?: unknown; neutrals?: unknown; avoid?: unknown };
  if (![card.wear, card.neutrals, card.avoid].every(isSwatchList)) return null;
  const serialised = JSON.stringify(value);
  return serialised.length <= MAX_CARD_BYTES ? serialised : null;
}

const oneOf = (value: unknown, allowed: readonly string[]): value is string =>
  typeof value === 'string' && allowed.includes(value);

/**
 * Parks a finished analysis under an unguessable token so it can be reopened
 * later — from the success page, or from the link in the receipt email on a
 * different device. This is the only reason the product needs a server at all;
 * there are no accounts, and the row holds no email until an order is paid.
 *
 * The photo is not involved: only the outcome the browser already computed.
 */
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const parsed = await readBoundedJson<Body>(request, 16 * 1024);
  if (!parsed.ok) {
    return json({ error: parsed.status === 413 ? 'Body too large.' : 'Expected a JSON body.' }, parsed.status);
  }
  const body = parsed.data;

  if (!oneOf(body.season, SEASON_IDS)) return json({ error: 'Unknown season.' }, 400);
  if (!oneOf(body.undertone, UNDERTONES)) return json({ error: 'Unknown undertone.' }, 400);
  if (!oneOf(body.source, SOURCES)) return json({ error: 'Unknown source.' }, 400);

  const confidence =
    typeof body.confidence === 'number' && Number.isFinite(body.confidence)
      ? Math.min(1, Math.max(0, body.confidence))
      : 0;

  if (!env.DB) {
    // Without a database there is nothing to link a payment to, so say so
    // plainly instead of handing back a token that will never resolve.
    return json({ stored: false, reason: 'storage-not-configured' }, 503);
  }

  const limit = Number.parseInt(env.RESULT_DAILY_LIMIT ?? '20', 10) || 20;

  try {
    const allowed = await consumeDailyBudget(env.DB, request, 'result', limit);
    if (!allowed) return json({ stored: false, reason: 'daily-limit-reached' }, 429);

    const token = randomToken();
    await env.DB.prepare(
      'INSERT INTO results (token, season, undertone, source, confidence, palette_json) VALUES (?, ?, ?, ?, ?, ?)',
    )
      .bind(token, body.season, body.undertone, body.source, confidence, cardJson(body.card))
      .run();

    return json({ stored: true, token });
  } catch {
    return json({ stored: false, reason: 'storage-unavailable' }, 503);
  }
};
