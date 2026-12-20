/**
 * END-USER contract: home sticky section headers never collide with the fixed
 * chrome (banner + nav). User verbatim 2026-12-20 (binding):
 *   - "I dettagli che ripagano ogni giorno" pins but leaves out the chip
 *     "Perché conviene" — the chip must pin too, for ALL titles
 *   - "Il backoffice è già costruito..." does NOT pin on top like the others
 *   - "Le fondamenta sono già costruite." pins badly
 *
 * Measured root cause (2026-12-20, prova empirica): fixed chrome occupies
 * ~95px (banner + nav); section headers pinned at top-9=36px → the nav covered
 * the first 59px of every pinned header — the chip row (measured 52-82px) was
 * fully hidden beneath the nav. Fix: pin offset top-24=96px clears the chrome;
 * the thesis becomes the sticky header of the story section.
 *
 * Measurement method: the sticky element's document position is constant —
 * scroll exactly 40px past its pin point and measure. Never step-search:
 * short pin ranges get jumped over.
 *
 * Requires dev server on :4321.
 */
import { test, expect } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';

test.beforeEach(async ({ page }) => {
  await page.goto(`${BASE}/en/`, { waitUntil: 'networkidle' });
});

async function pinAndMeasure(page: any, h2text: string) {
  return await page.evaluate(async (text: string) => {
    const h2 = [...document.querySelectorAll('h2')].find((h) => h.textContent!.includes(text));
    if (!h2) return { error: `h2 not found: ${text}` } as any;
    const sticky = h2.closest('.sticky') as HTMLElement | null;
    if (!sticky) return { error: `no sticky ancestor for: ${text}` } as any;
    const nav = document.querySelector('nav')!;
    const docPos = sticky.getBoundingClientRect().top + window.scrollY;
    const pinOffset = parseFloat(getComputedStyle(sticky).top) || 96;
    window.scrollTo(0, docPos - pinOffset + 40);
    await new Promise((r) => setTimeout(r, 250));
    const navR = nav.getBoundingClientRect();
    const stickyR = sticky.getBoundingClientRect();
    const chip = sticky.querySelector('.inline-flex');
    const chipR = chip ? chip.getBoundingClientRect() : null;
    return {
      navBottom: navR.bottom,
      stickyTop: stickyR.top,
      pinOffset,
      pinned: Math.abs(stickyR.top - pinOffset) < 2,
      overlapPx: navR.bottom - stickyR.top,
      chipTop: chipR ? chipR.top : null,
      chipCoveredPx: chipR ? Math.max(0, navR.bottom - chipR.top) : 0,
    };
  }, h2text);
}

test('vp header ("The details that pay off") pins below the chrome — chip fully visible', async ({ page }) => {
  const m = await pinAndMeasure(page, 'details that pay off');
  expect(m.error).toBeUndefined();
  expect(m.pinned, `sticky must clamp at its pin point (top ${m.stickyTop} vs offset ${m.pinOffset})`).toBe(true);
  expect(m.overlapPx, `sticky top ${m.stickyTop} must clear nav bottom ${m.navBottom}`).toBeLessThanOrEqual(1);
  expect(m.chipTop).not.toBeNull();
  expect(m.chipCoveredPx, `chip covered by nav for ${m.chipCoveredPx}px`).toBeLessThanOrEqual(1);
});

test('bricks header ("The foundations are already built") pins below the chrome — no collision', async ({ page }) => {
  const m = await pinAndMeasure(page, 'foundations are already built');
  expect(m.error).toBeUndefined();
  expect(m.pinned, `sticky must clamp at its pin point (top ${m.stickyTop} vs offset ${m.pinOffset})`).toBe(true);
  expect(m.overlapPx, `sticky top ${m.stickyTop} must clear nav bottom ${m.navBottom}`).toBeLessThanOrEqual(1);
});

test('every sticky section header pins below the chrome — the fix is uniform, not per-section', async ({ page }) => {
  const report = await page.evaluate(async () => {
    const stickies = [...document.querySelectorAll('.sticky')].filter((el) =>
      el.querySelector('h2'),
    );
    const nav = document.querySelector('nav')!;
    const out: any[] = [];
    for (const sticky of stickies) {
      const docPos = sticky.getBoundingClientRect().top + window.scrollY;
      const pinOffset = parseFloat(getComputedStyle(sticky as HTMLElement).top) || 96;
      window.scrollTo(0, docPos - pinOffset + 40);
      await new Promise((r) => setTimeout(r, 120));
      const navR = nav.getBoundingClientRect();
      const stickyR = sticky.getBoundingClientRect();
      const h2text = sticky.querySelector('h2')!.textContent!.trim().slice(0, 40);
      const chip = sticky.querySelector('.inline-flex');
      const chipR = chip ? chip.getBoundingClientRect() : null;
      out.push({
        h2: h2text,
        pinned: Math.abs(stickyR.top - pinOffset) < 2,
        overlapPx: Math.round((navR.bottom - stickyR.top) * 10) / 10,
        chipCoveredPx: chipR ? Math.round(Math.max(0, navR.bottom - chipR.top) * 10) / 10 : 0,
      });
    }
    return out;
  });
  expect(report.length, 'the home must have sticky section headers').toBeGreaterThanOrEqual(10);
  for (const row of report) {
    expect(row.pinned, `"${row.h2}" must clamp at its pin point`).toBe(true);
    expect(row.overlapPx, `"${row.h2}" collides with the chrome by ${row.overlapPx}px`).toBeLessThanOrEqual(1);
    expect(row.chipCoveredPx, `"${row.h2}" chip covered by ${row.chipCoveredPx}px`).toBeLessThanOrEqual(1);
  }
});

test('thesis ("The back office is already built") pins on top like the other titles', async ({ page }) => {
  const m = await page.evaluate(async () => {
    const candidates = [...document.querySelectorAll('h2, h3, p')].filter((n) =>
      n.textContent!.includes('back office is already built'),
    );
    const el = candidates.sort((a, b) => a.textContent!.length - b.textContent!.length)[0];
    if (!el) return { error: 'thesis text not found' } as any;
    const sticky = el.closest('.sticky') as HTMLElement | null;
    if (!sticky) return { error: 'thesis has NO sticky container — it cannot pin' } as any;
    const docPos = sticky.getBoundingClientRect().top + window.scrollY;
    const pinOffset = parseFloat(getComputedStyle(sticky).top) || 96;
    window.scrollTo(0, docPos - pinOffset + 40);
    await new Promise((r) => setTimeout(r, 250));
    const navR = document.querySelector('nav')!.getBoundingClientRect();
    const stickyR = sticky.getBoundingClientRect();
    return {
      pinnedTop: stickyR.top,
      pinOffset,
      pinned: Math.abs(stickyR.top - pinOffset) < 2,
      overlapPx: navR.bottom - stickyR.top,
    };
  });
  expect(m.error).toBeUndefined();
  expect(m.pinned, `thesis must clamp at its pin point (top ${m.pinnedTop} vs offset ${m.pinOffset})`).toBe(true);
  expect(m.overlapPx, `thesis pinned top ${m.pinnedTop} must clear the chrome`).toBeLessThanOrEqual(1);
});
