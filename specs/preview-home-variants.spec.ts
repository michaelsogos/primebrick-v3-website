/**
 * R4 wave-1-fix — home preview variants end-user contract.
 *
 * Preview pages are THROWAWAY SCAFFOLDING for the user to compare candidate
 * home restructures in the browser (method ratified 2026-12-10: EN+IT only,
 * never linked from prod, noindex, deleted after the winning variant is chosen).
 *
 * Variant A = pure hierarchy inversion: the decision-maker benefits move before
 * the product depth — zero copy change.
 * Variant B = same reorder PLUS distilled value props (UUID v7 / navigability /
 * metadata contract, from the ratified website-landing-value-props plan) and a
 * GDPR section distilled from the user-ratified compliance deep-dive — the old
 * contradictory erasure framing must NOT appear there.
 *
 * The production /en/ home must stay byte-identical in section order — previews
 * never leak into prod.
 *
 * Requires the dev server on http://localhost:4321.
 */
import { describe, test, expect } from 'vitest';
import { extractVisibleText } from './support/html-text.mjs';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

async function fragmentsOf(path: string): Promise<{ status: number; html: string; fragments: string[] }> {
  const res = await fetch(`${BASE}${path}`);
  const html = await res.text();
  return { status: res.status, html, fragments: extractVisibleText(html) };
}

const BENEFITS_DEV = 'Less boilerplate, more value.';
const TERMINAL_PROBE = 'primebrick generate';

describe('preview routes exist for EN and IT — scaffolding contract', () => {
  for (const variant of ['home-a', 'home-b']) {
    for (const lang of ['en', 'it']) {
      test(`/${lang}/preview/${variant}/ renders 200 with noindex`, async () => {
        const { status, html, fragments } = await fragmentsOf(`/${lang}/preview/${variant}/`);
        expect(status).toBe(200);
        expect(html).toMatch(/<meta[^>]+name="robots"[^>]+noindex|noindex/);
        expect(fragments.length).toBeGreaterThan(100);
      });
    }
  }
});

describe('variant A — hierarchy inversion, zero copy change', () => {
  test('decision-maker benefits appear BEFORE the product terminal demo', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-a/');
    const benefitsAt = fragments.findIndex((f) => f.includes(BENEFITS_DEV));
    const terminalAt = fragments.findIndex((f) => f.includes(TERMINAL_PROBE));
    expect(benefitsAt, 'benefits missing from variant A').toBeGreaterThan(-1);
    expect(terminalAt, 'terminal missing from variant A').toBeGreaterThan(-1);
    expect(benefitsAt).toBeLessThan(terminalAt);
  });

  test('original content preserved — key sections all present', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-a/');
    for (const probe of ['Multi-cloud, truly.', 'Real-Time Collaboration', 'Enterprise-Ready', 'Accessibility']) {
      expect(fragments.some((f) => f.includes(probe)), `missing section ${probe}`).toBe(true);
    }
  });
});

describe('production home unchanged — previews never leak', () => {
  test('/en/ keeps benefits AFTER the terminal demo (current order)', async () => {
    const { fragments } = await fragmentsOf('/en/');
    const benefitsAt = fragments.findIndex((f) => f.includes(BENEFITS_DEV));
    const terminalAt = fragments.findIndex((f) => f.includes(TERMINAL_PROBE));
    expect(benefitsAt).toBeGreaterThan(terminalAt);
  });

  test('/en/ body never links to preview routes', async () => {
    const { html } = await fragmentsOf('/en/');
    expect(html).not.toContain('/preview/');
  });
});

describe('variant B — distilled value props and honest GDPR story', () => {
  test('carries the UUID v7 portability value prop (ratified candidate)', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-b/');
    expect(fragments.some((f) => /uuid\s*v7/i.test(f)), 'UUID v7 prop missing').toBe(true);
  });

  test('carries the automatic navigability value prop', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-b/');
    expect(
      fragments.some((f) => /navigab|drill/i.test(f)),
      'navigability prop missing',
    ).toBe(true);
  });

  test('GDPR section tells the privacy-positive audit story — frozen attribution, erasure-ready', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-b/');
    const joined = fragments.join(' ');
    expect(joined).toMatch(/frozen|congelat/i);
  });

  test('the contradictory erasure framing is ABSENT from variant B but still present on prod', async () => {
    const CONTRADICTION = 'Data is recoverable, not destroyed';
    const b = await fragmentsOf('/en/preview/home-b/');
    expect(b.fragments.join(' ')).not.toContain(CONTRADICTION);
    const prod = await fragmentsOf('/en/');
    expect(prod.fragments.join(' ')).toContain(CONTRADICTION); // pin: prod untouched in this wave
  });

  test('IT variant carries the same props in Italian', async () => {
    const { fragments } = await fragmentsOf('/it/preview/home-b/');
    const joined = fragments.join(' ');
    expect(/uuid\s*v7/i.test(joined)).toBe(true);
    expect(joined).toMatch(/congelat/i);
  });
});

describe('iteration 2 — variants C/D: tech-out, AI-native pervasive narrative', () => {
  for (const variant of ['home-c', 'home-d']) {
    for (const lang of ['en', 'it']) {
      test(`/${lang}/preview/${variant}/ renders 200 with noindex`, async () => {
        const { status, html, fragments } = await fragmentsOf(`/${lang}/preview/${variant}/`);
        expect(status).toBe(200);
        expect(html).toContain('noindex');
        expect(fragments.length).toBeGreaterThan(60);
      });
    }
  }

  test('C/D carry the AI-native pervasive section and drop the dev-tech surfaces', async () => {
    for (const variant of ['home-c', 'home-d']) {
      const { fragments } = await fragmentsOf(`/en/preview/${variant}/`);
      const joined = fragments.join(' ');
      expect(joined, `${variant}: aiNative missing`).toContain('AI is not a feature');
      expect(joined, `${variant}: terminal must be gone`).not.toContain('primebrick generate');
      expect(joined, `${variant}: agentic dev section must be gone (probe must not match nav chrome)`).not.toContain('Two ways to build. Both are first-class.');
    }
  });

  test('C keeps moderate product depth — enterprise/design-free present', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-c/');
    const joined = fragments.join(' ');
    expect(joined).toContain('Optimized for enterprise and high traffic.');
    expect(joined).toContain('Design-Free');
  });

  test('D is the slim founder-scan — postgres/redis/design-free depth gone', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-d/');
    const joined = fragments.join(' ');
    expect(joined).not.toContain('Optimized for enterprise and high traffic.');
    expect(joined).not.toContain('Design-Free');
    expect(joined).toContain('AI is not a feature');
  });

  test('vp tagline updated everywhere — sharp anti-roadmap framing', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-b/');
    expect(fragments.join(' ')).toContain('low priority');
    expect(fragments.join(' ')).not.toContain('marketing abstractions');
  });

  test('IT carries the AI-native section in Italian', async () => {
    const { fragments } = await fragmentsOf('/it/preview/home-c/');
    expect(fragments.join(' ')).toContain('modello operativo');
  });
});

describe('iteration 3 — variant D enriched: legal grounding + more props + color', () => {
  test('vp section carries 6 ratified value props', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-d/');
    const joined = fragments.join(' ');
    for (const probe of ['UUID v7', 'derived, never wired', 'metadata contract', 'lint-enforced', 'timezone', 'in-product']) {
      expect(joined, `missing prop ${probe}`).toContain(probe);
    }
  });

  test('every GDPR card is defended by its legal article citations', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-d/');
    const joined = fragments.join(' ');
    for (const cite of ['Art. 17', 'art. 2220', 'Art. 5(1)', 'C-484/24']) {
      expect(joined, `missing legal citation ${cite}`).toContain(cite);
    }
  });

  test('injected sections use varied accent colors like the rest of the page', async () => {
    const { html } = await fragmentsOf('/en/preview/home-d/');
    // the vp/aiNative/gdpr blocks must carry at least 3 distinct accent colors across cards
    const accents = ['sky-400', 'emerald-400', 'amber-400', 'violet-400', 'rose-400', 'cyan-400'];
    const found = accents.filter((a) => html.includes(a));
    expect(found.length, 'accent variety').toBeGreaterThanOrEqual(3);
  });

  test('IT carries citations and props too', async () => {
    const { fragments } = await fragmentsOf('/it/preview/home-d/');
    const joined = fragments.join(' ');
    expect(joined).toContain('art. 2220');
    expect(joined).toContain('UUID v7');
  });
});

describe('iteration 4a — no phase effect, centered symmetric gradients', () => {
  test('vp cards carry NO numbered step chips', async () => {
    const { html } = await fragmentsOf('/en/preview/home-d/');
    const vpSlice = html.slice(html.indexOf('pay off every day'), html.indexOf('pay off every day') + 9000);
    expect(vpSlice).not.toMatch(/>\s*1\s*<\/div>/);
  });

  test('section titles use symmetric gradients — same color at both ends', async () => {
    const { html } = await fragmentsOf('/en/preview/home-d/');
    expect(html).not.toMatch(/bg-gradient-to-r from-fuchsia-400 via-sky-400 to-cyan-400/);
    expect(html).toContain('via-fuchsia-400 to-sky-400');
  });
});

describe('iteration 5 — thesis statement + visual storytelling frames', () => {
  test('thesis line sits after hero and before benefits', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-d/');
    const thesisAt = fragments.findIndex((f) => f.includes('You build only your business'));
    const benefitsAt = fragments.findIndex((f) => f.includes(BENEFITS_DEV));
    expect(thesisAt, 'thesis missing').toBeGreaterThan(-1);
    expect(benefitsAt, 'benefits missing').toBeGreaterThan(-1);
    expect(thesisAt).toBeLessThan(benefitsAt);
  });

  test('exactly 5 storytelling frames in theme order: shell → table → ai → versions → exports', async () => {
    const { html } = await fragmentsOf('/en/preview/home-d/');
    const frameCount = (html.match(/data-story-frame/g) ?? []).length;
    expect(frameCount, 'frame count').toBe(5);
    const order = [
      'The shell assembles itself around your bricks',
      'Your data, workable from day one',
      'AI inside the product, not beside it',
      'Every action leaves evidence',
      'Your data leaves when you say so',
    ];
    let prev = -1;
    for (const claim of order) {
      const at = html.indexOf(claim);
      expect(at, `missing frame claim: ${claim}`).toBeGreaterThan(-1);
      expect(at, `frame out of order: ${claim}`).toBeGreaterThan(prev);
      prev = at;
    }
  });

  test('every frame claim links to a live demo route inside the virtual tour', async () => {
    const { html } = await fragmentsOf('/en/preview/home-d/');
    const links = [...html.matchAll(/href="\/en\/demo\/[a-z-]*\/?"/g)].map((m) => m[0]);
    expect(new Set(links).size, 'expected demo links on the story claims').toBeGreaterThanOrEqual(4);
    expect(html, 'story screenshots survived the iter-8 pivot').not.toMatch(/\/preview\/story\/[a-z-]+\.png/);
  });

  test('frames sit between thesis and benefits — storytelling precedes the proofs', async () => {
    const { html } = await fragmentsOf('/en/preview/home-d/');
    const thesisAt = html.indexOf('You build only your business');
    const firstFrame = html.indexOf('data-story-frame');
    const benefitsAt = html.indexOf(BENEFITS_DEV);
    expect(firstFrame).toBeGreaterThan(thesisAt);
    expect(firstFrame).toBeLessThan(benefitsAt);
  });

  test('zero scroll effects — no parallax hooks, no scroll scripts, no capture of any kind', async () => {
    const { html } = await fragmentsOf('/en/preview/home-d/');
    expect(html, 'parallax hook survived the iter-8 pivot').not.toContain('data-parallax');
    const storyStart = html.indexOf('data-story');
    const storyEnd = html.indexOf(BENEFITS_DEV);
    const storySlice = html.slice(storyStart, storyEnd);
    expect(storySlice, 'sticky positioning is scroll-capture — banned by user').not.toMatch(/sticky/);
    expect(storySlice, 'scroll-effect script survived the iter-8 pivot').not.toMatch(/requestAnimationFrame/);
  });

  test('IT carries thesis and all five frame claims', async () => {
    const { html } = await fragmentsOf('/it/preview/home-d/');
    expect(html).toContain('Tu costruisci solo il tuo business');
    for (const claim of [
      'La shell si assembla attorno ai tuoi brick',
      'I tuoi dati, lavorabili dal primo giorno',
      'L’AI dentro il prodotto, non accanto',
      'Ogni azione lascia evidenza',
      'I tuoi dati escono quando lo decidi tu',
    ]) {
      expect(html, `missing IT claim: ${claim}`).toContain(claim);
    }
  });
});

describe('promotion candidate — variant E merged (user mandate 2026-12-15)', () => {
  // E = home-d (the ratified winner) regenerated on the current production
  // anatomy, merging everything shipped since the extraction: the global final
  // CTA (Footer shell — silver docs gradient, icons, documentation labels ×6),
  // the seed-round banner, the hero strike device. dev-c material is explicitly
  // OUT (user 2026-12-15: "MA COSA CAZZO CENTRA DEV-C"). Field-security claim
  // deferred by user. Since regeneration is deterministic, E must carry the
  // winner narrative byte-identically — identity modulo the variant badge is
  // the mechanical merge proof.
  const normalize = (fragments: string[]) =>
    fragments.filter((f) => !f.includes('scaffolding, not production'));

  for (const lang of ['en', 'it']) {
    test(`/${lang}/preview/home-e/ renders 200 with noindex — scaffolding contract`, async () => {
      const { status, html } = await fragmentsOf(`/${lang}/preview/home-e/`);
      expect(status).toBe(200);
      expect(html).toContain('noindex');
    });

    test(`/${lang}/preview/home-e/ carries the winner narrative identical to home-d (badge normalized)`, async () => {
      const e = await fragmentsOf(`/${lang}/preview/home-e/`);
      const d = await fragmentsOf(`/${lang}/preview/home-d/`);
      expect(normalize(e.fragments)).toEqual(normalize(d.fragments));
    });
  }

  test('merge evidence — seed-round banner is part of variant E', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-e/');
    expect(fragments.join(' ')).toMatch(/seed round/i);
  });

  test('merge evidence — global final CTA exactly once, documentation label ×2 langs', async () => {
    const en = await fragmentsOf('/en/preview/home-e/');
    expect((en.html.match(/data-final-cta(?![a-z-])/g) ?? []).length, 'final CTA must render exactly once').toBe(1);
    expect(en.fragments.join(' ')).toContain('Read the documentation');
    expect(en.fragments.join(' ')).toContain('Have you ever seen a backoffice like this?');
    const it = await fragmentsOf('/it/preview/home-e/');
    expect(it.fragments.join(' ')).toContain('Leggi la Documentazione');
  });

  test('winner copy self-standing — thesis, story frames, vp, legal citations, aiNative', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-e/');
    const joined = fragments.join(' ');
    expect(joined).toContain('The back office is already built.');
    expect(joined).toContain('You build only your business');
    expect(joined).toContain('AI is not a feature');
    for (const probe of ['UUID v7', 'derived, never wired', 'metadata contract', 'Art. 17', 'C-484/24']) {
      expect(joined, `missing ${probe}`).toContain(probe);
    }
    const { html } = await fragmentsOf('/en/preview/home-e/');
    expect((html.match(/data-story-frame/g) ?? []).length, 'story frames count').toBe(5);
  });

  test('winner drops stay dropped — terminal, two-ways, enterprise, design-free absent', async () => {
    const { fragments } = await fragmentsOf('/en/preview/home-e/');
    const joined = fragments.join(' ');
    expect(joined).not.toContain('primebrick generate');
    expect(joined).not.toContain('Two ways to build. Both are first-class.');
    expect(joined).not.toContain('Optimized for enterprise and high traffic.');
    expect(joined).not.toContain('Design-Free');
  });

  test('IT winner copy — thesis and frames in Italian', async () => {
    const { html } = await fragmentsOf('/it/preview/home-e/');
    expect(html).toContain('Tu costruisci solo il tuo business');
    expect(html).toContain('La shell si assembla attorno ai tuoi brick');
  });
});
