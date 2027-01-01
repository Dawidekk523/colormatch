/**
 * What must never reach analytics: `t` is the whole key to a bought report and
 * `checkout_id` names a payment. Both are cut out of every address, also one
 * nested in another address (%3Ft%3D…); the rest stays exactly as it was.
 *
 * No imports: the browser client, the /ev proxy and the webhook share it, and
 * Node can test it as it is. It also works on a JSON body, because a value ends
 * at a quote or a backslash.
 */
const PLAIN = /([?&#])(?:(?:t|checkout_id)=[^&#"\s\\]*(&?))+/g;
const ENCODED = /(%(?:25)*(?:3F|26|23))(?:(?:t|checkout_id)%(?:25)*3D(?:%(?!26|23|25(?:26|23))|[^%&#"\s\\])*(%(?:25)*26)?)+/gi;
const API_PATH_TOKEN = /(\/api\/(?:result|lookbook)\/)[0-9a-f]{32}/gi;

/** The separator in front stays only when another parameter follows. */
export const redactText = (text: string): string =>
  text
    .replace(PLAIN, (_, before: string, after: string) => (after ? before : ''))
    .replace(ENCODED, (_, before: string, after?: string) => (after ? before : ''))
    .replace(API_PATH_TOKEN, '$1<redacted>');

/** The same for every string inside a value, `$set_once` and the like included. */
export function redact<T>(value: T): T {
  if (typeof value === 'string') return redactText(value) as T;
  if (Array.isArray(value)) return value.map(redact) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, redact(inner)])) as T;
  }
  return value;
}
