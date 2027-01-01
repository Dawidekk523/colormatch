import { SECURITY_HEADERS } from '../api/_middleware';
import { readBoundedBytes } from '../_shared';
import { redactText } from '../../src/lib/redact';

const HOST = 'eu.i.posthog.com';
const POSTHOG_TOKEN = 'phc_oefH8qAXsjNKGyATiEUBs49yeecsxjUjyqxFVmzdynp8';
const ALLOWED_ORIGINS = new Set(['https://getcolormatch.com', 'https://www.getcolormatch.com']);
const MAX_EVENT_BYTES = 64 * 1024;

/** Same security headers as /api, on a copy because fetch() responses are immutable. */
const secured = (response: Response): Response => {
  const copy = new Response(response.body, response);
  copy.headers.delete('set-cookie');
  for (const name of Array.from(copy.headers.keys())) {
    if (name.startsWith('access-control-')) copy.headers.delete(name);
  }
  copy.headers.set('cache-control', 'no-store');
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
export const onRequest: PagesFunction<Env> = async ({ request, env }) => {
  const url = new URL(request.url);
  const path = url.pathname.replace(/^\/ev/, '');
  if (!/^\/i\/v0\/e\/?$/.test(path)) return secured(new Response(null, { status: 404 }));
  if (request.method !== 'POST') return secured(new Response(null, { status: 405, headers: { allow: 'POST' } }));

  const origin = request.headers.get('origin');
  if (origin && !ALLOWED_ORIGINS.has(origin) && (!env.DEV_ORIGIN || origin !== env.DEV_ORIGIN)) {
    return secured(new Response(null, { status: 403 }));
  }

  const rawBytes = await readBoundedBytes(request, MAX_EVENT_BYTES);
  if (!rawBytes) return secured(new Response(null, { status: 413 }));
  const rawText = new TextDecoder().decode(rawBytes);

  try {
    const parsed = JSON.parse(rawText) as { api_key?: unknown } | null;
    if (parsed?.api_key !== POSTHOG_TOKEN) return secured(new Response(null, { status: 403 }));
  } catch {
    return secured(new Response(null, { status: 400 }));
  }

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
        body: redactText(rawText),
        redirect: 'manual',
        signal: AbortSignal.timeout(5_000),
      }),
    );
  } catch {
    return secured(new Response(null, { status: 502 }));
  }
};
