/**
 * Visionary-deep preview — iteration contract (feature-website-visionary-deep-treatment.md,
 * 2026-12-20). The preview is disposable scaffolding en/it only, but its
 * end-user truths are pinned from the first write:
 *
 *   - the six proof sections render in the canonical order ratified by the
 *     user (2026-12-20, "D1 - tutte"): backoffice-day-one → private-ai →
 *     runway-math → investor-ready → tenant-roadmap → mit-yours;
 *   - every section carries its recreation frame — the visual explains
 *     itself, never narration (soc doctrine, ratified iter-10);
 *   - the census-verified truth markers are present (mistral.rs/Qwen3,
 *     pgvector, SPDX, the sourced funding numbers, the real license text);
 *   - the tenant-roadmap section is honestly forward-looking: what runs
 *     today is labelled as running today, what is planned is labelled as
 *     planned — never present-tense isolation claims (user decision D2);
 *   - the fabrications of the old copy are dead forever: no "Built-in
 *     logical and physical tenant isolation", no "teams actually
 *     experience", no scaffold-command myth, no flip-a-config pivot myth;
 *   - scaffolding is en/it only — the other languages must NOT render it.
 *
 * Requires the harness server (dev default or ephemeral).
 */
import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';
import { extractVisibleText } from './support/html-text.mjs';

const BASE = resolveBase();

async function visibleText(path: string): Promise<{ status: number; fragments: string[] }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, fragments: res.status === 200 ? extractVisibleText(await res.text()) : [] };
}

/** The canonical section order — user-ratified composition (2026-12-20). */
const SECTION_ORDER = [
  'backoffice-day-one',
  'private-ai',
  'runway-math',
  'investor-ready',
  'tenant-roadmap',
  'mit-yours',
];

describe('visionary-deep preview — iteration 1: the six proofs render in canonical order', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}/preview/visionary-deep/ renders 200 with all six sections in canonical byte order`, async () => {
      const res = await fetch(`${BASE}/${lang}/preview/visionary-deep/`);
      expect(res.status).toBe(200);
      const html = await res.text();
      let prev = -1;
      for (const key of SECTION_ORDER) {
        const i = html.indexOf(`data-proof="${key}"`);
        expect(i, `section ${key} missing`).toBeGreaterThan(-1);
        expect(i, `section ${key} out of order`).toBeGreaterThan(prev);
        prev = i;
      }
    });

    test(`/${lang}/preview/visionary-deep/ every section carries its recreation frame`, async () => {
      const res = await fetch(`${BASE}/${lang}/preview/visionary-deep/`);
      const html = await res.text();
      for (const key of SECTION_ORDER) {
        expect(html, `recreation frame missing for ${key}`).toContain(`data-proof-recreation="${key}"`);
      }
    });

    test(`/${lang}/preview/visionary-deep/ — the census-verified truth markers are present`, async () => {
      const { fragments } = await visibleText(`/${lang}/preview/visionary-deep/`);
      const text = fragments.join(' ');
      // private-ai: the real shipped stack (census 2026-12-20 — compose file,
      // llm-provider default, pgvector RAG in the orchestrator)
      expect(text).toContain('mistral.rs');
      expect(text).toContain('Qwen3');
      expect(text).toContain('pgvector');
      // runway-math: the sourced numbers survive — the year-1 total and a
      // visible source name (funding table census: already spec-pinned,
      // elevated never rewritten)
      expect(text).toContain('$132k');
      expect(text).toContain('Glassdoor');
      // investor-ready: the license-hygiene artifact is real — the SDK ships
      // licensing-manifest.json + SPDX SBOM (package.json:38-40)
      expect(text).toContain('SPDX');
      expect(text).toContain('ISO 27001');
      // mit-yours: the license artifact is English in every locale — the real
      // LICENSE file is English; a translated license would be a lie
      expect(text).toContain('Permission is hereby granted');
    });

    test(`/${lang}/preview/visionary-deep/ — tenant-roadmap is honestly forward-looking`, async () => {
      const res = await fetch(`${BASE}/${lang}/preview/visionary-deep/`);
      const html = await res.text();
      const iStart = html.indexOf('data-proof="tenant-roadmap"');
      const iEnd = html.indexOf('data-proof="mit-yours"');
      expect(iStart).toBeGreaterThan(-1);
      const slice = html.slice(iStart, iEnd);
      // the two states must be visually distinct and both present: what is
      // true today is labelled as running today, the enforcement work is
      // labelled as planned — never one blended present-tense capability
      expect(slice).toContain('data-roadmap-state="today"');
      expect(slice).toContain('data-roadmap-state="planned"');
      const { fragments } = await visibleText(`/${lang}/preview/visionary-deep/`);
      const text = fragments.join(' ');
      if (lang === 'en') {
        expect(text).toContain('in production today');
        expect(text).toContain('planned');
      } else {
        expect(text).toContain('in produzione oggi');
        expect(text).toContain('pianificato');
      }
    });

    test(`/${lang}/preview/visionary-deep/ — the fabrications of the old copy are dead`, async () => {
      const { fragments } = await visibleText(`/${lang}/preview/visionary-deep/`);
      const text = fragments.join(' ');
      // the present-tense tenant-isolation fabrication (census KO 2026-12-20)
      expect(text).not.toContain('Built-in logical and physical tenant isolation');
      expect(text).not.toContain('Isolamento logico e fisico');
      // the empirical claim over users that do not exist (pre-launch)
      expect(text).not.toContain('teams actually experience');
      expect(text).not.toContain('i team sperimentano davvero');
      // the scaffold-command myth — no single scaffold command exists
      // (census: onboarding is a documented multi-step sequence)
      expect(text).not.toMatch(/[Ss]caffold/);
      // the pivot flip-a-config distortion — ConfigTable is microservice
      // configuration, never per-tenant settings
      expect(text).not.toContain('flip a config');
      expect(text).not.toContain('ConfigTable');
      // the rewrite promise in present tense — the roadmap may only speak
      // forward, never claim the data layer already survives the pivot
      expect(text).not.toContain('without rewriting your data layer');
      expect(text).not.toContain('senza riscrivere il data layer');
    });

    test(`/${lang}/preview/visionary-deep/ iteration 2 — the MIT condition is legally precise, never colloquial`, async () => {
      // user correction 2026-12-20: "obbligo di copyright ! e da quando ?" —
      // the license condition is verbatim "the copyright notice AND this
      // permission notice shall be included in all copies" — and it triggers
      // only on redistribution, never on mere execution. The page that teaches
      // the license cannot itself be imprecise about the license.
      const { fragments } = await visibleText(`/${lang}/preview/visionary-deep/`);
      const text = fragments.join(' ');
      if (lang === 'en') {
        expect(text).toContain('the copyright notice and the license text');
        expect(text).toContain('even that never triggers');
        expect(text).not.toContain('obligation: keep the copyright notice');
      } else {
        expect(text).toContain('la nota di copyright e il testo della licenza');
        expect(text).toContain('non attiva nemmeno quella');
        expect(text).not.toContain('obbligo: mantenere la nota di copyright');
      }
    });

    test(`/${lang}/preview/visionary-deep/ — section titles are fact-truth, never rhetoric`, async () => {
      const { fragments } = await visibleText(`/${lang}/preview/visionary-deep/`);
      const text = fragments.join(' ');
      if (lang === 'en') {
        expect(text).toContain('the backoffice already exists');
        expect(text).toContain('The model runs in a container you own');
        expect(text).toContain('What year one costs');
        expect(text).toContain('regenerate at every build');
        expect(text).toContain('what runs today, what is planned');
        expect(text).toContain('The license you can actually read');
      } else {
        expect(text).toContain('il backoffice esiste già');
        expect(text).toContain('Il modello gira in un container tuo');
        expect(text).toContain('Quanto costa il primo anno');
        expect(text).toContain('si rigenerano a ogni build');
        expect(text).toContain('cosa gira oggi, cosa è pianificato');
        expect(text).toContain('La licenza che puoi leggere davvero');
      }
    });
  }

  for (const lang of ['de', 'es', 'fr', 'pt']) {
    test(`/${lang}/preview/visionary-deep/ does NOT render — scaffolding is en/it only`, async () => {
      const res = await fetch(`${BASE}/${lang}/preview/visionary-deep/`);
      expect(res.status).toBe(404);
    });
  }
});
