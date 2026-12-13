// WebCrypto SigV4 for SES SendEmail. The endpoint path needs no extra escaping.
const encoder = new TextEncoder();

function hex(buffer: ArrayBuffer) {
  return [...new Uint8Array(buffer)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function sha256Hex(data: string) {
  return hex(await crypto.subtle.digest('SHA-256', encoder.encode(data)));
}

async function hmac(key: BufferSource, data: string) {
  const imported = await crypto.subtle.importKey('raw', key, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);

  return crypto.subtle.sign('HMAC', imported, encoder.encode(data));
}

/** RFC 3986 encoding, as SigV4 wants it for query keys and values. */
function encodeRfc3986(value: string) {
  return encodeURIComponent(value).replace(/[!'()*]/g, (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`);
}

/** 20150830T123600Z */
function amzDate(date: Date) {
  return date.toISOString().replace(/[:-]|\.\d{3}/g, '');
}

type AwsSignInput = {
  method: string;
  url: string;
  /** Headers to sign besides host and x-amz-date, which are always signed. */
  headers?: Record<string, string>;
  body?: string;
  accessKeyId: string;
  secretAccessKey: string;
  region: string;
  service: string;
  date?: Date;
};

/**
 * The headers to send with the request: the ones given, plus `x-amz-date` and
 * `authorization`. `host` is signed but not returned; fetch sets it.
 */
export async function signAwsRequest(input: AwsSignInput): Promise<Record<string, string>> {
  const url = new URL(input.url);
  const stamp = amzDate(input.date ?? new Date());
  const day = stamp.slice(0, 8);
  const headers: Record<string, string> = {};

  for (const [name, value] of Object.entries(input.headers ?? {})) {
    headers[name.toLowerCase()] = value.trim().replace(/\s+/g, ' ');
  }

  headers.host = url.host;
  headers['x-amz-date'] = stamp;

  const names = Object.keys(headers).sort();
  const signedHeaders = names.join(';');

  const query = [...url.searchParams]
    .map(([key, value]) => [encodeRfc3986(key), encodeRfc3986(value)] as const)
    .sort(([a, x], [b, y]) => (a < b ? -1 : a > b ? 1 : x < y ? -1 : x > y ? 1 : 0))
    .map(([key, value]) => `${key}=${value}`)
    .join('&');

  const canonicalRequest = [
    input.method.toUpperCase(),
    url.pathname || '/',
    query,
    names.map((name) => `${name}:${headers[name]}\n`).join(''),
    signedHeaders,
    await sha256Hex(input.body ?? ''),
  ].join('\n');

  const scope = `${day}/${input.region}/${input.service}/aws4_request`;
  const stringToSign = ['AWS4-HMAC-SHA256', stamp, scope, await sha256Hex(canonicalRequest)].join('\n');

  const dateKey = await hmac(encoder.encode(`AWS4${input.secretAccessKey}`), day);
  const regionKey = await hmac(dateKey, input.region);
  const serviceKey = await hmac(regionKey, input.service);
  const signingKey = await hmac(serviceKey, 'aws4_request');
  const signature = hex(await hmac(signingKey, stringToSign));

  const { host: _host, ...sent } = headers;
  void _host;

  return {
    ...sent,
    authorization: `AWS4-HMAC-SHA256 Credential=${input.accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
  };
}
