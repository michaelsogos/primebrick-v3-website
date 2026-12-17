// R3-T7 — language switcher preserves the current page (user directive: never
// redirect to home) + nav top-link hover buttons are pixel-perfect (border/bg
// revealed on hover, zero layout shift by construction).
import { describe, it, expect } from 'vitest';
import { buildLangPath } from '../src/i18n/lang-path';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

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
    const res = await fetch(`${BASE}/en/`);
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
    expect(cls).toContain('hover:border-sky-500/40');
    expect(cls).toContain('hover:bg-sky-500/10');
    expect(cls).not.toContain('hover:text-sky-400');
    expect(cls).toMatch(/-mx-[\d.]+/);
    expect(cls).toMatch(/-my-[\d.]+/);
  });

  it('hover button recipe covers ALL top-nav items (user directive 2 refinement)', async () => {
    const res = await fetch(`${BASE}/en/`);
    const html = await res.text();
    const nav = html.match(/<nav id="site-nav"[\s\S]*?<\/nav>/i)![0];
    // mega menu triggers render SSR — they must exist in the nav
    expect(nav).toContain('uc-trigger');
    expect(nav).toContain('vt-trigger');
    // the trigger components carry the pixel-perfect construction in their
    // scoped CSS — in dev the CSS is injected client-side, so the enforceable
    // contract here is the source-of-truth recipe; the end-user rendering is
    // asserted in the browser proof (prova del 9).
    const { readFileSync } = await import('node:fs');
    for (const [file, prefix] of [
      ['src/components/svelte/UseCasesMegaMenu.svelte', 'uc'],
      ['src/components/svelte/VirtualTourMegaMenu.svelte', 'vt'],
    ] as const) {
      const src = readFileSync(file, 'utf8');
      const triggerBlock = src.match(new RegExp(`\\.${prefix}-trigger \\{([\\s\\S]*?)\\}`));
      expect(triggerBlock, `${file}: trigger block missing`).toBeTruthy();
      expect(triggerBlock![1]).toContain('border: 1px solid transparent');
      expect(triggerBlock![1]).toContain('margin: -0.25rem -0.625rem');
      const hoverBlock = src.match(new RegExp(`\\.${prefix}-trigger:hover \\{([\\s\\S]*?)\\}`));
      expect(hoverBlock, `${file}: hover block missing`).toBeTruthy();
      expect(hoverBlock![1]).toContain('rgb(56 189 248 / 0.4)');
      expect(hoverBlock![1]).toContain('rgb(56 189 248 / 0.1)');
      expect(hoverBlock![1]).not.toContain('color: #38bdf8');
    }
    // language switcher trigger carries the same Tailwind construction
    const ls = readFileSync('src/components/svelte/LanguageSwitcher.svelte', 'utf8');
    expect(ls).toContain('border-transparent');
    expect(ls).toContain('hover:border-sky-500/40');
    expect(ls).toContain('hover:bg-sky-500/10');
    expect(ls).not.toContain('hover:text-sky-400 transition-colors');
  });
});

describe('nav hover buttons — investors/docs/github completion (R3-T7c, user KO)', () => {
  const navMarkup = async () => {
    const res = await fetch(`${BASE}/en/investors/`);
    const html = await res.text();
    const nav = html.match(/<nav id="site-nav"[\s\S]*?<\/nav>/i);
    expect(nav, 'site nav missing').toBeTruthy();
    return nav![0];
  };

  it('investors link: pixel-perfect button, NO scale transform, NO group-hover escalation', async () => {
    const nav = await navMarkup();
    const inv = nav.match(/<a[^>]*href="\/en\/investors\/"[^>]*class="([^"]+)"[\s\S]*?<\/a>/);
    expect(inv, 'investors link not found').toBeTruthy();
    const cls = inv![1];
    expect(cls).toContain('border-transparent');
    expect(cls).toContain('hover:border-sky-500/40');
    expect(cls).toContain('hover:bg-sky-500/10');
    expect(cls).toMatch(/-mx-[\d.]+/);
    expect(cls).toMatch(/-my-[\d.]+/);
    expect(cls).not.toContain('hover:scale'); // scale moves the text — banned
    // the inner svg/span must not carry group-hover color escalation either
    expect(inv![0]).not.toContain('group-hover:');
  });

  it('docs link: pixel-perfect button, NO font-color escalation anywhere', async () => {
    const nav = await navMarkup();
    const docs = nav.match(/<a[^>]*href="https:\/\/docs\.primebrick\.dev"[^>]*class="([^"]+)"[\s\S]*?<\/a>/);
    expect(docs, 'docs link not found').toBeTruthy();
    const cls = docs![1];
    expect(cls).toContain('border-transparent');
    expect(cls).toContain('hover:border-sky-500/40');
    expect(cls).toContain('hover:bg-sky-500/10');
    expect(cls).toMatch(/-mx-[\d.]+/);
    expect(cls).not.toContain('hover:text-');
    expect(docs![0]).not.toContain('group-hover:');
  });

  it('contact active state uses the SAME sky recipe (latent inconsistency fix)', async () => {
    const { readFileSync } = await import('node:fs');
    const src = readFileSync('src/components/astro/Nav.astro', 'utf8');
    expect(src).not.toContain('hover:border-slate-700');
    expect(src).not.toContain('hover:bg-slate-800/60');
  });

  it('github dropdown trigger: pixel-perfect construction in scoped CSS, no color-only hover', async () => {
    const { readFileSync } = await import('node:fs');
    const src = readFileSync('src/components/svelte/GitHubDropdown.svelte', 'utf8');
    const btn = src.match(/\.gh-dropdown-btn \{([\s\S]*?)\}/);
    expect(btn, 'gh button block missing').toBeTruthy();
    expect(btn![1]).toContain('border: 1px solid transparent');
    expect(btn![1]).toContain('margin: -0.25rem -0.625rem');
    const hover = src.match(/\.gh-dropdown-btn:hover \{([\s\S]*?)\}/);
    expect(hover, 'gh hover block missing').toBeTruthy();
    expect(hover![1]).toContain('rgb(56 189 248 / 0.4)');
    expect(hover![1]).toContain('rgb(56 189 248 / 0.1)');
    expect(hover![1]).not.toMatch(/color:\s*var\(--gh-accent/);
  });
});
