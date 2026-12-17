// SSR endpoint — investor materials access request.
// Flow: validate → biz-email gate (L2) → secrets → Turnstile verify →
// sign stateless HMAC token (72h) → Brevo: magic-link email to investor
// (localized ×6, BCC to the user inbox) + lead notification to the user.
// Gate ordering is deliberate: zero-cost checks first, so garbage input
// never costs a Turnstile/siteverify call — and the rejection paths are
// live-verifiable in dev without any secret.

export const prerender = false;

import { signAccessToken, resolveInvestorsHmacSecret } from '../../../lib/investors/token';
import { resolveDevSecret, LOCAL_DEV_TURNSTILE_TEST_SECRET, LOCAL_DEV_BREVO_DUMMY_KEY } from '../../../lib/investors/secrets';
import { classifyEmail } from '../../../lib/investors/biz-email';
import { renderMagicLinkEmail, renderLeadNotification, type MailLang } from '../../../lib/investors/emails';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const TOKEN_TTL_SECONDS = 72 * 3600;
const MAIL_LANGS: readonly string[] = ['en', 'it', 'de', 'es', 'pt', 'fr'];
const USER_INBOX = 'about@primebrick.dev';
// Personal-founder sender identity (user-ratified: about@ mailbox exists
// and is the user's own). Replies to the magic-link email land there.
const SENDER = { name: 'Michael — PrimeBrick', email: 'about@primebrick.dev' };

interface AccessPayload {
  email?: unknown;
  name?: unknown;
  lang?: unknown;
  turnstileToken?: unknown;
}

interface TurnstileVerifyResponse {
  success: boolean;
  'error-codes'?: string[];
}

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

function isNonEmptyString(v: unknown, max: number): v is string {
  return typeof v === 'string' && v.trim().length > 0 && v.trim().length <= max;
}

async function brevoSend(brevoKey: string, payload: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'content-type': 'application/json',
        'api-key': brevoKey,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      let detail: unknown = null;
      try { detail = await res.json(); } catch { /* ignore */ }
      console.error('Brevo send failed', res.status, JSON.stringify(detail));
      return false;
    }
    return true;
  } catch (err) {
    console.error('Brevo send unreachable:', err);
    return false;
  }
}

export async function POST({ request }: { request: Request }): Promise<Response> {
  try {
    let payload: AccessPayload;
    try {
      payload = await request.json() as AccessPayload;
    } catch {
      return json({ error: 'invalid_body' }, 400);
    }

    const { email, name, lang, turnstileToken } = payload;

    // 1. Validation
    if (!isNonEmptyString(email, 254) || !EMAIL_RE.test(email.trim())) return json({ error: 'invalid_email' }, 400);
    if (name !== undefined && name !== null && typeof name !== 'string') return json({ error: 'invalid_name' }, 400);
    if (typeof name === 'string' && name.trim().length > 100) return json({ error: 'invalid_name' }, 400);
    if (typeof turnstileToken !== 'string' || turnstileToken.length === 0) return json({ error: 'missing_turnstile_token' }, 400);

    const cleanEmail = email.trim().toLowerCase();
    const cleanName = typeof name === 'string' && name.trim().length > 0 ? name.trim() : undefined;
    const mailLang: MailLang = (typeof lang === 'string' && MAIL_LANGS.includes(lang) ? lang : 'en') as MailLang;

    // 2. L2 business-email gate — free/disposable providers rejected before
    // any secret or network cost. Server-side is the authoritative layer.
    if (classifyEmail(cleanEmail) !== 'business') return json({ error: 'non_business_email' }, 400);

    // 3. Secrets
    const { env } = await import('cloudflare:workers');
    const turnstileSecret = resolveDevSecret(env.TURNSTILE_SECRET_KEY, import.meta.env.DEV, LOCAL_DEV_TURNSTILE_TEST_SECRET);
    const brevoKey = resolveDevSecret(env.BREVO_API_KEY, import.meta.env.DEV, LOCAL_DEV_BREVO_DUMMY_KEY);
    const hmacSecret = resolveInvestorsHmacSecret(env.INVESTORS_HMAC_SECRET, import.meta.env.DEV);

    if (!turnstileSecret || !brevoKey || !hmacSecret) {
      console.error('investors access-request: missing secret(s)',
        !turnstileSecret ? 'TURNSTILE_SECRET_KEY' : '',
        !brevoKey ? 'BREVO_API_KEY' : '',
        !hmacSecret ? 'INVESTORS_HMAC_SECRET' : '');
      return json({ error: 'server_misconfigured' }, 500);
    }

    // 4. Turnstile verification
    try {
      const tsForm = new URLSearchParams();
      tsForm.set('secret', turnstileSecret);
      tsForm.set('response', turnstileToken);
      const tsRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: tsForm.toString(),
      });
      const tsData = (await tsRes.json()) as TurnstileVerifyResponse;
      if (!tsData.success) return json({ error: 'turnstile_failed' }, 400);
    } catch {
      return json({ error: 'turnstile_unreachable' }, 502);
    }

    // 5. Stateless token + absolute magic link (origin-derived: localhost
    // in dev, www.primebrick.dev in production — zero config)
    const token = await signAccessToken(cleanEmail, hmacSecret, TOKEN_TTL_SECONDS, undefined, mailLang);
    const origin = new URL(request.url).origin;
    const magicLink = `${origin}/api/investors/verify?token=${token}`;

    // 6. Investor magic-link email — the user sees the exact same message
    // in their inbox via BCC; investor replies land in the user inbox.
    const investorMail = renderMagicLinkEmail(mailLang, magicLink);
    const investorSent = await brevoSend(brevoKey, {
      sender: SENDER,
      to: [{ email: cleanEmail, ...(cleanName ? { name: cleanName } : {}) }],
      bcc: [{ email: USER_INBOX }],
      replyTo: { email: USER_INBOX },
      subject: investorMail.subject,
      htmlContent: investorMail.html,
    });
    if (!investorSent) return json({ error: 'email_send_failed' }, 502);

    // 7. Lead notification — best-effort: the investor already has their
    // link; a failed notification must not turn into a user-visible error.
    const leadMail = renderLeadNotification({
      email: cleanEmail,
      name: cleanName,
      lang: mailLang,
      when: new Date().toISOString(),
    });
    const notified = await brevoSend(brevoKey, {
      sender: SENDER,
      to: [{ email: USER_INBOX }],
      subject: leadMail.subject,
      htmlContent: leadMail.html,
    });
    if (!notified) console.error('lead notification failed for', cleanEmail);

    return json({ ok: true }, 200);
  } catch (err) {
    console.error('investors access-request unexpected error:', err);
    return json({ error: 'internal_error', detail: String(err) }, 500);
  }
}

// Reject non-POST methods
export function ALL(): Response {
  return json({ error: 'method_not_allowed' }, 405);
}

export async function GET(): Promise<Response> {
  return json({ error: 'method_not_allowed' }, 405);
}
