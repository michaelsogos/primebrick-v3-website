/**
 * Server harness — the static suite is environment-hermetic (end-user contract).
 *
 * The end user of this contract is whoever runs the suite — a developer on a
 * fresh machine, the Cloudflare CI build, anyone without a pre-running dev
 * server or the full workspace. Ratified shape (bugfix-website-verification-
 * chain.md Part I, D1-D3):
 *
 *   - the harness ensures a serving base URL before any spec runs: reuse an
 *     already-listening dev server (never disturb it), otherwise boot an
 *     ephemeral astro dev and inject its URL — never a dead default;
 *   - no spec bypasses the canonical base-URL resolution by hardcoding the
 *     dev default inline — the harness injection must reach every fetch;
 *   - workspace-cross invariants (brand canon) are environment-gated: they
 *     enforce where the workspace exists and skip honestly where it does not —
 *     never machine-absolute paths.
 */
import { describe, test, expect } from 'vitest';
import { readFileSync, readdirSync, existsSync } from 'node:fs';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

describe('server harness — hermetic base resolution', () => {
  test('the base URL the suite resolved actually serves the site', async () => {
    const res = await fetch(`${BASE}/en/`);
    expect(res.status, `${BASE}/en/ unreachable — the harness must guarantee a serving base before specs run`).toBe(200);
  });

  test('the harness support module exists and exports the boot contract', () => {
    expect(existsSync('specs/support/server-setup.mjs'), 'specs/support/server-setup.mjs missing — the harness does not exist').toBe(true);
    const src = readFileSync('specs/support/server-setup.mjs', 'utf8');
    // the boot contract, structurally: probe-reuse first, ephemeral boot otherwise,
    // BASE_URL injection for the workers, teardown returned
    expect(src, 'harness must probe the dev default before booting anything').toMatch(/4321/);
    expect(src, 'harness must boot astro dev when nothing is listening').toMatch(/astro\s+dev|astro.*--port|ephemeral-server/);
    expect(src, 'harness must inject BASE_URL so workers resolve the ephemeral base').toMatch(/process\.env\.BASE_URL/);
    // readiness includes a compiled surface: cold parallel workers hit compile
    // races on uncompiled routes (empirical, full-suite ephemeral run 2026-12-17)
    expect(src, 'harness must pre-warm the canonical surface before declaring ready').toMatch(/pre-?warm/i);
    // reuse readiness means 200: a corrupted dev server still answers HTTP
    // (500) — reusing it is a mass-failure carnage (empirical 2026-12-17:
    // astro check re-optimization invalidated the user server's deps)
    expect(src, 'harness must reuse only a healthy (200) dev server').toMatch(/res\.status === 200/);
  });

  test('the ephemeral server never shares vite deps cache with the user dev server', () => {
    const src = readFileSync('specs/support/ephemeral-server.mjs', 'utf8');
    // vite optimize-deps cache is per-project-root shared state — a re-optimization
    // from any process corrupts every other running vite process. Isolation in tmp.
    expect(src, 'ephemeral server must boot with an isolated vite cacheDir').toMatch(/cacheDir/);
    expect(src).toMatch(/tmpdir|mkdtemp/);
  });

  test('vitest config wires the harness as globalSetup', () => {
    const cfg = readFileSync('vitest.config.ts', 'utf8');
    expect(cfg, 'vitest.config.ts must register specs/support/server-setup.mjs as globalSetup').toMatch(/globalSetup/);
    expect(cfg).toMatch(/server-setup/);
  });
});

describe('server harness — no spec bypasses base resolution', () => {
  test('zero inline hardcoded dev-default fetches across all specs', () => {
    const offenders: string[] = [];
    for (const f of readdirSync('specs').filter((x) => x.endsWith('.spec.ts'))) {
      const src = readFileSync(`specs/${f}`, 'utf8');
      // inline literal bypass: a fetch whose URL is the dev-default literal — the
      // canonical resolution reads process.env.BASE_URL first, so a literal default
      // can never receive the harness injection
      // escape-exact construction: the probe pattern never exists contiguously
      // in this file — a spec scanning for a literal must not match its own probe
      const probe = ['fetch', '\\(', '\\s*', '[\'"`]', 'http:', '\\/', '\\/', 'localhost', ':4321'].join('');
      const inlineBypass = new RegExp(probe);
      if (inlineBypass.test(src)) offenders.push(f);
    }
    expect(offenders, `specs hardcoding the dev default inline: ${offenders.join(', ')}`).toEqual([]);
  });
});

describe('server harness — workspace-cross invariants are environment-gated', () => {
  test('brand-canon never carries machine-absolute paths and gates on workspace absence', () => {
    const src = readFileSync('specs/brand-canon.spec.ts', 'utf8');
    expect(src, 'machine-absolute path — the spec only ever ran on one machine').not.toMatch(/D:\/git|D:\\git|C:\\Users/);
    expect(src, 'must skip honestly when the sibling checkout is absent — it is a workspace invariant, not a repo invariant').toMatch(/skipIf|describe\.skip|it\.skipIf|test\.skipIf/);
    expect(src, 'sibling resolution must be relative to the repo, never absolute').toMatch(/\.\.\/primebrick-fe-v3|\.\.\\primebrick-fe-v3|join\([^)]*\.\./);
  });
});
