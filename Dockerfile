# primebrick-v3-website — one Dockerfile, dev shape additive (W21 adaptation).
#
# Honest deviation from the runtime+dev pairing, documented: this brick has
# NO production container — production is Cloudflare® Workers (static assets
# + workerd isolate, deployed by `pnpm run deploy` / Worker CI on main).
# What exists here is the machine the DEVELOPMENT loop runs on, reproduced
# exactly — the user decision 2026-12-21 ("sostituzione secca") makes this
# container the ONLY way the website is developed: the host dev path is dead.
#
# Why a container at all (infra-website-docker-dev probe ledger 2026-12-20):
#  - the vite deps-cache corruption ("zombie state") is a Windows file-locking
#    race (vitejs/vite#22432, open) — in Linux the causal chain does not exist
#    physically; the cache lives in a Linux-native named volume, never on NTFS;
#  - workerd has no musl build — the base MUST be glibc (bookworm-slim),
#    Alpine is architecturally impossible (measured);
#  - workerd's SQLite state (.wrangler) cannot live on the virtiofs mount
#    (SQLITE_IOERR_SHMOPEN, measured) — shadowed by its own volume;
#  - fs events do not cross the Windows→Linux bind mount — the polling
#    watcher activates via PRIMEBRICK_CONTAINER_DEV=1 (astro.config.mjs).
#
# Build (context = this directory — sources arrive as the live bind mount
# at runtime, nothing is copied in):
#   docker build --target dev -t primebrick-website:dev primebrick-v3-website

# base — the machine: node 24 on glibc + the exact pnpm the host uses.
# pnpm is baked at build time (npm install -g costs ~20s — paying it at every
# boot instead would be a design error, measured 2026-12-20).
FROM node:24-bookworm-slim AS base
RUN npm install -g pnpm@9.15.9

# ═══════════════════════════════════════════════════════════════════════
# dev — the only development shape. Boot through dev-stack.mjs, never raw
# docker run: dev-stack owns the bind mount, the three shadow volumes
# (node_modules / .wrangler / .astro), the pnpm store volume, the published
# port and the runtime env injection.
# ═══════════════════════════════════════════════════════════════════════
FROM base AS dev

EXPOSE 4321

# Constant of the dev shape: the polling watcher is mandatory inside the
# container (fs events die at the virtiofs boundary — measured). Read by
# astro.config.mjs; unset on the host, where native events stay.
ENV PRIMEBRICK_CONTAINER_DEV=1
# The virtiofs path of the workspace tree INSIDE the container — injected
# by dev-stack at `docker run`, derived mechanically from the clone
# location (never hardcoded: a feature clone lives elsewhere by design).
# Booting without it is a loud failure, never a silent fallback.
ENV WORKSPACE_ROOT_IN_CONTAINER=""

# Boot chain, in order:
#  1. loud-fail without the injected root — never a silent misconfigured run
#  2. pnpm install --frozen-lockfile — 1s no-op when warm, self-heals any
#     lockfile drift; the install lands in the node_modules shadow VOLUME
#     (Linux-native), never in the host tree — host stays pure-Windows
#  3. rm .astro/dev.json — the dev-server instance lock survives in its
#     volume across container restarts, and the stale pid collides with the
#     fresh container's own pid 1 (measured 2026-12-20). The fresh container
#     is always the legitimate lock owner. (`astro dev --force` rejected —
#     it may signal the stale pid, which IS the container's init.)
#  4. exec astro dev — node becomes pid 1, SIGTERM reaches it on docker stop.
CMD ["sh", "-c", "test -n \"$WORKSPACE_ROOT_IN_CONTAINER\" || { echo 'dev: WORKSPACE_ROOT_IN_CONTAINER unset — boot through dev-stack.mjs, never raw docker run' >&2; exit 2; }; cd \"$WORKSPACE_ROOT_IN_CONTAINER/primebrick-v3-website\" && pnpm install --frozen-lockfile && rm -f .astro/dev.json && exec node node_modules/astro/bin/astro.mjs dev --host 0.0.0.0 --port 4321"]
