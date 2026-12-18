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

    test(`/${lang}/preview/soc-deep/ carries the iteration-3 title — the revelation is the wow`, async () => {
      const { fragments } = await visibleText(`/${lang}/preview/soc-deep/`);
      const text = fragments.join(' ');
      // user direction 2026-12-18 (verbatim): "Compliance & Ceremony walk
      // together. Master keys are mandatory for total disaster recovery.
      // The need nobody tells you!" — rhetoric is dead weight; the content
      // IS the effect. The section title states the thesis (compliance and
      // ceremony walk together), the opening hook states the hidden need.
      if (lang === 'en') {
        expect(text).toContain('Compliance and ceremony walk together');
        expect(text).toContain('Master keys are mandatory');
        // iteration 4 — grammar fix ratified by the user ("attenzione alla
        // grammatica, verbatim sulle mie parole non so"): the phrasal verb
        // needs its preposition — "tells you ABOUT", never bare "tells you".
        expect(text).toContain('the need nobody tells you about');
        expect(text).not.toContain('the need nobody tells you.');
        expect(text).not.toContain('Only the people you choose');
        expect(text).not.toContain('Not even we');
      } else {
        expect(text).toContain('Compliance e cerimonia camminano insieme');
        expect(text).toContain('master key sono obbligatorie');
        expect(text).toContain('nessuno ti parla');
        expect(text).not.toContain('Solo le persone che scegli tu');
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
