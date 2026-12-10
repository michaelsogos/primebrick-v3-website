/**
 * R4 wave-1-fix iter-6/iter-7 — END-USER visual contract for the home-d storytelling.
 * Presence probes (HTTP/HTML) cannot see layout — this spec measures what the
 * user actually sees on the rendered page. Requires dev server on :4321.
 *
 * iter-7 additions (user mandate: "nessun effetto visibile, screenshot non validi"):
 * - the scroll effect must be VISIBLE TO THE EYE: container drift amplitude is
 *   measured in the DOM AND the motion is verified on real pixels (screenshot diff);
 * - every story capture must CARRY VISUAL EVIDENCE OF ITS CLAIM — canvas hue probes
 *   pin the claim-specific content of each frame (probe regions documented per test);
 * - captures are high-resolution (2x) so the product UI stays readable when rendered.
 */
import { test, expect } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';

test.beforeEach(async ({ page }) => {
  await page.goto(`${BASE}/en/preview/home-d/`, { waitUntil: 'networkidle' });
});

// ─── shared browser-side helpers ─────────────────────────────────────────────

/** Load a same-origin image into a canvas and count pixels whose hue falls inside
 *  the given windows, within a fractional region [x0,y0,x1,y1]. Saturation/value
 *  floors cut out grays/whites so only deliberate color accents count. */
async function hueProbe(
  page: import('@playwright/test').Page,
  url: string,
  probes: Array<{ region: [number, number, number, number]; hues: Array<[number, number]>; minSat?: number; minVal?: number }>,
): Promise<number[]> {
  return page.evaluate(
    async ({ url, probes }) => {
      const img = await new Promise<HTMLImageElement>((res, rej) => {
        const i = new Image();
        i.onload = () => res(i);
        i.onerror = () => rej(new Error('img load failed: ' + url));
        i.src = url;
      });
      const c = document.createElement('canvas');
      c.width = img.naturalWidth;
      c.height = img.naturalHeight;
      const ctx = c.getContext('2d')!;
      ctx.drawImage(img, 0, 0);
      return probes.map((p) => {
        const minSat = p.minSat ?? 0.35;
        const minVal = p.minVal ?? 80;
        const x0 = Math.floor(c.width * p.region[0]);
        const y0 = Math.floor(c.height * p.region[1]);
        const x1 = Math.ceil(c.width * p.region[2]);
        const y1 = Math.ceil(c.height * p.region[3]);
        const d = ctx.getImageData(x0, y0, Math.max(1, x1 - x0), Math.max(1, y1 - y0)).data;
        let count = 0;
        for (let i = 0; i + 2 < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const mx = Math.max(r, g, b);
          const mn = Math.min(r, g, b);
          if (mx < minVal) continue;
          const dd = mx - mn;
          const sat = mx === 0 ? 0 : dd / mx;
          if (sat < minSat) continue;
          let hue = 0;
          if (dd > 0) {
            if (mx === r) hue = 60 * (((g - b) / dd) % 6);
            else if (mx === g) hue = 60 * ((b - r) / dd + 2);
            else hue = 60 * ((r - g) / dd + 4);
          }
          if (hue < 0) hue += 360;
          if (p.hues.some(([a, z]) => (a <= z ? hue >= a && hue <= z : hue >= a || hue <= z))) count++;
        }
        return count;
      });
    },
    { url, probes },
  );
}

test('story screenshots are dominant — readable product UI, not thumbnails', async ({ page }) => {
  const imgs = page.locator('[data-parallax] img');
  expect(await imgs.count()).toBe(5);
  for (let i = 0; i < 5; i++) {
    const box = await imgs.nth(i).boundingBox();
    expect(box, `frame ${i} not visible`).toBeTruthy();
    expect(box!.width, `frame ${i} too small to read the product UI`).toBeGreaterThanOrEqual(800);
    expect(box!.height, `frame ${i} collapsed`).toBeGreaterThanOrEqual(280);
    // iter-7: captures are 2x high-resolution — the product UI must stay crisp,
    // not a blurry upscale of a small screenshot
    const natural = await imgs.nth(i).evaluate((el) => (el as HTMLImageElement).naturalWidth);
    expect(natural, `frame ${i} source resolution too low — capture must be 2x`).toBeGreaterThanOrEqual(1600);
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

// ─── iter-7: the scroll effect must be VISIBLE, not just present ─────────────

test('scroll effect visible — container drift amplitude ±60px+ and inner image pan', async ({ page }) => {
  // scan the whole story section in small scroll steps and collect, per frame,
  // the range of container translateY (the drift) and of the inner img translate
  // (the pan). amplitude = max - min over the traversal. The ±30px iter-6 effect
  // was invisible — the ratified target is ±60-80px drift PLUS an internal pan.
  const scan = await page.evaluate(async () => {
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const frames = [...document.querySelectorAll('[data-parallax]')] as HTMLElement[];
    const yFor = (el: HTMLElement, bias: number) => {
      const r = el.getBoundingClientRect();
      return Math.max(0, scrollY + r.top - innerHeight / 2 + r.height / 2 + bias);
    };
    const out: Array<{ drift: number; pan: number }> = frames.map(() => ({ drift: 0, pan: 0 }));
    for (let fi = 0; fi < frames.length; fi++) {
      const el = frames[fi];
      const img = el.querySelector('img') as HTMLElement;
      const ys: number[] = [];
      const ps: number[] = [];
      for (const bias of [-350, -175, 0, 175, 350]) {
        scrollTo(0, yFor(el, bias));
        await sleep(120);
        const m = /translateY\((-?[\d.]+)px\)/.exec(el.style.transform || '');
        if (m) ys.push(parseFloat(m[1]));
        const im = /translateY\((-?[\d.]+)px\)/.exec(img?.style.transform || '');
        if (im) ps.push(parseFloat(im[1]));
      }
      if (ys.length >= 2) out[fi].drift = Math.max(...ys) - Math.min(...ys);
      if (ps.length >= 2) out[fi].pan = Math.max(...ps) - Math.min(...ps);
    }
    return out;
  });
  for (let i = 0; i < scan.length; i++) {
    expect(scan[i].drift, `frame ${i} drift amplitude ${scan[i].drift.toFixed(0)}px — invisible to the eye (need ±60px+ peak-to-peak)`).toBeGreaterThanOrEqual(90);
    expect(scan[i].pan, `frame ${i} has no internal image pan — the effect is a single stiff translation`).toBeGreaterThanOrEqual(20);
  }
});

test('scroll effect visible on real pixels — rendered content differs when motion is on', async ({ page }) => {
  // correct-by-construction pixel measurement: same exact scroll position, same
  // frame, container-tracked crop — once with motion enabled, once with
  // prefers-reduced-motion (where the contract disables all drift/pan). The
  // tracked crop cancels translation, so what remains inside the box is ONLY
  // the internal motion: without a real pan the two crops are near-identical,
  // with it a large share of pixels visibly differs. (Displacement correlation
  // across scroll positions was tried and dropped — text-dense UI aliases
  // subpixel noise into false positives; this design measures exactly the effect.)
  const target = page.locator('[data-parallax]').nth(2);
  await target.scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const y = await page.evaluate(() => scrollY);
  const boxOn = await target.boundingBox();
  expect(boxOn).toBeTruthy();
  const shotOn = await page.screenshot({ clip: boxOn! });

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload({ waitUntil: 'networkidle' });
  await page.evaluate((yy) => scrollTo(0, yy), y);
  await page.waitForTimeout(400);
  const boxOff = await target.boundingBox();
  expect(boxOff).toBeTruthy();
  const shotOff = await page.screenshot({ clip: boxOff! });

  const ratio = await page.evaluate(
    async ({ a, b }) => {
      const load = (data: string) =>
        new Promise<HTMLImageElement>((res, rej) => {
          const i = new Image();
          i.onload = () => res(i);
          i.onerror = () => rej(new Error('decode failed'));
          i.src = 'data:image/png;base64,' + data;
        });
      const [ia, ib] = await Promise.all([load(a), load(b)]);
      const w = Math.min(ia.width, ib.width);
      const h = Math.min(ia.height, ib.height);
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d')!;
      ctx.drawImage(ia, 0, 0);
      const da = ctx.getImageData(0, 0, w, h).data;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(ib, 0, 0);
      const db = ctx.getImageData(0, 0, w, h).data;
      let changed = 0;
      let total = 0;
      for (let i = 0; i + 2 < da.length; i += 16) {
        total++;
        const dlt = Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]);
        if (dlt > 40) changed++;
      }
      return changed / total;
    },
    { a: shotOn.toString('base64'), b: shotOff.toString('base64') },
  );
  // threshold note: the measurement is noise-free by construction (identical
  // scroll position, same render pipeline, container-tracked crop — measured
  // 0.0% pre-implementation), but per-pixel counting understates perceptual
  // change in flat-dominated product UI: white/uniform regions dominate the
  // area and only edges/text/saturated accents register deltas at the strict
  // dlt>40 cutoff. The discriminating margin remains total: 0.0% without the
  // effect vs 20%+ with it — 0.15 pins existence without aliasing fragility.
  expect(
    ratio,
    `only ${(ratio * 100).toFixed(1)}% of frame pixels differ motion-on vs motion-off at identical scroll — the effect does not change what the user sees`,
  ).toBeGreaterThanOrEqual(0.15);
});

test('prefers-reduced-motion — all drift and pan disabled', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload({ waitUntil: 'networkidle' });
  const target = page.locator('[data-parallax]').nth(1);
  await target.scrollIntoViewIfNeeded();
  await page.waitForTimeout(250);
  await page.evaluate(() => scrollBy(0, 300));
  await page.waitForTimeout(250);
  const t = await target.evaluate((el) => (el as HTMLElement).style.transform);
  const imgT = await target.evaluate((el) => (el.querySelector('img') as HTMLElement)?.style.transform ?? '');
  expect(t, 'container drift applied despite prefers-reduced-motion').toBe('');
  expect(imgT, 'inner pan applied despite prefers-reduced-motion').toBe('');
});

// ─── iter-7: every capture must CARRY VISUAL EVIDENCE OF ITS CLAIM ───────────
// hue windows: red 345-360/0-12, amber/orange 18-48, green 125-170,
// cyan/sky 185-205, blue 205-245, violet 255-295

test('shell.png — the shell chrome is the protagonist: sidebar nav system visible', async ({ page }) => {
  // evidence: the green "Online" health badge lives ONLY in the sidebar footer —
  // it proves the full sidebar (org switcher, module switcher, nav entries,
  // user context) is inside the capture, bottom-left region included.
  const [online, skyAccent] = await hueProbe(page, '/preview/story/shell.png', [
    { region: [0, 0.55, 0.35, 1], hues: [[125, 170]], minSat: 0.3 },
    { region: [0, 0, 0.35, 1], hues: [[185, 245]], minSat: 0.3 },
  ]);
  expect(online, 'no green Online badge in sidebar footer — sidebar chrome not visible in capture').toBeGreaterThanOrEqual(15);
  expect(skyAccent, 'no sky accent icons/avatars in the sidebar region — navigation system not visible').toBeGreaterThanOrEqual(30);
});

test('table.png — a table being actively worked: rows selected, statuses, filter', async ({ page }) => {
  // evidence: emerald Active badges + amber Lead badge (status vocabulary),
  // saturated blue checkboxes of the row-selection state, blue filter-chip tint.
  const [active, lead, selected] = await hueProbe(page, '/preview/story/table.png', [
    { region: [0, 0.2, 1, 1], hues: [[125, 170]], minSat: 0.3 },
    { region: [0, 0.2, 1, 1], hues: [[18, 48]], minSat: 0.4 },
    { region: [0, 0.3, 0.6, 1], hues: [[200, 240]], minSat: 0.45 },
  ]);
  expect(active, 'no Active status badges — rows not visible').toBeGreaterThanOrEqual(60);
  expect(lead, 'no Lead/amber status badge — status vocabulary not visible').toBeGreaterThanOrEqual(20);
  expect(selected, 'no saturated selection checkboxes — the table is not being actively used').toBeGreaterThanOrEqual(25);
});

test('ai.png — governed AI: plan review with approve/reject actions visible', async ({ page }) => {
  // evidence: green Approve & Execute button + red Reject button — the human
  // review gate IS the governance claim. Both must be visible in the capture.
  const [approve, reject] = await hueProbe(page, '/preview/story/ai.png', [
    { region: [0, 0.3, 1, 1], hues: [[125, 170]], minSat: 0.35 },
    { region: [0, 0.3, 1, 1], hues: [[345, 360], [0, 12]], minSat: 0.35 },
  ]);
  expect(approve, 'no green approve action — the review gate is not visible').toBeGreaterThanOrEqual(80);
  expect(reject, 'no red reject action — the review gate is not visible').toBeGreaterThanOrEqual(50);
});

test('versions.png — audit trail open: version entries with field-level diffs', async ({ page }) => {
  // evidence: the timeline vocabulary — green Created, sky Updated, red Deleted,
  // amber Restored entries must ALL appear (right panel region). Four distinct
  // action colors = a real audit trail, not a form footer.
  const [created, updated, deleted, restored] = await hueProbe(page, '/preview/story/versions.png', [
    { region: [0.45, 0, 1, 1], hues: [[125, 170]], minSat: 0.3 },
    { region: [0.45, 0, 1, 1], hues: [[185, 210]], minSat: 0.4 },
    { region: [0.45, 0, 1, 1], hues: [[345, 360], [0, 12]], minSat: 0.35 },
    { region: [0.45, 0, 1, 1], hues: [[18, 48]], minSat: 0.4 },
  ]);
  expect(created, 'no green Created entry — audit timeline missing').toBeGreaterThanOrEqual(15);
  expect(updated, 'no sky Updated entry — audit timeline missing').toBeGreaterThanOrEqual(15);
  expect(deleted, 'no red Deleted entry — audit timeline missing').toBeGreaterThanOrEqual(10);
  expect(restored, 'no amber Restored entry — audit timeline missing').toBeGreaterThanOrEqual(10);
});

test('exports.png — portability: export document with real data + format actions', async ({ page }) => {
  // evidence: the amber divider of the Primebrick export document and the blue
  // Download PDF action — a real export artifact, not a table screenshot.
  const [amberRule, download] = await hueProbe(page, '/preview/story/exports.png', [
    { region: [0.15, 0.1, 0.85, 0.6], hues: [[18, 48]], minSat: 0.4 },
    { region: [0, 0.6, 1, 1], hues: [[195, 240]], minSat: 0.35 },
  ]);
  expect(amberRule, 'no amber document divider — the export document is not in the capture').toBeGreaterThanOrEqual(80);
  expect(download, 'no blue download action — export formats not visible').toBeGreaterThanOrEqual(60);
});
