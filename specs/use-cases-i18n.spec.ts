/**
 * R3-T1 — use-cases i18n end-user contract (live HTTP, dev server).
 *
 * Slice 1 of the use-cases i18n campaign: mega menu + hub extracted into
 * per-language copy modules. Two end-user contracts must hold at once:
 *
 *   1. EN invariance — extracting hardcoded copy into data modules must not
 *      change what English visitors read, fragment for fragment.
 *   2. IT positive change — Italian visitors finally see Italian copy
 *      written for a founder/CEO/CTO register, not English leftovers.
 *
 * Requires the dev server on http://localhost:4321 (override with BASE_URL).
 */
import { describe, test, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { extractVisibleText } from './support/html-text.mjs';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

async function getHtml(path: string): Promise<{ status: number; html: string }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, html: await res.text() };
}

const baseline = JSON.parse(readFileSync('specs/fixtures/use-cases-hub-en-baseline.json', 'utf8')) as {
  fragments: string[];
};

describe('EN invariance — extraction must not change what English visitors read', () => {
  test('/en/use-cases/ visible text is identical to the pre-extraction baseline', async () => {
    const { status, html } = await getHtml('/en/use-cases/');
    expect(status).toBe(200);
    const fragments = extractVisibleText(html);
    expect(fragments).toEqual(baseline.fragments);
  });
});

describe('IT positive change — hub speaks Italian to Italian visitors', () => {
  test('/it/use-cases/ renders the Italian hero and persona copy', async () => {
    const { status, html } = await getHtml('/it/use-cases/');
    expect(status).toBe(200);
    const text = extractVisibleText(html).join('\n');

    // hero
    expect(text).toContain('Chi costruisce con Primebrick?');
    expect(text).toContain('Sei profili, un framework.');
    // persona taglines ×6
    expect(text).toContain('Trasforma le idee in infrastruttura.');
    expect(text).toContain('Velocità senza lock-in.');
    expect(text).toContain('Architettura che sopravvive.');
    expect(text).toContain('Convenzioni, non riunioni.');
    expect(text).toContain('Rilascia codice, non cerimonie.');
    expect(text).toContain('Evidenze, non promesse.');
    // how-it-works + CTA chrome
    expect(text).toContain('Come funziona');
    expect(text).toContain('Esplora');
    expect(text).toContain('Contattaci');
  });

  test('no English hub marketing copy leaks into the Italian rendering', async () => {
    const { html } = await getHtml('/it/use-cases/');
    const text = extractVisibleText(html).join('\n');
    expect(text).not.toContain('Who builds with Primebrick?');
    expect(text).not.toContain('Six personas, one framework.');
    expect(text).not.toContain('Turn ideas into infrastructure.');
    expect(text).not.toContain('Speed without lock-in.');
    expect(text).not.toContain('Conventions, not meetings.');
    expect(text).not.toContain('Evidence, not promises.');
  });

  test('the Italian mega menu carries Italian taglines in SSR HTML (crawler-visible)', async () => {
    const { html } = await getHtml('/it/use-cases/');
    const text = extractVisibleText(html).join('\n');
    expect(text).toContain('Trasforma le idee in infrastruttura.');
    expect(text).toContain("Tutti i Casi d'Uso");
  });

  test('persona names: founder-persona translated, tech role titles stay as used in Italy', async () => {
    const { html } = await getHtml('/it/use-cases/');
    const text = extractVisibleText(html).join('\n');
    expect(text).toContain('Imprenditore Visionario');
    expect(text).toContain('CTO');
    expect(text).toContain('SOC Team');
  });
});

describe('fallback contract — pickLang falls back to English for entries without a wave yet', () => {
  // R3-T5 completed all six site languages (de/es/pt/fr waves landed), so the
  // fallback no longer applies to any served locale. The mechanism is still the
  // contract for any future language wave — test it at unit level, not through
  // a served locale that no longer falls back.
  test('pickLang returns the en entry when the requested language entry is absent', async () => {
    const { pickLang } = await import('../src/i18n/use-cases/index');
    const copy = { en: { v: 'english' }, it: { v: 'italiano' } };
    expect(pickLang(copy as never, 'de')).toEqual({ v: 'english' });
    expect(pickLang(copy as never, 'it')).toEqual({ v: 'italiano' });
    expect(pickLang(copy as never, 'en')).toEqual({ v: 'english' });
  });
  test('every served language has a real entry in all shared use-cases modules', async () => {
    const { personasCopy } = await import('../src/i18n/use-cases/personas');
    const { hubCopy } = await import('../src/i18n/use-cases/hub');
    const { menuCopy } = await import('../src/i18n/use-cases/menu');
    for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr']) {
      expect((personasCopy as Record<string, unknown>)[lang], `personas ${lang}`).toBeTruthy();
      expect((hubCopy as Record<string, unknown>)[lang], `hub ${lang}`).toBeTruthy();
      expect((menuCopy as Record<string, unknown>)[lang], `menu ${lang}`).toBeTruthy();
    }
  });
});

describe('structure — copy lives in data modules, not hardcoded in templates', () => {
  test('use-cases i18n modules exist with en+it entries', () => {
    expect(existsSync('src/i18n/use-cases/personas.ts')).toBe(true);
    expect(existsSync('src/i18n/use-cases/hub.ts')).toBe(true);
    const personas = readFileSync('src/i18n/use-cases/personas.ts', 'utf8');
    const hub = readFileSync('src/i18n/use-cases/hub.ts', 'utf8');
    for (const src of [personas, hub]) {
      expect(src).toMatch(/\ben\s*:/);
      expect(src).toMatch(/\bit\s*:/);
    }
  });

  test('hub template and mega menu no longer hardcode English marketing literals', () => {
    const hubPage = readFileSync('src/pages/[lang]/use-cases/index.astro', 'utf8');
    const menu = readFileSync('src/components/svelte/UseCasesMegaMenu.svelte', 'utf8');
    for (const src of [hubPage, menu]) {
      expect(src).not.toContain("'Turn ideas into infrastructure.'");
      expect(src).not.toContain("'Speed without lock-in.'");
      expect(src).not.toContain("'Evidence, not promises.'");
    }
    expect(hubPage).not.toContain('Who builds with Primebrick?');
  });
});
