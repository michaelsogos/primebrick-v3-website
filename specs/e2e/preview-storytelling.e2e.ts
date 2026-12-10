/**
 * R4 wave-1-fix iter-6 — END-USER visual contract for the home-d storytelling.
 * Presence probes (HTTP/HTML) cannot see layout — this spec measures what the
 * user actually sees on the rendered page. Requires dev server on :4321.
 */
import { test, expect } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';

test.beforeEach(async ({ page }) => {
  await page.goto(`${BASE}/en/preview/home-d/`, { waitUntil: 'networkidle' });
});

test('story screenshots are dominant — readable product UI, not thumbnails', async ({ page }) => {
  const imgs = page.locator('[data-parallax] img');
  expect(await imgs.count()).toBe(5);
  for (let i = 0; i < 5; i++) {
    const box = await imgs.nth(i).boundingBox();
    expect(box, `frame ${i} not visible`).toBeTruthy();
    expect(box!.width, `frame ${i} too small to read the product UI`).toBeGreaterThanOrEqual(800);
    expect(box!.height, `frame ${i} collapsed`).toBeGreaterThanOrEqual(280);
  }
});

test('thesis renders with visible gradient text — never invisible-on-dark', async ({ page }) => {
  const thesis = page.locator('p', { hasText: 'You build only your business' }).first();
  await expect(thesis).toBeVisible();
  const bg = await thesis.evaluate((el) => getComputedStyle(el).backgroundImage);
  expect(bg, 'thesis gradient missing — text renders transparent on dark').toContain('gradient');
});

test('no dead vertical voids inside the storytelling flow', async ({ page }) => {
  // consecutive story frames must not be separated by more than 220px of emptiness
  const gaps = await page.evaluate(() => {
    const frames = [...document.querySelectorAll('[data-story-frame]')];
    const out: number[] = [];
    for (let i = 1; i < frames.length; i++) {
      const prevBottom = frames[i - 1].getBoundingClientRect().bottom + scrollY;
      const curTop = frames[i].getBoundingClientRect().top + scrollY;
      out.push(Math.round(curTop - prevBottom));
    }
    return out;
  });
  for (const g of gaps) {
    expect(g, `void of ${g}px between frames`).toBeLessThanOrEqual(220);
  }
});

test('scroll continuity — wheel always advances, parallax drifts continuously', async ({ page }) => {
  const positions: number[] = [];
  for (let i = 0; i < 8; i++) {
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(100);
    positions.push(await page.evaluate(() => scrollY));
  }
  for (let i = 1; i < positions.length; i++) {
    expect(positions[i], 'scroll captured/trapped — banned by user').toBeGreaterThan(positions[i - 1]);
  }
  // measure drift on a frame that is actually inside the viewport — the
  // continuous-drift contract applies to visible frames (out-of-range frames
  // keep their last transform by design, to avoid useless repaints)
  const target = page.locator('[data-parallax]').nth(2);
  await target.scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  const t1 = await target.evaluate((el) => el.style.transform);
  await page.evaluate(() => scrollBy(0, 250));
  await page.waitForTimeout(200);
  const t2 = await target.evaluate((el) => el.style.transform);
  expect(t1, 'parallax transform never applied').not.toBe('');
  expect(t2).not.toBe(t1);
});

test('no horizontal overflow, zero console errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight / 2));
  await page.waitForTimeout(400);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, 'horizontal overflow').toBeLessThanOrEqual(1);
  expect(errors).toEqual([]);
});
