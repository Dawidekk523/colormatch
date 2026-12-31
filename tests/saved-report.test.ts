import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { afterEach, beforeEach, test } from 'node:test';
import { getSavedReport, reportPath, subscribeSavedReport, syncSavedReport } from '../src/lib/saved-report.ts';

// The Functions import each other without an extension, as their bundler expects.
registerHooks({
  resolve: (specifier, context, next) =>
    next(/^\.\.?\/.*\/_?[\w-]+$/.test(specifier) ? `${specifier}.ts` : specifier, context),
});

const A = 'a'.repeat(32);
const B = 'b'.repeat(32);
const paid = { state: 'paid', fromCheckout: true } as const;

function useStorage(storage: unknown) {
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: storage });
}

let items: Map<string, string>;
beforeEach(() => {
  items = new Map();
  useStorage({
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
    removeItem: (key: string) => void items.delete(key),
  });
});
afterEach(() => useStorage(undefined));

test('the link to keep carries the token and no checkout id', () => {
  assert.equal(reportPath(A), `/result/?t=${A}`);
});

test('the browser that paid remembers its last report', () => {
  let calls = 0;
  const stop = subscribeSavedReport(() => (calls += 1));
  syncSavedReport(A, paid);
  syncSavedReport(B, paid);
  stop();
  assert.equal(getSavedReport(), B);
  assert.equal(calls, 2);
});

test('opening a shared link or an unpaid result remembers nothing', () => {
  syncSavedReport(A, { state: 'paid', fromCheckout: false });
  syncSavedReport(A, { state: 'unpaid', fromCheckout: true });
  assert.equal(getSavedReport(), null);
});

test('a refunded or missing report is forgotten, another one is kept', () => {
  syncSavedReport(A, paid);
  syncSavedReport(B, { state: 'gone', fromCheckout: false });
  assert.equal(getSavedReport(), A);
  syncSavedReport(A, { state: 'gone', fromCheckout: false });
  assert.equal(getSavedReport(), null);
});

test('a value that is not a token is never turned into a link', () => {
  items.set('colormatch.report.v1', '"><script>');
  assert.equal(getSavedReport(), null);
});

test('blocked storage breaks nothing', () => {
  const blocked = () => {
    throw new Error('blocked');
  };
  useStorage({ getItem: blocked, setItem: blocked, removeItem: blocked });
  syncSavedReport(A, paid);
  syncSavedReport(A, { state: 'gone', fromCheckout: false });
  assert.equal(getSavedReport(), null);
  useStorage(undefined);
  assert.equal(getSavedReport(), null);
});

test('the report API never answers with the buyer’s email', async () => {
  const { onRequestGet } = await import('../functions/api/result/[token].ts');
  const row = {
    season: 'summer', undertone: 'cool', source: 'quiz', confidence: 0.8, palette_json: null,
    paid_at: '2026-12-30', refunded_at: null, email: 'buyer@example.com', checkout_id: 'chk',
  };
  const DB = { prepare: () => ({ bind: () => ({ first: async () => row }) }) };
  const response: Response = await onRequestGet({ params: { token: A }, env: { DB } } as never);
  const text = await response.text();
  assert.equal(JSON.parse(text).paid, true);
  assert.doesNotMatch(text, /buyer@example\.com|email|chk/);
});
