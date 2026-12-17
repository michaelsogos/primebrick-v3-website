import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Live-extraction specs (content-inventory, nav-reorganization) run astro
    // builds inside the test — the 5s default is a boundary flake, not a budget.
    testTimeout: 30000,
  },
});
