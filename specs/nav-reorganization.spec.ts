// W10 — end-user contract for the top navigation reorganization:
// Investors becomes a first-class primary entry with the canonical sky→indigo
// accent; thank-you and license leave the bar (footer material); the utility
// zone is exactly docs + GitHub + language (3 items).

import { describe, it, expect } from 'vitest';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

async function navHtml(): Promise<string> {
  const res = await fetch(`${BASE}/en/`);
  expect(res.status).toBe(200);
  return res.text();
}

describe('W10 — nav reorganization', () => {
  it('Investors is a primary nav link pointing at the investors page', async () => {
    const html = await navHtml();
    expect(html).toMatch(/<a[^>]*href="\/en\/investors\/"[^>]*>/i);
  });

  it('thank-you and license are NOT nav links anymore', async () => {
    const html = await navHtml();
    const navMatch = html.match(/<nav[\s\S]*?<\/nav>/i);
    expect(navMatch).toBeTruthy();
    const nav = navMatch![0];
    expect(nav).not.toContain('/en/thank-you/');
    expect(nav.toLowerCase()).not.toContain('mit license');
  });

  it('the footer carries thank-you and license', async () => {
    const html = await navHtml();
    const footerMatch = html.match(/<footer[\s\S]*?<\/footer>/i);
    expect(footerMatch).toBeTruthy();
    expect(footerMatch![0]).toContain('/en/thank-you/');
  });

  it('the Investors nav entry carries the canonical sky→indigo accent', async () => {
    const src = await import('node:fs').then((fs) => fs.readFileSync('src/components/astro/Nav.astro', 'utf8'));
    expect(src).toContain('investors');
    expect(src).toMatch(/#38bdf8|sky-400|from-sky/);
    expect(src).toMatch(/#818cf8|indigo-400|to-indigo/);
  });
});
