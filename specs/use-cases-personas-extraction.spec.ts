/**
 * R3-T2 — persona pages EN extraction end-user contract (live HTTP, dev server).
 *
 * The six persona pages must become data-driven (copy in per-persona modules)
 * without changing what English visitors read by a single fragment. This is
 * the invisible-refactor turn of the use-cases i18n campaign: EN byte-exact
 * invariance IS the end-user contract, structure rows prove the extraction.
 *
 * Requires the dev server on http://localhost:4321 (override with BASE_URL).
 */
import { describe, test, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { extractVisibleText } from './support/html-text.mjs';
import { resolveBase } from './support/base-url.mjs';

const BASE = resolveBase();

async function getHtml(path: string): Promise<{ status: number; html: string }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, html: await res.text() };
}

const personas: Array<{ key: string; quoteProbe: string }> = [
  { key: 'visionary-entrepreneur', quoteProbe: 'We launched our MVP in three days.' },
  { key: 'cto', quoteProbe: 'We stopped budgeting for a platform team' },
  { key: 'solution-architect', quoteProbe: 'We moved from a single VPS to multi-region' },
  { key: 'tech-leader', quoteProbe: 'Code reviews got shorter.' },
  { key: 'developer', quoteProbe: 'Write one class. Everything else derives.' },
  { key: 'soc-team', quoteProbe: 'We used to spend two weeks before every audit' },
];

const sharedTaglines = [
  'Turn ideas into infrastructure.',
  'Speed without lock-in.',
  'Architecture that survives.',
  'Conventions, not meetings.',
  'Ship code, not ceremony.',
  'Evidence, not promises.',
];

describe('EN invariance — extraction must not change what English visitors read', () => {
  // developer is deliberately absent: the dev-c canonization (2026-12-17) rewrote
  // its content by ratified copy mandate — invariance against the pre-canonization
  // rendering is meaningless by design. Byte-exactness of the canonized page is
  // owned by use-cases-developer-canonization.spec.ts (approved-baseline fixtures).
  for (const { key } of personas.filter((p) => p.key !== 'developer')) {
    test(`/en/use-cases/${key}/ visible text identical to pre-extraction baseline`, async () => {
      const baseline = JSON.parse(readFileSync(`specs/fixtures/persona-${key}-en-baseline.json`, 'utf8')) as {
        fragments: string[];
      };
      const { status, html } = await getHtml(`/en/use-cases/${key}/`);
      expect(status).toBe(200);
      expect(extractVisibleText(html)).toEqual(baseline.fragments);
    });
  }
});

describe('structure — persona copy lives in per-page modules, not hardcoded in templates', () => {
  for (const { key, quoteProbe } of personas) {
    test(`${key}: module exists with en entry, page no longer hardcodes copy`, () => {
      const modulePath = `src/i18n/use-cases/pages/${key}.ts`;
      expect(existsSync(modulePath)).toBe(true);
      const moduleSrc = readFileSync(modulePath, 'utf8');
      expect(moduleSrc).toMatch(/\ben\s*:/);
      expect(moduleSrc).toContain(quoteProbe);

      const pageSrc = readFileSync(`src/pages/[lang]/use-cases/${key}.astro`, 'utf8');
      expect(pageSrc).not.toContain(quoteProbe);
    });

    test(`${key}: sibling persona nav copy is not hardcoded in the page`, () => {
      const pageSrc = readFileSync(`src/pages/[lang]/use-cases/${key}.astro`, 'utf8');
      for (const tagline of sharedTaglines) {
        expect(pageSrc).not.toContain(`'${tagline}'`);
        expect(pageSrc).not.toContain(`>${tagline}<`);
      }
    });
  }
});
