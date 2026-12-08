/**
 * W1 — Investors page + banner end-user spec (live HTTP, dev server).
 *
 * Canonical location for persistent behavioral specs of the website repo.
 * These are END-USER specs: they assert what a visitor's browser receives
 * over HTTP from the running stack — never internal implementation details.
 *
 * Requires the dev server on http://localhost:4321 (override with BASE_URL).
 * Run: pnpm test
 */
import { describe, test, expect } from 'vitest';

// Env override must be a non-empty http(s) URL — observed in the wild:
// shells exporting BASE_URL="" produce "//en/..." fetch URLs that fail with
// ERR_INVALID_URL for reasons invisible in test output. Validate, don't trust.
const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

async function getHtml(path: string): Promise<{ status: number; html: string }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, html: await res.text() };
}

describe('banner — seed-round claim (copy A) on every language homepage', () => {
  const cases: Array<[string, string, RegExp]> = [
    ['/en/', '/en/investors/', /raising our seed round/i],
    ['/it/', '/it/investors/', /seed round/i],
    ['/de/', '/de/investors/', /seed[- ]runde|seed round/i],
    ['/es/', '/es/investors/', /ronda seed|seed round/i],
    ['/pt/', '/pt/investors/', /ronda seed|seed round/i],
    ['/fr/', '/fr/investors/', /levée seed|seed round/i],
  ];

  for (const [home, investorsPath, claim] of cases) {
    test(`${home} shows the seed-round banner linking to ${investorsPath}`, async () => {
      const { status, html } = await getHtml(home);
      expect(status).toBe(200);
      // the claim is visible in the top banner
      expect(html).toMatch(claim);
      // the banner links to the investors page of the same language
      expect(html).toContain(`href="${investorsPath}"`);
    });
  }

  test('the retired early-stage claim is gone from /en/', async () => {
    const { html } = await getHtml('/en/');
    expect(html).not.toMatch(/in early-stage/i);
  });
});

describe('/[lang]/investors — the investor page exists and renders the full copy deck', () => {
  test('/en/investors/ returns 200', async () => {
    const { status } = await getHtml('/en/investors/');
    expect(status).toBe(200);
  });

  test('hero carries the thesis — know-how becomes software assets', async () => {
    const { html } = await getHtml('/en/investors/');
    expect(html).toMatch(/know-how becomes software assets/i);
  });

  test('the problem section explains the rewrite tax with the €120k true cost', async () => {
    const { html } = await getHtml('/en/investors/');
    expect(html).toMatch(/rewrite tax/i);
    expect(html).toContain('€120k');
  });

  test('the economy section shows studio → marketplace → cloud', async () => {
    const { html } = await getHtml('/en/investors/');
    expect(html).toMatch(/studio/i);
    expect(html).toMatch(/marketplace/i);
    expect(html).toMatch(/cloud/i);
  });

  test('the round section states €500k seed with the allocation breakdown', async () => {
    const { html } = await getHtml('/en/investors/');
    expect(html).toContain('€500k');
    expect(html).toMatch(/40%/); // team allocation bar
  });

  test('the team-gap section carries the CEO/company-builder search', async () => {
    const { html } = await getHtml('/en/investors/');
    expect(html).toMatch(/builder of companies/i);
  });

  test('the access form is present with a business-email input', async () => {
    const { html } = await getHtml('/en/investors/');
    expect(html).toMatch(/<form[^>]*investor/i);
    expect(html).toMatch(/type="email"/);
  });

  test('a confidentiality note closes the page', async () => {
    const { html } = await getHtml('/en/investors/');
    expect(html).toMatch(/confidential/i);
  });

  test('localized pages exist — it/de/es/pt/fr all return 200', async () => {
    for (const lang of ['it', 'de', 'es', 'pt', 'fr']) {
      const { status, html } = await getHtml(`/${lang}/investors`);
      expect(status, `/${lang}/investors status`).toBe(200);
      expect(html.length).toBeGreaterThan(5000);
    }
  });

  test('italian page renders localized copy, not english fallback', async () => {
    const { html } = await getHtml('/it/investors/');
    expect(html).toMatch(/know-how|patrimonio|conoscenza/i);
    expect(html).toContain('€500k');
  });
});
