---
trigger: always_on
---

# Devin Rule: Dev Server Management

## Trigger
- Applies whenever an AI agent is about to start a dev server for this project.

## The dev server is the docker container — host path dead (2026-12-21)

User decision 2026-12-21, verbatim **"sostituzione secca"**: the ONLY dev server
of this project is the docker container managed by dev-stack. `pnpm run dev`
refuses loudly by construction (`scripts/dev-refuse-host.mjs`).

The way of working:
```
node primebrick-workspace/scripts/dev-stack.mjs start website
```
First-time setup builds the image once:
```
docker build --target dev -t primebrick-website:dev primebrick-v3-website
```

Why: the vite deps-cache corruption ("zombie state") is a Windows file-locking
race during cache re-optimization (vitejs/vite#22432, open upstream) — incurable
on the host by construction. Inside the container the cache lives in a
Linux-native named volume (`primebrick-website-nm` shadowing `node_modules`):
the causal chain does not exist physically. Two more shadow volumes are
structural, never optional: `.wrangler` (workerd SQLite dies on virtiofs with
SQLITE_IOERR_SHMOPEN) and `.astro` (the dev-server instance lock records a
namespaced pid — sharing it across containers/host corrupts boot detection).
The polling watcher activates inside the container via `PRIMEBRICK_CONTAINER_DEV=1`
(astro.config.mjs) because fs events do not cross the Windows→Linux bind mount.

## Actions
Before starting anything, ALWAYS check first whether the container is already
running — never start duplicates, never improvise raw `docker run`.

1. Check the container: `docker ps --filter name=primebrick-website-dev` —
   and/or `dev-stack.mjs status`. The published port is **4321** as always.
2. If the container is running: reuse it. Sources hot-reload through the
   bind mount (polling watcher, ~1-4s measured). Never start a second one.
3. Start/stop/restart ONLY through dev-stack (`start|stop|restart website`).
   dev-stack refuses to start when a foreign process holds port 4321 —
   resolve the owner first, never kill user processes.
4. stdout/stderr lives in the canonical log `temp/logs/website.log`
   (`dev-stack.mjs logs website`), or `docker logs primebrick-website-dev`.

## Enforcement
- AI agent MUST NOT run `astro dev` / `pnpm run dev` on the host — the path
  is dead and the script refuses by construction.
- AI agent MUST NOT improvise `docker run` outside dev-stack — the shadow
  volumes, the env contract and the port publishing would silently diverge.
- AI agent MUST NOT kill the container or foreign port owners without
  explicit user instruction, except through `dev-stack.mjs stop website`.
- The zombie-cure procedure of 2026-12-18 (kill, delete `node_modules/.vite`,
  restart) is RETIRED — the disease it treated cannot exist in the container.
  Host `node_modules/.vite` may still exist as residue of the host era:
  harmless, never consumed by the container.

Agent discipline: verification NEVER needs the running container disturbed —
the harness (`specs/support/server-setup.mjs`) reuses :4321 when healthy
(HTTP 200 — the container qualifies exactly like the old host server), else
boots an ephemeral server with an isolated vite cache in the system temp.
Agents MUST NOT boot ad-hoc dev servers for verification.
