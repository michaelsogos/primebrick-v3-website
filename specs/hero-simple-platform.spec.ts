// Hero simple-platform contract — user directive 2026-12-09: the strike device
// is dead ("inutilmente complicata"). The hero headline is one clean sentence
// per language: opinionated + gradient-accented "backoffice platform" + for/para,
// followed by the rotating phrases. No <del>, no <ins>, no framework mention.
// Also covers: top-nav order Home → Use Cases → Virtual Tour → Investors.

import { describe, it, expect } from 'vitest';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

async function homeHtml(lang: string): Promise<string> {
  const res = await fetch(`${BASE}/${lang}/`);
  expect(res.status).toBe(200);
  return res.text();
}

function heroRegion(html: string): string {
  const match = html.match(/<h1[\s\S]*?<\/h1>/i);
  expect(match, 'hero h1 missing').toBeTruthy();
  return match![0];
}

// Byte-exact sentence mandate per language (prefix before the rotating phrase).
const expectations: Record<string, { plain: string; accent: string }> = {
  en: { plain: 'The opinionated', accent: 'backoffice platform' },
  it: { plain: 'opinionata per', accent: 'piattaforma backoffice' },
  de: { plain: 'Die opinionated', accent: 'Backoffice-Plattform' },
  es: { plain: 'opinionated para', accent: 'plataforma backoffice' },
  pt: { plain: 'opinionated para', accent: 'plataforma backoffice' },
  fr: { plain: 'opinionated pour', accent: 'plateforme backoffice' },
};

describe('hero simple-platform — no strike device, one clean sentence ×6', () => {
  for (const [lang, exp] of Object.entries(expectations)) {
    it(`${lang}: zero del/ins, no framework word, clean sentence with gradient accent`, async () => {
      const hero = heroRegion(await homeHtml(lang));
      expect(hero.includes('<del'), `${lang}: strike device still present`).toBe(false);
      expect(hero.includes('<ins'), `${lang}: ins replacement still present`).toBe(false);
      expect(/framework/i.test(hero), `${lang}: framework word still in hero`).toBe(false);
      expect(hero).toContain(exp.plain);
      expect(hero).toContain(exp.accent);
      // the accent phrase renders inside the sky→indigo gradient span
      const gradient = hero.match(/<span class="bg-gradient-to-r from-sky-400 to-indigo-400 bg-clip-text text-transparent[^"]*">([^<]+)<\/span>/);
      expect(gradient, `${lang}: gradient accent span missing`).toBeTruthy();
      expect(gradient![1]).toBe(exp.accent);
    });
  }

  it('en: rotating phrases still render (first phrase present)', async () => {
    const hero = heroRegion(await homeHtml('en'));
    expect(hero).toContain('serious builders, software architects, visionary CTOs');
  });
});

describe('top-nav order — use cases after home, virtual tour before investors', () => {
  it('en: home < use cases < virtual tour < investors inside the site nav', async () => {
    const html = await homeHtml('en');
    const nav = html.match(/<nav id="site-nav"[\s\S]*?<\/nav>/i);
    expect(nav, 'site nav missing').toBeTruthy();
    const markup = nav![0];
    const home = markup.indexOf('>Home<');
    const useCases = markup.indexOf('Use Cases');
    const virtualTour = markup.indexOf('Virtual Tour');
    const investors = markup.indexOf('Investors');
    for (const [name, pos] of Object.entries({ home, useCases, virtualTour, investors })) {
      expect(pos, `${name} label missing in nav`).toBeGreaterThan(-1);
    }
    expect(home).toBeLessThan(useCases);
    expect(useCases).toBeLessThan(virtualTour);
    expect(virtualTour).toBeLessThan(investors);
  });
});
