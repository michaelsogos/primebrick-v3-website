/**
 * Compliance IA — the DEFINITIVE structure spec (feature-website-compliance-pages.md,
 * Part O, user-ratified 2026-12-18): TWO levels, like use cases. Megamenu and the
 * all-compliances overview are the same nature in two views — both lead to L2,
 * the SECTOR pages (/compliance/privacy/ etc.). Acronyms are NEVER routes: they
 * are inner-page SECTIONS reached by anchor (/compliance/privacy/#gdpr).
 * Sector page anatomy (user verbatim): a super-hero at top, then "una serie di
 * HEROS WOW che URLANO" — each acronym section carries the GDPR-style hero;
 * deep content lives inside sections that have it. Tiles are live only where
 * the target exists — honest state, zero fake navigation.
 *
 * Requires the harness server — reuses the live dev server on :4321.
 */
import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';
import { extractVisibleText } from './support/html-text.mjs';

const BASE = resolveBase();

async function visibleText(path: string): Promise<{ status: number; fragments: string[] }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, fragments: res.status === 200 ? extractVisibleText(await res.text()) : [] };
}

const LANGS = ['en', 'it', 'de', 'es', 'pt', 'fr'];

const FAMILY = [
  'GDPR', 'CCPA+CPRA', 'ISO 27701', 'ISO 27018', 'ISO 27555', 'EU Data Act',
  'ISO 27001', 'ISO 27002', 'ISO 27017', 'SOC 2', 'NIST CSF', 'CISA ZTMM', 'NIS2', 'OWASP', 'Cyber Resilience Act',
  'HIPAA',
  'GLBA', 'PCI DSS', 'DORA',
  'FERPA',
  'AI Act', 'ISO 42001', 'ISO 23894', 'ISO 42005', 'NIST AI RMF',
  'WCAG', 'VPAT', 'Section 508', 'EN 301 549',
];

const PRIVACY_MEMBERS = ['gdpr', 'ccpa-cpra', 'iso-27701', 'iso-27018', 'iso-27555', 'eu-data-act'];

const FABRICATION_GUARDS = [
  'GDPR certified',
  'certified GDPR',
  'we are GDPR compliant',
  'certificazione GDPR',
  'certificati GDPR',
  'siamo conformi al GDPR',
];

describe('megamenu — same nature as the overview, everything leads to L2', () => {
  test('home /en/ nav SSR carries trigger, all-entry, sector groups, anchor tiles', async () => {
    const res = await fetch(`${BASE}/en/`);
    const html = await res.text();
    expect(html).toContain('Compliances');
    expect(html).toContain('All compliances');
    expect(html).toContain('href="/en/compliance/"');
    // sector groups are visible in the menu — same nature as the overview
    expect(html).toContain('Privacy &amp; Data Protection');
    // privacy tiles are LIVE anchors into the sector page — L2 + section
    expect(html).toContain('href="/en/compliance/privacy/#gdpr"');
    expect(html).toContain('href="/en/compliance/privacy/#ccpa-cpra"');
  });

  test('home /it/ nav SSR carries the Italian chrome and anchors', async () => {
    const res = await fetch(`${BASE}/it/`);
    const html = await res.text();
    expect(html).toContain('Tutte le compliances');
    expect(html).toContain('href="/it/compliance/privacy/#gdpr"');
  });

  test('no dead-end links — tiles of missing sector pages carry no href', async () => {
    const res = await fetch(`${BASE}/en/`);
    const html = await res.text();
    // sec-it/health/… pages do not exist yet — no href may target them
    const dead = html.match(/href="\/en\/compliance\/(sec-it|health|fintech|education|ai-governance|accessibility)[^"]*"/g) ?? [];
    expect(dead, `dead-end links found: ${dead.join(', ')}`).toHaveLength(0);
  });

  test('acronym routes NEVER exist — /en/compliance/gdpr/ is not a page', async () => {
    const res = await fetch(`${BASE}/en/compliance/gdpr/`);
    expect(res.status).not.toBe(200);
  });
});

describe('overview /compliance/ — the L1 catalog in all six languages', () => {
  for (const lang of LANGS) {
    test(`/${lang}/compliance/ renders 200 with all 29 family members`, async () => {
      const { status, fragments } = await visibleText(`/${lang}/compliance/`);
      expect(status).toBe(200);
      const text = fragments.join(' ');
      for (const name of FAMILY) {
        expect(text, `missing family member ${name} in /${lang}/`).toContain(name);
      }
    });

    test(`/${lang}/compliance/ NEVER carries certification self-claims`, async () => {
      const { fragments } = await visibleText(`/${lang}/compliance/`);
      const text = fragments.join(' ');
      for (const guard of FABRICATION_GUARDS) {
        expect(text, `fabrication guard hit in /${lang}/: ${guard}`).not.toContain(guard);
      }
    });

    test(`/${lang}/compliance/ privacy tiles are live anchors, other sectors inert`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/`);
      const html = await res.text();
      expect(html).toContain(`href="/${lang}/compliance/privacy/#gdpr"`);
      const dead = html.match(new RegExp(`href="/${lang}/compliance/(sec-it|health|fintech|education|ai-governance|accessibility)[^"]*"`, 'g')) ?? [];
      expect(dead, `dead-end links in /${lang}/ overview`).toHaveLength(0);
    });
  }
});

describe('sector page /compliance/privacy/ — super-hero + series of section heroes', () => {
  for (const lang of LANGS) {
    test(`/${lang}/compliance/privacy/ renders 200 with sector hero and all 6 sections`, async () => {
      const { status, fragments } = await visibleText(`/${lang}/compliance/privacy/`);
      expect(status).toBe(200);
      const text = fragments.join(' ');
      // the super-hero carries the sector name as the page identity
      expect(text).toMatch(/Priv|Datenschutz|Confidentialit/i);
      // all six privacy acronyms appear as sections
      for (const name of ['GDPR', 'CCPA+CPRA', 'ISO 27701', 'ISO 27018', 'ISO 27555', 'EU Data Act']) {
        expect(text, `missing section ${name} in /${lang}/privacy`).toContain(name);
      }
    });

    test(`/${lang}/compliance/privacy/ carries section anchors for every acronym`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/privacy/`);
      const html = await res.text();
      for (const anchor of PRIVACY_MEMBERS) {
        expect(html, `missing anchor id=${anchor}`).toContain(`id="${anchor}"`);
      }
    });

    test(`/${lang}/compliance/privacy/ GDPR section carries the deep proof content`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/privacy/`);
      const html = await res.text();
      const { fragments } = await visibleText(`/${lang}/compliance/privacy/`);
      const text = fragments.join(' ');
      // the flagship visual — the FLE backup-by-construction proof
      expect(html).toContain('data-proof="fle-backup"');
      // the regulation map and the two flagship articles
      expect(text).toMatch(/Art\. 32/);
      expect(text).toMatch(/Art\. 17/);
      // the honesty box — roadmap truth never implied as shipped
      expect(text).toMatch(/in sviluppo attivo|in active development|aktive[rn] Entwicklung|en desarrollo activo|em desenvolvimento ativo|en cours de développement/i);
      // NEVER certification self-claims
      for (const guard of FABRICATION_GUARDS) {
        expect(text, `fabrication guard hit: ${guard}`).not.toContain(guard);
      }
    });
  }
});

describe('canonization discipline — previews are dead forever', () => {
  test('/en/preview/compliance/ no longer exists', async () => {
    const res = await fetch(`${BASE}/en/preview/compliance/`);
    expect(res.status).not.toBe(200);
  });
  test('/en/preview/compliance-gdpr/ no longer exists — canonized into the privacy page', async () => {
    const res = await fetch(`${BASE}/en/preview/compliance-gdpr/`);
    expect(res.status).not.toBe(200);
  });
});
