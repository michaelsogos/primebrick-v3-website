/**
 * R4 wave-1 iter-7 — captures the 5 story frames for the home-d preview.
 *
 * Every frame is captured at the scroll-driven demo scene that CARRIES VISUAL
 * EVIDENCE of its claim (mapping verified empirically in the R4 plan):
 *
 *   shell.png    ← demo shell p=0.05 — assembled shell, full sidebar+topbar chrome
 *   table.png    ← demo entity-list-table p=0.72 — rows SELECTED, active filter, pagination
 *   versions.png ← demo versions p=0.25 — Version History timeline OPEN with field diffs
 *   exports.png  ← demo exports p=0.45 — HTML Preview dialog: format toggle + real document
 *   ai.png       ← prod home agentic wireframe — plan review with approve/reject
 *
 * Captures are honest: scenes exactly as the scroll-driven tours render them,
 * only the tour DIDACTIC scaffolding is hidden (claims, annotations, dots,
 * progress rail, phase pill). No DOM state manipulation, ever.
 *
 * Requires the dev server on :4321. Run: node scripts/capture-story-frames.mjs
 */
import { chromium } from '@playwright/test';
import { mkdirSync } from 'node:fs';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const OUT = 'public/preview/story';
mkdirSync(OUT, { recursive: true });

const HIDE_CSS = `
  .section-claim, .section-claim-final, .section-claim-topbar, .demo-scroll-hint,
  .scene-dots, .scene-dot, .ann-label, #scroll-hint, .progress-rail,
  #connector-layer, .ann-line, svg.ann-connectors { display: none !important; }
`;

async function hidePill(page) {
  await page.evaluate(() => {
    for (const yy of [innerHeight - 24, innerHeight - 60]) {
      const el = document.elementFromPoint(Math.round(innerWidth / 2), yy);
      if (el && !el.closest('.screen-mock')) {
        let n = el;
        while (n && n !== document.body) {
          const cs = getComputedStyle(n);
          if (cs.position === 'fixed' || cs.position === 'absolute') {
            n.style.display = 'none';
            break;
          }
          n = n.parentElement;
        }
      }
    }
  });
}

async function scrollToProgress(page, p) {
  const H = await page.evaluate(() => document.body.scrollHeight);
  const vh = await page.evaluate(() => innerHeight);
  const y = Math.round((H - vh) * p);
  await page.evaluate((yy) => window.scrollTo(0, yy), y);
  await page.waitForTimeout(500);
  await page.addStyleTag({ content: HIDE_CSS }).catch(() => {});
  await hidePill(page);
  await page.waitForTimeout(150);
  return y;
}

const browser = await chromium.launch();

// ─── demo captures (scroll-driven scenes) ────────────────────────────────────
async function captureDemo({ demo, p, out, clipMode, width = 1440 }) {
  const page = await browser.newPage({ viewport: { width, height: 900 }, deviceScaleFactor: 2 });
  await page.goto(`${BASE}/en/demo/${demo}/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  await scrollToProgress(page, p);
  if (clipMode === 'element') {
    await page.locator('.screen-mock').first().screenshot({ path: `${OUT}/${out}` });
  } else if (clipMode === 'union-timeline') {
    const box = await page.evaluate(() => {
      const mock = document.querySelector('.screen-mock');
      const r = mock.getBoundingClientRect();
      let right = r.right;
      let top = r.top;
      let bottom = r.bottom;
      const tl = document.querySelector('.timeline');
      if (tl) {
        const tr = tl.getBoundingClientRect();
        right = Math.max(right, tr.right);
        top = Math.min(top, tr.top);
        bottom = Math.max(bottom, tr.bottom);
      }
      return {
        x: Math.max(0, r.left),
        y: Math.max(0, top),
        width: Math.min(innerWidth, right) - Math.max(0, r.left),
        height: Math.min(innerHeight, bottom) - Math.max(0, top),
      };
    });
    await page.screenshot({ path: `${OUT}/${out}`, clip: box });
  } else if (clipMode === 'preview-dialog') {
    const box = await page.evaluate(() => {
      const cands = [...document.querySelectorAll('div')].filter((d) => {
        const cs = getComputedStyle(d);
        const r = d.getBoundingClientRect();
        return (
          (cs.position === 'fixed' || cs.position === 'absolute') &&
          r.width > 500 &&
          r.height > 350 &&
          r.bottom > 0 &&
          r.top < innerHeight &&
          cs.visibility !== 'hidden' &&
          parseFloat(cs.opacity) > 0.4
        );
      });
      const withButtons = cands.filter((d) => /download|close|copy/i.test(d.textContent || ''));
      const pick = withButtons[0] || cands[0];
      if (!pick) return null;
      const r = pick.getBoundingClientRect();
      return {
        x: Math.max(0, r.left),
        y: Math.max(0, r.top),
        width: Math.min(innerWidth - Math.max(0, r.left), r.width),
        height: Math.min(innerHeight - Math.max(0, r.top), r.height),
      };
    });
    if (!box) throw new Error(`preview dialog not found for ${out}`);
    await page.screenshot({ path: `${OUT}/${out}`, clip: box });
  }
  console.log('captured', out);
  await page.close();
}

await captureDemo({ demo: 'shell', p: 0.05, out: 'shell.png', clipMode: 'element' });
await captureDemo({ demo: 'entity-list-table', p: 0.72, out: 'table.png', clipMode: 'element' });
await captureDemo({ demo: 'versions', p: 0.25, out: 'versions.png', clipMode: 'union-timeline', width: 1700 });
await captureDemo({ demo: 'exports', p: 0.45, out: 'exports.png', clipMode: 'preview-dialog' });

// ─── ai frame: prod home agentic wireframe (plan review = governance proof) ──
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await page.goto(`${BASE}/en/`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(900);
  const handle = await page.evaluateHandle(() => {
    const els = [...document.querySelectorAll('div.mt-6.overflow-hidden')];
    return els.find((el) => (el.textContent || '').includes('AI Agent')) || els[0];
  });
  const el = handle.asElement();
  if (!el) throw new Error('agentic wireframe not found on prod home');
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await el.screenshot({ path: `${OUT}/ai.png` });
  console.log('captured ai.png');
  await page.close();
}

await browser.close();
console.log('done — 5 frames in', OUT);
