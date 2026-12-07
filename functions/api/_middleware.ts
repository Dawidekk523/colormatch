/**
 * Pages applies `public/_headers` to static files only, never to a Function's
 * response, so the API gets the same security headers here. Scoped to /api so
 * the static pages stay off the Functions path entirely.
 */
export const SECURITY_HEADERS: Record<string, string> = {
  'strict-transport-security': 'max-age=31536000',
  'x-content-type-options': 'nosniff',
  'x-frame-options': 'SAMEORIGIN',
  'referrer-policy': 'strict-origin-when-cross-origin',
};

export const onRequest: PagesFunction<Env> = async ({ next }) => {
  const response = await next();
  // Responses from fetch() or a cache have immutable headers; this copy does not.
  const secured = new Response(response.body, response);
  for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
    if (!secured.headers.has(name)) secured.headers.set(name, value);
  }
  return secured;
};
