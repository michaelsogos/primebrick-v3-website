/**
 * Dev-secret resolution — hermeticity contract for every external secret the
 * investors flow consumes (bugfix-website-verification-chain.md Part I-ter).
 *
 * `.dev.vars` is gitignored — machine-local by design — so behavior must never
 * depend on it existing. In dev (the astro dev server — local or the ephemeral
 * CI harness) absence falls back to documented public dummies; in production
 * absence must surface as misconfiguration, never silently pass.
 *
 * Both constants are public BY DESIGN: the turnstile value is the official
 * Cloudflare always-pass test secret published in Cloudflare's own docs; the
 * brevo value is a deliberately invalid key — sends fail fast and honestly
 * (email_send_failed), which is exactly what the end-user contract accepts
 * in dev. Neither can ever authenticate anything real.
 */

/** Cloudflare's official always-pass turnstile test secret — public, documented. */
export const LOCAL_DEV_TURNSTILE_TEST_SECRET = '1x0000000000000000000000000000000AA';

/** Deliberately invalid brevo key for dev — real sends fail fast and honestly. */
export const LOCAL_DEV_BREVO_DUMMY_KEY = 'dev-dummy-brevo-key-not-for-production-use';

/** One resolution shape for every external secret: a real env value always
 *  wins (production and real overrides); in dev, absence falls back to the
 *  documented fallback; in production absence yields the fallback never —
 *  callers receive undefined and fail closed. */
export function resolveDevSecret(envValue: unknown, isDev: boolean, devFallback: string): string | undefined {
  if (typeof envValue === 'string' && envValue.length > 0) return envValue;
  return isDev ? devFallback : undefined;
}
