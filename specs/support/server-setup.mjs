/**
 * Server harness (vitest globalSetup) — the static suite is environment-hermetic.
 *
 * Contract (bugfix-website-verification-chain.md Part I, D1):
 *   1. BASE_URL explicitly set externally → honored as-is, nothing booted;
 *   2. something already serving on the dev default 4321 → REUSE it, never
 *      disturb (dev-server rule) — specs fall back to the default correctly;
 *   3. nothing listening (CI, fresh machine) → boot `astro dev` on an
 *      ephemeral port, wait until it actually serves, inject BASE_URL so
 *      spec workers resolve the ephemeral base (env propagation probed
 *      empirically: globalSetup mutations reach workers — vitest-env-probe),
 *      kill the server at suite end.
 *
 * SPECS_FORCE_EPHEMERAL=1 forces path (3) even when a dev server is running —
 * the hermeticity verification affordance: anyone can prove the CI mode
 * without disturbing their dev server.
 */

import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:net';
import { writeFileSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { endpointFilePath } from './base-url.mjs';
import { seedInvestorDocs } from './seed-investor-docs.mjs';

const DEV_DEFAULT = 'http://localhost:4321';
const BOOT_TIMEOUT_MS = 120000;

// The endpoint file IS the handoff: the 3.16.2 CI log proved process.env
// mutations never reliably reach spec workers (205 tests hit the 4321
// fallback on a healthy ephemeral server). The file is deterministic under
// every pool/isolate configuration. Reuse and explicit-override modes must
// suppress any stale file — a leftover would shadow a healthy dev server.
function suppressStaleEndpointFile() {
  try {
    rmSync(endpointFilePath, { force: true });
  } catch {}
}

// Reuse readiness means 200, not "some response": a corrupted dev server
// (e.g. its vite optimize-deps invalidated by another process — empirical:
// astro check re-optimizing killed the user server's hashed deps into 500s)
// still answers HTTP, and reusing it is a mass-failure carnage. Only a
// healthy server is reused; anything else falls through to ephemeral boot.
async function serves(url, timeoutMs = 1500) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
    return res.status === 200;
  } catch {
    return false;
  }
}

function freePort() {
  return new Promise((resolve, reject) => {
    const srv = createServer();
    srv.once('error', reject);
    srv.listen(0, '127.0.0.1', () => {
      const port = srv.address().port;
      srv.close(() => resolve(port));
    });
  });
}

async function waitForServer(url, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    if (await serves(url, 4000)) return true;
    await new Promise((r) => setTimeout(r, 1000));
  }
  return false;
}

function virtiofsRoot(hostPath) {
  const posix = hostPath.replace(/\\/g, '/');
  const match = posix.match(/^([A-Za-z]):(.*)/);
  return match ? `/mnt/host/${match[1].toLowerCase()}${match[2]}` : posix;
}

function websiteDevContainerRunning() {
  const result = spawnSync('docker', ['ps', '--filter', 'name=primebrick-website-dev', '--format', '{{.Names}}'], {
    encoding: 'utf8',
    timeout: 5000,
  });
  return result.status === 0 && result.stdout.split(/\r?\n/).includes('primebrick-website-dev');
}

function seedInvestorDocsInWebsiteContainer() {
  const workspaceRoot = resolve(process.cwd(), '..');
  const repoInContainer = `${virtiofsRoot(workspaceRoot)}/primebrick-v3-website`;
  const expression = 'import("./specs/support/seed-investor-docs.mjs").then(async (m) => { const r = await m.seedInvestorDocs(); console.log(JSON.stringify({ seeded: r.seeded.length, present: r.present.length })); }).catch((error) => { console.error(error); process.exit(1); });';
  const result = spawnSync('docker', [
    'exec', '-w', repoInContainer, 'primebrick-website-dev',
    'node', '--experimental-strip-types', '-e', expression,
  ], { encoding: 'utf8', timeout: 30000 });
  if (result.error || result.status !== 0) {
    throw new Error(`investor-docs seeding inside primebrick-website-dev failed: ${result.error?.message ?? ''}${result.stderr ?? result.stdout ?? ''}`);
  }
  const lastLine = result.stdout.trim().split(/\r?\n/).filter(Boolean).at(-1) ?? '{}';
  return JSON.parse(lastLine);
}

/**
 * The canonical surface the suite can hit: every sitemap URL — self-maintaining
 * by construction (the preview variants died at dev-c canonization 2026-12-17;
 * nothing outside the sitemap needs warming anymore). Paths only, deduped.
 */
async function collectWarmPaths(base) {
  const paths = new Set();
  const res = await fetch(`${base}/sitemap.xml`);
  const xml = await res.text();
  for (const m of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    try {
      paths.add(new URL(m[1]).pathname);
    } catch {}
  }
  return [...paths];
}

export default async function setup() {
  // Path 1 — explicit external override: the caller owns the server.
  const explicit = process.env.SPECS_HARNESS_BASE_SET_EXTERNALLY === undefined && process.env.BASE_URL;
  if (explicit && /^https?:\/\//.test(explicit)) {
    suppressStaleEndpointFile();
    console.log(`[server-harness] BASE_URL externally set → ${explicit} — nothing booted`);
    return () => {};
  }

  // Path 2 — reuse a live dev server, never disturb it.
  const forceEphemeral = process.env.SPECS_FORCE_EPHEMERAL === '1';
  if (!forceEphemeral && (await serves(`${DEV_DEFAULT}/en/`, 8000))) {
    if (websiteDevContainerRunning()) {
      const containerSeeded = seedInvestorDocsInWebsiteContainer();
      if (containerSeeded.seeded > 0) {
        console.log(`[server-harness] investor docs seeded inside primebrick-website-dev (${containerSeeded.seeded} objects absent, format-valid placeholders)`);
      }
    } else {
      const seeded = await seedInvestorDocs();
      if (seeded.seeded.length > 0) {
        console.log(`[server-harness] investor docs seeded into the emulated bucket (${seeded.seeded.length} objects absent, format-valid placeholders)`);
      }
    }
    suppressStaleEndpointFile();
    console.log('[server-harness] dev server already listening on 4321 → reusing, nothing booted');
    return () => {};
  }

  // Hermeticity seeding — the investor-docs R2 objects are confidential and
  // never committed: a fresh machine (CI, a new developer) emulates an empty
  // bucket. Seeding fills ABSENCE ONLY with format-valid placeholders —
  // machines carrying the real documents are never overwritten. Runs in every
  // mode where the suite talks to a local dev/emulated server; the explicit-
  // override path owns its own world and is never touched.
  const seeded = await seedInvestorDocs();
  if (seeded.seeded.length > 0) {
    console.log(`[server-harness] investor docs seeded into the emulated bucket (${seeded.seeded.length} objects absent, format-valid placeholders)`);
  }

  // Path 3 — ephemeral boot: the hermetic path (CI, fresh machine).
  const port = await freePort();
  const base = `http://localhost:${port}`;
  console.log(`[server-harness] nothing serving on 4321${forceEphemeral ? ' (forced ephemeral)' : ''} → booting astro dev on :${port}`);
  // Programmatic dev() API via the boot script — the CLI layer enforces a
  // single-dev-server lock per project root (.astro/dev.json) which protects
  // interactive users but is not a core constraint; this read-only harness
  // instance coexists with the user dev server (probed empirically) and never
  // touches the lock file.
  const child = spawn(process.execPath, ['specs/support/ephemeral-server.mjs', '--port', String(port)], {
    cwd: process.cwd(),
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env },
  });
  let bootLog = '';
  child.stdout.on('data', (d) => { bootLog += d; });
  child.stderr.on('data', (d) => { bootLog += d; });

  const ready = await waitForServer(`${base}/en/`, BOOT_TIMEOUT_MS);
  if (!ready) {
    child.kill();
    throw new Error(`[server-harness] ephemeral astro dev never served within ${BOOT_TIMEOUT_MS}ms — boot log tail:\n${bootLog.slice(-1500)}`);
  }

  // Pre-warming IS readiness completion, not an optimization: astro dev
  // compiles routes on demand, and 31 parallel spec workers cold-hammering
  // uncompiled routes hit compile races (empirically 500s under full-suite
  // parallelism; the same routes serve 200 in isolation). A server that has
  // never compiled a route is not yet "serving" in the sense the suite needs.
  // Crawl the canonical surface in small parallel batches until everything
  // answers 200 — after that, the suite only ever hits warm routes.
  const warmStart = Date.now();
  const warmPaths = await collectWarmPaths(base);
  const BATCH = 8;
  const stale = [];
  for (let i = 0; i < warmPaths.length; i += BATCH) {
    const batch = warmPaths.slice(i, i + BATCH);
    await Promise.all(
      batch.map(async (p) => {
        try {
          const res = await fetch(`${base}${p}`);
          await res.arrayBuffer();
          if (res.status !== 200) stale.push(p);
        } catch {
          stale.push(p);
        }
      }),
    );
  }
  // second pass for routes whose first compile raced — once warm they serve
  for (const p of [...stale]) {
    try {
      const res = await fetch(`${base}${p}`);
      await res.arrayBuffer();
      if (res.status === 200) stale.splice(stale.indexOf(p), 1);
    } catch {}
  }
  if (stale.length > 0) {
    child.kill();
    throw new Error(`[server-harness] pre-warm incomplete — routes never serving 200: ${stale.join(', ')}\nboot log tail:\n${bootLog.slice(-1200)}`);
  }
  console.log(`[server-harness] pre-warmed ${warmPaths.length} routes in ${((Date.now() - warmStart) / 1000).toFixed(1)}s`);

  process.env.BASE_URL = base;
  // the handoff that actually reaches workers — deterministic under every
  // pool configuration, unlike the env mutation (kept above as belt, the
  // file is the suspenders the resolution helper reads)
  writeFileSync(endpointFilePath, JSON.stringify({ base, pid: child.pid, started_at: new Date().toISOString() }));
  console.log(`[server-harness] ephemeral server serving at ${base} — endpoint file written for workers`);

  return async function teardown() {
    suppressStaleEndpointFile();
    if (process.platform === 'win32') {
      // astro dev may spawn children — kill the tree
      spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      child.kill('SIGTERM');
    }
    console.log('[server-harness] ephemeral server torn down');
  };
}
