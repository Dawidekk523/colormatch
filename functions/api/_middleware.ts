import { json } from '../_shared';

/**
 * Pages applies `public/_headers` to static files only, never to a Function's
 * response, so the API gets the same security headers here. Scoped to /api so
 * the static pages stay off the Functions path entirely.
 */
export const SECURITY_HEADERS: Record<string, string> = {
  'strict-transport-security': 'max-age=31536000; includeSubDomains',
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'SAMEORIGIN',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(self), microphone=(), geolocation=()',
  'content-security-policy': "default-src 'none'; frame-ancestors 'none'; base-uri 'none'",
};

const ALLOWED_ORIGINS = new Set(['https://getcolormatch.com', 'https://www.getcolormatch.com']);

function applySecurity(response: Response): Response {
  const secured = new Response(response.body, response);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    if (!secured.headers.has(name)) secured.headers.set(name, value);
  }
  return secured;
}

export const onRequest: PagesFunction<Env> = async ({ request, env, next }) => {
  const { pathname } = new URL(request.url);
  const method = request.method.toUpperCase();
  if (
    method !== 'GET' &&
    method !== 'HEAD' &&
    method !== 'OPTIONS' &&
    !pathname.startsWith('/api/webhooks/')
  ) {
    const origin = request.headers.get('origin');
    const allowedOrigin = Boolean(origin && (ALLOWED_ORIGINS.has(origin) || (env.DEV_ORIGIN && origin === env.DEV_ORIGIN)));
    if (!allowedOrigin) {
      return applySecurity(json({ error: 'Forbidden.' }, 403));
    }
    if (method === 'POST') {
      const contentType = (request.headers.get('content-type') ?? '').toLowerCase();
      const isMultipartLookbook = pathname === '/api/lookbook' && contentType.startsWith('multipart/form-data');
      if (!isMultipartLookbook && !contentType.startsWith('application/json')) {
        return applySecurity(json({ error: 'Unsupported media type.' }, 415));
      }
    }
  }

  const response = await next();
  // Responses from fetch() or a cache have immutable headers; this copy does not.
  return applySecurity(response);
};
