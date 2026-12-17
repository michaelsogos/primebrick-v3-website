// SSR endpoint — consumes the magic link: verifies the stateless HMAC token,
// sets the cookie grant (the token itself — already signed, same expiry),
// redirects to the localized investor library.
// Invalid/expired/missing tokens redirect to the investors page and NEVER
// set a cookie — fail-closed by construction.

export const prerender = false;

import { verifyAccessToken, resolveInvestorsHmacSecret } from '../../../lib/investors/token';

const COOKIE_NAME = 'pb_inv';
const COOKIE_MAX_AGE = 72 * 3600;
const MAIL_LANGS: readonly string[] = ['en', 'it', 'de', 'es', 'pt', 'fr'];

function redirect(location: string): Response {
  return new Response(null, {
    status: 302,
    headers: { Location: location },
  });
}

/** Best-effort lang extraction from an UNVERIFIED token — used only to pick
 *  the redirect language, never to grant anything. Lang is not security-
 *  relevant; worst case the investor lands on the wrong-language page. */
function langHint(token: string): string {
  try {
    const [payloadB64] = token.split('.');
    const json = JSON.parse(new TextDecoder().decode(
      Uint8Array.from(atob(payloadB64.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)),
    ));
    return typeof json?.l === 'string' && MAIL_LANGS.includes(json.l) ? json.l : 'en';
  } catch {
    return 'en';
  }
}

export async function GET({ request }: { request: Request }): Promise<Response> {
  const url = new URL(request.url);
  const token = url.searchParams.get('token') ?? '';

  let hmacSecret: string | undefined;
  try {
    const { env } = await import('cloudflare:workers');
    hmacSecret = resolveInvestorsHmacSecret(env.INVESTORS_HMAC_SECRET, import.meta.env.DEV);
  } catch {
    hmacSecret = resolveInvestorsHmacSecret(undefined, import.meta.env.DEV);
  }
  if (!hmacSecret) {
    console.error('investors verify: INVESTORS_HMAC_SECRET missing');
    return redirect('/en/investors/');
  }

  const result = await verifyAccessToken(token, hmacSecret);
  if (!result.valid) {
    return redirect(`/${langHint(token)}/investors/`);
  }

  const lang = result.lang && MAIL_LANGS.includes(result.lang) ? result.lang : 'en';
  const res = redirect(`/${lang}/investors/library`);
  // The cookie IS the token — already HMAC-signed, same expiry. Stateless end
  // to end: nothing server-side to store, expire or revoke-list.
  res.headers.append(
    'Set-Cookie',
    `${COOKIE_NAME}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${COOKIE_MAX_AGE}`,
  );
  return res;
}

export function ALL(): Response {
  return new Response(JSON.stringify({ error: 'method_not_allowed' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json' },
  });
}
