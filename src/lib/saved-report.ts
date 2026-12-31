/**
 * The way back to a bought report when the receipt email never arrives. The
 * token in the address is the whole key, so the link is what the buyer keeps;
 * the browser that paid also remembers its last report. Only the token is
 * stored, and only on this device.
 *
 * No imports, so it adds next to nothing to the first load and Node can test it
 * as it is.
 */
const KEY = 'colormatch.report.v1';

const isToken = (value: unknown): value is string => typeof value === 'string' && /^[0-9a-f]{32}$/.test(value);

/** The link to keep: the report's token and nothing else from the address. */
export const reportPath = (token: string): string => `/result/?t=${token}`;

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((listener) => listener());

export function subscribeSavedReport(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The token of the last report bought in this browser. Null when storage is blocked, too. */
export function getSavedReport(): string | null {
  try {
    const value = localStorage.getItem(KEY);
    return isToken(value) ? value : null;
  } catch {
    return null;
  }
}

/** Nothing is known before hydration, which keeps the server and client markup identical. */
export const getServerSavedReport = (): string | null => null;

function rememberReport(token: string): void {
  try {
    localStorage.setItem(KEY, token);
  } catch {
    /* blocked storage: the link on the page still works */
  }
  notify();
}

function forgetReport(token: string): void {
  if (getSavedReport() !== token) return;
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* nothing to clean up */
  }
  notify();
}

/**
 * What the server just said about a report decides what this browser keeps. Only
 * a buyer comes back with a checkout id, so someone who was sent the link does
 * not get another person's report offered as their own.
 */
export function syncSavedReport(
  token: string,
  report: { state: 'paid' | 'unpaid' | 'gone'; fromCheckout: boolean },
): void {
  if (!isToken(token)) return;
  if (report.state === 'paid' && report.fromCheckout) rememberReport(token);
  if (report.state === 'gone') forgetReport(token);
}
