import { test, expect } from '@playwright/test';

/**
 * dev-c proof-section spacing — END-USER invariant.
 *
 * What the visitor sees: the 7 consecutive proof sections of
 * /en/use-cases/developer/ — the canonized dev-c anatomy (previews dead,
 * canonization 2026-12-17) — zero-gen → behaviors → caching → openapi → errors →
 * events → mfa-stepup) must breathe like the rest of the page. The shell
 * sections run on a py-16 rhythm (128px content-to-content); the proofs
 * historically had pb-16 only (64px, half rhythm); iterazione 2 2026-12-16:
 * user asked for even more air — target py-24 (192px content-to-content)
 * together (user report 2026-12-16).
 *
 * Measurement is content-to-content — the visible air between the last
 * content of section N and the first content of section N+1 — never the
 * mechanism: we walk the DOM from [data-zero-gen-proof] through
 * nextElementSibling (6 boundaries across 7 proofs) and measure pixel
 * gaps in the rendered browser.
 */
const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const MIN_GAP_PX = 180; // py-24 + py-24 = 192 nominal; tolerance for rounding (iterazione 2 — utente: piu gap ancora)

test.describe('dev-c proof section spacing', () => {
  test('content-to-content gap between consecutive proofs >= 120px', async ({ page }) => {
    await page.goto(`${BASE}/en/use-cases/developer/`, { waitUntil: 'networkidle' });

    // Walk the proof run: zero-gen is first; each nextElementSibling is the
    // next proof section. 7 proofs → 6 boundaries.
    const gaps = await page.evaluate(() => {
      const first = document.querySelector('[data-zero-gen-proof]');
      if (!first) return { error: 'zero-gen-proof section not found' } as const;
      const sections: Element[] = [first];
      let cur = first.nextElementSibling;
      // Collect the contiguous run of proof sections right after zero-gen.
      while (cur && sections.length < 7 && cur.tagName === 'SECTION') {
        sections.push(cur);
        cur = cur.nextElementSibling;
      }
      const out: Array<{ boundary: string; gapPx: number }> = [];
      for (let i = 0; i < sections.length - 1; i++) {
        const a = sections[i].firstElementChild;
        const b = sections[i + 1].firstElementChild;
        if (!a || !b) continue;
        const aRect = a.getBoundingClientRect();
        const bRect = b.getBoundingClientRect();
        // Both sections are in normal flow, possibly far apart vertically in
        // the document — measure the pure content gap: distance between the
        // bottom of A's content container and the top of B's content
        // container, minus the inter-section box distance. Since sections are
        // adjacent in flow, this equals the sum of vertical paddings.
        const gap = bRect.top - aRect.bottom;
        const name = `${sections[i].getAttribute('data-zero-gen-proof') !== null ? 'sec' : 'sec'}${i}->${i + 1}`;
        out.push({ boundary: name, gapPx: Math.round(gap) });
      }
      return { count: sections.length, gaps: out } as const;
    });

    if ('error' in gaps) throw new Error(gaps.error);
    expect(gaps.count, 'expected the 7 contiguous proof sections in the slot run').toBe(7);
    expect(gaps.gaps.length).toBe(6);
    for (const { boundary, gapPx } of gaps.gaps) {
      expect(gapPx, `boundary ${boundary}: visible content-to-content gap ${gapPx}px < ${MIN_GAP_PX}px`).toBeGreaterThanOrEqual(MIN_GAP_PX);
    }
  });
});
