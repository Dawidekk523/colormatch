import { SECURITY_HEADERS } from '../api/_middleware';
import { redactText } from '../../src/lib/redact';

const HOST = 'eu.i.posthog.com';

/** Same security headers as /api, on a copy because fetch() responses are immutable. */
const secured = (response: Response): Response => {
  const copy = new Response(response.body, response);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) copy.headers.set(name, value);
  return copy;
};

/**
 * PostHog through the site's own domain, so blockers that drop third-party
 * analytics hosts leave the funnel intact. Only the one ingest address that
 * posthog-lite posts to is forwarded; nothing here is stored.
 * The Referer header is the full address of a bought report, so it stays here,
 * and the body is cleaned again for tabs still running an older script.
 */
export const onRequest: PagesFunction<Env> = async ({ request }) => {
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/ev/, '');
  if (!/^\/i\/v0\/e\/?$/.test(path)) return secured(new Response(null, { status: 404 }));
  if (request.method !== 'POST') return secured(new Response(null, { status: 405, headers: { allow: 'POST' } }));

  const headers = new Headers(request.headers);
  headers.delete('cookie');
  headers.delete('authorization');
  headers.delete('referer');
  headers.delete('content-length');
  headers.set('host', HOST);
  const ip = request.headers.get('cf-connecting-ip');
  if (ip) headers.set('x-forwarded-for', ip);

  try {
    return secured(
      await fetch(`https://${HOST}${path}${redactText(url.search)}`, {
        method: 'POST',
        headers,
        body: redactText(await request.text()),
        redirect: 'manual',
        signal: AbortSignal.timeout(5_000),
      }),
    );
  } catch {
    return secured(new Response(null, { status: 502 }));
  }
};
