/**
 * Dev-c canonization — the end-user contract (feature-website-content-review.md
 * canonization TIC, 2026-12-17).
 *
 * The ratified pipeline was always: variants → comparison → winner = copy
 * mandate → canonical rewrite ×6 → previews deleted. The final step was never
 * executed; this spec is its enforcement. End-user truths pinned here:
 *
 *   - /en|it/use-cases/developer/ renders EXACTLY the approved dev-c content
 *     — the baselines captured from the live approved preview ARE the mandate
 *     in mechanical form, byte-comparable visible text, never paraphrase;
 *   - de/es/pt/fr render the same anatomy TRANSLATED — never the English
 *     fallback (a canonization that regresses four languages to English is
 *     not conformance);
 *   - the preview scaffolding is gone — files absent, routes dead: scaffolding
 *     in production is the violation that shipped in 3.16.x.
 *
 * Requires the harness server (dev default or ephemeral).
 */
import { describe, test, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { extractVisibleText } from './support/html-text.mjs';
import { resolveBase } from './support/base-url.mjs';

const BASE = resolveBase();

async function visibleText(path: string): Promise<{ status: number; fragments: string[] }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, fragments: res.status === 200 ? extractVisibleText(await res.text()) : [] };
}

/** Language-agnostic anatomy markers — technical tokens the approved dev-c
 *  carries in every language (they are product/code truth, never translated). */
const ANATOMY_MARKERS = ['makeServiceRoutes', 'OpenAPI', 'metadata'];

describe('canonization — the canonical page renders the approved dev-c content', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}/use-cases/developer/ visible text is byte-identical to the approved dev-c baseline`, async () => {
      const baseline = JSON.parse(readFileSync(`specs/fixtures/devc-${lang}-approved-baseline.json`, 'utf8')) as {
        fragments: string[];
      };
      const { status, fragments } = await visibleText(`/${lang}/use-cases/developer/`);
      expect(status).toBe(200);
      expect(fragments).toEqual(baseline.fragments);
    });
  }
});

/** Positive translation probes — the hero tagline per language, byte-exact from
 *  the canonical module. A page that falls back to English for its hero is the
 *  fallback regression, whatever the rest of the fragments say. */
const TAGLINE_PROBES: Record<string, string> = {
  de: 'Schreib eine Klasse. Alles andere wird abgeleitet.',
  es: 'Escribe una clase. Todo lo demás se deriva.',
  pt: 'Escreve uma classe. Tudo o resto deriva.',
  fr: 'Écris une classe. Tout le reste dérive.',
};

describe('canonization — de/es/pt/fr are translated, never the English fallback', () => {
  for (const lang of ['de', 'es', 'pt', 'fr']) {
    test(`/${lang}/use-cases/developer/ carries the anatomy and is not English`, async () => {
      const enBaseline = JSON.parse(readFileSync('specs/fixtures/devc-en-approved-baseline.json', 'utf8')) as {
        fragments: string[];
      };
      const { status, fragments } = await visibleText(`/${lang}/use-cases/developer/`);
      expect(status).toBe(200);
      const joined = fragments.join('\n');
      for (const marker of ANATOMY_MARKERS) {
        expect(joined, `${lang} page must carry the dev-c anatomy marker ${marker}`).toContain(marker);
      }
      expect(
        fragments,
        `${lang} visible text identical to the English baseline — the fallback regression: canonization without translation is not conformance`,
      ).not.toEqual(enBaseline.fragments);
      expect(
        joined,
        `${lang} hero tagline must be the translated one — positive probe, not just absence-of-English`,
      ).toContain(TAGLINE_PROBES[lang]);
    });
  }
});

describe('canonization — the preview scaffolding is dead', () => {
  test('preview variant files no longer exist', () => {
    for (const v of ['dev-a', 'dev-b', 'dev-c']) {
      expect(
        existsSync(`src/pages/[lang]/preview/${v}.astro`),
        `preview ${v} still present — scaffolding must die at canonization`,
      ).toBe(false);
    }
  });

  test('preview routes no longer serve', async () => {
    const { status } = await visibleText('/en/preview/dev-c/');
    expect(status, 'the preview route must be dead after canonization').toBe(404);
  });

  test('proof components no longer live under the preview tree', () => {
    expect(
      existsSync('src/components/preview/dev-variant-shell.astro'),
      'the shell must relocate into the production component tree at canonization',
    ).toBe(false);
  });
});
