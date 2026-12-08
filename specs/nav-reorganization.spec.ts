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
