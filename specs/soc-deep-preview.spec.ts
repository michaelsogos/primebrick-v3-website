/**
 * SOC-deep preview — iteration contract (feature-website-soc-deep-treatment.md,
 * 2026-12-18). The preview is disposable scaffolding en/it only, but its
 * end-user truths are pinned from the first write:
 *
 *   - the ceremony proof section renders with its honest claims — the key
 *     no one can read, the system forgets, Shamir information-theoretic;
 *   - the evidence is verbatim-anchored: the COME window carries the real
 *     wiring reference (ceremony-machine.ts) and the real scrub call;
 *   - the normative citations are the verified ones (ISO 11568, PCI PIN) —
 *     never invented frameworks;
 *   - NO invented persona quotes anywhere — the user-ratified truth doctrine:
 *     a fabricated person "does not exist at all" → KO, everywhere, forever;
 *   - scaffolding is en/it only — the other languages must NOT render it.
 *
 * Requires the harness server (dev default or ephemeral).
 */
import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';
import { extractVisibleText } from './support/html-text.mjs';

const BASE = resolveBase();

async function visibleText(path: string): Promise<{ status: number; fragments: string[] }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, fragments: res.status === 200 ? extractVisibleText(await res.text()) : [] };
}

/** Language-agnostic markers — product/math truth, never translated. */
const CEREMONY_MARKERS = ['Shamir', '2-of-3', 'ceremony-machine.ts', 'volatileDelete'];
const NORM_MARKERS = ['ISO 11568', 'PCI PIN'];

describe('soc-deep preview — the ceremony proof renders with honest evidence', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}/preview/soc-deep/ renders 200 with the ceremony proof`, async () => {
      const { status, fragments } = await visibleText(`/${lang}/preview/soc-deep/`);
      expect(status).toBe(200);
      const text = fragments.join(' ');
      for (const marker of CEREMONY_MARKERS) {
        expect(text, `missing ceremony marker ${marker}`).toContain(marker);
      }
      for (const marker of NORM_MARKERS) {
        expect(text, `missing norm marker ${marker}`).toContain(marker);
      }
    });

    test(`/${lang}/preview/soc-deep/ carries the iteration-2 title — custody-positive, never vendor-defensive`, async () => {
      const { fragments } = await visibleText(`/${lang}/preview/soc-deep/`);
      const text = fragments.join(' ');
      // user feedback 2026-12-18: "Not even we" centers the vendor defending
      // itself — the wow is the custody fact itself. Iteration 2 pins the
      // positive form: power lives ONLY in the hands the customer chose.
      if (lang === 'en') {
        expect(text).toContain('Only the people you choose');
        expect(text).toContain('unlock the master key');
        expect(text).not.toContain('Not even we');
      } else {
        expect(text).toContain('Solo le persone che scegli tu');
        expect(text).toContain('sbloccare la chiave master');
        expect(text).not.toContain('Nemmeno noi');
      }
    });

    test(`/${lang}/preview/soc-deep/ carries the honesty scaffolding labels`, async () => {
      const { fragments } = await visibleText(`/${lang}/preview/soc-deep/`);
      const text = fragments.join(' ');
      // the COME/EFFETTO chips — the verbatim-vs-recreation honesty device
      expect(text).toMatch(/Da così|From this/);
      expect(text).toMatch(/a così|to this/);
    });

    test(`/${lang}/preview/soc-deep/ carries ZERO invented persona attributions`, async () => {
      const { fragments } = await visibleText(`/${lang}/preview/soc-deep/`);
      const text = fragments.join(' ');
      // the KO pattern: quoted fake people — "…" — Role, Company attributions
      expect(text).not.toMatch(/SOC lead, regulated fintech/i);
      expect(text).not.toMatch(/—\s*(CTO|CISO|CIO|VP|Head of|lead|engineer|architect),/i);
    });
  }

  test('scaffolding is en/it only — de/es/pt/fr preview routes must NOT exist', async () => {
    for (const lang of ['de', 'es', 'pt', 'fr']) {
      const { status } = await visibleText(`/${lang}/preview/soc-deep/`);
      expect(status).toBe(404);
    }
  });
});
