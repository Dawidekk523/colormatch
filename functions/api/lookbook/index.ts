import { consumeDailyBudget, hasPaidReport, json, readBoundedBytes, refundDailyBudget } from '../../_shared';

/**
 * The lookbook is the only thing on this site that sends a photograph
 * anywhere. Everything about this endpoint follows from that:
 *
 *  - it runs only for a token that has been paid for, and only when the visitor
 *    has agreed to it in this very request;
 *  - the photograph is read into memory, passed to the image model and dropped.
 *    It is never written to R2, to D1, or to a log;
 *  - what comes back is stored under the token and can be deleted by whoever
 *    holds that token, which is the buyer and nobody else;
 *  - if the key or the bucket is missing the whole feature reports itself as
 *    unavailable rather than half-working.
 */

/** The wording someone agrees to. Bump the suffix whenever the wording changes. */
export const CONSENT_WORDING = 'lookbook-2026-09-a';

interface Look {
  id: string;
  /** What the picture is of, in the visitor's language and in the prompt. */
  label: string;
  garment: string;
}

export const LOOKS: Look[] = [
  { id: 'knit', label: 'An everyday knit', garment: 'a plain fine-knit crew-neck jumper' },
  { id: 'shirt', label: 'A shirt for work', garment: 'a plain collared shirt' },
  { id: 'coat', label: 'A coat over a top', garment: 'an unbuttoned wool coat over a plain top' },
  { id: 'scarf', label: 'One accent, at the neck', garment: 'a plain silk scarf tied at the neck' },
];

const MAX_PHOTO_BYTES = 12 * 1024 * 1024;
/** Room for the other form fields and the multipart framing around the photo. */
const MAX_FORM_BYTES = MAX_PHOTO_BYTES + 128 * 1024;

/**
 * Pictures one purchase may start in total, retries and remakes included: four
 * looks from up to four photos. Each one is a paid call to the image model, so
 * this, not the daily ceiling, is what bounds what one sale can cost.
 */
const DEFAULT_MAX_IMAGES = 16;
/** Pictures one connection may start in a day, across every report. */
const DEFAULT_DAILY_IMAGES = 16;

const limitOf = (value: string | undefined, fallback: number): number => {
  const parsed = Number.parseInt(value ?? '', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

interface Row {
  paid_at: string | null;
  refunded_at: string | null;
  palette_json: string | null;
}

/**
 * The image model is only handed formats it reads, recognised by their first
 * bytes rather than by the label the browser put on the file.
 */
function photoType(head: Uint8Array): string | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...head.subarray(from, to));
  if (head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff) return 'image/jpeg';
  if (head[0] === 0x89 && ascii(1, 4) === 'PNG') return 'image/png';
  if (ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'image/webp';
  if (ascii(4, 8) === 'ftyp') {
    const brand = ascii(8, 12);
    if (['heic', 'heix', 'hevc', 'heim', 'heis'].includes(brand)) return 'image/heic';
    if (['mif1', 'msf1'].includes(brand)) return 'image/heif';
  }
  return null;
}

/**
 * A colour name goes into the prompt, and the card it comes from was sent by
 * the browser, so only a plain name like "Dusty Rose" is used. Anything else is
 * dropped and the picture is described by its hex code alone.
 */
const SAFE_NAME = /^[A-Za-z][A-Za-z '-]{0,39}$/;
const safeName = (value: unknown): string | null =>
  typeof value === 'string' && SAFE_NAME.test(value.trim()) ? value.trim() : null;

interface Swatch {
  name: string;
  hex: string;
}

const isToken = (value: unknown): value is string =>
  typeof value === 'string' && /^[0-9a-f]{32}$/.test(value);

const isHex = (value: unknown): value is string => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value);

/** Picks the colour a look is built around, from the palette frozen at purchase. */
function swatchFor(paletteJson: string | null, lookId: string): Swatch | null {
  if (!paletteJson) return null;
  let card: { wear?: Swatch[]; neutrals?: Swatch[] };
  try {
    card = JSON.parse(paletteJson) as { wear?: Swatch[]; neutrals?: Swatch[] };
  } catch {
    return null;
  }
  const wear = Array.isArray(card.wear) ? card.wear.filter((s) => isHex(s?.hex)) : [];
  const neutrals = Array.isArray(card.neutrals) ? card.neutrals.filter((s) => isHex(s?.hex)) : [];
  const index = LOOKS.findIndex((look) => look.id === lookId);
  if (index < 0) return null;
  // The coat is the one garment people buy in a neutral, so it is drawn from
  // the neutrals; the rest carry the palette itself.
  const pool = lookId === 'coat' && neutrals.length ? neutrals : wear;
  const picked = pool.length ? (pool[index % pool.length] ?? null) : null;
  return picked ? { name: safeName(picked.name) ?? '', hex: picked.hex } : null;
}

/**
 * The prompt says what to change and, at greater length, what not to. An image
 * model asked for "a portrait" will happily return a different person; asked to
 * keep the face, the hair and the light, it returns the same one in a jumper.
 */
function promptFor(look: Look, swatch: Swatch): string {
  const colour = swatch.name ? `${swatch.name} (${swatch.hex.toUpperCase()})` : `the colour ${swatch.hex.toUpperCase()}`;
  return [
    `Replace only the clothing in this photograph with ${look.garment} in ${colour}.`,
    'Keep the same person exactly as they are: the same face, skin tone, freckles, hair, hairline and expression, unretouched and unsmoothed.',
    'Keep the pose and the lighting of the original photograph, and the framing too — unless the clothing would barely be in shot, in which case pull back just far enough to show the shoulders and upper chest.',
    'The garment must be one flat colour with no pattern, no print and no logo.',
    'Plain, softly lit background. No text, no watermark, no border.',
  ].join(' ');
}

/**
 * Gemini's native image model (generateContent with the photo inline). The
 * OpenAI account behind the first version has had billing off since
 * 2026-09-25, so every picture failed with a 502.
 */
async function generate(
  apiKey: string,
  model: string,
  bytes: Uint8Array,
  mimeType: string,
  prompt: string,
): Promise<{ ok: true; png: ArrayBuffer } | { ok: false; reason: string; status: number }> {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  const body = {
    contents: [
      {
        role: 'user',
        parts: [{ inlineData: { mimeType, data: btoa(binary) } }, { text: prompt }],
      },
    ],
    generationConfig: { responseModalities: ['IMAGE'], imageConfig: { aspectRatio: '1:1' } },
  };

  // The model can take a minute or more. This is the ceiling before the edge
  // would close the connection anyway, and a clear failure beats a hung page.
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 90_000);

  let response: Response;
  try {
    response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'x-goog-api-key': apiKey, 'content-type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } catch (err) {
    clearTimeout(timer);
    return {
      ok: false,
      status: 504,
      reason: (err as Error)?.name === 'AbortError' ? 'timeout' : 'network',
    };
  }
  clearTimeout(timer);

  if (!response.ok) {
    // A refusal is worth telling apart from an outage: one is about the photo,
    // the other is about us.
    return { ok: false, status: response.status === 400 ? 422 : 502, reason: 'model' };
  }

  let payload: {
    candidates?: { finishReason?: string; content?: { parts?: { inlineData?: { data?: string } }[] } }[];
  };
  try {
    payload = (await response.json()) as typeof payload;
  } catch {
    return { ok: false, status: 502, reason: 'empty' };
  }
  const candidate = payload.candidates?.[0];
  const b64 = candidate?.content?.parts?.find((part) => part.inlineData?.data)?.inlineData?.data;
  // No picture with a safety finish is the model declining the photo.
  if (!b64) return candidate?.finishReason && candidate.finishReason !== 'STOP'
    ? { ok: false, status: 422, reason: 'model' }
    : { ok: false, status: 502, reason: 'empty' };

  let decoded: string;
  try {
    decoded = atob(b64);
  } catch {
    return { ok: false, status: 502, reason: 'empty' };
  }
  const out = new Uint8Array(decoded.length);
  for (let i = 0; i < decoded.length; i += 1) out[i] = decoded.charCodeAt(i);
  return { ok: true, png: out.buffer };
}

/**
 * The picture's address changes whenever it is made again, so a browser that
 * cached the previous one (it is cached for a day) fetches the new one.
 */
const pictureSrc = (token: string, lookId: string, made: string): string =>
  `/api/lookbook/${token}/${lookId}?v=${encodeURIComponent(made.replace(/\D/g, ''))}`;

/** Says whether the feature is switched on at all, and what has been made. */
export const onRequestGet: PagesFunction<Env> = async ({ request, env }) => {
  const token = new URL(request.url).searchParams.get('token');
  const available = Boolean(env.LOOKBOOK && env.GEMINI_API_KEY && env.DB);
  if (!available) return json({ available: false, looks: [] });
  if (!isToken(token)) return json({ available: true, looks: [] });

  let made: D1Result<{ look_id: string; label: string; hex: string; created_at: string }>;
  try {
    // A refund takes the pictures back along with the report.
    if (!(await hasPaidReport(env.DB!, token))) return json({ available: true, looks: [] });
    made = await env.DB!.prepare(
      'SELECT look_id, label, hex, created_at FROM lookbook_images WHERE token = ? ORDER BY created_at',
    )
      .bind(token)
      .all();
  } catch {
    return json({ error: 'Storage unavailable.' }, 503);
  }

  return json({
    available: true,
    catalogue: LOOKS.map(({ id, label }) => ({ id, label })),
    looks: (made.results ?? []).map((row) => ({
      id: row.look_id,
      label: row.label,
      hex: row.hex,
      src: pictureSrc(token, row.look_id, row.created_at),
    })),
  });
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.LOOKBOOK || !env.GEMINI_API_KEY || !env.DB) {
    return json({ error: 'The lookbook is not switched on.' }, 503);
  }

  // Stream-bounded before parsing FormData so chunked uploads without Content-Length cannot OOM.
  const rawForm = await readBoundedBytes(request, MAX_FORM_BYTES);
  if (!rawForm) {
    return json({ error: 'That photo is too large to send.' }, 413);
  }

  let form: FormData;
  try {
    const contentType = request.headers.get('content-type') ?? '';
    form = await new Request(request.url, {
      method: 'POST',
      headers: contentType ? { 'content-type': contentType } : {},
      body: rawForm,
    }).formData();
  } catch {
    return json({ error: 'Expected a form.' }, 400);
  }

  const token = form.get('token');
  const lookId = form.get('look');
  const consent = form.get('consent');
  const photo = form.get('photo');

  if (!isToken(token)) return json({ error: 'Unknown result.' }, 400);
  if (consent !== CONSENT_WORDING) return json({ error: 'Consent is required.' }, 400);
  const look = LOOKS.find((item) => item.id === lookId);
  if (!look) return json({ error: 'Unknown look.' }, 400);
  if (!(photo instanceof File) || photo.size === 0) return json({ error: 'A photo is required.' }, 400);
  if (photo.size > MAX_PHOTO_BYTES) return json({ error: 'That photo is too large to send.' }, 413);

  const bytes = new Uint8Array(await photo.arrayBuffer());
  const mimeType = photoType(bytes.subarray(0, 16));
  if (!mimeType) {
    return json({ error: 'That photo is in a format the image service cannot read. A JPEG or PNG works.' }, 415);
  }

  const cap = limitOf(env.LOOKBOOK_MAX_IMAGES, DEFAULT_MAX_IMAGES);
  const daily = limitOf(env.LOOKBOOK_DAILY_IMAGES, DEFAULT_DAILY_IMAGES);

  // Every ceiling in front of the paid image call lives in D1. If D1 cannot
  // answer, the request is refused (fail closed) rather than let through
  // unmetered to the image model.
  let swatch: Swatch;
  let budgetTaken = false;
  try {
    const row = await env.DB.prepare('SELECT paid_at, refunded_at, palette_json FROM results WHERE token = ?')
      .bind(token)
      .first<Row>();
    if (!row) return json({ error: 'Unknown result.' }, 404);
    if (!row.paid_at || row.refunded_at) return json({ error: 'This report has not been paid for.' }, 402);

    const found = swatchFor(row.palette_json, look.id);
    if (!found) return json({ error: 'This report has no palette to dress you in.' }, 409);
    swatch = found;

    // Two ceilings: what one purchase may spend, and what one address may start
    // in a day. The first is about cost, the second about someone else's cost.
    // Each is checked and counted in one statement, so parallel requests cannot
    // slip past either.
    if (!(await consumeDailyBudget(env.DB, request, 'lookbook', daily))) {
      return json({ error: 'Too many pictures from this connection today.' }, 429);
    }
    budgetTaken = true;
    const counted = await env.DB.prepare(
      `UPDATE results SET lookbook_generated = lookbook_generated + 1
       WHERE token = ? AND paid_at IS NOT NULL AND refunded_at IS NULL AND lookbook_generated < ?
       RETURNING lookbook_generated`,
    )
      .bind(token, cap)
      .first<{ lookbook_generated: number }>();
    if (!counted) {
      await refundDailyBudget(env.DB, request, 'lookbook');
      return json({ error: 'This report has used all of its pictures.' }, 429);
    }

    await env.DB.prepare(
      'INSERT OR IGNORE INTO lookbook_consent (token, wording) VALUES (?, ?)',
    )
      .bind(token, CONSENT_WORDING)
      .run();
  } catch (error) {
    console.error('lookbook: storage unavailable before generation', (error as Error)?.name);
    if (budgetTaken) await refundDailyBudget(env.DB, request, 'lookbook').catch(() => undefined);
    return json({ error: 'The lookbook is busy just now. Please try again in a moment.' }, 503, { 'retry-after': '30' });
  }

  const db = env.DB;
  /** A picture that did not come back is not charged to the buyer's allowance or the day's. */
  const giveBack = async () => {
    try {
      await db
        .prepare('UPDATE results SET lookbook_generated = lookbook_generated - 1 WHERE token = ? AND lookbook_generated > 0')
        .bind(token)
        .run();
      await refundDailyBudget(db, request, 'lookbook');
    } catch {
      // The allowance is generous enough to absorb a lost unit.
    }
  };

  const result = await generate(
    env.GEMINI_API_KEY,
    env.LOOKBOOK_MODEL ?? 'gemini-nano-banana-2.1',
    bytes,
    mimeType,
    promptFor(look, swatch),
  );

  if (!result.ok) {
    await giveBack();
    const message =
      result.reason === 'timeout'
        ? 'The picture took too long to come back. Please try again.'
        : result.reason === 'model'
          ? 'The image service would not work with that photo. A clear, front-facing photo of one person works best.'
          : 'The picture could not be made just now. Please try again in a moment.';
    return json({ error: message, reason: result.reason }, result.status);
  }

  const key = `${token}/${look.id}.png`;
  let made: string;
  try {
    await env.LOOKBOOK.put(key, result.png, { httpMetadata: { contentType: 'image/png' } });
    const stored = await db
      .prepare(
        `INSERT INTO lookbook_images (token, look_id, object_key, label, hex) VALUES (?, ?, ?, ?, ?)
         ON CONFLICT(token, look_id) DO UPDATE SET object_key = excluded.object_key, hex = excluded.hex,
           created_at = datetime('now')
         RETURNING created_at`,
      )
      .bind(token, look.id, key, look.label, swatch.hex)
      .first<{ created_at: string }>();
    made = stored?.created_at ?? String(Date.now());
  } catch (error) {
    console.error('lookbook: storage unavailable after generation', (error as Error)?.name);
    await giveBack();
    return json({ error: 'The picture was made but could not be saved. Please try again.' }, 503);
  }

  return json({
    look: { id: look.id, label: look.label, hex: swatch.hex, src: pictureSrc(token, look.id, made) },
  });
};

/** Everything generated for one token, gone — pictures first, then the rows. */
export const onRequestDelete: PagesFunction<Env> = async ({ request, env }) => {
  if (!env.LOOKBOOK || !env.DB) return json({ deleted: false }, 503);

  const token = new URL(request.url).searchParams.get('token');
  if (!isToken(token)) return json({ deleted: false }, 400);

  try {
    const rows = await env.DB.prepare('SELECT object_key FROM lookbook_images WHERE token = ?')
      .bind(token)
      .all<{ object_key: string }>();

    for (const row of rows.results ?? []) {
      await env.LOOKBOOK.delete(row.object_key);
    }
    await env.DB.prepare('DELETE FROM lookbook_images WHERE token = ?').bind(token).run();

    return json({ deleted: true, count: (rows.results ?? []).length });
  } catch {
    // The rows go last, so asking again picks up whatever is left.
    return json({ deleted: false }, 503);
  }
};
