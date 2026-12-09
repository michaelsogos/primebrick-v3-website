// R3-T7 — language switcher preserves the current page (user directive: never
// redirect to home) + nav top-link hover buttons are pixel-perfect (border/bg
// revealed on hover, zero layout shift by construction).
import { describe, it, expect } from 'vitest';
import { buildLangPath } from '../src/i18n/lang-path';

describe('buildLangPath — switching language keeps the user on the same page', () => {
  it('deep persona page swaps only the language prefix', () => {
    expect(buildLangPath('/it/use-cases/visionary-entrepreneur/', 'de')).toBe('/de/use-cases/visionary-entrepreneur/');
    expect(buildLangPath('/en/use-cases/cto/', 'fr')).toBe('/fr/use-cases/cto/');
  });
  it('investors page preserves path across all six languages', () => {
    for (const code of ['en', 'it', 'de', 'es', 'pt', 'fr']) {
      expect(buildLangPath('/pt/investors/', code)).toBe(`/${code}/investors/`);
    }
  });
  it('query string and hash survive the switch', () => {
    expect(buildLangPath('/it/use-cases/?x=1#faq', 'en')).toBe('/en/use-cases/?x=1#faq');
  });
  it('root and language-root map to the target language root', () => {
    expect(buildLangPath('/', 'de')).toBe('/de/');
    expect(buildLangPath('/it/', 'en')).toBe('/en/');
    expect(buildLangPath('/en/', 'it')).toBe('/it/');
  });
  it('paths that merely start with a language-like segment are NOT stripped', () => {
    // /enough/ is not the /en/ locale prefix — the segment boundary matters
    expect(buildLangPath('/enough/', 'de')).toBe('/de/enough/');
  });
});

describe('nav hover buttons — pixel-perfect by construction (user directive)', () => {
  it('nav links carry transparent-always border + negative-margin compensation', async () => {
    const res = await fetch('http://localhost:4321/en/');
    const html = await res.text();
    const nav = html.match(/<nav id="site-nav"[\s\S]*?<\/nav>/i);
    expect(nav, 'site nav missing').toBeTruthy();
    const markup = nav![0];
    // the home link: border always rendered (transparent at rest) so hover
    // cannot shift layout; negative margins keep the text pixel-fixed
    const homeLink = markup.match(/<a[^>]*href="\/en\/"[^>]*class="([^"]+)"[^>]*>\s*Home/);
    expect(homeLink, 'home link not found').toBeTruthy();
    const cls = homeLink![1];
    expect(cls).toContain('border-transparent');
    expect(cls).toContain('hover:border-slate-700');
    expect(cls).toContain('hover:bg-slate-800');
    expect(cls).toMatch(/-mx-[\d.]+/);
    expect(cls).toMatch(/-my-[\d.]+/);
  });
});
