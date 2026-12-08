// W10 — end-user contract for the top navigation reorganization:
// Investors becomes a first-class primary entry with the canonical sky→indigo
// accent; thank-you and license leave the bar (footer material); the utility
// zone is exactly docs + GitHub + language (3 items).

import { describe, it, expect } from 'vitest';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

async function navHtml(lang = 'en'): Promise<string> {
  const res = await fetch(`${BASE}/${lang}/`);
  expect(res.status).toBe(200);
  return res.text();
}

async function siteNavHtml(lang = 'en'): Promise<string> {
  const html = await navHtml(lang);
  const navMatch = html.match(/<nav[\s\S]*?<\/nav>/i);
  expect(navMatch).toBeTruthy();
  return navMatch![0];
}

describe('W10 — nav reorganization', () => {
  it('Investors is a primary nav link in all six languages', async () => {
    const labels: Record<string, string> = {
      en: 'Investors',
      it: 'Investitori',
      de: 'Investoren',
      es: 'Inversores',
      pt: 'Investidores',
      fr: 'Investisseurs',
    };
    for (const [lang, label] of Object.entries(labels)) {
      const nav = await siteNavHtml(lang);
      expect(nav).toMatch(new RegExp(`<a[^>]*href="/${lang}/investors/"[^>]*>`, 'i'));
      expect(nav).toContain(label);
    }
  });

  it('thank-you and license are NOT nav links anymore', async () => {
    const nav = await siteNavHtml();
    expect(nav).not.toContain('/en/thank-you/');
    expect(nav.toLowerCase()).not.toContain('mit license');
  });

  it('the footer carries thank-you, license, and docs', async () => {
    const html = await navHtml();
    const footerMatch = html.match(/<footer[\s\S]*?<\/footer>/i);
    expect(footerMatch).toBeTruthy();
    const footer = footerMatch![0];
    expect(footer).toContain('/en/thank-you/');
    expect(footer).toContain('https://opensource.org/license/MIT');
    expect(footer).toContain('https://docs.primebrick.dev');
  });

  it('the Investors nav entry carries the canonical sky→indigo accent', async () => {
    const src = await import('node:fs').then((fs) => fs.readFileSync('src/components/astro/Nav.astro', 'utf8'));
    expect(src).toContain('investors');
    expect(src).toMatch(/#38bdf8|sky-400|from-sky/);
    expect(src).toMatch(/#818cf8|indigo-400|to-indigo/);
  });
});

// W10 review refinement (2026-12-08 user visual review):
// - Home in the top nav must NOT be highlighted — it was never requested;
//   standard text treatment even on the homepage itself
// - the Docs utility link carries its icon again (inline svg inside the anchor)
// - the footer is a real sitemap: Investors + use-cases hub + Company/Resources
//   columns join the surface
describe('W10 review refinement — nav home/docs', () => {
  it('the Home nav link is standard text even on the homepage (no active highlight)', async () => {
    const nav = await siteNavHtml('en');
    const homeLink = nav.match(/<a([^>]*?)href="\/en\/"([^>]*?)>\s*Home\s*<\/a>/i);
    expect(homeLink).toBeTruthy();
    const tag = homeLink![0];
    const classAttr = tag.match(/class="([^"]*)"/i);
    expect(classAttr).toBeTruthy();
    const tokens = classAttr![1].split(/\s+/);
    expect(tokens).toContain('text-slate-300');
    expect(tokens).not.toContain('text-sky-400');
  });

  it('the Docs nav utility link carries an inline icon', async () => {
    const nav = await siteNavHtml('en');
    const docsLink = nav.match(/<a[^>]*href="https:\/\/docs\.primebrick\.dev"[^>]*>[\s\S]*?<\/a>/i);
    expect(docsLink).toBeTruthy();
    expect(docsLink![0]).toContain('<svg');
  });
});

describe('W10 review refinement — footer sitemap', () => {
  it('the footer links Investors in all six languages', async () => {
    for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr']) {
      const html = await navHtml(lang);
      const footerMatch = html.match(/<footer[\s\S]*?<\/footer>/i);
      expect(footerMatch).toBeTruthy();
      expect(footerMatch![0]).toMatch(new RegExp(`href="/${lang}/investors/"`));
    }
  });

  it('the footer links the use-cases hub, not only the personas', async () => {
    const html = await navHtml('en');
    const footer = html.match(/<footer[\s\S]*?<\/footer>/i)![0];
    expect(footer).toMatch(/href="\/en\/use-cases\/"/);
  });

  it('the footer sitemap carries Company and Resources columns (en + it spot check)', async () => {
    const expectations: Record<string, { company: string; resources: string }> = {
      en: { company: 'Company', resources: 'Resources' },
      it: { company: 'Azienda', resources: 'Risorse' },
    };
    for (const [lang, labels] of Object.entries(expectations)) {
      const html = await navHtml(lang);
      const footer = html.match(/<footer[\s\S]*?<\/footer>/i)![0];
      expect(footer).toContain(labels.company);
      expect(footer).toContain(labels.resources);
    }
  });

  it('the Resources column links carry inline icons (docs, github, license)', async () => {
    const html = await navHtml('en');
    const footer = html.match(/<footer[\s\S]*?<\/footer>/i)![0];
    for (const href of ['https://docs.primebrick.dev', 'github.com/michaelsogos', 'opensource.org/license/MIT']) {
      const link = footer.match(new RegExp(`<a[^>]*href="[^"]*${href.replace(/[/.]/g, '\\$&')}[^"]*"[^>]*>[\\s\\S]*?<\\/a>`, 'i'));
      expect(link, `missing footer link for ${href}`).toBeTruthy();
      expect(link![0], `footer link ${href} has no inline icon`).toContain('<svg');
    }
  });

  it('the Thank You footer link carries the heart icon', async () => {
    const html = await navHtml('en');
    const footer = html.match(/<footer[\s\S]*?<\/footer>/i)![0];
    const link = footer.match(/<a[^>]*href="\/en\/thank-you\/"[^>]*>[\s\S]*?<\/a>/i);
    expect(link).toBeTruthy();
    expect(link![0]).toContain('<svg');
  });
});
