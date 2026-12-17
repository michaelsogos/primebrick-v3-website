/**
 * Ephemeral astro dev server — child process booted by server-setup.mjs.
 *
 * Uses astro's PROGRAMMATIC dev() API deliberately: the CLI layer enforces a
 * single-dev-server lock per project root (.astro/dev.json), which exists to
 * protect interactive users — the lock is not a core constraint. This harness
 * boots a short-lived, read-only serving instance for the spec suite; it
 * coexists with the user's own dev server (probed empirically: /en/ 200,
 * SSR endpoints answer, clean stop) and never touches the CLI lock file.
 *
 * argv: --port <n>
 */
import { dev } from 'astro';

const portArg = process.argv.indexOf('--port');
const port = portArg >= 0 ? Number(process.argv[portArg + 1]) : 0;
if (!port) {
  console.error('[ephemeral-server] missing --port');
  process.exit(1);
}

const server = await dev({
  root: process.cwd(),
  server: { port, host: '127.0.0.1' },
  logLevel: 'error',
});
console.log(`[ephemeral-server] booted on :${port}`);

let stopping = false;
async function shutdown() {
  if (stopping) return;
  stopping = true;
  try {
    await server.stop();
  } catch {}
  process.exit(0);
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
