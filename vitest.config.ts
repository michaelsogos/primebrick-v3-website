import { defineConfig, configDefaults } from 'vitest/config';

export default defineConfig({
  test: {
    // Live-extraction specs (content-inventory, nav-reorganization) run astro
    // builds inside the test — the 5s default is a boundary flake, not a budget.
    testTimeout: 30000,
    // Environment-hermetic server harness: reuse a live dev server or boot an
    // ephemeral astro dev and inject BASE_URL — the suite passes identically
    // on a developer machine, a fresh clone, and the Cloudflare CI build.
    globalSetup: ['specs/support/server-setup.mjs'],
    // scripts/ holds node:test infra verification (docker-dev fleet pattern),
    // not vitest specs — the default sweep would import them as broken suites.
    exclude: [...configDefaults.exclude, 'scripts/**'],
  },
});
