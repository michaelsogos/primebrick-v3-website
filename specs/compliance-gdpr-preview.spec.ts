/**
 * GDPR compliance preview — iteration contract (feature-website-compliance-pages.md,
 * Part N, 2026-12-18). The preview is disposable scaffolding en/it only, but its
 * end-user truths are pinned from the first write:
 *
 *   - the page renders at /{en,it}/preview/compliance-gdpr/ with the hero,
 *     the enabler-doctrine tagline and the article-keyed sections;
 *   - NEVER certification promises: the enabler framing is the ratified
 *     doctrine — PrimeBrick enables, never certifies itself as compliant;
 *   - Art. 32 flagship: the FLE backup-by-construction visual carries
 *     ciphertext blobs in BOTH the database frame and the backup frame —
 *     the visual truth IS the byte structure (visual self-explanation
 *     doctrine, plan Part M4): plaintext readable in both, ciphertext
 *     unreadable in both;
 *   - Art. 17: crypto-erasure is present-tense mechanism truth (verified
 *     in the platform evidence matrix); the DSR workflow around it is
 *     roadmap-truth and must be phrased as such;
 *   - the coverage map renders the obligation chapters — article numbers
 *     are language-agnostic truth;
 *   - scaffolding is en/it only — the other languages must NOT render it.
 *
 * Requires the harness server (dev default or ephemeral). This lane runs
 * with SPECS_FORCE_EPHEMERAL=1 — the user's :4321 serves a different tree.
 */
import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';
import { extractVisibleText } from './support/html-text.mjs';

const BASE = resolveBase();

async function visibleText(path: string): Promise<{ status: number; fragments: string[] }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, fragments: res.status === 200 ? extractVisibleText(await res.text()) : [] };
}

/** Language-agnostic markers — law/product truth, never translated. */
const ARTICLE_MARKERS = ['Art. 32', 'Art. 17', 'Art. 5'];
const FABRICATION_GUARDS = [
  'GDPR certified',
  'certified GDPR',
  'we are GDPR compliant',
  'certificazione GDPR',
  'certificati GDPR',
  'siamo conformi al GDPR',
];

describe('compliance-gdpr preview — the pilot page renders with honest enabler evidence', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}/preview/compliance-gdpr/ renders 200 with hero + enabler doctrine`, async () => {
      const { status, fragments } = await visibleText(`/${lang}/preview/compliance-gdpr/`);
      expect(status).toBe(200);
      const text = fragments.join(' ');
      expect(text).toContain('GDPR');
      if (lang === 'en') {
        expect(text).toContain('The obligations are yours');
        expect(text).toContain('built-in');
      } else {
        expect(text).toContain('Gli obblighi sono tuoi');
        expect(text).toContain('per costruzione');
      }
    });

    test(`/${lang}/preview/compliance-gdpr/ NEVER carries certification self-claims`, async () => {
      const { fragments } = await visibleText(`/${lang}/preview/compliance-gdpr/`);
      const text = fragments.join(' ');
      for (const guard of FABRICATION_GUARDS) {
        expect(text, `fabrication guard hit: ${guard}`).not.toContain(guard);
      }
    });

    test(`/${lang}/preview/compliance-gdpr/ coverage map renders the obligation chapters`, async () => {
      const { fragments } = await visibleText(`/${lang}/preview/compliance-gdpr/`);
      const text = fragments.join(' ');
      for (const marker of ARTICLE_MARKERS) {
        expect(text, `missing coverage marker ${marker}`).toContain(marker);
      }
    });

    test(`/${lang}/preview/compliance-gdpr/ Art. 32 — ciphertext in BOTH database and backup frames`, async () => {
      const res = await fetch(`${BASE}/${lang}/preview/compliance-gdpr/`);
      const html = await res.text();

      // the FLE proof block exists
      const iProof = html.indexOf('data-proof="fle-backup"');
      expect(iProof, 'fle-backup proof block missing').toBeGreaterThan(-1);

      // both frames exist inside the proof
      const iDb = html.indexOf('data-frame="database"', iProof);
      const iBackup = html.indexOf('data-frame="backup"', iProof);
      expect(iDb, 'database frame missing').toBeGreaterThan(-1);
      expect(iBackup, 'backup frame missing').toBeGreaterThan(-1);

      // THE visual truth: ciphertext state present in BOTH frames —
      // sensitive fields are unreadable in the database AND in the backup.
      const dbFrame = html.slice(iDb, iBackup);
      const backupFrame = html.slice(iBackup, iBackup + 4000);
      expect(dbFrame).toContain('data-field-state="ciphertext"');
      expect(backupFrame).toContain('data-field-state="ciphertext"');
      // the contrast IS the explanation: plaintext readable in both too
      expect(dbFrame).toContain('data-field-state="plaintext"');
      expect(backupFrame).toContain('data-field-state="plaintext"');

      // the article header is present as visible text
      const { fragments } = await visibleText(`/${lang}/preview/compliance-gdpr/`);
      const text = fragments.join(' ');
      expect(text).toContain('Art. 32');
    });

    test(`/${lang}/preview/compliance-gdpr/ Art. 17 — crypto-erasure mechanism truth + honest roadmap workflow`, async () => {
      const { fragments } = await visibleText(`/${lang}/preview/compliance-gdpr/`);
      const text = fragments.join(' ');
      expect(text).toContain('Art. 17');
      // crypto-erasure is the mechanism — language-agnostic technical term
      expect(text).toMatch(/crypto-erasure|crypto erasure/i);
      // the workflow honesty: the DSR machinery is in build-out, phrased as
      // roadmap-truth — never implied as shipped.
      if (lang === 'en') {
        expect(text).toMatch(/in active development|being built|in build-out/i);
      } else {
        expect(text).toMatch(/in sviluppo attivo|in costruzione/i);
      }
    });
  }

  test('scaffolding is en/it only — other languages must NOT render the preview', async () => {
    for (const lang of ['de', 'es', 'pt', 'fr']) {
      const res = await fetch(`${BASE}/${lang}/preview/compliance-gdpr/`);
      expect(res.status, `/${lang}/preview/compliance-gdpr/ must not render — got ${res.status}`).not.toBe(200);
    }
  });
});
