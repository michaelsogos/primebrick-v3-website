/**
 * docker-dev.test.mjs — END-USER contract of the website docker-dev lane
 * (infra-website-docker-dev; user decision 2026-12-21: "sostituzione secca" —
 * port 4321 belongs to the container, the host dev path is dead).
 *
 * The truth as the user sees it, never the mechanism:
 *  1. `node primebrick-workspace/scripts/dev-stack.mjs start website` boots
 *     the dev server in a container — idempotent, never a duplicate.
 *  2. Pages serve 200 at http://localhost:4321 — same port as always, every
 *     consumer (spec harness, browser muscle memory) unchanged.
 *  3. An edit on Windows is visible in the served page within seconds —
 *     the dev loop the user actually feels.
 *  4. The zombie cannot exist: node_modules inside the container is a
 *     Linux-native named volume, so the vite cache never touches NTFS —
 *     the corruption chain (vitejs/vite#22432 × Windows file-locking) has
 *     no physical way to start.
 *  5. Server health survives repeated edit cycles — the behavioral shape
 *     of the disease that killed the host server twice.
 *
 * Run: node --test scripts/docker-dev.test.mjs
 * Requires: docker daemon + the dev image built
 *   (docker build --target dev -t primebrick-website:dev primebrick-v3-website)
 */
import { execFileSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { writeFileSync, unlinkSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const WORKSPACE_SCRIPTS = resolve(REPO, '..', 'primebrick-workspace', 'scripts');
const CONTAINER = 'primebrick-website-dev';
const BASE = 'http://localhost:4321';
const PROBE_PAGE = resolve(REPO, 'src', 'pages', 'probe-docker-dev.astro');

function shq(cmd, args, timeout = 20000) {
  try {
    return execFileSync(cmd, args, { encoding: 'utf8', timeout, stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  } catch (e) {
    return `__ERR__ ${(e.stderr || e.message || '').toString().slice(0, 300)}`;
  }
}

async function get(path, timeoutMs = 8000) {
  try {
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), timeoutMs);
    const res = await fetch(`${BASE}${path}`, { signal: ctrl.signal });
    clearTimeout(t);
    return { status: res.status, body: await res.text() };
  } catch (e) {
    return { status: 0, body: String(e).slice(0, 120) };
  }
}

async function untilVisible(path, marker, timeoutMs) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    const r = await get(path);
    if (r.status === 200 && r.body.includes(marker)) return true;
    await new Promise((r2) => setTimeout(r2, 1000));
  }
  return false;
}

function probeSource(marker) {
  return `---\nexport const prerender = false;\n---\n<html><body>${marker}</body></html>\n`;
}

test('dev-stack boots the website container idempotently', () => {
  const out = shq('node', [resolve(WORKSPACE_SCRIPTS, 'dev-stack.mjs'), 'start', 'website'], 120000);
  assert.ok(!out.startsWith('__ERR__'), `dev-stack start failed: ${out}`);
  assert.match(out, /website/i, 'dev-stack reports the website service');
  assert.doesNotMatch(out, /FAILED/i, `dev-stack reports no failure: ${out}`);
  const running = shq('docker', ['ps', '--filter', `name=${CONTAINER}`, '--format', '{{.Status}}']);
  assert.match(running, /^Up/, `container ${CONTAINER} is up: ${running}`);
});

test('pages serve 200 at localhost:4321 — the port the user knows', async () => {
  for (const path of ['/en/', '/it/use-cases/tech-leader/']) {
    const deadline = Date.now() + 90000; // first boot: install + astro startup
    let r = await get(path);
    while (r.status !== 200 && Date.now() < deadline) {
      await new Promise((r2) => setTimeout(r2, 2000));
      r = await get(path);
    }
    assert.equal(r.status, 200, `${path} serves 200 (got ${r.status})`);
  }
});

test('edit on Windows is visible in the served page within seconds', async () => {
  const v1 = `e2e-v1-${Date.now()}`;
  const v2 = `e2e-v2-${Date.now()}`;
  try {
    writeFileSync(PROBE_PAGE, probeSource(v1));
    assert.ok(await untilVisible('/probe-docker-dev', v1, 20000),
      'new route created on Windows is served by the container');
    writeFileSync(PROBE_PAGE, probeSource(v2));
    assert.ok(await untilVisible('/probe-docker-dev', v2, 20000),
      'edit on Windows propagates to the served page');
  } finally {
    try { unlinkSync(PROBE_PAGE); } catch {}
  }
  assert.ok(!existsSync(PROBE_PAGE), 'probe fixture cleaned up');
});

test('the zombie cannot exist — node_modules is a Linux-native named volume', () => {
  const mounts = shq('docker', ['inspect', CONTAINER, '--format',
    '{{range .Mounts}}{{println .Type .Name .Destination}}{{end}}']);
  assert.ok(!mounts.startsWith('__ERR__'), `inspect failed: ${mounts}`);
  const lines = mounts.split('\n').filter(Boolean);
  const nm = lines.find((l) => l.endsWith('/node_modules'));
  assert.ok(nm, 'node_modules is shadowed by a mount');
  assert.match(nm, /^volume /, `node_modules shadow is a named volume, never the NTFS host tree: ${nm}`);
  for (const shadow of ['/.wrangler', '/.astro']) {
    const hit = lines.find((l) => l.endsWith(shadow));
    assert.ok(hit && hit.startsWith('volume '), `${shadow} shadowed by a named volume too: ${hit ?? '(missing)'}`);
  }
});

test('server health survives repeated edit cycles — the disease shape', async () => {
  const marker = `cycle-${Date.now()}`;
  try {
    for (let i = 1; i <= 3; i++) {
      writeFileSync(PROBE_PAGE, probeSource(`${marker}-${i}`));
      assert.ok(await untilVisible('/probe-docker-dev', `${marker}-${i}`, 20000),
        `cycle ${i}: edit visible, server healthy`);
    }
    const home = await get('/en/');
    assert.equal(home.status, 200, 'home still 200 after the cycles — no degradation');
  } finally {
    try { unlinkSync(PROBE_PAGE); } catch {}
  }
});

test('the container owns port 4321 — the published mapping exists', () => {
  const ports = shq('docker', ['port', CONTAINER]);
  assert.match(ports, /4321\/tcp -> /, `container publishes 4321: ${ports}`);
});
