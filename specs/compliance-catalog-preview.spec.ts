/**
 * Compliance catalog preview — iteration contract (feature-website-compliance-pages.md,
 * 2026-12-18, iteration 2). User feedback on iteration 1: "perché sto guardando
 * una pagina sul GDPR e basta? non mi torna" — the pilot page was an orphan:
 * the FAMILY is the product, not the single page. This spec pins the family
 * skeleton end-user truths:
 *
 *   - /{en,it}/preview/compliance/ renders the catalog — the megamenu's
 *     "Tutte le compliances" target in preview form;
 *   - all 7 ratified sectors are visible (Part K7 — never reordered/renamed
 *     silently) and all 29 acronym tiles are present — the full family map;
 *   - the GDPR tile is LIVE: it links to the GDPR preview — the only
 *     canonized-content page of iteration 1;
 *   - the navigation loop is closed: the GDPR preview links BACK to the
 *     catalog — no orphan pages;
 *   - NEVER certification promises — same enabler doctrine as the pages;
 *   - scaffolding en/it only.
 *
 * Requires the harness server — on the user's machine it reuses the live
 * dev server on :4321 (the strongest prova del 9: the exact surface the
 * user looks at).
 */
import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';
import { extractVisibleText } from './support/html-text.mjs';

const BASE = resolveBase();

async function visibleText(path: string): Promise<{ status: number; fragments: string[] }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, fragments: res.status === 200 ? extractVisibleText(await res.text()) : [] };
}

/** The 29 family members — proper nouns, language-agnostic (Part K8 inventory). */
const FAMILY = [
  // Privacy & Data Protection
  'GDPR', 'CCPA+CPRA', 'ISO 27701', 'ISO 27018', 'ISO 27555', 'EU Data Act',
  // Sec IT — Security & Cyber Resilience
  'ISO 27001', 'ISO 27002', 'ISO 27017', 'SOC 2', 'NIST CSF', 'CISA ZTMM', 'NIS2', 'OWASP', 'Cyber Resilience Act',
  // Health
  'HIPAA',
  // FinTech
  'GLBA', 'PCI DSS', 'DORA',
  // Education
  'FERPA',
  // AI Governance
  'AI Act', 'ISO 42001', 'ISO 23894', 'ISO 42005', 'NIST AI RMF',
  // Accessibility
  'WCAG', 'VPAT', 'Section 508', 'EN 301 549',
];

const FABRICATION_GUARDS = [
  'GDPR certified',
  'certified GDPR',
  'we are GDPR compliant',
  'certificazione GDPR',
  'certificati GDPR',
  'siamo conformi al GDPR',
];

describe('compliance catalog preview — the family skeleton renders complete', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}/preview/compliance/ renders 200 with all 7 sectors`, async () => {
      const { status, fragments } = await visibleText(`/${lang}/preview/compliance/`);
      expect(status).toBe(200);
      const text = fragments.join(' ');
      if (lang === 'en') {
        expect(text).toContain('Privacy & Data Protection');
        expect(text).toContain('Security & Cyber Resilience');
        expect(text).toContain('Health');
        expect(text).toContain('FinTech');
        expect(text).toContain('Education');
        expect(text).toContain('AI Governance');
        expect(text).toContain('Accessibility');
      } else {
        expect(text).toContain('Privacy e protezione dei dati');
        expect(text).toContain('Sicurezza e cyber resilienza');
        expect(text).toContain('Sanità');
        expect(text).toContain('FinTech');
        expect(text).toContain('Istruzione');
        expect(text).toContain('Governance');
        expect(text).toContain('Accessibilità');
      }
    });

    test(`/${lang}/preview/compliance/ shows all 29 family members`, async () => {
      const { fragments } = await visibleText(`/${lang}/preview/compliance/`);
      const text = fragments.join(' ');
      for (const name of FAMILY) {
        expect(text, `missing family member ${name}`).toContain(name);
      }
    });

    test(`/${lang}/preview/compliance/ NEVER carries certification self-claims`, async () => {
      const { fragments } = await visibleText(`/${lang}/preview/compliance/`);
      const text = fragments.join(' ');
      for (const guard of FABRICATION_GUARDS) {
        expect(text, `fabrication guard hit: ${guard}`).not.toContain(guard);
      }
    });

    test(`/${lang}/preview/compliance/ GDPR tile is live and links to the GDPR preview`, async () => {
      const res = await fetch(`${BASE}/${lang}/preview/compliance/`);
      const html = await res.text();
      expect(html).toContain(`href="/${lang}/preview/compliance-gdpr/"`);
    });

    test(`navigation loop closed — /${lang}/preview/compliance-gdpr/ links back to the catalog`, async () => {
      const res = await fetch(`${BASE}/${lang}/preview/compliance-gdpr/`);
      const html = await res.text();
      expect(html).toContain(`href="/${lang}/preview/compliance/"`);
    });
  }

  test('scaffolding is en/it only — other languages must NOT render the catalog', async () => {
    for (const lang of ['de', 'es', 'pt', 'fr']) {
      const res = await fetch(`${BASE}/${lang}/preview/compliance/`);
      expect(res.status, `/${lang}/preview/compliance/ must not render — got ${res.status}`).not.toBe(200);
    }
  });
});
