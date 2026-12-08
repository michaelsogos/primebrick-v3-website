// Production smoke spec — the W5 end-user contract on the REAL stack.
// Runs against https://www.primebrick.dev ONLY when explicitly enabled:
//   PROD_SMOKE=1 npx vitest run specs/investors-production.spec.ts
// Self-skips in the normal local suite so `npx vitest run` never hammers prod.
//
// What this proves mechanically (no secrets needed — by design of the gates):
//   - the investors funnel EXISTS in production (banner, pages ×2 langs)
//   - the access-request endpoint is deployed and rejects bad input/gmail
//     BEFORE any external service (biz-gate precedes turnstile/brevo)
//   - the library is cookie-gated, downloads are grant-gated, and the
//     manifest whitelist rejects arbitrary keys even before the grant check
// What it CANNOT prove (documented boundaries, covered by the collaborative
// prova del 9 with the user):
//   - real email round-trip (needs the user's inbox)
//   - authenticated download bytes (needs a real grant cookie)
//   - R2 object presence (no API credential with R2 scope exists locally —
//     verified empirically: MCP token 403, wrangler unauthenticated)

import { describe, it, expect } from 'vitest';

const PROD = process.env.PROD_BASE_URL ?? 'https://www.primebrick.dev';
const ENABLED = process.env.PROD_SMOKE === '1';

describe.skipIf(!ENABLED)('investors production smoke (W5)', () => {
  it('production homepage banner links to the investors page', async () => {
    const res = await fetch(`${PROD}/en/`);
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toContain('/en/investors/');
  });

  it('investors page is live in production with seed-round copy (en + it)', async () => {
    for (const lang of ['en', 'it']) {
      const res = await fetch(`${PROD}/${lang}/investors/`);
      expect(res.status).toBe(200);
      const html = await res.text();
      expect(html).toContain('500');
    }
  });

  it('access-request endpoint exists in production and validates input', async () => {
    const res = await fetch(`${PROD}/api/investors/access-request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    // 400 = deployed + validation gate working. 404 = NOT deployed.
    expect(res.status).toBe(400);
  });

  it('gmail is rejected as non-business in production before external services', async () => {
    const res = await fetch(`${PROD}/api/investors/access-request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: 'investor@gmail.com',
        name: 'Prod Smoke',
        lang: 'en',
        turnstile_token: 'irrelevant-biz-gate-fires-first',
      }),
    });
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBe('non_business_email');
  });

  it('library redirects away without the grant cookie', async () => {
    const res = await fetch(`${PROD}/en/investors/library`, { redirect: 'manual' });
    expect([301, 302, 303, 307, 308]).toContain(res.status);
    const location = res.headers.get('location') ?? '';
    expect(location).not.toContain('/library');
  });

  it('download without cookie returns 403 and zero bytes', async () => {
    const res = await fetch(`${PROD}/api/investors/download/PrimeBrick_OnePager-v8.pdf`, {
      redirect: 'manual',
    });
    expect(res.status).toBe(403);
    const body = await res.text();
    expect(body.length).toBeLessThan(200);
  });

  it('arbitrary keys outside the manifest return 404 even before grant check', async () => {
    const res = await fetch(`${PROD}/api/investors/download/secret-internal-plans.pdf`, {
      redirect: 'manual',
    });
    // 404 (whitelist first) — NOT 403: the whitelist fires before the grant.
    expect(res.status).toBe(404);
  });

  it('verify with a garbage token redirects without setting the grant cookie', async () => {
    const res = await fetch(`${PROD}/api/investors/verify?token=garbage.invalid.token`, {
      redirect: 'manual',
    });
    expect([301, 302, 303, 307, 308]).toContain(res.status);
    const setCookie = res.headers.get('set-cookie') ?? '';
    expect(setCookie).not.toContain('pb_inv=');
  });
});
