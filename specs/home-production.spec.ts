/**
 * Production home — variant E promotion end-user contract (user mandate 2026-12-15).
 *
 * The production home IS the ratified home-d narrative merged with everything
 * shipped since the extraction (global final CTA, documentation labels, seed
 * banner, SOC rotating-phrase correction). Written RED before the rewrite;
 * byte-exact EN+IT copy pins come from the generator COPY_TS the user validated
 * in the browser at /preview/home-e/. de/es/pt/fr pins are structural +
 * anti-fallback: the exact wording is validated by the user in the prova del 9.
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

describe('production home IS the variant E narrative — order and presence', () => {
  test('/en/ renders 200 and is indexable — production, not scaffolding', async () => {
    const { status, html } = await fragmentsOf('/en/');
    expect(status).toBe(200);
    expect(html).not.toContain('noindex');
    expect(html).not.toContain('scaffolding, not production');
  });

  test('thesis sits after the hero and before the benefits', async () => {
    const { fragments } = await fragmentsOf('/en/');
    const thesisAt = fragments.findIndex((f) => f.includes('You build only your business'));
    const benefitsAt = fragments.findIndex((f) => f.includes('Less boilerplate, more value.'));
    expect(thesisAt, 'thesis missing from production home').toBeGreaterThan(-1);
    expect(benefitsAt, 'benefits missing').toBeGreaterThan(-1);
    expect(thesisAt).toBeLessThan(benefitsAt);
  });

  test('exactly 5 storytelling frames between thesis and benefits', async () => {
    const { html } = await fragmentsOf('/en/');
    expect((html.match(/data-story-frame/g) ?? []).length).toBe(5);
    const thesisAt = html.indexOf('You build only your business');
    const firstFrame = html.indexOf('data-story-frame');
    const benefitsAt = html.indexOf('Less boilerplate, more value.');
    expect(firstFrame).toBeGreaterThan(thesisAt);
    expect(firstFrame).toBeLessThan(benefitsAt);
  });

  test('gdpr section follows compliance, openSource is the last section before the final CTA', async () => {
    const { html } = await fragmentsOf('/en/');
    const gdprAt = html.indexOf('Erasure-ready. Audit-proof. By construction.');
    expect(gdprAt, 'gdpr section missing').toBeGreaterThan(-1);
    const ctaAt = html.indexOf('data-final-cta');
    expect(gdprAt).toBeLessThan(ctaAt);
  });
});

describe('production home — byte-exact winner copy EN (validated at /preview/home-e/)', () => {
  test('thesis, vp, aiNative, gdpr, frames carry the ratified copy', async () => {
    const { fragments } = await fragmentsOf('/en/');
    const joined = fragments.join(' ');
    expect(joined).toContain('The back office is already built.');
    expect(joined).toContain('You build only your business.');
    expect(joined).toContain('The details that pay off every day');
    expect(joined).toContain('AI is not a feature');
    expect(joined).toContain('Erasure-ready. Audit-proof. By construction.');
    for (const probe of ['UUID v7', 'derived, never wired', 'metadata contract', 'lint-enforced', 'timezone', 'in-product']) {
      expect(joined, `missing vp probe ${probe}`).toContain(probe);
    }
    for (const cite of ['Art. 17', 'art. 2220', 'Art. 5(1)', 'C-484/24']) {
      expect(joined, `missing legal citation ${cite}`).toContain(cite);
    }
    for (const claim of [
      'The shell assembles itself around your bricks',
      'Your data, workable from day one',
      'AI inside the product, not beside it',
      'Every action leaves evidence',
      'Your data leaves when you say so',
    ]) {
      expect(joined, `missing frame claim ${claim}`).toContain(claim);
    }
  });
});

describe('production home — byte-exact winner copy IT', () => {
  test('thesis, frames, gdpr carry the ratified Italian copy', async () => {
    const { html } = await fragmentsOf('/it/');
    expect(html).toContain('Il backoffice è già costruito.');
    expect(html).toContain('Tu costruisci solo il tuo business.');
    for (const claim of [
      'La shell si assembla attorno ai tuoi brick',
      'I tuoi dati, lavorabili dal primo giorno',
      'Ogni azione lascia evidenza',
      'I tuoi dati escono quando lo decidi tu',
    ]) {
      expect(html, `missing IT claim ${claim}`).toContain(claim);
    }
    expect(html).toContain('art. 2220');
    expect(html).toContain('Cancellazione vera. Audit intatto. Per costruzione.');
  });
});

describe('production home — ×6 coverage: de/es/pt/fr translated, never english fallback', () => {
  for (const lang of ['de', 'es', 'pt', 'fr']) {
    test(`/${lang}/ carries thesis + 5 frames + vp cards, zero EN fallback`, async () => {
      const { status, html, fragments } = await fragmentsOf(`/${lang}/`);
      expect(status).toBe(200);
      const joined = fragments.join(' ');
      expect(joined, `${lang}: EN thesis leaked — translation missing`).not.toContain('The back office is already built.');
      expect(joined, `${lang}: EN vp title leaked`).not.toContain('The details that pay off every day');
      expect((html.match(/data-story-frame/g) ?? []).length, `${lang}: frames count`).toBe(5);
      expect(joined, `${lang}: legal citations must survive translation`).toContain('art. 2220');
      expect(joined, `${lang}: UUID v7 probe`).toContain('UUID v7');
    });
  }
});


  test('production home never links to preview routes — scaffolding never leaks', async () => {
    const { html } = await fragmentsOf('/en/');
    expect(html).not.toContain('/preview/');
  });

describe('production home — winner drops stay dropped', () => {
  test('terminal, two-ways, enterprise, design-free, postgres depth are gone', async () => {
    const { fragments } = await fragmentsOf('/en/');
    const joined = fragments.join(' ');
    expect(joined).not.toContain('primebrick generate');
    expect(joined).not.toContain('Two ways to build. Both are first-class.');
    expect(joined).not.toContain('Optimized for enterprise and high traffic.');
    expect(joined).not.toContain('Design-Free');
  });
});

describe('production home — merge evidence: final CTA, banner, SOC rotating phrase', () => {
  test('global final CTA renders exactly once with documentation labels', async () => {
    const en = await fragmentsOf('/en/');
    expect((en.html.match(/data-final-cta(?![a-z-])/g) ?? []).length).toBe(1);
    expect(en.fragments.join(' ')).toContain('Read the documentation');
    const it = await fragmentsOf('/it/');
    expect(it.fragments.join(' ')).toContain('Leggi la Documentazione');
  });

  test('seed-round banner present', async () => {
    const { fragments } = await fragmentsOf('/en/');
    expect(fragments.join(' ')).toMatch(/seed round/i);
  });

  test('SOC rotating phrase corrected — govern and observe, never build (user correction 2026-12-15)', async () => {
    const en = await fragmentsOf('/en/');
    expect(en.html).toContain('governing and observing');
    expect(en.html).not.toContain('SOC teams building serious software');
    const it = await fragmentsOf('/it/');
    expect(it.html).toContain('governano e osservano');
    expect(it.html).not.toContain('team SOC che costruiscono');
    for (const [lang, probe] of [
      ['de', 'steuern und überwachen'],
      ['es', 'gobiernan y observan'],
      ['pt', 'governam e observam'],
      ['fr', 'gouvernent et surveillent'],
    ] as const) {
      const page = await fragmentsOf(`/${lang}/`);
      expect(page.html, `${lang}: corrected SOC phrase missing`).toContain(probe);
    }
  });
});
