/**
 * Visionary aloneware proof — the AI-debt chapter in the entrepreneur voice
 * (user directive 2026-12-20, lane feature-website-ai-debt-narrative F2).
 *
 * End-user contract: the visionary-entrepreneur page carries the aloneware proof
 * section in all six languages — the vibe-coded MVP as the new rebuild trap, with
 * measured public evidence (GitClear duplication/refactoring collapse, Appian–
 * Censuswide 71% slower-to-market / 68% post-launch costs, DORA delivery). The
 * section sits right after backoffice-day-one: the speed claim first, then the
 * honest counterpoint that makes OUR speed real and vibe-speed illusory.
 * Sources linked with honest attribution, never anonymous.
 *
 * Written RED before implementation.
 *
 * Requires the dev server on http://localhost:4321.
 */
import { describe, test, expect } from 'vitest';
import { extractVisibleText } from './support/html-text.mjs';
import { resolveBase } from './support/base-url.mjs';

const BASE = resolveBase();

async function page(lang: string): Promise<{ status: number; html: string; fragments: string[] }> {
  const res = await fetch(`${BASE}/${lang}/use-cases/visionary-entrepreneur/`);
  const html = await res.text();
  return { status: res.status, html, fragments: extractVisibleText(html) };
}

const TITLE_PIN: Record<string, string> = {
  en: 'the new rebuild trap',
  it: 'la nuova trappola del rebuild',
  de: 'die neue Rebuild-Falle',
  es: 'la nueva trampa del rebuild',
  pt: 'a nova armadilha do rebuild',
  fr: 'le nouveau piège du rebuild',
};

const EVIDENCE_PINS: Record<string, string[]> = {
  en: ['10× in two years', '71% say AI-built software', '68% face extra'],
  it: ['×10 in due anni', 'il 71% dice che il software', '68% affronta'],
  de: ['×10 in zwei Jahren', 'sagen 71%', '68%'],
  es: ['×10 en dos años', '71% dice', '68%'],
  pt: ['×10 em dois anos', '71% diz', '68%'],
  fr: ['×10 en deux ans', '71% disent', '68%'],
};

const LANGS = ['en', 'it', 'de', 'es', 'pt', 'fr'];

describe('visionary aloneware proof — the vibe-coded MVP is the new rebuild trap', () => {
  for (const lang of LANGS) {
    test(`/${lang}/use-cases/visionary-entrepreneur/ renders the aloneware proof with title + evidence`, async () => {
      const { status, html, fragments } = await page(lang);
      expect(status).toBe(200);
      expect(html).toContain('data-proof="aloneware"');
      const joined = fragments.join('\n');
      expect(joined, `title pin missing in ${lang}`).toContain(TITLE_PIN[lang]);
      for (const pin of EVIDENCE_PINS[lang]) {
        expect(joined, `evidence pin missing in ${lang}: ${pin}`).toContain(pin);
      }
    });

    test(`/${lang}/ aloneware sits after backoffice-day-one and before private-ai — speed claim then honest counterpoint`, async () => {
      const { html } = await page(lang);
      const dayOneAt = html.indexOf('data-proof="backoffice-day-one"');
      const alonewareAt = html.indexOf('data-proof="aloneware"');
      const privateAiAt = html.indexOf('data-proof="private-ai"');
      expect(dayOneAt).toBeGreaterThan(-1);
      expect(alonewareAt).toBeGreaterThan(-1);
      expect(privateAiAt).toBeGreaterThan(-1);
      expect(alonewareAt).toBeGreaterThan(dayOneAt);
      expect(alonewareAt).toBeLessThan(privateAiAt);
    });

    test(`/${lang}/ sources linked with honest attribution`, async () => {
      const { html, fragments } = await page(lang);
      expect(html).toContain('gitclear.com/the_ai_code_quality_maintainability_gap');
      expect(html).toContain('appian.com/resources/whitepapers/aloneware-study');
      const joined = fragments.join('\n');
      expect(joined).toContain('GitClear');
      expect(joined).toContain('Appian');
    });
  }

  test('no invented velocity multipliers — evidence-grounded numbers only', async () => {
    for (const lang of LANGS) {
      const { fragments } = await page(lang);
      const joined = fragments.join('\n');
      expect(joined).not.toContain('20x');
      expect(joined).not.toContain('x20');
    }
  });
});
