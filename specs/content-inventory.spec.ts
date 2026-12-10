/**
 * R4 wave 0 — content inventory end-user contract.
 *
 * The audit working set must be a truthful, complete snapshot of what an
 * English visitor actually READS on every public route — extracted from live
 * rendered HTML, never from copy sources by hand. The inventory is a pure
 * function of the copy: any drift between the committed inventory and the
 * live rendering means either the content changed without re-capture (audit
 * working on stale data) or content changed unintendedly.
 *
 * Requires the dev server on http://localhost:4321 (override with BASE_URL).
 * Regenerate with: node scripts/extract-content-inventory.mjs
 */
import { describe, test, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { extractVisibleText } from './support/html-text.mjs';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';
const INVENTORY_PATH = 'specs/content-inventory/en.json';

export const INVENTORY_ROUTES: string[] = [
  '/en/',
  '/en/investors/',
  '/en/contact/',
  '/en/thank-you/',
  '/en/use-cases/',
  '/en/use-cases/visionary-entrepreneur/',
  '/en/use-cases/cto/',
  '/en/use-cases/solution-architect/',
  '/en/use-cases/tech-leader/',
  '/en/use-cases/developer/',
  '/en/use-cases/soc-team/',
  '/en/demo/',
  '/en/demo/entity-list-table/',
  '/en/demo/exports/',
  '/en/demo/shell/',
  '/en/demo/versions/',
];

type Inventory = {
  generated_by: string;
  base: string;
  routes: Record<string, { status: number; fragment_count: number; fragments: string[] }>;
};

describe('content inventory — coverage and shape', () => {
  test('inventory file exists and declares its extraction provenance', () => {
    expect(existsSync(INVENTORY_PATH), 'inventory missing — run scripts/extract-content-inventory.mjs').toBe(true);
    const inv = JSON.parse(readFileSync(INVENTORY_PATH, 'utf8')) as Inventory;
    expect(inv.generated_by).toContain('extract-content-inventory');
  });

  test('inventory covers exactly the canonical EN public surfaces', () => {
    const inv = JSON.parse(readFileSync(INVENTORY_PATH, 'utf8')) as Inventory;
    expect(Object.keys(inv.routes).sort()).toEqual([...INVENTORY_ROUTES].sort());
  });

  test('every route carries non-empty visible text a visitor actually reads', () => {
    const inv = JSON.parse(readFileSync(INVENTORY_PATH, 'utf8')) as Inventory;
    for (const route of INVENTORY_ROUTES) {
      const entry = inv.routes[route];
      expect(entry, `${route} missing`).toBeTruthy();
      expect(entry.status, `${route} status`).toBe(200);
      expect(entry.fragments.length, `${route} empty`).toBeGreaterThan(10);
      expect(entry.fragment_count, `${route} count mismatch`).toBe(entry.fragments.length);
      for (const f of entry.fragments) {
        expect(f.trim().length, `${route} blank fragment`).toBeGreaterThan(0);
      }
    }
  });
});

describe('content inventory — pure function of the live rendering', () => {
  test('committed inventory matches live re-extraction fragment-by-fragment', async () => {
    const inv = JSON.parse(readFileSync(INVENTORY_PATH, 'utf8')) as Inventory;
    for (const route of INVENTORY_ROUTES) {
      const res = await fetch(`${BASE}${route}`);
      expect(res.status, `${route} live status`).toBe(200);
      const live = extractVisibleText(await res.text());
      expect(live, `${route} drifted — regenerate the inventory`).toEqual(inv.routes[route].fragments);
    }
  });
});
