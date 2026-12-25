import { signAwsRequest } from './_aws-sigv4';

type Addressee = string | string[];

/**
 * Ceilings for each provider, all attempts included. Together they stay under
 * the ten seconds a webhook sender typically waits for an answer.
 */
const SES_DEADLINE_MS = 5_000;
const RESEND_DEADLINE_MS = 4_000;

/** The subset of Resend's `emails.send` payload colormatch actually uses. */
export interface SendEmailInput {
  from: string;
  to: Addressee;
  subject: string;
  html?: string;
  text?: string;
  replyTo?: Addressee;
}

export interface SendEmailResult {
  sent: boolean;
  id?: string;
  reason?: string;
}

const list = (value: Addressee | undefined): string[] | undefined =>
  value === undefined ? undefined : Array.isArray(value) ? value : [value];

/**
 * Sends through SES, falling back to Resend when SES is unconfigured or fails.
 * The shape mirrors the `ses-resend-compat` module the other apps use, so the
 * call sites look the same; the implementation is REST rather than the AWS SDK
 * because this runs on Workers, where the SDK does not belong.
 */
export async function sendEmail(env: Env, input: SendEmailInput): Promise<SendEmailResult> {
  const viaSes = await sendViaSes(env, input);
  if (viaSes.sent || viaSes.reason === 'rejected') return viaSes;
  const viaResend = await sendViaResend(env, input);
  if (viaResend.sent) return viaResend;
  // An outage on either path says more than a path that was never set up.
  const failed = [viaSes.reason, viaResend.reason].find((reason) => reason && !reason.endsWith('not-configured'));
  return { sent: false, reason: failed ?? 'email-not-configured' };
}

async function sendViaSes(env: Env, input: SendEmailInput): Promise<SendEmailResult> {
  const region = env.EMAIL_SES_REGION ?? 'eu-west-1';
  const accessKeyId = env.EMAIL_SES_ACCESS_KEY_ID;
  const secretAccessKey = env.EMAIL_SES_SECRET_ACCESS_KEY;
  if (!accessKeyId || !secretAccessKey) return { sent: false, reason: 'ses-not-configured' };

  const url = `https://email.${region}.amazonaws.com/v2/email/outbound-emails`;
  const body = {
    FromEmailAddress: input.from,
    Destination: { ToAddresses: list(input.to) },
    ReplyToAddresses: list(input.replyTo),
    Content: {
      Simple: {
        Subject: { Data: input.subject, Charset: 'UTF-8' },
        Body: {
          ...(input.html ? { Html: { Data: input.html, Charset: 'UTF-8' } } : {}),
          ...(input.text ? { Text: { Data: input.text, Charset: 'UTF-8' } } : {}),
        },
      },
    },
    ...(env.EMAIL_SES_CONFIGURATION_SET ? { ConfigurationSetName: env.EMAIL_SES_CONFIGURATION_SET } : {}),
  };

  try {
    const payload = JSON.stringify(body);
    // A few quick retries for throttling and server errors, all inside one
    // deadline: a slow SES has to leave time for the Resend fallback.
    const signal = AbortSignal.timeout(SES_DEADLINE_MS);
    let response: Response;
    for (let attempt = 0; ; attempt++) {
      const headers = await signAwsRequest({
        accessKeyId, secretAccessKey, service: 'ses', region, url,
        method: 'POST', headers: { 'content-type': 'application/json' }, body: payload,
      });
      response = await fetch(url, { method: 'POST', headers, body: payload, signal });
      if (attempt === 3 || (response.status < 500 && response.status !== 429)) break;
      await response.body?.cancel();
      await new Promise(resolve => setTimeout(resolve, Math.random() * 100 * 2 ** attempt));
    }
    if (response.ok) {
      const result = (await response.json().catch(() => ({}))) as { MessageId?: string };
      return { sent: true, id: result.MessageId };
    }
    // A 4xx is SES telling us the message itself is wrong — a bad sender, an
    // unverified identity, a suppressed address. Retrying it through Resend
    // would only send a second broken message.
    if (response.status >= 400 && response.status < 500) return { sent: false, reason: 'rejected' };
    return { sent: false, reason: 'ses-error' };
  } catch {
    return { sent: false, reason: 'ses-error' };
  }
}

async function sendViaResend(env: Env, input: SendEmailInput): Promise<SendEmailResult> {
  if (!env.RESEND_API_KEY) return { sent: false, reason: 'resend-not-configured' };
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        authorization: `Bearer ${env.RESEND_API_KEY}`,
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        from: input.from,
        to: list(input.to),
        reply_to: list(input.replyTo),
        subject: input.subject,
        html: input.html,
        text: input.text,
      }),
      signal: AbortSignal.timeout(RESEND_DEADLINE_MS),
    });
    // A 4xx other than throttling (bad key, unverified domain, bad address)
    // will fail the same way next time.
    if (response.status >= 400 && response.status < 500 && response.status !== 429) {
      return { sent: false, reason: 'rejected' };
    }
    if (!response.ok) return { sent: false, reason: 'resend-error' };
    const payload = (await response.json().catch(() => ({}))) as { id?: string };
    return { sent: true, id: payload.id };
  } catch {
    return { sent: false, reason: 'resend-error' };
  }
}

/** The address every message is sent from, however it ends up being delivered. */
export const sender = (env: Env): string | null => env.EMAIL_FROM ?? env.RESEND_FROM ?? null;
