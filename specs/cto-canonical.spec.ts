/**
 * CTO use-case page — CANONICAL contract
 * (feature-website-cto-deep-treatment.md, T3 merge).
 *
 * User binding inherited from the program (verbatim, visionary lane
 * 2026-12-20): "tutto quello che c'è ora nella use-cases deve rimanere
 * e come sempre la preview approvata si inserisce dentro ! senza perdere
 * niente !" — the seven ratified proof sections insert INTO the existing
 * page; every pre-existing block (hero, executive, change cards, risk
 * matrix, auditor flow, capabilities, FAQ, bottomCta) STAYS. Truth
 * corrections inside existing copy are the cure, never a loss — same
 * doctrine as visionary/soc. The single structural exception, ratified
 * in chat across the preview iterations: the invented ROI table DIES —
 * its narrative territory is replaced by the honest sourced math of
 * proof 7 (cost-structure), because a fabrication cannot be "preserved".
 *
 * What this spec pins, end-user side:
 *   A. MERGE COMPLETENESS — every pre-existing block still renders;
 *   B. THE SEVEN PROOFS — present in canonical order right after the hero,
 *      with the ratified iteration-5 truth (multi-tenant capability exists,
 *      enforcement planned; AI ownership not cage; three-worlds compliance);
 *   C. TRUTH CORRECTIONS — the fabrications die everywhere in the page:
 *      no industry-avg benchmark, no ROI invention, no present-tense
 *      multi-tenancy chip, no onboarding-hours claim, no fabricated
 *      community beneficiaries; corrected honest copy present instead;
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

const SLUG = '/use-cases/cto/';

/** The seven proofs in canonical order — html byte-order IS visual order. */
const PROOF_ORDER = [
  'data-proof="audit-evidence"',
  'data-proof="encryption-structure"',
  'data-proof="license-risk"',
  'data-proof="ai-perimeter"',
  'data-proof="observability"',
  'data-proof="tenant-roadmap"',
  'data-proof="cost-structure"',
];

describe('cto canonical — A. the merge loses NOTHING true: every pre-existing block stays', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}${SLUG} renders 200 with hero, executive, cards, risk matrix, auditor flow, chips, FAQ, bottomCta`, async () => {
      const { status, html, text } = await page(`/${lang}${SLUG}`);
      expect(status).toBe(200);

      // hero — the persona head stays
      expect(text).toContain(lang === 'en' ? 'Speed without lock-in.' : 'Velocità senza lock-in.');

      // executive overview stays — with the CURED metric, not the fabrication
      expect(text).toContain(lang === 'en' ? '// Executive overview' : '// Panoramica executive');
      expect(text).toContain(lang === 'en' ? 'License cost' : 'Costo di licenza');

      // change cards stay (titles language-independent enough to probe both)
      expect(text).toContain(lang === 'en' ? 'De-risk vendor choices' : 'Riduci il rischio dei vendor');
      expect(text).toContain(lang === 'en' ? 'Budget predictability' : 'Prevedibilità del budget');

      // risk matrix stays
      expect(text).toContain(lang === 'en' ? 'Risk matrix' : 'Matrice del rischio');
      expect(text).toContain(lang === 'en' ? 'Data sovereignty risk' : 'Rischio sulla sovranità dei dati');

      // auditor flow stays — it was verified true in census
      expect(text).toContain(lang === 'en' ? 'From code to auditor' : "Dal codice all'auditor");

      // capabilities chips — the TRUE ones stay
      const chipProbe = lang === 'en' ? 'Compliance scanner' : 'Scanner di compliance';
      for (const chip of [chipProbe, 'OpenTelemetry', 'pgvector', 'Passkeys / MFA']) {
        expect(text, `missing chip ${chip}`).toContain(chip);
      }

      // FAQ + bottomCta stay
      expect(text).toContain(lang === 'en' ? 'CTO FAQ' : 'FAQ CTO');
      expect(text).toContain(lang === 'en' ? 'Ready to de-risk your roadmap?' : 'Pronto a ridurre i rischi della tua roadmap?');
      void html;
    });
  }
});

describe('cto canonical — B. the seven proofs insert after the hero, in canonical order', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}${SLUG} carries all seven proofs in order, after the hero and before the executive block`, async () => {
      const { html } = await page(`/${lang}${SLUG}`);
      let prev = -1;
      for (const marker of PROOF_ORDER) {
        const idx = html.indexOf(marker);
        expect(idx, `missing proof ${marker}`).toBeGreaterThan(-1);
        expect(idx, `${marker} out of canonical order`).toBeGreaterThan(prev);
        prev = idx;
      }
      // proofs sit after the hero and before the executive metrics — same
      // geometry as visionary/soc: evidence first, pre-existing narrative after
      const iHero = html.indexOf(lang === 'en' ? 'Speed without lock-in.' : 'Velocità senza lock-in.');
      const iFirst = html.indexOf(PROOF_ORDER[0]);
      expect(iHero).toBeGreaterThan(-1);
      expect(iFirst).toBeGreaterThan(iHero);
      const iExec = html.indexOf(lang === 'en' ? '// Executive overview' : '// Panoramica executive');
      expect(iExec).toBeGreaterThan(-1);
      expect(prev, 'proofs must render before the executive block').toBeLessThan(iExec);
    });

    test(`/${lang}${SLUG} proofs carry the ratified artifacts — language-independent truth markers`, async () => {
      const { text } = await page(`/${lang}${SLUG}`);
      // proof 1 — the scanner reality, verbatim on the real report
      expect(text).toContain('compliance-report.json');
      expect(text).toContain('SECRETS_MANAGEMENT');
      // proof 2 — the key-custody reality
      expect(text).toContain('Shamir');
      // proof 3 — the licensing artifacts
      expect(text).toContain('licensing-manifest.json');
      expect(text).toContain('SPDX');
      // proof 4 — the AI reality
      expect(text).toContain('mistral.rs');
      expect(text).toContain('Qwen3');
      // proof 7 — the honest cost math with sources
      expect(text).toContain('Glassdoor');
    });

    test(`/${lang}${SLUG} proof 6 renders the tenant truth — today solid, planned dashed`, async () => {
      const { html, text } = await page(`/${lang}${SLUG}`);
      expect(html).toContain('data-roadmap-state="today"');
      const planned = html.match(/data-roadmap-state="planned"/g) ?? [];
      expect(planned.length, 'planned milestones must be visible').toBeGreaterThanOrEqual(2);
      // iteration-3 ratified truth: multi-tenant is production TODAY —
      // only the enforcement is planned. The verbatim SDK contract string.
      expect(text).toContain('the platform tenant key');
    });
  }
});

describe('cto canonical — C. truth corrections inside the pre-existing copy', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}${SLUG} the fabrications are dead EVERYWHERE in the page`, async () => {
      const { text } = await page(`/${lang}${SLUG}`);
      // the invented benchmark dies
      expect(text).not.toContain('industry avg 6 weeks');
      expect(text).not.toContain('6 settimane dell’industria');
      // the ROI invention dies as written — table, rows, fabricated totals
      expect(text).not.toContain('ROI breakdown');
      expect(text).not.toContain('ROI nel dettaglio');
      expect(text).not.toContain('$212k');
      expect(text).not.toContain('$520k');
      expect(text).not.toContain('Year-1 savings');
      // the compliance-prep zero overclaim dies with the table
      expect(text).not.toContain('auto-generated');
      // the onboarding-hours empirical fabrication dies
      expect(text).not.toContain('onboarding in hours');
      expect(text).not.toContain('onboarding in ore');
      // the fabricated community beneficiaries die
      expect(text).not.toContain('every team that uses Primebrick');
      expect(text).not.toContain('ogni team che ha usato Primebrick');
      // the uninspectable chips die
      expect(text).not.toContain('Multi-cloud deploy');
      expect(text).not.toContain('Deploy multi-cloud');
    });

    test(`/${lang}${SLUG} the corrected honest copy is present`, async () => {
      const { text } = await page(`/${lang}${SLUG}`);
      if (lang === 'en') {
        // executive metric — honest deploy frame replaces the benchmark
        expect(text).toContain('docker compose');
        // card C1 — the tenant truth replaces the fabrication
        expect(text).toContain('tenant key');
        expect(text).toContain('roadmap');
        // card C8 — the honest open-source argument without beneficiaries
        expect(text).toContain('fixed in the open');
      } else {
        expect(text).toContain('docker compose');
        expect(text).toContain('chiave tenant');
        expect(text).toContain('corrette in pubblico');
      }
    });
  }
});

describe('cto canonical — D. the proofs render in all six languages, never silent fallback', () => {
  const TITLES: Record<string, string[]> = {
    en: ['not a spreadsheet', 'not a feature', 'not hoped for', 'cloud when you choose it', 'service boundaries', 'physically enforced', 'not the promise'],
    it: ['non uno spreadsheet', 'non una feature', 'non si spera', 'cloud quando lo scegli tu', 'confini dei servizi', 'diventa fisico', 'non la promessa'],
    de: ['kein Spreadsheet', 'kein Feature', 'nicht erhofft', 'wenn du sie wählst', 'Service-Grenzen', 'physisch erzwungen', 'nicht das Versprechen'],
    es: ['no una hoja de cálculo', 'no una característica', 'no se espera', 'cuando tú la eliges', 'límites de los servicios', 'físicamente impuesto', 'no la promesa'],
    pt: ['não uma folha de cálculo', 'não uma feature', 'não se espera', 'quando você a escolhe', 'fronteiras dos serviços', 'fisicamente imposto', 'não a promessa'],
    fr: ['pas un tableur', 'pas une fonctionnalité', 'ne s’espère pas', 'quand tu la choisis', 'frontières des services', 'physiquement imposé', 'pas la promesse'],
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

describe('cto canonical — E. the preview scaffolding is dead', () => {
  for (const lang of ['en', 'it', 'de']) {
    test(`/${lang}/preview/cto-deep/ is gone`, async () => {
      const res = await fetch(`${BASE}/${lang}/preview/cto-deep/`);
      expect(res.status).toBe(404);
    });
  }
});


describe('cost-structure — the fourth path nobody prices: AI from scratch (user directive 2026-12-20)', () => {
  const FOURTH_PATH: Record<string, string[]> = {
    en: ['fourth path nobody prices', '71% of senior decision-makers', '82% already spend'],
    it: ['quarto percorso che nessuno prezza', '71% dei decisori senior', '82% già spende'],
    de: ['vierte Weg, den niemand einpreist', '71% der Senior-Entscheider', '82%'],
    es: ['cuarto camino que nadie tarifa', '71% de los decisores senior', '82%'],
    pt: ['quarto caminho que ninguém precifica', '71% dos decisores seniores', '82%'],
    fr: ['quatrième voie que personne ne tarife', '71% des décideurs senior', '82%'],
  };
  const LANGS6 = ['en', 'it', 'de', 'es', 'pt', 'fr'];
  for (const lang of LANGS6) {
    test(`/${lang}/use-cases/cto/ — the aloneware fourth-path fact renders in cost-structure`, async () => {
      const res = await fetch(`${BASE}/${lang}/use-cases/cto/`);
      const html = await res.text();
      const fragments = extractVisibleText(html);
      const joined = fragments.join(' ');
      for (const pin of FOURTH_PATH[lang]) {
        expect(joined, `fourth-path pin missing in ${lang}: ${pin}`).toContain(pin);
      }
      expect(joined).toContain('Appian');
    });
  }
});
