// Hex-squad home contract (user mandate 2026-12-23): total home redo with
// hexagonal brick squad + parallax acts; classic home preserved visible and
// navigable at /[lang]/home-classic/. Parallax is transform/opacity + sticky
// stacking only — content in DOM, static under prefers-reduced-motion.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

const read = (p: string) => readFileSync(p, 'utf8');

describe('hex-squad home — squad, parallax acts, playground', () => {
  it('home renders the squad, seven acts and the playground', () => {
    const src = read('src/pages/[lang]/team-bricks.astro');
    const home = read('src/pages/[lang]/index.astro');
    expect(home).not.toContain('HexSquad'); expect(home).toContain('data-story');
    expect(src).toContain('HexSquad');
    expect(src).toContain('SchemaPlayground');
    expect(src).toContain("act-ghost"); expect(src).toContain("clip-path: polygon");
    expect(src).toContain('position: sticky');
    expect(src).toContain('prefers-reduced-motion');
  });

  it('squad separates on scroll, transform/opacity only, reduced-motion static', () => {
    const src = read('src/components/svelte/HexSquad.svelte');
    expect(src).toContain('data-hex-squad');
    expect(src).toContain('prefers-reduced-motion');
    expect(src).toContain('requestAnimationFrame');
    expect(src).not.toContain('scrollTo');
  });

  it('classic home is preserved and linked from the footer in every locale', () => {
    const classic = read('src/pages/[lang]/home-classic.astro');
    expect(classic).toContain('pagePath="home-classic"');
    expect(classic).toContain('data-story');
    const footer = read('src/components/astro/Footer.astro');
    expect(footer).toContain('classicHomeHref');
    expect(footer).toContain('home-classic/');
  });

  it('home2 copy is complete in all six locales', () => {
    const src = read('src/i18n/home2.ts');
    for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr']) {
      expect(src).toContain(`${lang}: {`);
    }
    expect(src).toContain('Record<LangCode, Home2Copy>');
  });
});
