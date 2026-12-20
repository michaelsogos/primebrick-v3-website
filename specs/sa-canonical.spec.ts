/**
 * Solution-architect use-case page — CANONICAL contract
 * (feature-website-solution-architect-deep-treatment.md, SA3 merge).
 *
 * User binding inherited from the program (verbatim, visionary lane
 * 2026-12-20): "tutto quello che c'è ora nella use-cases deve rimanere
 * e come sempre la preview approvata si inserisce dentro ! senza perdere
 * niente !" — the seven ratified proof sections insert INTO the existing
 * page; every pre-existing TRUE block STAYS. Truth corrections inside
 * existing copy are the cure, never a loss. Structural exceptions, same
 * doctrine as the cto ROI table — a fabrication cannot be "preserved":
 *   · the deployment matrix DIES (6/7 rows fabricated, census A.3) — its
 *     narrative territory is covered honestly by proof 5 (deploy-honest)
 *   · the invented compliance sample-report block DIES (build #4827 never
 *     existed, all-PASS vanity rows) — territory covered by proof 7
 *
 * What this spec pins, end-user side:
 *   A. MERGE COMPLETENESS — every pre-existing true block still renders;
 *   B. THE SEVEN PROOFS — present in canonical order right after the hero;
 *   C. TRUTH CORRECTIONS — census fabrications dead everywhere in the page
 *      (cloud artifacts, cadence, physical-isolation present-tense, ADRs,
 *      region pinning, personalized-walkthrough promise);
 *   D. ×6 LANGUAGES — de/es/fr/pt render the proofs in their own language;
 *   E. PREVIEW DEATH — the scaffolding route is gone everywhere.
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

const SLUG = '/use-cases/solution-architect/';

/** The seven proofs in canonical order — html byte-order IS visual order. */
const PROOF_ORDER = [
  'data-proof="layer-spine"',
  'data-proof="observability-wiring"',
  'data-proof="encryption-architecture"',
  'data-proof="multi-tenant-honest"',
  'data-proof="deploy-honest"',
  'data-proof="aloneware"',
  'data-proof="compliance-evidence"',
];

describe('sa canonical — A. the merge loses NOTHING true: every pre-existing block stays', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}${SLUG} renders 200 with hero, architecture layers, change cards, chips, FAQ, bottomCta`, async () => {
      const { status, text } = await page(`/${lang}${SLUG}`);
      expect(status).toBe(200);

      // hero — the persona head stays
      expect(text).toContain(lang === 'en' ? 'Architecture that survives' : 'Architettura che sopravvive');

      // architecture overview stays — five layers
      expect(text).toContain(lang === 'en' ? '// Architecture overview' : "// Panoramica dell'architettura");
      expect(text).toContain('Presentation Layer');
      expect(text).toContain('Domain Layer');

      // true change cards stay
      expect(text).toContain(lang === 'en' ? 'Layered architecture with clear boundaries' : 'Architettura a layer con confini chiari');
      expect(text).toContain(lang === 'en' ? 'Observability built in' : 'Osservabilità integrata');
      expect(text).toContain(lang === 'en' ? 'No vendor lock-in' : 'Nessun vendor lock-in');

      // capabilities chips — the TRUE ones stay
      for (const chip of ['OpenTelemetry', 'pgvector', lang === 'en' ? 'MIT License' : 'Licenza MIT']) {
        expect(text, `missing chip ${chip}`).toContain(chip);
      }

      // FAQ + bottomCta stay
      expect(text).toContain(lang === 'en' ? 'Solution Architect FAQ' : 'FAQ Solution Architect');
    });
  }
});

describe('sa canonical — B. the seven proofs insert after the hero, in canonical order', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}${SLUG} carries all seven proofs in order, after the hero and before the architecture block`, async () => {
      const { html } = await page(`/${lang}${SLUG}`);
      let prev = -1;
      for (const marker of PROOF_ORDER) {
        const idx = html.indexOf(marker);
        expect(idx, `missing proof ${marker}`).toBeGreaterThan(-1);
        expect(idx, `${marker} out of canonical order`).toBeGreaterThan(prev);
        prev = idx;
      }
      const iHero = html.indexOf(lang === 'en' ? 'Architecture that survives' : 'Architettura che sopravvive');
      const iFirst = html.indexOf(PROOF_ORDER[0]);
      expect(iHero).toBeGreaterThan(-1);
      expect(iFirst).toBeGreaterThan(iHero);
      const iArch = html.indexOf(lang === 'en' ? '// Architecture overview' : '// Panoramica');
      expect(iArch).toBeGreaterThan(-1);
      expect(prev, 'proofs must render before the architecture block').toBeLessThan(iArch);
    });

    test(`/${lang}${SLUG} proofs carry the ratified artifacts — language-independent truth markers`, async () => {
      const { text } = await page(`/${lang}${SLUG}`);
      // proof 1 — the real cloneable artifacts
      expect(text).toContain('primebrick-dal-pg');
      // proof 2 — the wired telemetry reality
      expect(text).toContain('trace_id');
      // proof 3 — the real key machinery
      expect(text).toContain('AES-GCM');
      expect(text).toContain('dek-custody');
      // proof 5 — the real deploy files
      expect(text).toContain('docker-compose');
      // proof 6 — the measured aloneware evidence
      expect(text).toContain('73%');
      expect(text).toContain('Appian');
    });
  }
});

describe('sa canonical — C. truth corrections: census fabrications dead everywhere in the page', () => {
  for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr']) {
    test(`/${lang}${SLUG} carries zero cloud-artifact fabrications`, async () => {
      const { text } = await page(`/${lang}${SLUG}`);
      // the deployment matrix and every cloud artifact claim die — census A.3
      expect(text).not.toContain('Helm');
      expect(text).not.toContain('Bicep');
      expect(text).not.toContain('CloudFormation');
      expect(text).not.toContain('Azure Container Apps');
      expect(text).not.toContain('Cloud Run');
      expect(text).not.toContain('Alibaba');
      expect(text).not.toContain('Multi-region K8s');
      expect(text).not.toContain('Terraform templates');
      expect(text).not.toContain('ECS / EKS');
      expect(text).not.toContain('ECS/EKS');
      // the invented build and vanity sample report die
      expect(text).not.toContain('#4827');
      // public ADRs die — census KO
      expect(text).not.toContain('ADR');
      // the cadence fabrication dies (P28 doctrine)
      expect(text).not.toContain('on every build');
      expect(text).not.toContain('a ogni build');
      expect(text).not.toContain('bei jedem Build');
      // region pinning dies
      expect(text).not.toContain('region pinning');
      // the personalized-service promise dies
      expect(text).not.toContain('walk you through');
      expect(text).not.toContain('ti accompagniamo');
      // multi-cloud chips die
      expect(text).not.toContain('Multi-cloud deploy');
    });

    test(`/${lang}${SLUG} physical tenant isolation is never claimed present-tense`, async () => {
      const { text } = await page(`/${lang}${SLUG}`);
      // census A.4 KO — the DAL has zero tenant enforcement; the honest truth
      // is production-today + roadmap (proof 4). The fabricated FAQ phrasing dies.
      expect(text).not.toContain("you don't write tenant_id filters");
      expect(text).not.toContain('logical and physical tenant isolation built into the data layer');
      expect(text).not.toContain('isolamento logico e fisico dei tenant integrato nel data layer');
    });
  }
});

describe('sa canonical — D. the proofs render in all six languages, never silent fallback', () => {
  const TITLES: Record<string, string[]> = {
    en: ['dependencies point one way', 'telemetry is wired', 'not a drawer', 'said out loud', 'Where containers run', 'ten years', 'admits its own age'],
    it: ['dipendenze puntano in una direzione', 'telemetria è cablata', 'non un cassetto', 'detto ad alta voce', 'Dove girano container', 'dieci anni', 'ammette la propria età'],
    de: ['Abhängigkeiten zeigen in eine Richtung', 'Telemetrie ist verdrahtet', 'keine Schublade', 'laut ausgesprochen', 'Wo Container laufen', 'zehn Jahre', 'gibt sein Alter zu'],
    es: ['dependencias apuntan en una dirección', 'telemetría está cableada', 'no un cajón', 'dicho en voz alta', 'Donde corren contenedores', 'diez años', 'admite su propia edad'],
    pt: ['dependências apontam em uma direção', 'telemetria é cabeada', 'não uma gaveta', 'dito em voz alta', 'Onde contêineres rodam', 'dez anos', 'admite a própria idade'],
    fr: ['dépendances pointent dans une direction', 'télémétrie est câblée', 'pas un tiroir', 'dit à voix haute', 'Là où tournent les conteneurs', 'dix ans', 'admet son propre âge'],
  };
  for (const [lang, probes] of Object.entries(TITLES)) {
    test(`/${lang}${SLUG} renders all seven proof title fragments in ${lang}`, async () => {
      const { status, text } = await page(`/${lang}${SLUG}`);
      expect(status).toBe(200);
      for (const probe of probes) {
        expect(text, `missing ${lang} title fragment: ${probe}`).toContain(probe);
      }
    });
  }
});

describe('sa canonical — E. the preview scaffolding is dead', () => {
  for (const lang of ['en', 'it', 'de']) {
    test(`/${lang}/preview/sa-deep/ is gone`, async () => {
      const res = await fetch(`${BASE}/${lang}/preview/sa-deep/`);
      expect(res.status).toBe(404);
    });
  }
});
