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
import { signAccessToken } from '../src/lib/investors/token';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';
const SECRET = process.env.INVESTORS_HMAC_SECRET || 'local-dev-only-hmac-secret-not-for-production-use-32bytes';
const NOW = Math.floor(Date.now() / 1000);

async function get(path: string, cookie?: string): Promise<{ status: number; headers: Headers; location: string | null }> {
  const res = await fetch(`${BASE}${path}`, {
    redirect: 'manual',
    headers: cookie ? { cookie } : {},
  });
  return { status: res.status, headers: res.headers, location: res.headers.get('location') };
}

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
