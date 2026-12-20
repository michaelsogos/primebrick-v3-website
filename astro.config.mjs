import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://primebrick.dev',
  output: 'static',
  adapter: cloudflare({
    imageService: 'compile',
    platformProxy: { enabled: true },
  }),
  integrations: [
    svelte(),
  ],
  vite: {
    plugins: [tailwindcss()],
    optimizeDeps: {
      exclude: ['simple-icons'],
    },
    // Container-dev watcher (infra-website-docker-dev): fs events do NOT
    // propagate through the Windows→Linux virtiofs bind mount (measured
    // 2026-12-20: new routes 404 forever, edits invisible without events).
    // dev-stack.mjs injects PRIMEBRICK_CONTAINER_DEV=1 in the container;
    // polling is then mandatory. On the host the env is unset and vite
    // keeps native events — zero cost either way.
    server: process.env.PRIMEBRICK_CONTAINER_DEV
      ? { watch: { usePolling: true, interval: 1000 } }
      : {},
  },
});
