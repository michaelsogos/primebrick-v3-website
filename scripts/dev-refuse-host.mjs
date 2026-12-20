#!/usr/bin/env node
/**
 * dev-refuse-host — enforcement of the docker-dev doctrine for the website
 * (user decision 2026-12-21: "sostituzione secca" — the container is the ONLY
 * way of working; the host dev path does not exist anymore).
 *
 * Why: the vite deps-cache corruption ("zombie state") is a Windows
 * file-locking race (vitejs/vite#22432, open upstream) — incurable on the
 * host by construction. In the container the cache lives in a Linux-native
 * volume and the causal chain does not exist physically.
 *
 * Wired as the `dev` script: running `pnpm run dev` on the host refuses
 * loudly and teaches the way. The spec harness is unaffected — it spawns
 * its ephemeral servers directly and reuses a healthy :4321 (the container).
 */
console.error(`
[FATAL] website — host-process development does not exist anymore.

The dev server lives in a docker container — Linux-native vite cache, no
zombie state by construction, sources hot-reloaded from your working tree
through the bind mount. There is no host shortcut by design.

The way of working:
  node primebrick-workspace/scripts/dev-stack.mjs start website

Then open http://localhost:4321 — same port as always. Edit sources on the
host exactly as before: the polling watcher inside the container picks up
changes in seconds. First-time setup builds the image once:
  docker build --target dev -t primebrick-website:dev primebrick-v3-website
`);
process.exit(1);
