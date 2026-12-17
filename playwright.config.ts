import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './specs/e2e',
  testMatch: '*.e2e.ts',
  timeout: 30_000,
  use: { viewport: { width: 1440, height: 900 } },
  reporter: [['list']],
});
