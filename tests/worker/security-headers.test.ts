// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { onRequest } from '../../functions/api/_middleware';

const run = (response: Response) => onRequest({ next: async () => response } as never) as Promise<Response>;

describe('/api security headers', () => {
  it('adds the security headers to a Function response and keeps its body and status', async () => {
    const response = await run(new Response('{"ok":true}', { status: 418, headers: { 'content-type': 'application/json' } }));
    expect(response.status).toBe(418);
    expect(await response.text()).toBe('{"ok":true}');
    expect(response.headers.get('content-type')).toBe('application/json');
    expect(response.headers.get('strict-transport-security')).toBe('max-age=31536000');
    expect(response.headers.get('x-content-type-options')).toBe('nosniff');
    expect(response.headers.get('x-frame-options')).toBe('SAMEORIGIN');
    expect(response.headers.get('referrer-policy')).toBe('strict-origin-when-cross-origin');
  });

  it('works on a response whose headers are immutable and never overrides one already set', async () => {
    const upstream = Response.redirect('https://example.test/', 302);
    const response = await run(upstream);
    expect(response.status).toBe(302);
    expect(response.headers.get('location')).toBe('https://example.test/');
    expect(response.headers.get('x-content-type-options')).toBe('nosniff');

    const own = await run(new Response(null, { headers: { 'referrer-policy': 'no-referrer' } }));
    expect(own.headers.get('referrer-policy')).toBe('no-referrer');
  });
});
