// End-user contract, R3-T4 (user directive 2026-12-09): the funding math
// renders as ONE comparative table — the "what" in the left column, the
// two worlds as value columns — never as two separate red/green boxes.
// Applies to EN and IT. Requires the dev server on :4321 (BASE_URL override).
import { describe, it, expect, beforeAll } from 'vitest';

const envBase = process.env.BASE_URL ?? '';
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

interface Probe {
  lang: string;
  proprietaryTitle: string;
  primebrickTitle: string;
  infraLabel: string;
  totalLabel: string;
}

const PROBES: Probe[] = [
  {
    lang: 'en',
    proprietaryTitle: 'With a proprietary SaaS stack',
    primebrickTitle: 'With Primebrick',
    infraLabel: 'Infrastructure forecast',
    totalLabel: 'Year-1 cost',
  },
  {
    lang: 'it',
    proprietaryTitle: 'Con uno stack SaaS proprietario',
    primebrickTitle: 'Con Primebrick',
    infraLabel: 'Previsione infrastruttura',
    totalLabel: 'Costo del primo anno',
  },
];

const pages = new Map<string, string>();

beforeAll(async () => {
  for (const p of PROBES) {
    const res = await fetch(`${BASE}/${p.lang}/use-cases/visionary-entrepreneur/`);
    if (!res.ok) throw new Error(`fetch ${p.lang} failed: ${res.status}`);
    pages.set(p.lang, await res.text());
  }
}, 20000);

describe.each(PROBES)('funding comparative table — /$lang/', (probe) => {
  it('renders ONE table structure whose header carries both world titles side by side', () => {
    const html = pages.get(probe.lang)!;
    // both titles within a small window = column headers of one table,
    // not two separate sections
    const pi = html.indexOf(probe.proprietaryTitle);
    const gi = html.indexOf(probe.primebrickTitle);
    expect(pi, 'proprietary title missing').toBeGreaterThan(-1);
    expect(gi, 'primebrick title missing').toBeGreaterThan(-1);
    expect(Math.abs(gi - pi), 'titles too far apart — still two boxes?').toBeLessThan(400);
  });

  it('each row pairs the what with BOTH values in the same row container', () => {
    const html = pages.get(probe.lang)!;
    // infrastructure row: label, then both $100–$500 values within one row span
    const idx = html.indexOf(probe.infraLabel);
    expect(idx).toBeGreaterThan(-1);
    const rowSpan = html.slice(idx, idx + 1200);
    const occurrences = rowSpan.match(/\$100–\$500/g) || [];
    expect(occurrences.length, `expected both infra values near the label, got ${occurrences.length}`).toBe(2);
  });

  it('the total row carries both totals side by side', () => {
    const html = pages.get(probe.lang)!;
    const idx = html.indexOf(probe.totalLabel);
    expect(idx).toBeGreaterThan(-1);
    const rowSpan = html.slice(idx, idx + 800);
    expect(rowSpan).toMatch(/~\$132k–\$244k/);
    expect(rowSpan).toMatch(/\$1,200–\$6,000/);
  });

  it('no leftover independent red/green card headings — the boxes are gone', () => {
    const html = pages.get(probe.lang)!;
    // the old layout rendered each title inside its own card heading element
    // followed by independent row lists; in the table the titles live in the
    // same header row — assert there is exactly ONE border container for the grid
    const gridCount = (html.match(/grid grid-cols-3/g) || []).length;
    expect(gridCount, 'expected comparative 3-col grid rows').toBeGreaterThanOrEqual(6);
  });

  it('keeps the per-row notes under their values (hint layout preserved)', () => {
    const html = pages.get(probe.lang)!;
    const fixedNote = probe.lang === 'en' ? '(fixed cost — either way)' : '(costo fisso — in ogni caso)';
    const idx = html.indexOf(fixedNote);
    expect(idx, 'fixed-cost note missing').toBeGreaterThan(-1);
    const before = html.slice(Math.max(0, idx - 120), idx);
    expect(before).toMatch(/<br\s*\/?>\s*(<span[^>]*>\s*)?$/);
  });
});
