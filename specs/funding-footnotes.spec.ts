// End-user contract, R1 preview (user directive 2026-12-09):
// funding-math numbers carry footnotes linking authoritative sources;
// competitor vendors are never NAMED in visible text — the citation is
// anonymized ("leading vendors' public pricing pages, accessed yyyy-mm")
// while the link carries the source. Non-competitors (OpenAI, Glassdoor,
// Hetzner) may be named. OpenAI cost is framed as a usage assumption.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const page = readFileSync(
  join(__dirname, '../src/pages/[lang]/use-cases/visionary-entrepreneur.astro'),
  'utf8',
);

describe('funding math footnotes — R1 preview contract', () => {
  it('links authoritative sources for the four citable numbers', () => {
    expect(page).toMatch(/https?:\/\/(www\.)?retool\.com\/pricing/);
    expect(page).toMatch(/https?:\/\/(www\.)?auth0\.com\/pricing/);
    expect(page).toMatch(/https?:\/\/(developers\.openai\.com|openai\.com)\/[^"'\s]*pricing/);
    expect(page).toMatch(/https?:\/\/(www\.)?glassdoor\.com\//);
  });

  it('never names competitor vendors in visible text — anonymized citation', () => {
    // strip tags and link hrefs, then scan what the reader actually sees
    const visible = page
      .replace(/href="[^"]*"/g, '')
      .replace(/<[^>]+>/g, ' ')
      .toLowerCase();
    expect(visible).not.toMatch(/\bretool\b/);
    expect(visible).not.toMatch(/\bauth0\b/);
    // the anonymized phrasing must be present instead
    expect(visible).toMatch(/pricing pages/);
    expect(visible).toMatch(/accessed|as of/);
  });

  it('OpenAI figure is framed as a usage assumption, not a fact', () => {
    const lower = page.toLowerCase();
    expect(lower).toMatch(/assumption|typical workload|estimate/);
  });

  it('time-to-market figures are marked as estimates', () => {
    const lower = page.toLowerCase();
    expect(lower).toMatch(/time to market[\s\S]{0,200}(estimate|our estimate)/);
  });
});
