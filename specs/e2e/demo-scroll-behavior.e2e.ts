/**
 * END-USER behavioral pin for the four scroll-jacked demo pages
 * (/en/demo/, entity-list-table, shell, versions, exports).
 *
 * WHY THIS SPEC EXISTS — the demo scroll engines carry legacy type debt being
 * remediated in behavior-neutral passes (verification-chain plan). The visitor-
 * visible contract must remain byte-identical: same phase narrative, same rail
 * progression, same mock motion, same annotation choreography at every scroll
 * position. This spec samples the observable state at fixed scroll fractions
 * and compares it against the committed baseline — any behavioral drift in any
 * engine fails loudly, no matter how small.
 *
 * What is pinned per scroll fraction (0, 0.25, 0.5, 0.75, 1):
 * - #phase-label text (the narrative the visitor reads)
 * - #rail-fill rendered height in px (the progress the visitor perceives)
 * - #screen-mock opacity + transform matrix (the mock motion)
 * - #scroll-hint opacity (the entry hint fade-out)
 * - count of annotation elements visible to the visitor (opacity >= 0.5)
 * - count of scene dots rendered in the rail
 *
 * Baseline regeneration is ONLY legitimate when the scroll UX intentionally
 * changes, never to mask a regression:
 *   UPDATE_BASELINE=1 npx playwright test demo-scroll-behavior
 *
 * Requires the dev server on http://localhost:4321 (override with BASE_URL).
 */
import { test, expect, type Page } from '@playwright/test';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const FIXTURE_PATH = 'specs/fixtures/demo-scroll-baseline.json';
const UPDATE = process.env.UPDATE_BASELINE === '1';

const PAGES = [
  { key: 'entity-list-table', route: '/en/demo/entity-list-table/' },
  { key: 'shell', route: '/en/demo/shell/' },
  { key: 'versions', route: '/en/demo/versions/' },
  { key: 'exports', route: '/en/demo/exports/' },
] as const;

const FRACTIONS = [0, 0.25, 0.5, 0.75, 1] as const;

type Sample = {
  phaseLabel: string | null;
  railFillPx: number | null;
  mockOpacity: number | null;
  mockTransform: string | null;
  hintOpacity: number | null;
  visibleAnnotations: number;
  dotCount: number;
};

type PageSignature = Record<string, Sample>;
type Baseline = Record<string, PageSignature>;

async function sampleOnce(page: Page): Promise<Sample> {
  return page.evaluate(() => {
    const round = (n: number, digits: number) => {
      const f = 10 ** digits;
      return Math.round(n * f) / f;
    };
    const el = (id: string) => document.getElementById(id);
    const numericOpacity = (node: HTMLElement | null) => {
      if (!node) return null;
      return round(parseFloat(getComputedStyle(node).opacity), 2);
    };
    const mock = el('screen-mock');
    const rail = el('rail-fill');
    const phase = el('phase-label');
    const hint = el('scroll-hint');
    const annotations = [...document.querySelectorAll('[id^="ann-"]')] as HTMLElement[];
    const visibleAnnotations = annotations.filter((a) => parseFloat(getComputedStyle(a).opacity) >= 0.5).length;
    return {
      phaseLabel: phase ? (phase.textContent ?? '').trim() : null,
      railFillPx: rail ? round(rail.getBoundingClientRect().height, 1) : null,
      mockOpacity: numericOpacity(mock),
      mockTransform: mock ? getComputedStyle(mock).transform : null,
      hintOpacity: numericOpacity(hint),
      visibleAnnotations,
      dotCount: document.querySelectorAll('#dots > *').length,
    };
  });
}

async function sampleStable(page: Page): Promise<Sample> {
  let prev = await sampleOnce(page);
  for (let i = 0; i < 24; i += 1) {
    await page.waitForTimeout(120);
    const next = await sampleOnce(page);
    if (JSON.stringify(next) === JSON.stringify(prev)) return next;
    prev = next;
  }
  return prev;
}

async function signatureOf(page: Page, route: string): Promise<PageSignature> {
  await page.goto(`${BASE}${route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(600);
  const signature: PageSignature = {};
  for (const fraction of FRACTIONS) {
    await page.evaluate((f) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      window.scrollTo({ top: max * f, behavior: 'instant' as ScrollBehavior });
    }, fraction);
    signature[String(fraction)] = await sampleStable(page);
  }
  return signature;
}

for (const { key, route } of PAGES) {
  test(`demo scroll behavior pinned — ${key}`, async ({ page }) => {
    test.setTimeout(120_000);
    const live = await signatureOf(page, route);
    if (UPDATE) {
      const existing: Baseline = existsSync(FIXTURE_PATH) ? JSON.parse(readFileSync(FIXTURE_PATH, 'utf8')) : {};
      existing[key] = live;
      writeFileSync(FIXTURE_PATH, JSON.stringify(existing, null, 2) + '\n');
      return;
    }
    expect(existsSync(FIXTURE_PATH), `baseline missing — capture with UPDATE_BASELINE=1`).toBe(true);
    const baseline = JSON.parse(readFileSync(FIXTURE_PATH, 'utf8')) as Baseline;
    expect(baseline[key], `baseline has no entry for ${key}`).toBeTruthy();
    for (const fraction of FRACTIONS) {
      const k = String(fraction);
      expect(live[k], `${key} @${k} drifted from the visitor-visible baseline`).toEqual(baseline[key][k]);
    }
  });
}
