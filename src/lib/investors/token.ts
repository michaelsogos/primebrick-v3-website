/**
 * Stateless HMAC access token for the investors magic link.
 * Format: base64url(JSON payload).base64url(HMAC-SHA256 signature)
 * Payload: { e: email, x: expiry epoch seconds, v: 1 }
 *
 * Web Crypto only — runs in workerd (production) and node/vitest (specs)
 * unchanged. Stateless: nothing to store, nothing to brute-force beyond
 * the HMAC key itself.
 */

export interface AccessTokenPayload {
  e: string;
  x: number;
  v: 1;
  l?: string;
}

/**
 * The documented local-dev dummy secret — never a production value, public
 * by design (it is test scaffolding, not a credential). ONE source of truth:
 * endpoints resolve it through the resolver below in dev mode, specs import
 * it to sign — drift between the two sides is impossible by construction.
 * Hermeticity contract (bugfix-website-verification-chain.md Part I-ter):
 * `.dev.vars` is gitignored — machine-local — so behavior must never depend
 * on it existing. In production the env binding is mandatory and nothing
 * falls back.
 */
export const LOCAL_DEV_INVESTORS_HMAC_SECRET = 'local-dev-only-hmac-secret-not-for-production-use-32bytes';

/** Single resolution point for the investors HMAC secret:
 *  a real env value always wins (production and real overrides); in dev
 *  (the astro dev server — local or the ephemeral CI harness, never the
 *  production worker build) absence falls back to the documented dummy;
 *  in production absence yields undefined and the endpoints fail closed. */
export function resolveInvestorsHmacSecret(envValue: unknown, isDev: boolean): string | undefined {
  if (typeof envValue === 'string' && envValue.length > 0) return envValue;
  return isDev ? LOCAL_DEV_INVESTORS_HMAC_SECRET : undefined;
}

function b64urlEncode(bytes: Uint8Array): string {
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64urlDecode(s: string): Uint8Array {
  const b64 = s.replace(/-/g, '+').replace(/_/g, '/');
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return bytes;
}

async function hmacSha256(secret: string, message: string): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  );
  const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(message));
  return new Uint8Array(sig);
}

/** Constant-time equality for same-length inputs; length mismatch is false
 *  without leaking through exceptions (length itself is not secret). */
function constantTimeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

export async function signAccessToken(
  email: string,
  secret: string,
  ttlSeconds: number,
  nowSeconds?: number,
  lang?: string,
): Promise<string> {
  const now = nowSeconds ?? Math.floor(Date.now() / 1000);
  const payload: AccessTokenPayload = { e: email, x: now + ttlSeconds, v: 1, ...(lang ? { l: lang } : {}) };
  const payloadB64 = b64urlEncode(new TextEncoder().encode(JSON.stringify(payload)));
  const sig = await hmacSha256(secret, payloadB64);
  return `${payloadB64}.${b64urlEncode(sig)}`;
}

export type VerifyResult = { valid: true; email: string; lang?: string } | { valid: false };

export async function verifyAccessToken(
  token: string,
  secret: string,
  nowSeconds?: number,
): Promise<VerifyResult> {
  try {
    if (typeof token !== 'string') return { valid: false };
    const parts = token.split('.');
    if (parts.length !== 2 || !parts[0] || !parts[1]) return { valid: false };
    const [payloadB64, sigB64] = parts;
    if (!/^[A-Za-z0-9_-]+$/.test(payloadB64) || !/^[A-Za-z0-9_-]+$/.test(sigB64)) return { valid: false };

    const expected = await hmacSha256(secret, payloadB64);
    const actual = b64urlDecode(sigB64);
    if (!constantTimeEqual(expected, actual)) return { valid: false };

    const payload = JSON.parse(new TextDecoder().decode(b64urlDecode(payloadB64))) as AccessTokenPayload;
    if (!payload || payload.v !== 1 || typeof payload.e !== 'string' || typeof payload.x !== 'number') {
      return { valid: false };
    }

    const now = nowSeconds ?? Math.floor(Date.now() / 1000);
    if (now >= payload.x) return { valid: false };

    return { valid: true, email: payload.e, ...(typeof payload.l === 'string' ? { lang: payload.l } : {}) };
  } catch {
    return { valid: false };
  }
}
