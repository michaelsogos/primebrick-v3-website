/**
 * Home accessibility section + ISO enrichment — end-user contract for the
 * 2026-12-20 home round (feature-website-home-backlog.md item 4, user verbatim
 * binding): "accessibility, un blocco tutto suo sotto ISO 27001 e NIS2...
 * e già che ci sei dai un occhio anche a questa sezione, mi pare scarna,
 * possiamo dire di più sicuramente e magari ridurre il sotto titolo".
 *
 * Truth frame binding (P28): the home section carries the measured-truth
 * register — real self-scan on rendered routes, VPAT generated from scan data
 * (never written by hand), public + dated with violations shown, honest about
 * automation coverage. NEVER «compliant», never «fully accessible».
 * The doctrine echo: the sector page closing line becomes the home title.
 *
 * Requires the harness server — reuses the live dev server on :4321.
 */
import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';
import { extractVisibleText } from './support/html-text.mjs';

const BASE = resolveBase();

async function html(path: string): Promise<string> {
  // Classic-home contract: the ratified narrative now lives at /home-classic/
  // (user mandate 2026-12-23: new hex-squad home, classic preserved visible).
  const res = await fetch(`${BASE}${path.replace(/^\/([a-z]{2})\/$/, '/$1/home-classic/')}`);
  return res.status === 200 ? await res.text() : '';
}

// visible text with entities decoded — the end-user surface, not the wire bytes
async function visible(path: string): Promise<string> {
  return extractVisibleText(await html(path)).join('\n');
}

const LANGS = ['en', 'it', 'de', 'es', 'pt', 'fr'];

// one fragment per language per property — sliced loosely (first 12-25 chars)
// to survive typography. Every fragment must appear in THAT language's home.
const TITLE_FRAGMENTS: Record<string, string> = {
  en: 'Accessibility is not declared',
  it: 'accessibilità non si dichiara',
  de: 'Barrierefreiheit wird nicht deklariert',
  fr: 'accessibilité ne se déclare pas',
  es: 'accesibilidad no se declara',
  pt: 'acessibilidade não se declara',
};

const SCAN_TRUTH: Record<string, string> = {
  en: 'scans itself',
  it: 'scansiona se stesso',
  de: 'scannt sich selbst',
  fr: "s'analyse lui-même",
  es: 'se escanea a sí mismo',
  pt: 'verifica a si mesmo',
};

const HONEST_COVERAGE: Record<string, string> = {
  en: 'Not Evaluated',
  it: 'Non valutato',
  de: 'Nicht bewertet',
  fr: 'Non évalué',
  es: 'No evaluado',
  pt: 'Não avaliado',
};

const FABRICATION = ['fully accessible', 'WCAG compliant', 'pienamente accessibile', 'conforme WCAG', 'vollständig barrierefrei'];

const ISO_NEW_INTRO: Record<string, string> = {
  en: 'No questionnaires, no self-assessment spreadsheets',
  it: 'Niente questionari, niente fogli di autovalutazione',
  de: 'Keine Fragebögen',
  fr: 'Pas de questionnaires',
  es: 'Sin cuestionarios',
  pt: 'Sem questionários',
};

const GDPR_CARD: Record<string, string> = {
  en: 'GDPR & CCPA, same scanner',
  it: 'GDPR e CCPA, stesso scanner',
  de: 'DSGVO & CCPA, gleicher Scanner',
  fr: 'RGPD & CCPA, même scanner',
  es: 'RGPD y CCPA, mismo escáner',
  pt: 'RGPD e CCPA, mesmo scanner',
};

const FEDERATION_CARD: Record<string, string> = {
  en: 'identity provider',
  it: 'identity provider',
  de: 'Identity-Provider',
  fr: "fournisseur d'identité",
  es: 'proveedor de identidad',
  pt: 'provedor de identidade',
};

describe('home accessibility section — a block of its own, measured-truth register', () => {
  for (const lang of LANGS) {
    test(`${lang}: the doctrine-echo title renders on the home`, async () => {
      const page = await visible(`/${lang}/`);
      expect(page.includes(TITLE_FRAGMENTS[lang]), `${lang} title missing`).toBe(true);
    });

    test(`${lang}: the self-scan truth renders — scans itself, never a claim`, async () => {
      const page = await visible(`/${lang}/`);
      expect(page.includes(SCAN_TRUTH[lang]), `${lang} scan truth missing`).toBe(true);
    });

    test(`${lang}: honest-coverage fragment renders — Not Evaluated is named on the home`, async () => {
      const page = await visible(`/${lang}/`);
      expect(page.includes(HONEST_COVERAGE[lang]), `${lang} honest coverage missing`).toBe(true);
    });

    test(`${lang}: CTA leads into the accessibility sector page`, async () => {
      const page = await html(`/${lang}/`);
      expect(page.includes(`/${lang}/compliance/accessibility/`), `${lang} CTA href missing`).toBe(true);
    });

    test(`${lang}: zero fabrication — never «fully accessible», never «WCAG compliant»`, async () => {
      const page = await visible(`/${lang}/`);
      for (const bad of FABRICATION) {
        expect(page.toLowerCase().includes(bad.toLowerCase()), `${lang} fabrication: ${bad}`).toBe(false);
      }
    });
  }

  test('geometry: the section sits after the ISO/NIS2 compliance block and before GDPR', async () => {
    const page = await html('/en/');
    const iso = page.indexOf('Scanned, not self-reported');
    const acc = page.indexOf('Accessibility is not declared');
    const gdpr = page.indexOf('Erasure-ready. Audit-proof');
    expect(iso).toBeGreaterThan(-1);
    expect(acc).toBeGreaterThan(-1);
    expect(acc, 'accessibility must follow the ISO block').toBeGreaterThan(iso);
    expect(acc, 'accessibility must precede the GDPR section').toBeLessThan(gdpr);
  });
});

describe('ISO section enrichment — subtitle reduced, more truth per card', () => {
  for (const lang of LANGS) {
    test(`${lang}: the shortened intro renders — no questionnaires core line`, async () => {
      const page = await visible(`/${lang}/`);
      expect(page.includes(ISO_NEW_INTRO[lang]), `${lang} new ISO intro missing`).toBe(true);
    });

    test(`${lang}: the GDPR+CCPA scanned card renders — truth previously unsaid`, async () => {
      const page = await visible(`/${lang}/`);
      expect(page.includes(GDPR_CARD[lang]), `${lang} GDPR/CCPA card missing`).toBe(true);
    });

    test(`${lang}: the identity federation card renders — OIDC content rescued from the blob`, async () => {
      const page = await visible(`/${lang}/`);
      expect(page.includes(FEDERATION_CARD[lang]), `${lang} federation card missing`).toBe(true);
    });
  }
});
