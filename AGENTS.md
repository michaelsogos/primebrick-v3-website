# AI AGENT INSTRUCTIONS - Primebrick Website (primebrick.dev)

## Documentation is the contract — code is the proof

- Docs (AGENTS.md, .devin/rules/, docs/) are the source of truth for HOW
  things work. Source code is NEVER documentation — reading code alone
  tells you little about what the system actually does.
- Need to know how to do something (tests, dev servers, conventions)?
  Find it in the doc FIRST. Read code only as the "prova del 9" — to verify
  the code behaves as the doc says. Never the reverse.
- Doc and code disagree? Report the discrepancy — the doc is probably stale.
  Do NOT fix docs silently and do NOT create new files in .devin/rules/,
  docs/, or AGENTS.md on your own initiative: propose the text, write only
  after approval.
- Before claiming "a doc is missing", check the indexes:
  .devin/rules/ listing and the AGENTS.md "Where to look" section.
  The missing doc is usually a doc you haven't read.

## ⚠️ COMMIT CADENCE — every change turn commits + pushes

**A turn that modifies files ENDS with a commit, pushed immediately** — the
user has authorized this cadence as a standing rule. Do not accumulate
uncommitted work and do not wait for per-commit permission.

- Before every commit run the relevant checks: `pnpm run check` / build AND
  live verification of the changed path on the dev server (browser/HTTP) —
  a green check alone is NEVER "verified".
- The working plan in `primebrick-workspace/ai-plans/` is updated BEFORE
  every commit — commit and plan never drift.
- Commits carry the mandated model trailer (see [docs/gitflow.md](./docs/gitflow.md)).
- This reverses the retired "NEVER commit automatically" doctrine — that
  text is stale wherever still found.

## Repository overview

`primebrick-v3-website` is the product website for Primebrick, deployed at `primebrick.dev`.
It is an Astro static site (hybrid rendering) deployed to Cloudflare® Workers free plan.

The site serves two purposes:
1. **Institutional / marketing landing pages** — product overview, features, pricing
2. **Links to external docs** — architecture docs and API catalog are hosted on a separate Zudoku site at `docs.primebrick.dev`

**Tech stack**: Astro + @astrojs/svelte + Tailwind CSS 4
**Deployment**: Cloudflare® Workers (free plan) via `wrangler deploy`
**Rendering**: Hybrid — all pages prerendered by default (0ms Worker CPU, free unlimited static asset requests)

**Documentation language:** All `*.md` files must use **English** for team-facing prose.

## Commands

| Action | Command |
|--------|---------|
| Install | `pnpm install` |
| Dev | docker-dev only: `node primebrick-workspace/scripts/dev-stack.mjs start website` (port 4321) |
| Build | `pnpm run build` |
| Typecheck gate | `pnpm run check` |
| Vitest specs | `pnpm run test:static` |
| Full test gate chain | `pnpm run test` |
| Browser E2E specs | `pnpm run test:e2e` |
| Full build (install + build) | `pnpm run build:full` |
| Preview | `pnpm run preview` |
| Deploy | `pnpm run deploy` |
| Sync in-repo docs | `node scripts/sync-repo-docs.mjs` |
| Sync DeepWiki | `DEVIN_API_KEY=xxx node scripts/sync-deepwiki.mjs` |

## Verification lifecycle chain

The quality gates are lifecycle-chained in `package.json`; they are construction
of the pipeline, not optional commands. See
[docs/ai/enforcement-over-verification.md](./docs/ai/enforcement-over-verification.md).

- `pnpm run dev` refuses the host path — the dev server lives in docker
  (user decision 2026-12-21, "sostituzione secca": the vite-cache zombie is a
  Windows file-locking race, structurally impossible inside the container).
  Start it with `node primebrick-workspace/scripts/dev-stack.mjs start website`
  — same port 4321, edits hot-reload through the bind mount.
- `pnpm run build` first runs `prebuild` → `pnpm run check && pnpm run test:static`;
  after `astro build` it runs `postbuild` → `node scripts/check-orphans.mjs`.
- `pnpm run test` first runs the typecheck gate, then `vitest run`. `test:static`
  exists as the recursion-free Vitest entry used by the lifecycle.
- `pnpm run build:full` and `pnpm run deploy` route through `pnpm run build`,
  so Cloudflare® production builds and manual deploys inherit the same gates.
- `pnpm run test:e2e` is the browser second net and requires the app to be
  reachable; it is not chained into build because E2E is verification, never
  enforcement.

Do not bypass the lifecycle by invoking `astro build` directly. If a gate fails,
fix the cause; never skip the gate.

## Cloudflare® Workers build command

The Cloudflare® build agent (on push to `main`) build command is the single
wrapped script:

```
pnpm run build:full
```

`build:full` is defined in `package.json` and runs `pnpm install && pnpm run build`.
**Do NOT** paste the concatenated chain into the Cloudflare® dashboard — keep the
build command as `pnpm run build:full` so the chain is maintained in
`package.json` (editable by dev/AI) rather than in the dashboard.

## CI / Deployment

**This repo uses Cloudflare® Worker CI — push to `main` triggers auto-deployment.**

This repo follows **GitFlow**. The default working branch is `develop`. A new
build/deploy is triggered by creating a `release/*` branch, merging it to `main`
with a version tag, and pushing `main` — Cloudflare® auto-builds and deploys.

**NEVER work directly on `main`.** `main` is production and auto-deploys on every
push. All day-to-day work happens on `develop` or `feature/*` branches. See
[docs/gitflow.md](./docs/gitflow.md) for complete GitFlow rules.

### Deployment flow

1. Work on `feature/*` branches from `develop`
2. Merge features into `develop` (`--no-ff`)
3. Create `release/<version>` from `develop`
4. Merge `release/<version>` into `main` (`--no-ff`) + tag
5. Push `main` with tags → **Cloudflare® auto-deploys**
6. Merge `main` back to `develop`, push `develop`
7. Delete the `release/*` branch

### Primebrick CI/Deployment overview (all repos)

| Repo | CI/Deployment | Process to deploy |
|------|--------------|-------------------|
| **primebrick-v3-website** (this repo) | Cloudflare® Worker CI | GitFlow: create release → merge to `main` + tag → Cloudflare® auto-deploys |
| **primebrick-v3-docs** | Cloudflare® Worker CI | GitFlow: create release → merge to `main` + tag → Cloudflare® auto-deploys |
| **primebrick-v3-backend** (BE) | No auto-deploy CI | GitFlow: create release branch → close → merge to `main` + tag |
| **primebrick-v3-frontend** (FE) | No auto-deploy CI | GitFlow: create release branch → close → merge to `main` + tag |
| **primebrick-v3-microservices** (US) | No auto-deploy CI | GitFlow: create release branch → close → merge to `main` + tag |
| **primebrick-v3-sdk** (SDK) | GitHub™ Actions | GitFlow: create release → close → merge to `main` + tag → CI publishes to npm |
| **primebrick-v3-dal** (DAL) | GitHub™ Actions | GitFlow: create release → close → merge to `main` + tag → CI publishes to npm |

**Key points for AI agents:**
- **ALL repos follow GitFlow.** The default working branch is `develop` — NEVER
  work on `main` directly.
- **Docs/Website**: Cloudflare® auto-deploys when a release is merged to `main`
  with a tag. The release process (release branch → merge to main → tag) is
  mandatory — do NOT push to `main` directly from `develop`.
- **BE/FE/US**: Same GitFlow process. No auto-deploy CI — deployment is the
  tagged release on `main`.
- **SDK/DAL**: Same GitFlow process, but GitHub™ Actions auto-publishes to npm
  when the tagged release lands on `main`.

## Dev server

The dev server is the **docker container** `primebrick-website-dev` on port **4321** —
the host dev path is dead (user decision 2026-12-21, "sostituzione secca"). Start/stop
ONLY through `node primebrick-workspace/scripts/dev-stack.mjs start|stop|restart website`.
Do NOT start a second instance; test against `http://localhost:4321`. Full doctrine:
[.devin/rules/dev-server.md](./.devin/rules/dev-server.md).

## Conventions

- **kebab-case** for all filenames
- **Prerender by default** — `export const prerender = true` on all pages unless SSR is explicitly needed
- **No Node.js® APIs in SSR code** — Workers runtime is V8 isolate, not Node.js®
- **Svelte™ for interactivity, Astro for static content**
- **Tailwind CSS 4** via `@tailwindcss/vite` — no PostCSS config needed
- **Content Collections** — all docs in `src/content/docs/`, schema in `src/content/config.ts`
- **Synced content is read-only** — never hand-edit files under `deepwiki/` or `manual/` directories

## Sync scripts

Two sync scripts run in GitHub™ Actions CI (NOT on the Worker):
1. `scripts/sync-repo-docs.mjs` — clones repos, copies `docs/` folders
2. `scripts/sync-deepwiki.mjs` — calls Devin MCP, writes DeepWiki content as MD

Both commit synced content with `[skip ci]` to avoid deploy loops.

## Package Versioning — FIXED versions only (MANDATORY)

All package versions in `package.json` MUST be pinned to exact versions (e.g.
`"astro": "7.0.7"`). NO ranges (`^`, `~`, `>=`, `*`, `latest`) are allowed
for registry packages.

See [.devin/rules/package-versioning.md](./.devin/rules/package-versioning.md)
for the full rule and upgrade procedure.

## Chunked editing (avoid heap OOM)

When editing or creating files — especially during long sessions with many
large files — follow the chunked-editing rule to avoid out-of-memory crashes.
Prefer small `edit` calls over full-file `write` calls, avoid read-then-write
loops on the same file, and delegate very large multi-file tasks to background
subagents.

See [.devin/rules/chunked-editing.md](./.devin/rules/chunked-editing.md) for
the full rule and size budgets.

## Further documentation

- [.devin/rules/](./.devin/rules/) — always-on rules for Devin agents
- [AGENTS.md](./AGENTS.md) — this file

## GitFlow rules

This repository follows GitFlow. AI agents MUST follow these rules.

**See [docs/gitflow.md](./docs/gitflow.md) for complete GitFlow rules, branch
management, closing procedure, version tagging, and commit rules.**

**See [.devin/rules/gitflow.md](./.devin/rules/gitflow.md) for the always-on
Devin enforcement rule (guardrails for git operations).**

Key points:
- **NEVER work on `main`** — `main` is production, auto-deploys on push
- **Default branch is `develop`** — all work starts here or from `feature/*` branches
- **New build = new release** — create `release/<version>`, merge to `main`, tag, push
- **NEVER push to `main` directly** — only via `release/*` or `hotfix/*` branches
- **ALWAYS merge `main` back to `develop`** after a release
