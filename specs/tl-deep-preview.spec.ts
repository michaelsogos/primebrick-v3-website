import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';
import { extractVisibleText } from './support/html-text.mjs';

/* Preview tl-deep — single pass (lane feature-website-tech-leader-deep-treatment).
 * Disposable scaffolding: en/it only, never linked from production nav.
 *
 * Scope ratified by user ("tutto" — all seven candidates incl. optional aloneware):
 *  - preview scaffolding at /[lang]/preview/tl-deep/ (en+it), noindex
 *  - hero in the tech-leader voice (standards/onboarding/team quality)
 *  - seven proofs in canonical narrative order:
 *    1 enforcement-structural — RBAC inside the routers HTTP+NATS, audit delta
 *      inside the repository write path, @Cached as decorator
 *    2 mfa-stepup — the real ceremony: single-use action authorization tokens
 *    3 entity-is-documentation — a real entity, annotated
 *    4 onboarding-honest — the real path, no fabricated timer
 *    5 aloneware-team — the team already writes with AI: inside which structure
 *    6 modules-honest — seven real modules, self-registering
 *    7 compliance-evidence — scan artifact that admits its own age
 *
 * Pins are end-user visible text, en+it. The truth filter is binding:
 * census Part A verdicts — generate-crud CLI never existed, '2 hours'/'100%'/
 * '12+' are fabricated metrics, codemods never existed, 'public ADRs' never
 * existed, passkeys are config-only scaffolding, 'tamper-evident' is unverified.
 */

const BASE = resolveBase();

async function page(lang: string) {
  const res = await fetch(`${BASE}/${lang}/preview/tl-deep/`);
  const html = await res.text();
  return { status: res.status, html, text: extractVisibleText(html).join(' ') };
}

const PROOFS = [
  'enforcement-structural',
  'mfa-stepup',
  'entity-is-documentation',
  'onboarding-honest',
  'aloneware-team',
  'modules-honest',
  'compliance-evidence',
];

describe('preview tl-deep — scaffolding (en/it only, noindex)', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}/preview/tl-deep/ serves 200 with the preview badge`, async () => {
      const { status, text } = await page(lang);
      expect(status).toBe(200);
      expect(text.toLowerCase()).toContain('preview');
    });
    test(`/${lang}/preview/tl-deep/ is noindex`, async () => {
      const { html } = await page(lang);
      expect(html).toContain('noindex');
    });
  }
});

describe('preview tl-deep — hero, tech-leader voice', () => {
  const HERO: Record<string, string[]> = {
    en: ['The standard is not a document', 'the structure'],
    it: ['Lo standard non è un documento', 'la struttura'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ hero states the enforcement thesis`, async () => {
      const { text } = await page(lang);
      for (const pin of HERO[lang]) expect(text, `hero pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview tl-deep — seven proofs in canonical order', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ renders all seven proofs in narrative order`, async () => {
      const { html } = await page(lang);
      let pos = -1;
      for (const proof of PROOFS) {
        const idx = html.indexOf(`data-proof="${proof}"`);
        expect(idx, `proof missing in /${lang}/: ${proof}`).toBeGreaterThan(-1);
        expect(idx, `proof out of order in /${lang}/: ${proof}`).toBeGreaterThan(pos);
        pos = idx;
      }
    });
  }
});

describe('preview tl-deep — proof 1: enforcement is structural', () => {
  const PINS: Record<string, string[]> = {
    en: ['You cannot forget it', 'enforceHttpRbac', 'enforceNatsRbac', 'the router enforces'],
    it: ['Non puoi dimenticartelo', 'enforceHttpRbac', 'enforceNatsRbac', 'il router applica'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ enforcement proof carries the real function names`, async () => {
      const { text } = await page(lang);
      for (const pin of PINS[lang]) expect(text, `pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview tl-deep — proof 2: mfa step-up ceremony', () => {
  const PINS: Record<string, string[]> = {
    en: ['single-use', 'verifiable offline', 'consumed once'],
    it: ['monouso', 'verificabile offline', 'consumata una volta'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ mfa proof describes the real ceremony`, async () => {
      const { text } = await page(lang);
      for (const pin of PINS[lang]) expect(text, `pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview tl-deep — proof 3: the entity is the documentation', () => {
  const PINS: Record<string, string[]> = {
    en: ['One file tells', '@PublicEntity', '@AuditTrail', 'contract'],
    it: ['Un file racconta', '@PublicEntity', '@AuditTrail', 'contratto'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ entity proof shows the real decorators`, async () => {
      const { text } = await page(lang);
      for (const pin of PINS[lang]) expect(text, `pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview tl-deep — proof 4: honest onboarding', () => {
  const PINS: Record<string, string[]> = {
    en: ['One pattern to learn', 'the same shape everywhere'],
    it: ['Un pattern da imparare', 'la stessa forma ovunque'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ onboarding proof has no fabricated timer`, async () => {
      const { text } = await page(lang);
      for (const pin of PINS[lang]) expect(text, `pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview tl-deep — proof 5: aloneware, team voice', () => {
  const PINS: Record<string, string[]> = {
    en: ['already writes with AI', '71%', '82%', '73%', 'Censuswide', 'GitClear'],
    it: ['scrive già con l\u2019AI', '71%', '82%', '73%', 'Censuswide', 'GitClear'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ aloneware proof carries the evidence with attribution`, async () => {
      const { text } = await page(lang);
      for (const pin of PINS[lang]) expect(text, `pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview tl-deep — proof 6: seven modules, honest count', () => {
  const MODULES = ['auth', 'collaboration', 'docs-pack', 'mcp', 'proxy', 'secrets', 'system'];
  const PINS: Record<string, string[]> = {
    en: ['Seven modules, real', 'self-registering'],
    it: ['Sette moduli, veri', 'auto-registrazione'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ modules proof names the real seven`, async () => {
      const { text } = await page(lang);
      for (const pin of PINS[lang]) expect(text, `pin missing ${lang}: ${pin}`).toContain(pin);
      for (const mod of MODULES) expect(text, `module missing ${lang}: ${mod}`).toContain(mod);
    });
  }
});

describe('preview tl-deep — proof 7: compliance evidence honesty', () => {
  const PINS: Record<string, string[]> = {
    en: ['machine-written', 'not a project'],
    it: ['machine-written', 'non un progetto'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ compliance proof carries the honest-evidence method`, async () => {
      const { text } = await page(lang);
      for (const pin of PINS[lang]) expect(text, `pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview tl-deep — truth filter (census Part A fabrications)', () => {
  const TRUTH_FILTER = [
    'generate-crud',
    '2 hours',
    '2 ore',
    '100%',
    '12+',
    'codemod',
    'public ADRs',
    'ADR',
    'tamper-evident',
    'asskey', // matches Passkey/passkey — config-only scaffolding, never claimed as real
  ];
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ carries zero census fabrications`, async () => {
      const { html } = await page(lang);
      // scope: the preview content region only — the <main> element. The nav
      // megamenu is pre-existing site chrome (its 'Passkeys … coming soon'
      // demo label is honest and governed outside this lane); the truth
      // filter polices the preview's own copy.
      const mainStart = html.indexOf('<main');
      const mainEnd = html.indexOf('</main>');
      expect(mainStart, 'main region missing').toBeGreaterThan(-1);
      expect(mainEnd, 'main close missing').toBeGreaterThan(mainStart);
      const text = extractVisibleText(html.slice(mainStart, mainEnd)).join(' ');
      for (const banned of TRUTH_FILTER) {
        expect(text, `fabrication survives in /${lang}/ preview: ${banned}`).not.toContain(banned);
      }
    });
  }
});
