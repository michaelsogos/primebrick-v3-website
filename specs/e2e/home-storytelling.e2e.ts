/**
 * END-USER visual contract for the production home storytelling.
 * (born as the home-d preview contract — retargeted to production at the
 * variant-E promotion, user mandate 2026-12-15; the preview scaffolding is gone.)
 *
 * Requires dev server on :4321.
 *
 * iter-8 pivot (user mandate 2026-12-11: "annulla solo la parte con gli screen,
 * riempiamo quello spazio con qualcosa di utile"): screenshots + parallax are
 * REMOVED — they cropped exactly where the evidence lived and never proved the
 * claims. The story space is filled with compact claims linking to the LIVE
 * interactive demos (the honest product proof that already exists: the Virtual
 * Tour). This spec pins that contract as the end-user sees it:
 * - 5 compact claim rows in theme order, each linking to a real demo route
 * - zero images, zero parallax hooks, zero scroll-effect scripts in story
 * - the claims do not create dead vertical voids
 */
import { test, expect } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';

test.beforeEach(async ({ page }) => {
  await page.goto(`${BASE}/en/`, { waitUntil: 'networkidle' });
});

const THEME_ORDER = ['shell', 'table', 'ai', 'versions', 'exports'];

test('5 compact claims in theme order, each linking to a live demo', async ({ page }) => {
  const frames = page.locator('[data-story-frame]');
  await expect(frames).toHaveCount(5);
  const themes = await frames.evaluateAll((els) => els.map((el) => el.getAttribute('data-story-frame')));
  expect(themes).toEqual(THEME_ORDER);
  for (const theme of THEME_ORDER) {
    const link = page.locator(`[data-story-frame="${theme}"] a[href*="/demo/"]`).first();
    await expect(link, `claim "${theme}" has no link to a live demo`).toBeVisible();
    const href = await link.getAttribute('href');
    expect(href, `claim "${theme}" demo link must stay inside the virtual tour`).toMatch(/\/en\/demo\//);
  }
});

test('demo links actually resolve — the proof exists, no dead ends', async ({ page }) => {
  const hrefs = await page.locator('[data-story-frame] a[href*="/demo/"]').evaluateAll((els) => [...new Set(els.map((el) => (el as HTMLAnchorElement).href))]);
  expect(hrefs.length).toBeGreaterThanOrEqual(4);
  for (const href of hrefs) {
    const res = await page.request.get(href);
    expect(res.status(), `demo link dead: ${href}`).toBe(200);
  }
});

test('zero screenshots, zero parallax, zero scroll-effect scripts in the story section', async ({ page }) => {
  await expect(page.locator('[data-story] img')).toHaveCount(0);
  await expect(page.locator('[data-parallax]')).toHaveCount(0);
  await expect(page.locator('[data-parallax-img]')).toHaveCount(0);
  const scripts = await page.evaluate(() =>
    [...document.querySelectorAll('script')].map((s) => s.textContent || '').filter((t) => t.includes('parallax') || t.includes('requestAnimationFrame')),
  );
  expect(scripts, 'scroll-effect script survived the pivot').toHaveLength(0);
});

test('story claims are compact — no dead vertical voids inside the storytelling flow', async ({ page }) => {
  const gap = await page.evaluate(() => {
    const story = document.querySelector('[data-story]');
    if (!story) return { error: 'no story section' } as const;
    const frames = [...story.querySelectorAll('[data-story-frame]')];
    let maxVoid = 0;
    for (let i = 1; i < frames.length; i++) {
      const prev = frames[i - 1].getBoundingClientRect();
      const cur = frames[i].getBoundingClientRect();
      maxVoid = Math.max(maxVoid, cur.top - prev.bottom);
    }
    return { maxVoid } as const;
  });
  expect('error' in gap ? gap.error : '').toBe('');
  if ('maxVoid' in gap) {
    expect(gap.maxVoid, `${gap.maxVoid}px of dead vertical space between claims — filler, not content`).toBeLessThan(120);
  }
});

test('claims are visually readable — not collapsed, not overlapping', async ({ page }) => {
  for (const theme of THEME_ORDER) {
    const frame = page.locator(`[data-story-frame="${theme}"]`);
    await frame.scrollIntoViewIfNeeded();
    const box = await frame.boundingBox();
    expect(box, `claim "${theme}" missing`).toBeTruthy();
    expect(box!.height, `claim "${theme}" collapsed to ${box!.height}px`).toBeGreaterThan(40);
    const heading = frame.locator('h3').first();
    await expect(heading).toBeVisible();
  }
});

test('thesis renders with visible gradient text — never invisible-on-dark', async ({ page }) => {
  const thesis = page.locator('p', { hasText: 'You build only your business' }).first();
  await expect(thesis).toBeVisible();
  const bg = await thesis.evaluate((el) => getComputedStyle(el).backgroundImage);
  expect(bg, 'thesis gradient missing — text invisible on dark').toContain('gradient');
});

test('scroll continuity — wheel always advances, nothing captures the scroll', async ({ page }) => {
  const frames = page.locator('[data-story-frame]').first();
  await frames.scrollIntoViewIfNeeded();
  for (let i = 0; i < 4; i++) {
    const before = await page.evaluate(() => scrollY);
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(250);
    const after = await page.evaluate(() => scrollY);
    expect(after - before, `scroll step ${i} captured — wheel did not advance`).toBeGreaterThan(100);
  }
});

test('no horizontal overflow, zero console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight / 2));
  await page.waitForTimeout(400);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, 'horizontal overflow').toBeLessThanOrEqual(1);
  expect(errors, `console errors: ${errors.join(' | ')}`).toHaveLength(0);
});
