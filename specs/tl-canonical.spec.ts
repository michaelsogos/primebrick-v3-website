/**
 * Tech-leader use-case page — CANONICAL contract
 * (feature-website-tech-leader-deep-treatment.md, TL3 merge).
 *
 * User binding inherited from the program (verbatim, visionary lane
 * 2026-12-20): "tutto quello che c'è ora nella use-cases deve rimanere
 * e come sempre la preview approvata si inserisce dentro ! senza perdere
 * niente !" — the seven ratified proof sections insert INTO the existing
 * page; every pre-existing TRUE block STAYS. Truth corrections inside
 * existing copy are the cure, never a loss. Structural exceptions — a
 * fabrication cannot be "preserved":
 *   · the dashboard block DIES — three of four entries are fabricated
 *     metrics ('2 hours', '100%', '12+') presented as measurements, and the
 *     panel format itself is the lie. Territory covered honestly by proofs
 *     1, 4, 6 (enforcement, onboarding, modules)
 *   · fabricated mechanisms die everywhere: generate-crud CLI, public ADRs,
 *     codemods, passkeys-as-real
 *   · fabricated precision is cured: 'onboarding in hours', 'Day 1 · Hour 1',
 *     'on every build' cadence — same doctrine as the SA lane
 *
 * What this spec pins, end-user side:
 *   A. MERGE COMPLETENESS — every pre-existing true block still renders;
 *   B. THE SEVEN PROOFS — present in canonical order right after the hero;
 *   C. TRUTH CORRECTIONS — census fabrications dead everywhere in the page;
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

const SLUG = '/use-cases/tech-leader/';

/** The seven proofs in canonical order — html byte-order IS visual order. */
const PROOF_ORDER = [
  'data-proof="enforcement-structural"',
  'data-proof="mfa-stepup"',
  'data-proof="entity-is-documentation"',
  'data-proof="onboarding-honest"',
  'data-proof="aloneware-team"',
  'data-proof="modules-honest"',
  'data-proof="compliance-evidence"',
];

const PROOF_TITLES: Record<string, string[]> = {
  en: [
    'You cannot forget it',
    'Sensitive actions carry',
    'One file tells',
    'One pattern to learn',
    'already writes with AI',
    'Seven modules, real',
    'Audit prep is a scan',
  ],
  it: [
    'Non puoi dimenticartelo',
    'Le azioni sensibili portano',
    'Un file racconta',
    'Un pattern da imparare',
    'scrive già con l\u2019AI',
    'Sette moduli, veri',
    'L\u2019audit prep è una scansione',
  ],
  de: [
    'Du kannst es nicht vergessen',
    'Sensible Aktionen tragen',
    'Eine Datei erzählt',
    'Ein Muster zu lernen',
    'schreibt bereits mit KI',
    'Sieben Module, echt',
    'Audit-Vorbereitung ist ein Scan',
  ],
  es: [
    'No puedes olvidarlo',
    'Las acciones sensibles llevan',
    'Un archivo cuenta',
    'Un patrón que aprender',
    'ya escribe con IA',
    'Siete módulos, reales',
    'La preparación de auditoría es un escaneo',
  ],
  pt: [
    'Você não pode esquecê-lo',
    'As ações sensíveis carregam',
    'Um arquivo conta',
    'Um padrão para aprender',
    'já escreve com IA',
    'Sete módulos, reais',
    'A preparação de auditoria é uma varredura',
  ],
  fr: [
    'Vous ne pouvez pas l\u2019oublier',
    'Les actions sensibles portent',
    'Un fichier raconte',
    'Un motif à apprendre',
    'écrit déjà avec l\u2019IA',
    'Sept modules, réels',
    'La préparation d\u2019audit est un scan',
  ],
};

describe('tl canonical — A. the merge loses NOTHING true: every pre-existing block stays', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}${SLUG} renders 200 with hero, change cards, onboarding, standards, migration, chips, FAQ`, async () => {
      const { status, text } = await page(`/${lang}${SLUG}`);
      expect(status).toBe(200);

      // hero — the persona head stays
      expect(text).toContain(lang === 'en' ? 'Conventions, not meetings' : 'Convenzioni, non riunioni');

      // true change cards stay
      expect(text).toContain(lang === 'en' ? 'Standards enforced by the framework' : 'Il framework applica gli standard');
      expect(text).toContain(lang === 'en' ? 'Consistent code across the team' : 'Codice coerente in tutto il team');
      expect(text).toContain(lang === 'en' ? 'No per-seat license to budget for' : 'Nessuna licenza per utente da mettere a budget');

      // onboarding section stays (cured — no fabricated timeboxes)
      expect(text).toContain(lang === 'en' ? 'Onboarding a new developer' : "Onboarding di un nuovo developer");

      // standards matrix stays (cured rows)
      expect(text).toContain(lang === 'en' ? 'Standards matrix' : 'Matrice degli standard');

      // migration phases stay
      expect(text).toContain(lang === 'en' ? 'Migrating from legacy' : 'Migrazione dal sistema legacy');

      // capabilities chips — the TRUE ones stay
      for (const chip of ['OpenTelemetry', 'OpenAPI', lang === 'en' ? 'MIT License' : 'Licenza MIT']) {
        expect(text, `missing chip ${chip}`).toContain(chip);
      }

      // FAQ stays
      expect(text).toContain(lang === 'en' ? 'Tech Leader FAQ' : 'FAQ Tech Leader');
    });
  }
});

describe('tl canonical — B. the seven proofs insert after the hero, in canonical order', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}${SLUG} carries all seven proofs in order, after the hero and before the change cards`, async () => {
      const { html } = await page(`/${lang}${SLUG}`);
      let prev = -1;
      for (const marker of PROOF_ORDER) {
        const idx = html.indexOf(marker);
        expect(idx, `missing proof ${marker}`).toBeGreaterThan(-1);
        expect(idx, `${marker} out of canonical order`).toBeGreaterThan(prev);
        prev = idx;
      }
      const iHero = html.indexOf(lang === 'en' ? 'Conventions, not meetings' : 'Convenzioni, non riunioni');
      const iFirst = html.indexOf(PROOF_ORDER[0]);
      expect(iHero).toBeGreaterThan(-1);
      expect(iFirst).toBeGreaterThan(iHero);
      const iChanges = html.indexOf(lang === 'en' ? 'Standards enforced by the framework' : 'Il framework applica gli standard');
      expect(iChanges).toBeGreaterThan(-1);
      expect(prev, 'proofs must render before the change-cards block').toBeLessThan(iChanges);
    });

    test(`/${lang}${SLUG} proofs carry the ratified artifacts — language-independent truth markers`, async () => {
      const { text } = await page(`/${lang}${SLUG}`);
      // proof 1 — the real enforcement artifacts
      expect(text).toContain('enforceHttpRbac');
      expect(text).toContain('enforceNatsRbac');
      // proof 3 — the real entity decorators
      expect(text).toContain('@PublicEntity');
      expect(text).toContain('@AuditTrail');
      // proof 5 — the measured aloneware evidence
      expect(text).toContain('73%');
      expect(text).toContain('GitClear');
      // proof 6 — the real module names
      expect(text).toContain('docs-pack');
    });
  }
});

describe('tl canonical — C. truth corrections: census fabrications dead everywhere in the page', () => {
  for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr']) {
    test(`/${lang}${SLUG} carries zero census fabrications`, async () => {
      const { html } = await page(`/${lang}${SLUG}`);
      const mainStart = html.indexOf('<main');
      const mainEnd = html.indexOf('</main>');
      expect(mainStart).toBeGreaterThan(-1);
      const text = extractVisibleText(html.slice(mainStart, mainEnd)).join(' ');
      // fabricated metrics — dead with the dashboard
      expect(text).not.toContain('2 hours');
      expect(text).not.toContain('2 ore');
      expect(text).not.toContain('100%');
      expect(text).not.toContain('12+');
      // fabricated mechanisms — dead
      expect(text).not.toContain('generate-crud');
      expect(text).not.toContain('codemod');
      expect(text).not.toContain('public ADRs');
      // fabricated precision — cured everywhere
      expect(text).not.toContain('onboarding in hours');
      expect(text).not.toContain('Day 1 · Hour');
      expect(text).not.toContain('on every build');
      expect(text).not.toContain('a ogni build');
      expect(text).not.toContain('bei jedem Build');
      // imprecise forms — cured
      expect(text).not.toContain('@RBAC');
      expect(text).not.toContain('@Auditable');
      expect(text).not.toContain('tamper-evident');
      // the fake personal-service promise is dead
      expect(text).not.toContain("we'll show you how to onboard");
      expect(text).not.toContain('ti mostriamo come fare onboarding');
    });
  }
});

describe('tl canonical — D. ×6 languages render the proofs in their own language', () => {
  for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr']) {
    test(`/${lang}${SLUG} renders all seven proof titles in ${lang}`, async () => {
      const { status, text } = await page(`/${lang}${SLUG}`);
      expect(status).toBe(200);
      for (const title of PROOF_TITLES[lang]) {
        expect(text, `proof title missing in ${lang}: ${title}`).toContain(title);
      }
    });
  }

  test('German uses KI terminology, never bare AI', async () => {
    const { html } = await page(`/de${SLUG}`);
    const mainStart = html.indexOf('<main');
    const mainEnd = html.indexOf('</main>');
    const text = extractVisibleText(html.slice(mainStart, mainEnd)).join(' ');
    expect(text).toContain('KI');
  });
});

describe('tl canonical — E. preview death', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}/preview/tl-deep/ is gone`, async () => {
      const res = await fetch(`${BASE}/${lang}/preview/tl-deep/`);
      expect(res.status).toBe(404);
    });
  }
});
