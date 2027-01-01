import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { registerHooks } from 'node:module';
import { afterEach, test } from 'node:test';
import { redact, redactText } from '../src/lib/redact.ts';

// The site's modules import each other without an extension, as their bundlers expect.
registerHooks({
  resolve: (specifier, context, next) =>
    next(/^\.\.?\/(?:.*\/)?_?[\w-]+$/.test(specifier) ? `${specifier}.ts` : specifier, context),
});

const TOKEN = 'c0ffee'.repeat(5) + '00';
const CHECKOUT = '11111111-2222-4333-8444-555555555555';
const UTM = 'utm_source=pinterest&utm_campaign=t%3Dwinter';
const PAGE = 'https://getcolormatch.com/result/';
const REPORT = `${PAGE}?t=${TOKEN}&checkout_id=${CHECKOUT}&${UTM}`;

const realFetch = globalThis.fetch;
afterEach(() => {
  globalThis.fetch = realFetch;
});

const clean = (text: string) => {
  assert.ok(!text.includes(TOKEN), 'the token is gone');
  assert.ok(!text.includes(CHECKOUT), 'the checkout id is gone');
  assert.doesNotMatch(text, /checkout_id/);
};

test('only the two parameters leave an address', () => {
  const cases: [string, string][] = [
    [REPORT, `${PAGE}?${UTM}`],
    [`${PAGE}?t=${TOKEN}`, PAGE],
    [`${PAGE}?t=${TOKEN}&checkout_id=${CHECKOUT}`, PAGE],
    [`${PAGE}?utm_source=x&t=${TOKEN}&gclid=y#top`, `${PAGE}?utm_source=x&gclid=y#top`],
    [`${PAGE}?utm_source=x&checkout_id=${CHECKOUT}#top`, `${PAGE}?utm_source=x#top`],
    [`${PAGE}?checkout_id=${CHECKOUT}&a=1&t=${TOKEN}&b=2`, `${PAGE}?a=1&b=2`],
    [`https://x.test/?u=%2Fresult%2F%3Ft%3D${TOKEN}%26utm_source%3Dx`, 'https://x.test/?u=%2Fresult%2F%3Futm_source%3Dx'],
    [`https://x.test/?u=%2Fresult%2F%3Ft%3D${TOKEN}&a=1`, 'https://x.test/?u=%2Fresult%2F&a=1'],
    [`${PAGE}?utm_content=t&cat=1&at=2&t2=3`, `${PAGE}?utm_content=t&cat=1&at=2&t2=3`],
    ['$direct', '$direct'],
  ];
  for (const [from, to] of cases) assert.equal(redactText(from), to);
  assert.deepEqual(redact({ a: [REPORT, 1, null], $set_once: { b: REPORT } }), {
    a: [`${PAGE}?${UTM}`, 1, null],
    $set_once: { b: `${PAGE}?${UTM}` },
  });
});

test('no browser event carries the token or the checkout id, also from an earlier visit', async () => {
  const KEY = 'ph_phc_oefH8qAXsjNKGyATiEUBs49yeecsxjUjyqxFVmzdynp8_posthog';
  const storage = (items: Map<string, string>) => ({
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
  });
  const now = Date.now();
  const seen = { r: REPORT, u: REPORT };
  const stored = {
    distinct_id: 'visitor', $epp: true, $initial_person_info: seen,
    $sesid: [now, 'session', now], $client_session_props: { sessionId: 'session', props: seen },
  };
  const url = new URL(REPORT);
  const leaving: (() => void)[] = [];
  const globals: Record<string, unknown> = {
    location: url,
    document: { referrer: REPORT, readyState: 'complete', title: 'Report', cookie: '' },
    navigator: { userAgent: 'Mozilla/5.0 Chrome/140', language: 'en-US' },
    screen: { width: 1, height: 1 }, innerWidth: 1, innerHeight: 1,
    history: { pushState() {}, replaceState() {} },
    localStorage: storage(new Map([[KEY, JSON.stringify(stored)]])),
    sessionStorage: storage(new Map([[KEY, JSON.stringify({ $referrer: REPORT })]])),
    addEventListener: (name: string, run: () => void) => name === 'pagehide' && leaving.push(run),
  };
  globals.window = globals;
  const before = Object.keys(globals).map((key) => [key, Object.getOwnPropertyDescriptor(globalThis, key)] as const);
  for (const [key, value] of Object.entries(globals)) Object.defineProperty(globalThis, key, { configurable: true, value });
  const bodies: string[] = [];
  globalThis.fetch = (async (_url: string, init: RequestInit) => {
    bodies.push(init.body as string);
    return new Response();
  }) as typeof fetch;

  try {
    const { loadAnalytics } = await import('../src/lib/analytics.ts');
    const posthog = await loadAnalytics();
    posthog?.capture('value_reached', { tool: 'report' });
    leaving.forEach((run) => run());
  } finally {
    for (const [key, descriptor] of before) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else delete (globalThis as Record<string, unknown>)[key];
    }
  }

  assert.deepEqual(bodies.map((body) => JSON.parse(body).event), ['$pageview', 'value_reached', '$pageleave']);
  bodies.forEach(clean);
  const { properties } = JSON.parse(bodies[0]);
  const address = `${PAGE}?${UTM}`;
  assert.equal(properties.$current_url, address);
  assert.equal(properties.$referrer, address);
  assert.equal(properties.$session_entry_url, address);
  assert.equal(properties.$session_entry_referrer, address);
  assert.equal(properties.$set_once.$initial_current_url, address);
  assert.equal(properties.$set_once.$initial_referrer, address);
  assert.equal(properties.utm_source, 'pinterest');
  assert.equal(properties.app, 'getcolormatch.com');
  assert.match(properties.token, /^phc_/);
});

test('the proxy drops the Referer and cleans events from an older script', async () => {
  const { onRequest } = await import('../functions/ev/[[path]].ts');
  let sent: { url: string; init: RequestInit } | undefined;
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    sent = { url, init };
    return new Response('{}');
  }) as typeof fetch;
  const event = {
    api_key: 'phc_oefH8qAXsjNKGyATiEUBs49yeecsxjUjyqxFVmzdynp8',
    event: '$pageview',
    properties: { $current_url: REPORT, $referrer: `${PAGE}?t=${TOKEN}`, title: 'é "x"' },
  };
  const request = new Request('https://getcolormatch.com/ev/i/v0/e/', {
    method: 'POST',
    headers: { referer: REPORT, 'content-type': 'application/json', 'content-length': '999' },
    body: JSON.stringify(event),
  });
  await onRequest({ request, env: {} } as never);
  assert.ok(sent);
  const headers = sent.init.headers as Headers;
  assert.equal(headers.get('referer'), null);
  assert.equal(headers.get('content-length'), null);
  clean(sent.init.body as string);
  assert.deepEqual(JSON.parse(sent.init.body as string).properties, {
    $current_url: `${PAGE}?${UTM}`, $referrer: PAGE, title: 'é "x"',
  });
});

/** Delivers one signed event to the webhook with a parked row and no mail configured. */
async function purchase(type: string, data: Record<string, unknown>) {
  const { onRequestPost } = await import('../functions/api/webhooks/polar.ts');
  const secret = Buffer.from('a test secret, not a real one');
  const raw = JSON.stringify({ type, data });
  const stamp = String(Math.floor(Date.now() / 1000));
  const signature = createHmac('sha256', secret).update(`evt.${stamp}.${raw}`).digest('base64');
  const row = { token: TOKEN, season: 'summer', paid_at: null, refunded_at: null, email: null };
  const statement = { bind: () => statement, first: async () => row, run: async () => ({}) };
  const DB = { prepare: () => statement, batch: async () => [{ results: [{ token: TOKEN }] }] };
  let body = '';
  globalThis.fetch = (async (_url: string, init: RequestInit) => {
    body = init.body as string;
    return new Response();
  }) as typeof fetch;
  const request = new Request('https://getcolormatch.com/api/webhooks/polar', {
    method: 'POST',
    headers: { 'webhook-id': 'evt', 'webhook-timestamp': stamp, 'webhook-signature': `v1,${signature}` },
    body: raw,
  });
  const response: Response = await onRequestPost({
    request,
    env: { DB, POLAR_WEBHOOK_SECRET: `whsec_${secret.toString('base64')}`, POLAR_PRODUCT_ID: 'prod-colormatch' },
    waitUntil: () => undefined,
  } as never);
  assert.equal(response.status, 200);
  clean(body);
  return JSON.parse(body);
}

test('the server-side sale names neither the report nor the checkout', async () => {
  const confirmed = await purchase('checkout.updated', {
    id: CHECKOUT,
    product_id: 'prod-colormatch',
    status: 'succeeded',
    metadata: { token: TOKEN },
  });
  assert.equal(confirmed.event, 'purchase');
  assert.equal(confirmed.properties.order_id, null);
  assert.match(confirmed.distinct_id, /^[0-9a-f-]{36}$/);

  const order = await purchase('order.paid', {
    id: 'order-1',
    product_id: 'prod-colormatch',
    checkout_id: CHECKOUT,
    total_amount: 499,
    metadata: { token: TOKEN, visitor: 'visitor' },
  });
  assert.equal(order.distinct_id, 'visitor');
  assert.equal(order.properties.order_id, 'order-1');
  assert.equal(order.properties.amount, 4.99);
});
