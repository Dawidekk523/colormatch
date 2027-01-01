/**
 * public/_headers marks /_astro/* as immutable for 1 year, which would also
 * cache 404 responses for stale hashed bundles. Override 4xx/5xx to no-store.
 */
export const onRequest: PagesFunction<Env> = async ({ next }) => {
  const response = await next();
  if (response.status < 400) return response;
  const copy = new Response(response.body, response);
  copy.headers.set('cache-control', 'no-store');
  return copy;
};
