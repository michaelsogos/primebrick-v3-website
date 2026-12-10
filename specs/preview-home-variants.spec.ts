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
