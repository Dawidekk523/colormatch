export const SITE_ORIGIN = 'https://getcolormatch.com';

export const json = (body: unknown, status = 200, headers: Record<string, string> = {}): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...headers },
  });

/** Reads a request body up to `maxBytes`, canceling immediately if exceeded. */
export async function readBoundedBytes(request: Request, maxBytes: number): Promise<Uint8Array | null> {
  const rawLen = request.headers.get('content-length');
  if (rawLen !== null) {
    if (!/^\d+$/.test(rawLen.trim())) return null;
    if (Number(rawLen) > maxBytes) return null;
  }
  if (!request.body) return new Uint8Array(0);
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value || value.byteLength === 0) continue;
      total += value.byteLength;
      if (total > maxBytes) {
        await reader.cancel().catch(() => undefined);
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    out.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return out;
}

export async function readBoundedJson<T>(
  request: Request,
  maxBytes: number,
): Promise<{ ok: true; data: T } | { ok: false; status: 400 | 413 }> {
  const bytes = await readBoundedBytes(request, maxBytes);
  if (!bytes) return { ok: false, status: 413 };
  try {
    return { ok: true, data: JSON.parse(new TextDecoder().decode(bytes)) as T };
  } catch {
    return { ok: false, status: 400 };
  }
}

export const SEASON_IDS = ['spring', 'summer', 'autumn', 'winter'] as const;
export const SOURCES = ['photo', 'quiz'] as const;

/** UTC day key, so a rate-limit bucket rolls over at a predictable time. */
export const dayKey = (now = new Date()): string => now.toISOString().slice(0, 10);

/** Hex SHA-256. Used so raw IP addresses are never written to the database. */
export async function sha256Hex(input: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Length-safe, value-independent comparison for signatures. */
export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export function isEmail(value: unknown): value is string {
  return typeof value === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && value.length <= 254;
}

export const UNDERTONES = ['warm', 'cool', 'neutral'] as const;

/**
 * 32 hex characters of real randomness. A result is readable by anyone holding
 * its token, so the token has to be unguessable rather than merely unique.
 */
export function randomToken(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** The bucket one visitor's budget for `scope` is counted in today. */
async function budgetKey(request: Request, scope: string): Promise<{ visitor: string; day: string }> {
  const day = dayKey();
  const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
  return { visitor: await sha256Hex(`${scope}|${ip}|${day}`), day };
}

/** Bumps a bucket that is still under `limit`; false when it is already full. */
async function takeUnit(db: D1Database, bucket: string, day: string, limit: number): Promise<boolean> {
  if (limit < 1) return false;
  const row = await db
    .prepare(
      `INSERT INTO rate_limits (visitor_hash, day, count) VALUES (?, ?, 1)
       ON CONFLICT(visitor_hash, day) DO UPDATE SET count = count + 1 WHERE count < ?
       RETURNING count`,
    )
    .bind(bucket, day, limit)
    .first<{ count: number }>();
  return row !== null;
}

/**
 * Counts one action against a visitor's daily budget and says whether it is
 * allowed. `scope` keeps separate budgets apart, so saving a result cannot use
 * up the allowance for recording an analysis.
 *
 * One statement both checks and counts: the upsert only bumps a bucket that is
 * still under the limit, and returns no row when it is not, so two requests at
 * the same moment cannot both take the last unit.
 */
export async function consumeDailyBudget(
  db: D1Database,
  request: Request,
  scope: string,
  limit: number,
): Promise<boolean> {
  const { visitor, day } = await budgetKey(request, scope);
  return takeUnit(db, visitor, day, limit);
}

/** The same daily count kept per email address, whoever is asking. Only a hash is stored. */
export async function consumeEmailBudget(db: D1Database, scope: string, email: string, limit: number): Promise<boolean> {
  const day = dayKey();
  return takeUnit(db, await sha256Hex(`${scope}-email|${email.toLowerCase()}|${day}`), day, limit);
}

/** Hands back one unit taken by `consumeDailyBudget`, for an action that failed on our side. */
export async function refundDailyBudget(db: D1Database, request: Request, scope: string): Promise<void> {
  const { visitor, day } = await budgetKey(request, scope);
  await db
    .prepare('UPDATE rate_limits SET count = count - 1 WHERE visitor_hash = ? AND day = ? AND count > 0')
    .bind(visitor, day)
    .run();
}

/** Whether the token belongs to a report that is paid for and not refunded. */
export async function hasPaidReport(db: D1Database, token: string): Promise<boolean> {
  const row = await db
    .prepare('SELECT 1 AS ok FROM results WHERE token = ? AND paid_at IS NOT NULL AND refunded_at IS NULL')
    .bind(token)
    .first<{ ok: number }>();
  return row !== null;
}
