/**
 * cto-deep preview — end-user contract for iteration 1 (scaffolding).
 *
 * The preview page /[lang]/preview/cto-deep/ is the working scaffold for the
 * CTO deep-treatment lane: seven proof sections, copy inline en+it, never
 * linked from production nav. This spec is the byte-exact contract of what
 * the visitor reads — written RED before implementation, GREEN after each
 * iteration, ratified section-by-section by the user.
 *
 * Canon: same shape as the visionary-deep preview spec (lane method).
 * Requires the dev server on http://localhost:4321 (override with BASE_URL).
 */
import { describe, test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolveBase } from './support/base-url.mjs';

const BASE = resolveBase();

async function getHtml(path: string): Promise<{ status: number; html: string }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, html: await res.text() };
}

function visibleText(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<style[\s\S]*?<\/style>/g, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ');
}

const SECTIONS = [
  'audit-evidence',
  'encryption-structure',
  'license-risk',
  'ai-perimeter',
  'observability',
  'tenant-roadmap',
  'cost-structure',
] as const;

describe('cto-deep preview — presence and ordering of the seven proof sections', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}/preview/cto-deep/ renders 200 with all seven sections in canonical order`, async () => {
      const { status, html } = await getHtml(`/${lang}/preview/cto-deep/`);
      expect(status).toBe(200);
      let prev = -1;
      for (const id of SECTIONS) {
        const i = html.indexOf(`data-proof="${id}"`);
        expect(i, `missing section ${id} in /${lang}/`).toBeGreaterThan(prev);
        prev = i;
      }
    });
  }
});

describe('cto-deep preview — byte-exact copy pins per section (en)', () => {
  test('audit-evidence: the scanner truth with the honest boundary', async () => {
    const { html } = await getHtml('/en/preview/cto-deep/');
    const text = visibleText(html);
    expect(text).toContain('regenerates at every build');
    expect(text).toContain('seventeen controls');
    expect(text).toContain('ISO 27001, NIS2, GDPR, CCPA and OWASP');
    expect(text).toContain('file-and-line evidence');
    expect(text).toContain('cannot prove your organization');
  });

  test('encryption-structure: fields, Shamir custody, rotation machine', async () => {
    const { html } = await getHtml('/en/preview/cto-deep/');
    const text = visibleText(html);
    expect(text).toContain('Encryption is the structure');
    expect(text).toContain('field level');
    expect(text).toContain('Shamir');
    expect(text).toContain('2-of-3');
    expect(text).toContain('rotation');
  });

  test('license-risk: the generated supply-chain artifacts', async () => {
    const { html } = await getHtml('/en/preview/cto-deep/');
    const text = visibleText(html);
    expect(text).toContain('License risk is measured');
    expect(html).toContain('licensing-manifest.json');
    expect(html).toContain('licensing-sbom.spdx.json');
    expect(text).toContain('SPDX');
  });

  test('ai-perimeter: private inference inside the infrastructure', async () => {
    const { html } = await getHtml('/en/preview/cto-deep/');
    const text = visibleText(html);
    expect(text).toContain('never leaves');
    expect(html).toContain('mistral.rs');
    expect(html).toContain('Qwen3');
    expect(text).toContain('pgvector');
  });

  test('observability: one trace across services, your APM not ours', async () => {
    const { html } = await getHtml('/en/preview/cto-deep/');
    const text = visibleText(html);
    expect(text).toContain('service boundaries');
    expect(html).toContain('traceparent');
    expect(text).toContain('OTLP');
    expect(text).toContain('does not ship a collector');
  });

  test('tenant-roadmap: the honesty section, same truth as visionary', async () => {
    const { html } = await getHtml('/en/preview/cto-deep/');
    const text = visibleText(html);
    expect(text).toContain('what runs today');
    expect(text).toContain('what is planned');
    expect(html).toContain('data-roadmap-state="today"');
    expect(html).toContain('data-roadmap-state="planned"');
    expect(text).toContain('will not call it a feature');
  });

  test('cost-structure: honest math, sources declared, estimates labeled', async () => {
    const { html } = await getHtml('/en/preview/cto-deep/');
    const text = visibleText(html);
    expect(text).toContain('the structure');
    expect(text).toContain('our estimate');
    expect(text).toContain('Glassdoor');
  });
});

describe('cto-deep preview — byte-exact copy pins (it)', () => {
  test('italian titles render localized in all seven sections', async () => {
    const { html } = await getHtml('/it/preview/cto-deep/');
    const text = visibleText(html);
    expect(text).toContain('si rigenera a ogni build');
    expect(text).toContain('La crittografia è la struttura');
    expect(text).toContain('Il rischio licenze si misura');
    expect(text).toContain('cosa gira oggi');
    expect(text).toContain('cosa è pianificato');
  });
});

describe('cto-deep preview — fabrication kills (mechanical absence, both languages)', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}/preview/cto-deep/ never contains the fabricated claims of the marketing-era page`, async () => {
      const { html } = await getHtml(`/${lang}/preview/cto-deep/`);
      const text = visibleText(html);
      // the invented executive metric
      expect(text).not.toContain('industry avg');
      expect(text).not.toContain('6 weeks');
      // the invented ROI math
      expect(text).not.toContain('$212k');
      expect(text).not.toContain('$520k');
      expect(text).not.toContain('Year-1 savings');
      // the fabricated social proof
      expect(text.toLowerCase()).not.toContain('every team that uses');
      // the present-tense multi-tenancy lie
      expect(text).not.toContain('Multi-tenancy is built in');
      expect(text).not.toContain('multi-tenancy, observability');
    });
  }
});

describe('cto-deep preview — scaffolding isolation', () => {
  for (const lang of ['de', 'es', 'fr', 'pt']) {
    test(`/${lang}/preview/cto-deep/ is 404 until canonization (copy exists en+it only)`, async () => {
      const { status } = await getHtml(`/${lang}/preview/cto-deep/`);
      expect(status).toBe(404);
    });
  }
});

describe('cto-deep preview — compact density geometry (iteration 2)', () => {
  // Iteration 2 ratifies the end-user density contract: sections must fit the
  // reading rhythm of one viewport each — no stretched dead panels, no narrow
  // column squeezing, no marketing-era padding inflation.
  //
  // Two layers, each sound in its own plane:
  //  - markup pins on the RENDERED section slices (what the visitor's browser
  //    receives) — utility-class presence is meaningful only inside the proof
  //    section markup, because Tailwind emits every used utility site-wide
  //    into the shared stylesheet and naive whole-page pins lie.
  //  - cascade pins on the COMPONENT SOURCES — Astro serves component styles
  //    as module scripts in dev, so percentage-height stretching cannot be
  //    pinned on rendered HTML at all; the source is the only honest plane.
  // The pixel-level proof lives in the browser measurement ledgered in the
  // lane plan (prova del 9, iteration 2).

  function sectionSlice(html: string, id: string): string {
    const pin = html.indexOf(`data-proof="${id}"`);
    expect(pin, `missing section ${id}`).toBeGreaterThan(-1);
    const start = html.lastIndexOf('<section', pin);
    const end = html.indexOf('</section>', pin);
    expect(start).toBeGreaterThan(-1);
    expect(end).toBeGreaterThan(pin);
    return html.slice(start, end);
  }

  for (const lang of ['en', 'it']) {
    for (const id of SECTIONS) {
      test(`/${lang}/ section ${id}: compact padding, wide container, no stretch in the rendered markup`, async () => {
        const { html } = await getHtml(`/${lang}/preview/cto-deep/`);
        const slice = sectionSlice(html, id);
        expect(slice).toContain('px-6 py-14');
        expect(slice).not.toContain('py-24');
        expect(slice).toContain('max-w-7xl');
        expect(slice).not.toContain('max-w-5xl');
        expect(slice).toContain('items-start');
        expect(slice).not.toContain('items-stretch');
        expect(slice).toContain('proof-facts');
        expect(slice).not.toContain('flex-direction: column; gap: 1.1rem;');
      });
    }
  }

  test('component sources: no percentage-height stretching anywhere in the recreation cascade', () => {
    const files = [
      'audit-evidence-proof.astro',
      'encryption-structure-proof.astro',
      'license-risk-proof.astro',
      'ai-perimeter-proof.astro',
      'observability-proof.astro',
      'tenant-roadmap-proof.astro',
      'cost-structure-proof.astro',
    ];
    for (const f of files) {
      const src = readFileSync(`src/components/preview/cto/${f}`, 'utf-8');
      expect(src, `${f} re-inflates with min-height`).not.toContain('min-height: 100%');
      expect(src, `${f} re-inflates with height`).not.toContain('height: 100%');
      // the responsive two-column facts density rule must exist
      expect(src, `${f} missing facts density grid`).toContain('grid-template-columns: repeat(2, minmax(0, 1fr))');
    }
  });
});
