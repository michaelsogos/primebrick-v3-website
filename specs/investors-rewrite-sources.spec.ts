/**
 * R2 — Investors Rewrite Tax sources end-user contract (live HTTP, dev server).
 *
 * The investors page must expose the methodology behind the €20k → €100k → €120k
 * Rewrite Tax example as a localized FAQ-style source accordion. These are
 * end-user assertions against the rendered HTML, not implementation probes.
 *
 * Requires the dev server on http://localhost:4321 (override with BASE_URL).
 */
import { describe, test, expect } from 'vitest';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

async function getHtml(path: string): Promise<{ status: number; html: string }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, html: await res.text() };
}

const localizedHeadings: Array<[string, RegExp]> = [
  ['en', /Sources\s+(?:&|&amp;)\s+methodology/i],
  ['it', /Fonti\s+e\s+metodologia/i],
  ['de', /Quellen\s+(?:&|&amp;)\s+Methodik/i],
  ['es', /Fuentes\s+y\s+metodolog/i],
  ['pt', /Fontes\s+e\s+metodologia/i],
  ['fr', /Sources\s+et\s+m.thodologie/i],
];

describe('investors rewrite-tax sources — localized FAQ accordion ×6', () => {
  for (const [lang, heading] of localizedHeadings) {
    test(`/${lang}/investors/ exposes localized sources accordion`, async () => {
      const { status, html } = await getHtml(`/${lang}/investors/`);
      expect(status).toBe(200);
      expect(html).toMatch(heading);

      const details = html.match(/<details\b/g) || [];
      const summaries = html.match(/<summary\b/g) || [];
      expect(details.length).toBeGreaterThanOrEqual(4);
      expect(summaries.length).toBeGreaterThanOrEqual(4);

      // the same source corpus is available in every language
      expect(html).toContain('clutch.co/directory/mobile-application-developers/pricing');
      expect(html).toContain('research.chalmers.se/en/publication/507561');
      expect(html).toContain('link.springer.com/10.1007/978-3-030-91452-3_18');
      expect(html).toContain('ora.ox.ac.uk/objects/uuid:a6ea9269-366c-4c7a-8b05-782f5fa3b0d2');
      expect(html).toContain('stripe.com/files/reports/the-developer-coefficient.pdf');
      expect(html).toContain('sonarsource.com/resources/developer-survey-report-2026');
    });
  }

  test('the rewrite-tax figures remain visible beside their methodology', async () => {
    const { status, html } = await getHtml('/en/investors/');
    expect(status).toBe(200);
    expect(html).toMatch(/rewrite tax/i);
    expect(html).toContain('€20k');
    expect(html).toContain('€100k');
    expect(html).toContain('€120k');
  });

  test('the accordion matches the established site FAQ anatomy exactly', async () => {
    const { html } = await getHtml('/en/investors/');
    expect(html).toMatch(/<details class="group rounded-xl border border-slate-800\/50 bg-slate-900\/30 p-5 backdrop-blur-sm"/);
    expect(html).toMatch(/<summary class="cursor-pointer list-none text-sm font-semibold text-white"/);
    expect(html).toContain('float-right text-slate-500 group-open:rotate-180 transition-transform');
    expect(html).toMatch(/<p class="mt-3 text-sm text-slate-400"/);
  });

  test('source links are real external links opened safely', async () => {
    const { html } = await getHtml('/en/investors/');
    const externalLinks = html.match(/<a\b[^>]*target="_blank"[^>]*rel="noopener"[^>]*>/g) || [];
    expect(externalLinks.length).toBeGreaterThanOrEqual(6);
  });

  test('methodology is honest: high-side scenario, not statistical law', async () => {
    const { html } = await getHtml('/en/investors/');
    const text = html.replace(/<[^>]+>/g, ' ');
    expect(text).toMatch(/high-side scenario/i);
    expect(text).toMatch(/not a statistical average|not a universal law/i);
  });

  test('no competitor sourcing is introduced', async () => {
    const { html } = await getHtml('/en/investors/');
    expect(html).not.toMatch(/retool\.com/i);
    expect(html).not.toMatch(/auth0\.com/i);
    expect(html).not.toMatch(/outsystems\.com/i);
  });
});
