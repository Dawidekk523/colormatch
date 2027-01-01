import { consumeDailyBudget, consumeEmailBudget, isEmail, json, readBoundedJson, SEASON_IDS, SITE_ORIGIN } from '../_shared';
import { sendEmail, sender } from '../mail';

interface Body {
  email?: unknown;
  season?: unknown;
}

/** Messages per day: from one connection, and to one address. */
const PER_VISITOR = 5;
const PER_ADDRESS = 1;

/**
 * Emails a copy of a palette. Nothing is sent unless a sender and at least one
 * provider are configured, which keeps test and preview environments quiet by
 * default. Without the database there is no way to count, so nothing is sent.
 */
export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const parsed = await readBoundedJson<Body>(request, 4096);
  if (!parsed.ok) {
    return json({ error: parsed.status === 413 ? 'Body too large.' : 'Expected a JSON body.' }, parsed.status);
  }
  const body = parsed.data;

  if (!isEmail(body.email)) {
    return json({ error: 'Please enter a valid email address.' }, 400);
  }
  const season =
    typeof body.season === 'string' && (SEASON_IDS as readonly string[]).includes(body.season)
      ? body.season
      : null;
  if (!season) return json({ error: 'Unknown season.' }, 400);

  const from = sender(env);
  if (!from) {
    return json({ sent: false, reason: 'email-not-configured' }, 503);
  }

  if (!env.DB) return json({ sent: false, reason: 'storage-not-configured' }, 503);

  // Anyone can type anyone's address here, so both the sender and the
  // recipient are capped before a message goes out.
  try {
    if (
      !(await consumeDailyBudget(env.DB, request, 'subscribe', PER_VISITOR)) ||
      !(await consumeEmailBudget(env.DB, 'subscribe', body.email, PER_ADDRESS))
    ) {
      return json({ sent: false, reason: 'daily-limit-reached' }, 429);
    }
  } catch {
    return json({ sent: false, reason: 'storage-unavailable' }, 503);
  }

  try {
    await env.DB.prepare(
      `INSERT INTO subscriptions (email, season) VALUES (?, ?)
       ON CONFLICT(email) DO UPDATE SET season = excluded.season`,
    )
      .bind(body.email, season)
      .run();
  } catch {
    /* the email matters more than the record of it */
  }

  const sent = await sendEmail(env, {
    from,
    to: body.email,
    subject: `Your ${season} colour palette`,
    text: `Here is your palette again: ${SITE_ORIGIN}/color-seasons/`,
  });

  if (!sent.sent) {
    return json({ sent: false, reason: sent.reason ?? 'email-provider-error' }, 502);
  }

  return json({ sent: true });
};
