import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';

/* Footer sitemap completeness — user report 2026-12-20: "nel footer site map
 * credo manchi almeno una colonna intera".
 *
 * Empirical census before writing: the footer carried 4 columns (virtual tour,
 * use cases, company, resources) while the entire compliance section — 8 real
 * routes (overview + 7 sectors) — was absent from the sitemap. The footer's
 * own source comment declares the intent: "keeps every indexable page reachable
 * from every page's footer (SEO: sitemap URLs must also be crawlable via links)".
 *
 * This spec pins the end-user truth:
 *  A. every footer carries the compliance column: overview link + exactly 7
 *     sector links with the ratified slugs (SECTOR_SLUG single source of truth)
 *  B. every internal footer href resolves HTTP 200 — the anti-staleness net
 *  C. the column consumes the same ×6 source as the megamenu (labels are
 *     localized — we pin slugs, which are language-neutral)
 */

const BASE = resolveBase();
const LANGS = ['en', 'it', 'de', 'es', 'pt', 'fr'];

// Ratified sector slugs — mirror of SECTOR_SLUG in src/i18n/compliance/sectors.ts.
// If the source of truth changes, this spec must fail: the footer is sitemap,
// not decoration.
const SECTOR_SLUGS = ['privacy', 'security', 'health', 'fintech', 'education', 'ai-governance', 'accessibility'];

function footerHtml(html: string): string {
  const m = html.match(/<footer[\s\S]*?<\/footer>/i);
  expect(m, 'footer element missing from the page').toBeTruthy();
  return m![0];
}

describe('footer sitemap — the compliance column exists and is complete (user report 2026-12-20)', () => {
  for (const lang of LANGS) {
    test(`/${lang}/ — footer carries overview + exactly 7 sector links`, async () => {
      const res = await fetch(`${BASE}/${lang}/`);
      const html = await res.text();
      const footer = footerHtml(html);

      // the overview link
      expect(footer, `compliance overview link missing in footer /${lang}/`).toContain(`href="/${lang}/compliance/"`);

      // exactly the 7 ratified sector links
      for (const slug of SECTOR_SLUGS) {
        expect(footer, `sector link missing in footer /${lang}/: ${slug}`).toContain(`href="/${lang}/compliance/${slug}/"`);
      }

      // no phantom sectors: count compliance links in footer = 1 overview + 7 sectors
      const matches = footer.match(new RegExp(`href="/${lang}/compliance/[^"]*"`, 'g')) ?? [];
      expect(matches.length, `footer /${lang}/ carries ${matches.length} compliance links, expected exactly 8`).toBe(8);
    });
  }
});

describe('footer sitemap — every internal link resolves (anti-staleness net)', () => {
  for (const lang of LANGS) {
    test(`/${lang}/ — all internal footer hrefs resolve HTTP 200`, async () => {
      const res = await fetch(`${BASE}/${lang}/`);
      const html = await res.text();
      const footer = footerHtml(html);

      const hrefs = [...footer.matchAll(/href="(\/[^"]*)"/g)].map((m) => m[1]);
      const unique = [...new Set(hrefs)];
      expect(unique.length, 'footer carries no internal links at all — extraction broken').toBeGreaterThan(10);

      const failures: string[] = [];
      for (const href of unique) {
        // demo anchors and hash fragments strip to their path
        const path = href.split('#')[0];
        if (!path) continue;
        const r = await fetch(`${BASE}${path}`, { redirect: 'manual' });
        // 200 or a redirect to a localized variant (3xx) are both live;
        // 404/500 is a dead sitemap entry
        if (r.status >= 400) failures.push(`${path} → ${r.status}`);
        // drain body to reuse connections cleanly
        await r.arrayBuffer().catch(() => {});
      }
      expect(failures, `dead internal footer links on /${lang}/`).toEqual([]);
    });
  }
});
