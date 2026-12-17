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

import { spawn } from 'node:child_process';
import { createServer } from 'node:net';

const DEV_DEFAULT = 'http://localhost:4321';
const BOOT_TIMEOUT_MS = 120000;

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

/**
 * The canonical surface the suite can hit: every sitemap URL (self-maintaining
 * by construction) plus the preview variants the sitemap deliberately excludes
 * (scaffolding surfaces that specs still exercise). Paths only, deduped.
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
  for (const lang of ['en', 'it']) {
    for (const v of ['dev-a', 'dev-b', 'dev-c']) {
      paths.add(`/${lang}/preview/${v}/`);
    }
  }
  return [...paths];
}

export default async function setup() {
  // Path 1 — explicit external override: the caller owns the server.
  const explicit = process.env.SPECS_HARNESS_BASE_SET_EXTERNALLY === undefined && process.env.BASE_URL;
  if (explicit && /^https?:\/\//.test(explicit)) {
    console.log(`[server-harness] BASE_URL externally set → ${explicit} — nothing booted`);
    return () => {};
  }

  // Path 2 — reuse a live dev server, never disturb it.
  const forceEphemeral = process.env.SPECS_FORCE_EPHEMERAL === '1';
  if (!forceEphemeral && (await serves(`${DEV_DEFAULT}/en/`))) {
    console.log('[server-harness] dev server already listening on 4321 → reusing, nothing booted');
    return () => {};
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
  console.log(`[server-harness] ephemeral server serving at ${base} — BASE_URL injected for workers`);

  return async function teardown() {
    if (process.platform === 'win32') {
      // astro dev may spawn children — kill the tree
      spawn('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
    } else {
      child.kill('SIGTERM');
    }
    console.log('[server-harness] ephemeral server torn down');
  };
}
