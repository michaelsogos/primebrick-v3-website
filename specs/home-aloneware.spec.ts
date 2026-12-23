/**
 * Home aloneware section — the AI-debt evidence chapter (user directive 2026-12-20).
 *
 * End-user contract: the production home carries the aloneware crisis section in all
 * six languages — the honest measured evidence that AI-built-alone software only LOOKS
 * faster: GitClear duplication/refactoring collapse, Appian–Censuswide 71% slower-to-
 * market, DORA delivery stability. Section sits BEFORE the aiNative answer section
 * (problem-then-answer narrative order). Sources are linked with honest attribution —
 * never presented as neutral.
 *
 * Written RED before implementation — the section does not exist yet.
 *
 * Requires the dev server on http://localhost:4321.
 */
import { describe, test, expect } from 'vitest';
import { extractVisibleText } from './support/html-text.mjs';
import { resolveBase } from './support/base-url.mjs';

const BASE = resolveBase();

async function fragmentsOf(path: string): Promise<{ status: number; html: string; fragments: string[] }> {
  // Classic-home contract: the ratified narrative now lives at /home-classic/
  // (user mandate 2026-12-23: new hex-squad home, classic preserved visible).
  const res = await fetch(`${BASE}${path.replace(/^\/([a-z]{2})\/$/, '/$1/home-classic/')}`);
  const html = await res.text();
  return { status: res.status, html, fragments: extractVisibleText(html) };
}

const TITLE_PIN: Record<string, string> = {
  en: 'not faster. It just looks faster',
  it: 'non è più veloce. Sembra solo più veloce',
  de: 'nicht schneller. Es sieht nur schneller aus',
  es: 'no es más rápido. Solo parece más rápido',
  pt: 'não é mais rápido. Só parece mais rápido',
  fr: "n’est pas plus rapide. Il semble juste plus rapide",
};

const PUNCHLINE_PIN: Record<string, string> = {
  en: 'productive for real',
  it: 'produttivo davvero',
  de: 'wirklich produktiv',
  es: 'productivo de verdad',
  pt: 'produtivo de verdade',
  fr: 'réellement productif',
};

const EVIDENCE_PINS: Record<string, string[]> = {
  en: ['10× in two years', 'Refactoring -70%', '71% of senior decision-makers'],
  it: ['×10 in due anni', 'Refactoring -70%', '71% dei decisori senior'],
  de: ['×10 in zwei Jahren', 'Refactoring -70%', '71% der Senior-Entscheider'],
  es: ['×10 en dos años', 'Refactoring -70%', '71% de los decisores senior'],
  pt: ['×10 em dois anos', 'Refactoring -70%', '71% dos decisores seniores'],
  fr: ['×10 en deux ans', 'Refactoring -70%', '71% des décideurs senior'],
};

const LANGS = ['en', 'it', 'de', 'es', 'pt', 'fr'];

describe('home aloneware section — the AI-debt evidence chapter (user directive 2026-12-20)', () => {
  for (const lang of LANGS) {
    test(`/${lang}/ renders the aloneware section with title, evidence and punchline`, async () => {
      const { status, fragments } = await fragmentsOf(`/${lang}/`);
      expect(status).toBe(200);
      const joined = fragments.join('\n');
      expect(joined, `title pin missing in ${lang}`).toContain(TITLE_PIN[lang]);
      for (const pin of EVIDENCE_PINS[lang]) {
        expect(joined, `evidence pin missing in ${lang}: ${pin}`).toContain(pin);
      }
      expect(joined, `punchline pin missing in ${lang}`).toContain(PUNCHLINE_PIN[lang]);
    });

    test(`/${lang}/ aloneware sits BEFORE the aiNative answer — problem then answer`, async () => {
      const { fragments } = await fragmentsOf(`/${lang}/`);
      const alonewareAt = fragments.findIndex((f) => f.includes(TITLE_PIN[lang].slice(0, 24)));
      const aiNativeAnchors: Record<string, string> = {
        en: 'AI-native', it: 'AI nativa', de: 'KI-native', es: 'IA nativa', pt: 'IA nativa', fr: 'IA native',
      };
      const aiAt = fragments.findIndex((f) => f.toLowerCase().includes(aiNativeAnchors[lang].toLowerCase()));
      expect(alonewareAt, `aloneware missing in ${lang}`).toBeGreaterThan(-1);
      expect(aiAt, `aiNative missing in ${lang}`).toBeGreaterThan(-1);
      expect(alonewareAt, `aloneware must precede aiNative in ${lang}`).toBeLessThan(aiAt);
    });

    test(`/${lang}/ sources are linked with honest attribution — never neutral-anonymous`, async () => {
      const { html } = await fragmentsOf(`/${lang}/`);
      expect(html).toContain('gitclear.com/the_ai_code_quality_maintainability_gap');
      expect(html).toContain('appian.com/resources/whitepapers/aloneware-study');
      expect(html).toContain('dora.dev/research/2024/dora-report');
      // honest attribution: Appian is NAMED in the visible cite, never hidden
      const { fragments } = await fragmentsOf(`/${lang}/`);
      const joined = fragments.join('\n');
      expect(joined).toContain('Appian');
      expect(joined).toContain('GitClear');
      expect(joined).toContain('DORA');
    });
  }

  test('the forbidden literal x10/x20 velocity claims never render — numbers are evidence-grounded only', async () => {
    for (const lang of LANGS) {
      const { fragments } = await fragmentsOf(`/${lang}/`);
      const joined = fragments.join('\n');
      expect(joined, `literal x10 velocity claim forbidden in ${lang}`).not.toContain('accelerates development 10x');
      expect(joined).not.toContain('10x faster development');
      expect(joined).not.toContain('20x');
      expect(joined).not.toContain('x20');
    }
  });
});
