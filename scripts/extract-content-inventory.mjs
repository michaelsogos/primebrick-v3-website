// R4 wave 0 — content inventory extractor (persistent deliverable).
// Captures what an English visitor actually READS on every canonical public
// route, from the live rendered HTML on the dev server. Pure function of the
// copy: re-running after content edits regenerates the truthful working set.
//
// Usage: node scripts/extract-content-inventory.mjs  (dev server on :4321)
import { writeFileSync, mkdirSync } from 'node:fs';
import { extractVisibleText } from '../specs/support/html-text.mjs';

const BASE = (process.env.BASE_URL && /^https?:\/\//.test(process.env.BASE_URL)
  ? process.env.BASE_URL.replace(/\/$/, '')
  : 'http://localhost:4321');

const ROUTES = [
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

const routes = {};
let failures = 0;
for (const route of ROUTES) {
  const res = await fetch(`${BASE}${route}`);
  const html = await res.text();
  const fragments = extractVisibleText(html);
  if (res.status !== 200 || fragments.length === 0) failures += 1;
  routes[route] = { status: res.status, fragment_count: fragments.length, fragments };
  console.log(`${route} — status ${res.status}, ${fragments.length} fragments`);
}

const inventory = {
  generated_by: 'extract-content-inventory.mjs — live rendered HTML extraction, EN canonical',
  base: BASE,
  routes,
};

mkdirSync('specs/content-inventory', { recursive: true });
writeFileSync('specs/content-inventory/en.json', JSON.stringify(inventory, null, 2) + '\n');
console.log(failures === 0 ? 'INVENTORY_OK' : `INVENTORY_FAILURES=${failures}`);
process.exit(failures === 0 ? 0 : 1);
