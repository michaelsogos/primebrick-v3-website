/**
 * W4 live spec — the confidential download endpoint.
 *
 * End-user meaning: without the grant there are NO bytes — 403 flat; a
 * granted investor downloads real PDF documents; keys outside the catalog
 * manifest are 404 even with a valid grant (no arbitrary object reads).
 * The zip bundle downloads everything at once.
 *
 * Requires dev server on BASE_URL with locally-seeded emulated R2.
 */
import { describe, test, expect } from 'vitest';
import { signAccessToken } from '../src/lib/investors/token';
import { INVESTOR_CATALOG, BUNDLE_KEY } from '../src/lib/investors/catalog';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';
const SECRET = process.env.INVESTORS_HMAC_SECRET || 'local-dev-only-hmac-secret-not-for-production-use-32bytes';
const NOW = Math.floor(Date.now() / 1000);

async function cookieHeader(): Promise<string> {
  const token = await signAccessToken('investor@acme-corp.com', SECRET, 3600, NOW);
  return `pb_inv=${token}`;
}

describe('GET /api/investors/download/[key] — the confidential gate', () => {
  test('without cookie → 403, no bytes', async () => {
    const res = await fetch(`${BASE}/api/investors/download/${INVESTOR_CATALOG[0].key}`);
    expect(res.status).toBe(403);
    const body = await res.text();
    expect(body.length).toBeLessThan(500);
  });

  test('with forged cookie → 403', async () => {
    const res = await fetch(`${BASE}/api/investors/download/${INVESTOR_CATALOG[0].key}`, {
      headers: { cookie: 'pb_inv=forged-garbage' },
    });
    expect(res.status).toBe(403);
  });

  test('valid grant + key outside the manifest → 404 (no arbitrary object reads)', async () => {
    const res = await fetch(`${BASE}/api/investors/download/..%2Fsecret-key`, {
      headers: { cookie: await cookieHeader() },
    });
    expect(res.status).toBe(404);
  });

  test('valid grant + unknown flat key → 404', async () => {
    const res = await fetch(`${BASE}/api/investors/download/VC-AIC-internal.pdf`, {
      headers: { cookie: await cookieHeader() },
    });
    expect(res.status).toBe(404);
  });
});

describe('GET /api/investors/download/[key] — granted downloads', () => {
  test('every catalog document downloads as PDF bytes with attachment disposition', async () => {
    const cookie = await cookieHeader();
    for (const doc of INVESTOR_CATALOG) {
      const res = await fetch(`${BASE}/api/investors/download/${encodeURIComponent(doc.key)}`, {
        headers: { cookie },
      });
      expect(res.status, doc.key).toBe(200);
      expect(res.headers.get('content-type'), doc.key).toContain('application/pdf');
      const disposition = res.headers.get('content-disposition') ?? '';
      expect(disposition).toContain('attachment');
      expect(disposition).toContain(doc.key);
      const buf = new Uint8Array(await res.arrayBuffer());
      expect(buf.length, doc.key).toBeGreaterThan(1000);
      // PDF magic bytes %PDF
      expect(String.fromCharCode(...buf.slice(0, 4))).toBe('%PDF');
      // confidential caching posture
      const cache = res.headers.get('cache-control') ?? '';
      expect(cache).toMatch(/private|no-store/);
    }
  });

  test('the zip bundle downloads everything at once', async () => {
    const res = await fetch(`${BASE}/api/investors/download/${BUNDLE_KEY}`, {
      headers: { cookie: await cookieHeader() },
    });
    expect(res.status).toBe(200);
    const type = res.headers.get('content-type') ?? '';
    expect(type === 'application/zip' || type === 'application/octet-stream').toBe(true);
    const buf = new Uint8Array(await res.arrayBuffer());
    expect(buf.length).toBeGreaterThan(1000);
    // ZIP magic bytes PK
    expect(String.fromCharCode(...buf.slice(0, 2))).toBe('PK');
  });
});
