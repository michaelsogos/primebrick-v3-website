// End-user contract, R3-T3.5 (user directive 2026-12-09): the funding
// sources accordion answers must render with layout — never as one wall
// of text. Long answers carry block structure (bulleted lists, split
// paragraphs); content and links are preserved. Applies to EN and IT.
// Requires the dev server on http://localhost:4321 (override with BASE_URL).
import { describe, it, expect, beforeAll } from 'vitest';

const envBase = process.env.BASE_URL ?? '';
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

function extractSourcesAnswers(html: string): string[] {
  // the sources block: details elements following the sources title marker
  const markerIdx = html.search(/Sources &amp; methodology|Fonti e metodologia/);
  if (markerIdx === -1) return [];
  const section = html.slice(markerIdx);
  const answers: string[] = [];
  const re = /<div class="mt-3 text-sm text-slate-400">([\s\S]*?)<\/div>\s*<\/details>/g;
  let m;
  while ((m = re.exec(section)) !== null) answers.push(m[1]);
  return answers;
}

const en: { answers: string[] } = { answers: [] };
const itStore: { answers: string[] } = { answers: [] };

beforeAll(async () => {
  for (const [lang, store] of [['en', en], ['it', itStore]] as const) {
    const res = await fetch(`${BASE}/${lang}/use-cases/visionary-entrepreneur/`);
    if (!res.ok) throw new Error(`fetch ${lang} failed: ${res.status}`);
    store.answers = extractSourcesAnswers(await res.text());
  }
}, 20000);

describe.each([
  ['en', en],
  ['it', itStore],
] as const)('funding sources layout — /%s/', (_lang, store) => {
  it('all five sources answers are extracted from the accordion', () => {
    expect(store.answers.length, `extracted ${store.answers.length}`).toBe(5);
  });

  it('no long answer (>500 chars) is a structureless wall — bullets or split paragraphs required', () => {
    for (const a of store.answers) {
      const len = a.replace(/<[^>]+>/g, '').length;
      if (len > 500) {
        const liCount = (a.match(/<li[\s>]/g) || []).length;
        const pCount = (a.match(/<p[\s>]/g) || []).length;
        expect(
          liCount >= 2 || pCount >= 2,
          `answer (${len} chars) has no block structure: ${a.slice(0, 80)}…`,
        ).toBe(true);
      }
    }
  });

  it('the infrastructure answer carries a real bullet list (≥3 items)', () => {
    const infra = store.answers.find((a) => /PostgreSQL/.test(a) && /Redis/.test(a));
    expect(infra, 'infrastructure answer not found').toBeTruthy();
    const liCount = (infra!.match(/<li[\s>]/g) || []).length;
    expect(liCount, `li count ${liCount}`).toBeGreaterThanOrEqual(3);
  });

  it('bullets carry visual emphasis — strong lead-ins, not bare text', () => {
    const infra = store.answers.find((a) => /PostgreSQL/.test(a) && /Redis/.test(a));
    expect(infra).toBeTruthy();
    const strongInLi = (infra!.match(/<li[^>]*>\s*<strong/g) || []).length;
    expect(strongInLi, 'li items lack strong lead-ins').toBeGreaterThanOrEqual(3);
  });

  it('the sources links survive the restructure', () => {
    const all = store.answers.join(' ');
    expect(all).toMatch(/dbvis\.com/);
    expect(all).toMatch(/aws\.amazon\.com\/rds\/postgresql\/pricing/);
    expect(all).toMatch(/digitalocean\.com\/pricing\/managed-databases/);
  });
});
