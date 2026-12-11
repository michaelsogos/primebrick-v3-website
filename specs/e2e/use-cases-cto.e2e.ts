/**
 * R4 iter-9 — END-USER visual contract for the CTO use-case risk matrix.
 * User mandate 2026-12-11: "troppi semafori, facciamo una cosa fatta bene, ma
 * senza perdere nulla" — the before/after lines were full-saturation
 * rose/emerald text (traffic-light noise). The redesign must read as a
 * professional comparison: hierarchy by brightness, structural accent only,
 * ALL copy content preserved verbatim. Requires dev server on :4321.
 */
import { test, expect } from '@playwright/test';

/** tailwind v4 computes colors as oklch()/oklab() — parse to perceptual L/C/H.
 *  falls back to rgb() conversion of lightness only. */
function parseColor(cs: string): { L: number; C: number; H: number; a?: number } | null {
  let m = cs.match(/oklch\((\d*\.?\d+)\s+(\d*\.?\d+)\s+(\d*\.?\d+)/);
  if (m) return { L: +m[1], C: +m[2], H: +m[3] };
  m = cs.match(/oklab\((\d*\.?\d+)\s+(-?\d*\.?\d+)\s+(-?\d*\.?\d+)/);
  if (m) {
    const a = +m[2];
    const b2 = +m[3];
    return { L: +m[1], C: Math.hypot(a, b2), H: ((Math.atan2(b2, a) * 180) / Math.PI + 360) % 360, a };
  }
  m = cs.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (m) return { L: (0.299 * +m[1] + 0.587 * +m[2] + 0.114 * +m[3]) / 255, C: -1, H: -1 };
  return null;
}


const BASE = process.env.BASE_URL ?? 'http://localhost:4321';

test.beforeEach(async ({ page }) => {
  await page.goto(`${BASE}/en/use-cases/cto/`, { waitUntil: 'networkidle' });
});

const RISK_TITLES = ['Vendor lock-in risk', 'Compliance risk', 'Scaling risk', 'Talent risk', 'Data sovereignty risk', 'Roadmap risk'];

test('all six risk cards render with complete before/after copy — nothing lost', async ({ page }) => {
  const matrix = page.locator('section', { hasText: 'Risk matrix' }).last();
  for (const title of RISK_TITLES) {
    const card = matrix.locator('div', { hasText: title }).last();
    await expect(card, `card missing: ${title}`).toBeVisible();
  }
  // verbatim content pins — copy is voice-of-founder, the redesign keeps every word
  await expect(matrix).toContainText('Before: Proprietary SaaS can raise prices, deprecate features, or shut down.');
  await expect(matrix).toContainText('With Primebrick: MIT license, you own the code, self-hostable. Zero lock-in.');
  await expect(matrix).toContainText('Before: Self-assessment spreadsheets, consultant rounds, audit surprises.');
  await expect(matrix).toContainText('With Primebrick: Auto-scanned ISO 27001, NIS2, OWASP with file:line evidence.');
});

test('no traffic-light coloring — before/after lines are NOT full-saturation red/green text', async ({ page }) => {
  const matrix = page.locator('section', { hasText: 'Risk matrix' }).last();
  // collect every element whose text starts with the embedded copy prefixes
  const colors = await matrix.evaluate((root) => {
    const out: Array<{ kind: string; color: string }> = [];
    for (const el of root.querySelectorAll('*')) {
      const t = (el.textContent || '').trim();
      if (el.children.length > 0) continue;
      if (t.startsWith('Before:')) out.push({ kind: 'before', color: getComputedStyle(el).color });
      if (t.startsWith('With Primebrick:')) out.push({ kind: 'primebrick', color: getComputedStyle(el).color });
    }
    return out;
  });
  expect(colors.length, 'expected before/after lines in the matrix').toBeGreaterThanOrEqual(12);
  // the traffic light = high-chroma red or green body text. oklch chroma is the
  // honest perceptual probe: slate mutes sit at C≈0.05, saturated accents at C≥0.15.
  for (const c of colors) {
    const p = parseColor(c.color);
    expect(p, `unparseable color ${c.color}`).toBeTruthy();
    if (p!.C >= 0) {
      const chroma = p!.C;
      if (c.kind === 'before') {
        const reddish = chroma > 0.12 && (p!.H < 45 || p!.H > 330);
        expect(reddish, `before line still traffic-light red (${c.color})`).toBe(false);
      } else {
        const greenish = chroma > 0.12 && p!.H > 130 && p!.H < 175;
        expect(greenish, `primebrick line still traffic-light green (${c.color})`).toBe(false);
      }
    }
  }
});

test('hierarchy by brightness — the Primebrick answer reads brighter than the Before pain', async ({ page }) => {
  const matrix = page.locator('section', { hasText: 'Risk matrix' }).last();
  const raw = await matrix.evaluate((root) => {
    const pick = (prefix: string) => {
      for (const el of root.querySelectorAll('*')) {
        const t = (el.textContent || '').trim();
        if (el.children.length === 0 && t.startsWith(prefix)) return getComputedStyle(el).color;
      }
      return '';
    };
    return { before: pick('Before:'), primebrick: pick('With Primebrick:') };
  });
  const lum = { before: parseColor(raw.before)?.L ?? -1, primebrick: parseColor(raw.primebrick)?.L ?? -1 };
  expect(lum.before, `before color unparseable: ${raw.before}`).toBeGreaterThan(0);
  expect(lum.primebrick, `primebrick color unparseable: ${raw.primebrick}`).toBeGreaterThan(0);
  expect(lum.primebrick, `answer not brighter than pain (before=${lum.before}, primebrick=${lum.primebrick})`).toBeGreaterThan(lum.before);
});

test('the Primebrick answer carries a structural accent — not plain undifferentiated text', async ({ page }) => {
  const matrix = page.locator('section', { hasText: 'Risk matrix' }).last();
  const accent = await matrix.evaluate((root) => {
    for (const el of root.querySelectorAll('*')) {
      const t = (el.textContent || '').trim();
      if (el.children.length === 0 && t.startsWith('With Primebrick:')) {
        // walk up: some ancestor within the card must carry a green-leaning
        // border or background — the accent is structural, never the text itself
        let node: Element | null = el;
        for (let depth = 0; node && depth < 4; depth++, node = node.parentElement) {
          const cs = getComputedStyle(node);
          const bw = parseFloat(cs.borderLeftWidth);
          if (bw > 0 && cs.borderLeftColor !== 'rgba(0, 0, 0, 0)') return 'border:' + cs.borderLeftColor;
          if (cs.backgroundColor !== 'rgba(0, 0, 0, 0)' && cs.backgroundColor !== 'transparent') return 'tint:' + cs.backgroundColor;
        }
        return 'none';
      }
    }
    return 'missing';
  });
  expect(accent, 'primebrick answer element missing').not.toBe('missing');
  expect(accent.startsWith('none'), 'no structural accent on the answer — the comparison lost its visual anchor').toBe(false);
  const accentColor = parseColor(accent.slice(accent.indexOf(':') + 1));
  const greenAccent = accentColor && ((accentColor.H > 130 && accentColor.H < 190 && accentColor.C > 0.04) || (accentColor.a !== undefined && accentColor.a < -0.08));
  expect(greenAccent, `accent is not the emerald anchor (${accent})`).toBeTruthy();
});
