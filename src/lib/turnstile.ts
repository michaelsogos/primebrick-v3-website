// Public Turnstile sitekey — public BY DESIGN: it is visible in the page
// source of every page that renders the widget, it is not a secret (the
// secret half lives in the worker's TURNSTILE_SECRET_KEY). Committing it here
// makes every build correct regardless of environment — the 3.15.0 regression
// (dead forms in production) happened because the key only existed as a
// build-time env var that manual builds could silently miss.
// The env var still wins when present, so CI/test overrides keep working.

export const TURNSTILE_SITEKEY = ''; // PENDING: real production key — user pastes it from CF dashboard → Turnstile; empty until then (spec stays honestly RED)

export function resolveTurnstileSitekey(envValue: string | undefined): string {
  return envValue && envValue.trim().length > 0 ? envValue : TURNSTILE_SITEKEY;
}
