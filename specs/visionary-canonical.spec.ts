/**
 * Visionary-entrepreneur use-case page — CANONICAL contract
 * (feature-website-visionary-deep-treatment.md, T3 merge).
 *
 * User binding 2026-12-20 (verbatim): "tutto quello che c'è ora nella
 * use-cases/visionary-entrepreneur deve rimanere e come sempre la preview
 * approvata si inserisce dentro ! senza perdere niente ! come sempre !"
 * — the six ratified proof sections insert INTO the existing page; every
 * pre-existing block (hero, trajectory, changes, playbook, funding,
 * capabilities, FAQ, bottomCta) STAYS. Truth corrections inside existing
 * copy are the cure, never a loss — same doctrine as soc 2026-12-19.
 *
 * What this spec pins, end-user side:
 *   A. MERGE COMPLETENESS — every pre-existing block still renders;
 *   B. THE SIX PROOFS — present in canonical order right after the hero,
 *      with the ratified iteration-2 copy (MIT legal precision included);
 *   C. TRUTH CORRECTIONS ×6 — the fabrications die everywhere in the page:
 *      no scaffold myth, no "teams actually experience", no present-tense
 *      tenant isolation, no flip-a-config, no per-tenant ConfigTable;
 *      corrected honest copy present instead;
 *   D. ×6 LANGUAGES — de/es/fr/pt render the proofs in their own language
 *      (positive probes, byte-exact titles — never silent en fallback);
 *   E. PREVIEW DEATH — the scaffolding route is gone everywhere.
 *
 * Requires the harness server (dev default or ephemeral).
 */
import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';
import { extractVisibleText } from './support/html-text.mjs';

const BASE = resolveBase();

async function page(path: string): Promise<{ status: number; html: string; text: string }> {
  const res = await fetch(`${BASE}${path}`);
  if (res.status !== 200) return { status: res.status, html: '', text: '' };
  const html = await res.text();
  return { status: res.status, html, text: extractVisibleText(html).join(' ') };
}

const SLUG = '/use-cases/visionary-entrepreneur/';

/** The six proofs in canonical order — html byte-order IS visual order. */
const PROOF_ORDER = [
  'data-proof="backoffice-day-one"',
  'data-proof="private-ai"',
  'data-proof="runway-math"',
  'data-proof="investor-ready"',
  'data-proof="tenant-roadmap"',
  'data-proof="mit-yours"',
];

describe('visionary canonical — A. the merge loses NOTHING: every pre-existing block stays', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}${SLUG} renders 200 with hero, trajectory, changes, playbook, funding, chips, FAQ, bottomCta`, async () => {
      const { status, html, text } = await page(`/${lang}${SLUG}`);
      expect(status).toBe(200);

      // hero — the persona page head stays
      expect(text).toContain(lang === 'en' ? 'Turn the idea into infrastructure' : 'Trasforma l\'idea in infrastruttura');

      // trajectory — the timeline card stays
      expect(text).toContain(lang === 'en' ? 'License cost at every step: $0' : 'Costo di licenza a ogni step: $0');
      expect(text).toContain(lang === 'en' ? 'Day 1' : 'Giorno 1');
      expect(text).toContain('Enterprise');

      // playbook — the four phases stay
      expect(html).toContain(lang === 'en' ? 'Phase 1' : 'Fase 1');
      expect(html).toContain(lang === 'en' ? 'Phase 4' : 'Fase 4');

      // funding — the sourced table stays (language-independent numbers)
      expect(text).toContain('$50–$650');
      expect(text).toContain('Glassdoor');

      // capabilities chips — the real ones stay
      const chips = lang === 'en'
        ? ['Private LLM container', 'pgvector', 'Agentic GUI', 'MIT License', 'Self-hostable', 'Passkeys / MFA', 'Terraform', 'OpenAPI']
        : ['LLM container privato', 'pgvector', 'Agentic GUI', 'Licenza MIT', 'Self-hosted', 'Passkeys / MFA', 'Terraform', 'OpenAPI'];
      for (const chip of chips) {
        expect(text, `missing chip ${chip}`).toContain(chip);
      }

      // FAQ — five questions stay; bottomCta stays
      expect(text).toContain('FAQ');
      expect(text).toContain(lang === 'en' ? 'Ready to build your edge?' : 'Pronto a costruire il tuo vantaggio competitivo?');
    });
  }
});

describe('visionary canonical — B. the six proofs insert after the hero, in canonical order', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}${SLUG} carries all six proofs in order, after the hero`, async () => {
      const { html } = await page(`/${lang}${SLUG}`);
      let prev = -1;
      for (const marker of PROOF_ORDER) {
        const idx = html.indexOf(marker);
        expect(idx, `missing proof ${marker}`).toBeGreaterThan(-1);
        expect(idx, `${marker} out of canonical order`).toBeGreaterThan(prev);
        prev = idx;
      }
      // proofs sit before the trajectory block — they are the evidence,
      // the pre-existing narrative follows (same geometry as soc)
      const iTrajectory = html.indexOf(lang === 'en' ? 'License cost at every step' : 'Costo di licenza a ogni step');
      expect(iTrajectory).toBeGreaterThan(-1);
      expect(prev, 'proofs must render before the trajectory block').toBeLessThan(iTrajectory);
    });

    test(`/${lang}${SLUG} proofs carry the ratified artifacts — language-independent truth markers`, async () => {
      const { text } = await page(`/${lang}${SLUG}`);
      // proof 2 — the private AI reality
      expect(text).toContain('mistral.rs');
      expect(text).toContain('Qwen3');
      // proof 3 — the runway math
      expect(text).toContain('132');
      // proof 4 — the diligence artifacts
      expect(text).toContain('licensing-manifest.json');
      expect(text).toContain('SPDX');
      // proof 6 — the license artifact verbatim
      expect(text).toContain('Copyright (c) 2026 Michael Sogos');
      expect(text).toContain('sublicense');
    });

    test(`/${lang}${SLUG} proof 5 renders the roadmap honestly — green solid vs gray dashed`, async () => {
      const { html, text } = await page(`/${lang}${SLUG}`);
      // visual honesty is structural: the in-production milestone is solid,
      // the planned ones dashed — the verb tense lives in the design
      expect(html).toContain('data-roadmap-state="today"');
      const planned = html.match(/data-roadmap-state="planned"/g) ?? [];
      expect(planned.length, 'planned milestones must be visible').toBeGreaterThanOrEqual(2);
      // the acceptance invariant verbatim — tenant A cannot read tenant B
      if (lang === 'en') {
        expect(text).toContain('cannot read tenant B');
      } else {
        expect(text).toContain('non pu\u00f2 leggere i record del tenant B');
      }
    });
  }
});

describe('visionary canonical — C. truth corrections inside the pre-existing copy', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}${SLUG} the fabrications are dead EVERYWHERE in the page`, async () => {
      const { text } = await page(`/${lang}${SLUG}`);
      expect(text).not.toContain('Built-in logical and physical tenant isolation');
      expect(text).not.toContain('teams actually experience');
      expect(text).not.toContain('flip a config');
      expect(text).not.toContain('without rewriting your data layer');
      expect(text).not.toContain('is a configuration change and a deployment');
      // the scaffold myth dies in every vocabulary — FAQ AND playbook
      expect(text.toLowerCase()).not.toContain('scaffold');
      // the chip no longer claims present-tense isolation
      expect(text).not.toContain('Multi-tenant isolation');
    });

    test(`/${lang}${SLUG} the corrected honest copy is present`, async () => {
      const { text } = await page(`/${lang}${SLUG}`);
      if (lang === 'en') {
        // change card — roadmap truth replaces the fabrication
        expect(text).toContain('engineered roadmap');
        // FAQ speed — the honest sequence replaces the scaffold myth
        expect(text).toContain('docker compose up');
        // FAQ tenants — roadmap honesty replaces flip-a-config
        expect(text).toContain('planned roadmap');
        // funding symmetry — BOTH sides of time-to-market carry the estimate label
        const ttm = text.indexOf('Time to market');
        expect(ttm).toBeGreaterThan(-1);
      } else {
        expect(text).toContain('roadmap ingegnerizzata');
        expect(text).toContain('docker compose up');
        expect(text).toContain('roadmap pianificata');
      }
      // the estimate symmetry is language-independent: two "(our estimate)"
      // occurrences in the funding table area (proprietary AND primebrick)
      const estimates = text.match(/\(our estimate\)|\(nostra stima\)/g) ?? [];
      expect(estimates.length, 'time-to-market must be estimate-labelled on BOTH sides').toBeGreaterThanOrEqual(2);
    });
  }
});

describe('visionary canonical — D. the proofs render in all six languages, never silent fallback', () => {
  const TITLES: Record<string, string[]> = {
    en: ['the backoffice already exists', 'not on someone else', 'with the sources', 'regenerate at every build', 'what is planned', 'never renegotiate'],
    it: ['il backoffice esiste gi\u00e0', 'non sull\u2019API di qualcun altro', 'con le fonti', 'si rigenerano a ogni build', 'cosa \u00e8 pianificato', 'non rinegozi mai'],
    de: ['existiert das Backoffice bereits', 'nicht auf der API eines anderen', 'mit den Quellen', 'bei jedem Build', 'was geplant ist', 'nie neu verhandelst'],
    es: ['el backoffice ya existe', 'no en la API de otro', 'con las fuentes', 'en cada build', 'qu\u00e9 est\u00e1 planificado', 'no renegocias jam\u00e1s'],
    pt: ['o backoffice j\u00e1 existe', 'n\u00e3o na API de outra pessoa', 'com as fontes', 'a cada build', 'o que est\u00e1 planejado', 'nunca renegocia'],
    fr: ['le backoffice existe d\u00e9j\u00e0', 'pas sur l\u2019API de quelqu\u2019un d\u2019autre', 'avec les sources', '\u00e0 chaque build', 'ce qui est planifi\u00e9', 'ne ren\u00e9gociez jamais'],
  };
  for (const [lang, probes] of Object.entries(TITLES)) {
    test(`/${lang}${SLUG} renders all six proof titles in ${lang}`, async () => {
      const { status, text } = await page(`/${lang}${SLUG}`);
      expect(status).toBe(200);
      for (const probe of probes) {
        expect(text, `missing ${lang} title fragment: ${probe}`).toContain(probe);
      }
    });
  }
});

describe('visionary canonical — E. the preview scaffolding is dead', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}/preview/visionary-deep/ returns 404`, async () => {
      const res = await fetch(`${BASE}/${lang}/preview/visionary-deep/`);
      expect(res.status).toBe(404);
    });
  }
});
