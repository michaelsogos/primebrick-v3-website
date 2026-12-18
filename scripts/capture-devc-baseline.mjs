// Dev-c baseline capture (persistent deliverable — canonization machinery).
// The canonization spec pins /en|it/use-cases/developer/ byte-exact against
// these fixtures: any deliberate content change (a new proof section, copy
// refinement ratified by the user) MUST re-capture them from the live
// rendering — the baseline is the mandate in mechanical form, and refreshing
// it is the deliberate act that proves the drift is intended, never silent.
//
// Usage: node scripts/capture-devc-baseline.mjs  (dev server on :4321)
import { writeFileSync } from 'node:fs';
import { extractVisibleText } from '../specs/support/html-text.mjs';

const BASE = (process.env.BASE_URL && /^https?:\/\//.test(process.env.BASE_URL)
  ? process.env.BASE_URL.replace(/\/$/, '')
  : 'http://localhost:4321');

let failures = 0;
for (const lang of ['en', 'it']) {
  const route = `/${lang}/use-cases/developer/`;
  const res = await fetch(`${BASE}${route}`);
  const fragments = res.status === 200 ? extractVisibleText(await res.text()) : [];
  if (res.status !== 200 || fragments.length === 0) {
    failures += 1;
    console.error(`${route} — status ${res.status}, ${fragments.length} fragments — REFUSING to capture a broken baseline`);
    continue;
  }
  const fixture = {
    captured_from: route,
    captured_at: new Date().toISOString(),
    fragments,
  };
  writeFileSync(`specs/fixtures/devc-${lang}-approved-baseline.json`, JSON.stringify(fixture, null, 2) + '\n');
  console.log(`${route} — captured ${fragments.length} fragments → specs/fixtures/devc-${lang}-approved-baseline.json`);
}

process.exit(failures === 0 ? 0 : 1);
