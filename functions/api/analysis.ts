import { consumeDailyBudget, dayKey, json, readBoundedJson, SEASON_IDS, SOURCES } from '../_shared';

interface Body {
  season?: unknown;
  source?: unknown;
}

/**
 * Stores one anonymous row per analysis: which season came out and whether it
 * came from a photo or the quiz. No image, no text, no identifier that points
 * back at a person — the IP is only ever seen as a salted daily hash used to
 * cap how many rows one visitor can add.
 */
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const parsed = await readBoundedJson<Body>(request, 4096);
  if (!parsed.ok) {
    return json({ error: parsed.status === 413 ? 'Body too large.' : 'Expected a JSON body.' }, parsed.status);
  }
  const body = parsed.data;

  const season = body.season;
  const source = body.source;
  if (typeof season !== 'string' || !(SEASON_IDS as readonly string[]).includes(season)) {
    return json({ error: 'Unknown season.' }, 400);
  }
  if (typeof source !== 'string' || !(SOURCES as readonly string[]).includes(source)) {
    return json({ error: 'Unknown source.' }, 400);
  }

  if (!env.DB) {
    // The site is designed to work with no database attached at all.
    return json({ recorded: false, reason: 'storage-not-configured' });
  }

  const limit = Number.parseInt(env.ANALYSIS_DAILY_LIMIT ?? '50', 10) || 50;

  try {
    if (!(await consumeDailyBudget(env.DB, request, 'analysis', limit))) {
      return json({ recorded: false, reason: 'daily-limit-reached' }, 429);
    }

    await env.DB.prepare('INSERT INTO analyses (season, source, day) VALUES (?, ?, ?)')
      .bind(season, source, dayKey())
      .run();
  } catch {
    // Counting is never allowed to break the thing the visitor came for.
    return json({ recorded: false, reason: 'storage-unavailable' });
  }

  return json({ recorded: true });
};

export const onRequestGet: PagesFunction<Env> = async ({ env }) => {
  if (!env.DB) return json({ totals: [] });
  try {
    const { results } = await env.DB.prepare(
      'SELECT season, COUNT(*) AS total FROM analyses GROUP BY season ORDER BY season',
    ).all();
    return json({ totals: results ?? [] });
  } catch {
    return json({ totals: [] });
  }
};
