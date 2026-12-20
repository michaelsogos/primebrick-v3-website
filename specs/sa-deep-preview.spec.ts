import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';
import { extractVisibleText } from './support/html-text.mjs';

/* Preview sa-deep — full proof set (lane feature-website-solution-architect-deep-treatment).
 * Disposable scaffolding: en/it only, never linked from production nav.
 *
 * Iteration 1 (done): scaffolding + hero + proof 1 layer-spine.
 * Iteration 2 (this spec — user directive "falle tutte"): the remaining six
 * ratified SA1 candidates, in narrative order:
 *   2. observability-wiring — OTel real, honest no-dashboards boundary
 *   3. encryption-architecture — AES-GCM field crypto, KMS custody, rotation machine
 *   4. multi-tenant-honest — production truth + roadmap admitted out loud
 *   5. deploy-honest — containers by construction, matrix dead forever
 *   6. aloneware — the architect inherits AI-built software (73% TCO datum)
 *   7. compliance-evidence — the artifact admits its own age
 *
 * Pins are end-user visible text, en+it. The truth filter is binding:
 * census Part A verdicts — Helm/Bicep/CloudFormation/ROS never existed,
 * multi-region templates never existed, 'public ADRs' never existed, and the
 * honest deploy copy never names them even in negation.
 */

const BASE = resolveBase();

async function page(lang: string) {
  const res = await fetch(`${BASE}/${lang}/preview/sa-deep/`);
  const html = await res.text();
  return { status: res.status, html, text: extractVisibleText(html).join(' ') };
}

describe('preview sa-deep — scaffolding (en/it only, noindex)', () => {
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

describe('preview sa-deep — hero, architect voice', () => {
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

describe('preview sa-deep — proof 1: the honest layer spine', () => {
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
});

describe('preview sa-deep — proof 2: observability wiring, honest boundary', () => {
  const PINS: Record<string, string[]> = {
    en: ['telemetry is wired', 'trace_id', 'your observability stack'],
    it: ['telemetria è cablata', 'trace_id', 'il tuo stack di osservabilità'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ observability proof renders with wired-telemetry truth`, async () => {
      const { html, text } = await page(lang);
      expect(html).toContain('data-proof="observability-wiring"');
      for (const pin of PINS[lang]) expect(text, `observability pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview sa-deep — proof 3: encryption architecture', () => {
  const PINS: Record<string, string[]> = {
    en: ['lifecycle', 'AES-GCM', 'rotation'],
    it: ['ciclo di vita', 'AES-GCM', 'rotazione'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ encryption proof renders with real key machinery`, async () => {
      const { html, text } = await page(lang);
      expect(html).toContain('data-proof="encryption-architecture"');
      for (const pin of PINS[lang]) expect(text, `encryption pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview sa-deep — proof 4: multi-tenant, production truth + roadmap aloud', () => {
  const PINS: Record<string, string[]> = {
    en: ['in production today', 'on the roadmap'],
    it: ['in produzione oggi', 'in roadmap'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ multi-tenant proof renders the honest split`, async () => {
      const { html, text } = await page(lang);
      expect(html).toContain('data-proof="multi-tenant-honest"');
      for (const pin of PINS[lang]) expect(text, `multi-tenant pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview sa-deep — proof 5: deploy honest, containers by construction', () => {
  const PINS: Record<string, string[]> = {
    en: ['Where containers run', 'docker-compose', 'standard container'],
    it: ['Dove girano container', 'docker-compose', 'container standard'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ deploy proof renders the honest container story`, async () => {
      const { html, text } = await page(lang);
      expect(html).toContain('data-proof="deploy-honest"');
      for (const pin of PINS[lang]) expect(text, `deploy pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview sa-deep — proof 6: aloneware, the architect inherits it', () => {
  const PINS: Record<string, string[]> = {
    en: ['73%', '82%', 'shared architectural base'],
    it: ['73%', '82%', 'base architetturale condivisa'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ aloneware proof renders with the architect TCO evidence`, async () => {
      const { html, text } = await page(lang);
      expect(html).toContain('data-proof="aloneware"');
      for (const pin of PINS[lang]) expect(text, `aloneware pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview sa-deep — proof 7: compliance evidence admits its age', () => {
  const PINS: Record<string, string[]> = {
    en: ['admits its own age', 'scan'],
    it: ['ammette la propria età', 'scansione'],
  };
  for (const lang of ['en', 'it']) {
    test(`/${lang}/ compliance proof renders the honest-artifact method`, async () => {
      const { html, text } = await page(lang);
      expect(html).toContain('data-proof="compliance-evidence"');
      for (const pin of PINS[lang]) expect(text, `compliance pin missing ${lang}: ${pin}`).toContain(pin);
    });
  }
});

describe('preview sa-deep — truth filter, census fabrications never survive', () => {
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
