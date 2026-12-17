/**
 * W3 live spec — magic-link verification + the gated investor library.
 *
 * End-user meaning: clicking the email link lands on the library with a
 * cookie grant; visiting the library without the grant bounces back to
 * the access form; a tampered or expired link grants nothing. This is the
 * confidential-materials gate — the whole point of the feature.
 *
 * Token signing uses the LOCAL dev secret fallback (the same documented
 * dummy in .dev.vars — never a production value) or env override.
 * Requires dev server on BASE_URL.
 */
import { describe, test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { signAccessToken, LOCAL_DEV_INVESTORS_HMAC_SECRET } from '../src/lib/investors/token';
import { resolveBase } from './support/base-url.mjs';

const BASE = resolveBase();
const SECRET = process.env.INVESTORS_HMAC_SECRET || LOCAL_DEV_INVESTORS_HMAC_SECRET;
const NOW = Math.floor(Date.now() / 1000);

async function get(path: string, cookie?: string): Promise<{ status: number; headers: Headers; location: string | null }> {
  const res = await fetch(`${BASE}${path}`, {
    redirect: 'manual',
    headers: cookie ? { cookie } : {},
  });
  return { status: res.status, headers: res.headers, location: res.headers.get('location') };
}

describe('secret resolution is hermetic — never dependent on machine-local files (Part I-ter)', () => {
  // The 3.16.3 CI verdict: .dev.vars is gitignored — machine-local by design —
  // so CI never had the secret and every grant flow fail-closed. The dev dummy
  // must be CONSTRUCTION (compile-time, dev-only), not environment.
  test('the token module exports one resolver with the dev-only fallback matrix', async () => {
    const tokenModule = await import('../src/lib/investors/token');
    expect(typeof (tokenModule as Record<string, unknown>).resolveInvestorsHmacSecret, 'resolveInvestorsHmacSecret must exist — one resolver for every endpoint').toBe('function');
    const resolve = (tokenModule as unknown as { resolveInvestorsHmacSecret: (v: unknown, dev: boolean) => string | undefined }).resolveInvestorsHmacSecret;
    const dummy = (tokenModule as unknown as { LOCAL_DEV_INVESTORS_HMAC_SECRET: string }).LOCAL_DEV_INVESTORS_HMAC_SECRET;
    expect(typeof dummy, 'LOCAL_DEV_INVESTORS_HMAC_SECRET must be exported — the spec and the server share one source').toBe('string');
    // the matrix — the exact logic whose absence failed CI:
    expect(resolve(undefined, true), 'dev server without env secret → the documented dummy (the CI condition)').toBe(dummy);
    expect(resolve('', true), 'dev server with empty env secret → the documented dummy').toBe(dummy);
    expect(resolve(undefined, false), 'production without env secret → undefined, fail-closed unchanged').toBeUndefined();
    expect(resolve('real-production-secret', true), 'a real env secret always wins — even in dev').toBe('real-production-secret');
    expect(resolve('real-production-secret', false), 'a real env secret wins in production').toBe('real-production-secret');
  });

  test('zero endpoint files read the secret directly — resolution is centralized', () => {
    const sites = [
      'src/pages/api/investors/verify.ts',
      'src/pages/api/investors/access-request.ts',
      'src/pages/api/investors/download/[key].ts',
      'src/pages/[lang]/investors/library.astro',
    ];
    for (const site of sites) {
      const src = readFileSync(site, 'utf8');
      expect(src, `${site} must resolve through the single resolver — direct env reads are the non-hermetic defect`).toMatch(/resolveInvestorsHmacSecret/);
    }
    // and the spec itself must sign with the module constant, never a private literal:
    // escape-exact construction — the probe never exists contiguously in this file
    const probe = ['local', '-dev', '-only', '-hmac', '-secret'].join('');
    const own = readFileSync('specs/investors-verify-library.spec.ts', 'utf8');
    expect(own, 'the spec must import the module constant — a private literal copy can drift').not.toContain(probe);
  });

  test('turnstile and brevo secrets resolve hermetically in dev too — the next CI wave, same class', async () => {
    // access-request gates on THREE secrets; hmac alone is not enough — in CI
    // turnstile+brevo absence yields server_misconfigured where the end-user
    // contract expects the honest email_send_failed. Same machine-local-file
    // defect class, same resolver shape.
    const mod = await import('../src/lib/investors/secrets');
    const m = mod as unknown as {
      resolveDevSecret: (envValue: unknown, isDev: boolean, devFallback: string) => string;
      LOCAL_DEV_TURNSTILE_TEST_SECRET: string;
      LOCAL_DEV_BREVO_DUMMY_KEY: string;
    };
    expect(typeof m.resolveDevSecret, 'one generic dev-secret resolver must exist').toBe('function');
    expect(typeof m.LOCAL_DEV_TURNSTILE_TEST_SECRET, 'the official Cloudflare always-pass test secret constant must exist').toBe('string');
    expect(typeof m.LOCAL_DEV_BREVO_DUMMY_KEY, 'the documented brevo dummy constant must exist').toBe('string');
    expect(m.resolveDevSecret(undefined, true, m.LOCAL_DEV_TURNSTILE_TEST_SECRET)).toBe(m.LOCAL_DEV_TURNSTILE_TEST_SECRET);
    expect(m.resolveDevSecret('real', false, m.LOCAL_DEV_TURNSTILE_TEST_SECRET)).toBe('real');
    const src = readFileSync('src/pages/api/investors/access-request.ts', 'utf8');
    expect(src, 'access-request must resolve turnstile and brevo through the dev resolver').toMatch(/resolveDevSecret/);
  });

  test('the harness seeds format-valid investor documents into the emulated bucket when absent', async () => {
    // R2 objects are confidential — never committed — so a fresh CI emulation
    // is empty and every granted-download contract fails. The contract under
    // test is FORMAT (magic bytes, disposition, mime, cache posture), never
    // the confidential content: the harness seeds format-valid placeholders,
    // check-before-put — existing real objects are never overwritten.
    const { seedInvestorDocs } = await import('./support/seed-investor-docs.mjs');
    expect(typeof seedInvestorDocs, 'specs/support/seed-investor-docs.mjs must export the seeding machinery').toBe('function');
    const harness = readFileSync('specs/support/server-setup.mjs', 'utf8');
    expect(harness, 'the harness must invoke seeding — ephemeral CI boot is the exact fresh-machine world').toMatch(/seedInvestorDocs/);
  });

  test('seeding produces format-valid objects in an isolated bucket — the behavioral proof', async () => {
    const { seedInvestorDocs } = await import('./support/seed-investor-docs.mjs');
    const { mkdtempSync } = await import('node:fs');
    const { tmpdir } = await import('node:os');
    const { join } = await import('node:path');
    const isolated = mkdtempSync(join(tmpdir(), 'seed-proof-'));
    const result = await seedInvestorDocs(isolated);
    expect(result.seeded.length, 'at least the catalog keys + the zip bundle seed into an empty bucket').toBeGreaterThanOrEqual(2);
    // format validity of what was written — read back through the same binding
    expect(result.samplePdfHead, 'seeded PDF carries the magic header').toBe('%PDF');
    expect(result.samplePdfSize, 'seeded PDF exceeds the size contract floor').toBeGreaterThan(1000);
    expect(result.sampleZipHead, 'seeded zip carries the magic header').toBe('PK');
  });
});

describe('GET /api/investors/verify — the magic link', () => {
  test('valid token → redirect to the localized library + HttpOnly SameSite=Lax cookie', async () => {
    const token = await signAccessToken('investor@acme-corp.com', SECRET, 3600, NOW, 'en');
    const { status, headers, location } = await get(`/api/investors/verify?token=${encodeURIComponent(token)}`);
    expect([301, 302, 303, 307, 308]).toContain(status);
    expect(location).toMatch(/^\/en\/investors\/library\/?$/);
    const cookie = headers.get('set-cookie') ?? '';
    expect(cookie).toContain('pb_inv=');
    expect(cookie).toMatch(/httponly/i);
    expect(cookie).toMatch(/samesite=lax/i);
    expect(cookie).toMatch(/max-age=\d+/i);
  });

  test('language rides along: token signed with it redirects to /it/investors/library', async () => {
    const token = await signAccessToken('investor@acme-corp.com', SECRET, 3600, NOW, 'it');
    const { location } = await get(`/api/investors/verify?token=${encodeURIComponent(token)}`);
    expect(location).toMatch(/^\/it\/investors\/library\/?$/);
  });

  test('missing token → redirect to investors page, NO cookie set', async () => {
    const { status, headers, location } = await get('/api/investors/verify');
    expect([301, 302, 303, 307, 308]).toContain(status);
    expect(location).toMatch(/investors/);
    expect(location).not.toMatch(/library/);
    expect(headers.get('set-cookie')).toBeNull();
  });

  test('tampered token → redirect away, NO cookie', async () => {
    const token = await signAccessToken('investor@acme-corp.com', SECRET, 3600, NOW);
    const tampered = token.slice(0, -2) + (token.endsWith('AA') ? 'BB' : 'AA');
    const { headers, location } = await get(`/api/investors/verify?token=${encodeURIComponent(tampered)}`);
    expect(location).not.toMatch(/library/);
    expect(headers.get('set-cookie')).toBeNull();
  });

  test('expired token → redirect away, NO cookie', async () => {
    const expired = await signAccessToken('investor@acme-corp.com', SECRET, 60, NOW - 120);
    const { headers, location } = await get(`/api/investors/verify?token=${encodeURIComponent(expired)}`);
    expect(location).not.toMatch(/library/);
    expect(headers.get('set-cookie')).toBeNull();
  });
});

describe('/[lang]/investors/library — the confidential gate', () => {
  test('without cookie → redirected back to the investors access page', async () => {
    const { status, location } = await get('/en/investors/library');
    expect([301, 302, 303, 307, 308]).toContain(status);
    expect(location).toMatch(/^\/en\/investors\/?/);
  });

  test('with invalid cookie → redirected back', async () => {
    const { status, location } = await get('/en/investors/library', 'pb_inv=forged-garbage');
    expect([301, 302, 303, 307, 308]).toContain(status);
    expect(location).toMatch(/^\/en\/investors\/?/);
  });

  test('with valid grant cookie → 200 and the catalog renders', async () => {
    const token = await signAccessToken('investor@acme-corp.com', SECRET, 3600, NOW);
    const res = await fetch(`${BASE}/en/investors/library`, { headers: { cookie: `pb_inv=${token}` } });
    expect(res.status).toBe(200);
    const html = await res.text();
    // the catalog shows the document pack — 8 entries, zip excluded
    expect(html).toContain('One-Pager');
    expect(html).toMatch(/download/i);
    expect(html).toMatch(/zip/i);
  });

  test('catalog entries link to the download endpoint with their keys', async () => {
    const token = await signAccessToken('investor@acme-corp.com', SECRET, 3600, NOW);
    const res = await fetch(`${BASE}/en/investors/library`, { headers: { cookie: `pb_inv=${token}` } });
    const html = await res.text();
    expect(html).toContain('/api/investors/download/');
    expect(html).toMatch(/one-pager/i);
  });
});
