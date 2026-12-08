// Hero strike+platform device — end-user contract (user directive 2026-12-08,
// variant B ratified, German solved with the minimal-double-strike):
// the hero headline corrects itself in front of the reader — the word for
// "framework" is struck and the word for "platform" replaces it, in the
// canonical sky→indigo gradient. Grammar stays correct BOTH before and after
// the correction in every language: gendered articles and adjectives that
// must change are part of the struck/replaced tokens.
// Accessibility: struck tokens are aria-hidden — screen readers hear the
// corrected sentence.

import { describe, it, expect } from 'vitest';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

async function homeHtml(lang: string): Promise<string> {
  const res = await fetch(`${BASE}/${lang}/`);
  expect(res.status).toBe(200);
  return res.text();
}

// Extract the hero h1 region — the strike device lives inside it.
function heroRegion(html: string): string {
  const match = html.match(/<h1[\s\S]*?<\/h1>/i);
  expect(match).toBeTruthy();
  return match![0];
}

function dels(hero: string): string[] {
  return [...hero.matchAll(/<del[^>]*>([\s\S]*?)<\/del>/gi)].map((m) => m[1].trim());
}

function inss(hero: string): string[] {
  return [...hero.matchAll(/<ins[^>]*>([\s\S]*?)<\/ins>/gi)].map((m) => m[1].trim());
}

const expectations: Record<string, { struck: string[]; replacement: string[] }> = {
  en: { struck: ['framework'], replacement: ['platform'] },
  it: { struck: ['Il framework', 'opinionato'], replacement: ['La piattaforma', 'opinionata'] },
  de: { struck: ['Das', 'Framework'], replacement: ['Die', 'Plattform'] },
  es: { struck: ['El framework'], replacement: ['La plataforma'] },
  pt: { struck: ['O framework'], replacement: ['A plataforma'] },
  fr: { struck: ['Le framework'], replacement: ['La plateforme'] },
};

describe('hero strike+platform device — variant B, all six languages', () => {
  for (const [lang, exp] of Object.entries(expectations)) {
    it(`${lang}: struck tokens and replacements are present in the hero`, async () => {
      const hero = heroRegion(await homeHtml(lang));
      const struck = dels(hero);
      const inserted = inss(hero);
      for (const token of exp.struck) {
        expect(struck, `${lang}: missing struck token "${token}" — got ${JSON.stringify(struck)}`).toContain(token);
      }
      for (const token of exp.replacement) {
        expect(inserted, `${lang}: missing replacement "${token}" — got ${JSON.stringify(inserted)}`).toContain(token);
      }
    });
  }

  it('struck tokens are aria-hidden so screen readers hear the corrected sentence', async () => {
    const hero = heroRegion(await homeHtml('en'));
    const delTags = [...hero.matchAll(/<del[^>]*>/gi)].map((m) => m[0]);
    expect(delTags.length).toBeGreaterThan(0);
    for (const tag of delTags) {
      expect(tag).toContain('aria-hidden');
    }
  });

  it('struck tokens render with line-through styling', async () => {
    const hero = heroRegion(await homeHtml('en'));
    const delTags = [...hero.matchAll(/<del[^>]*>/gi)].map((m) => m[0]);
    for (const tag of delTags) {
      expect(tag).toMatch(/line-through/);
    }
  });

  it('the replacement carries the canonical sky→indigo accent', async () => {
    const hero = heroRegion(await homeHtml('en'));
    const insTags = [...hero.matchAll(/<ins[^>]*>/gi)].map((m) => m[0]);
    expect(insTags.length).toBeGreaterThan(0);
    for (const tag of insTags) {
      expect(tag).toMatch(/sky-4|#38bdf8/);
      expect(tag).toMatch(/indigo-4|#818cf8/);
    }
  });
});
