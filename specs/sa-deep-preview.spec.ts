import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';
import { extractVisibleText } from './support/html-text.mjs';

/* Preview sa-deep — iteration 1 (lane feature-website-solution-architect-deep-treatment).
 * Disposable scaffolding: en/it only, never linked from production nav.
 *
 * Iteration 1 scope (user directive: "fammi vedere prima 2"):
 *  - preview scaffolding at /[lang]/preview/sa-deep/ (en+it), noindex
 *  - hero in the architect voice
 *  - FIRST proof: the honest layer spine (candidate 1 of 7 ratified SA1) —
 *    the real module organization of the platform, dependencies pointing
 *    one way, no invented cloud matrix anywhere near it
 *
 * Pins are end-user visible text, en+it. The truth filter is binding:
 * census Part A verdicts — Helm/Bicep/CloudFormation/ROS never existed,
 * multi-region templates never existed, 'public ADRs' never existed.
 */

const BASE = resolveBase();

async function page(lang: string) {
  const res = await fetch(`${BASE}/${lang}/preview/sa-deep/`);
  const html = await res.text();
  return { status: res.status, html, text: extractVisibleText(html).join(' ') };
}

describe('preview sa-deep iteration 1 — scaffolding (en/it only, noindex)', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}/preview/sa-deep/ serves 200 with the preview badge`, async () => {
      const { status, text } = await page(lang);
      expect(status).toBe(200);
      expect(text.toLowerCase()).toContain('preview');
    });
    test(`/${lang}/preview/sa-deep/ is noindex`, async () => {
      const { html } = await page(lang);
      expect(html).toContain('noindex');
    });
  }
});

describe('preview sa-deep iteration 1 — hero, architect voice', () => {
  const HERO: Record<string, string[]> = {
    en: ['Architecture that survives', 'five years'],
    it: ['Architettura che sopravvive', 'cinque anni'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ hero states the evaluation horizon`, async () => {
      const { text } = await page(lang);
      for (const pin of HERO[lang]) expect(text, `hero pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview sa-deep iteration 1 — proof 1: the honest layer spine', () => {
  const SPINE: Record<string, string[]> = {
    en: ['dependencies point one way', 'Presentation', 'API', 'Domain', 'Data', 'Infrastructure'],
    it: ['dipendenze puntano in una direzione', 'Presentation', 'API', 'Domain', 'Data', 'Infrastructure'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ spine proof renders with the five real layers`, async () => {
      const { html, text } = await page(lang);
      expect(html).toContain('data-proof="layer-spine"');
      for (const pin of SPINE[lang]) expect(text, `spine pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }

  const TRUTH_FILTER = [
    // census Part A fabrications — never anywhere in the preview, in any language
    'Helm', 'Bicep', 'CloudFormation', 'ROS /', 'public ADRs', 'ADR',
    'Multi-region K8s', 'region pinning',
  ];
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ carries zero deployment-matrix fabrications`, async () => {
      const { text } = await page(lang);
      for (const banned of TRUTH_FILTER) {
        expect(text, `fabrication survives in /${lang}/ preview: ${banned}`).not.toContain(banned);
      }
    });
  }
});
