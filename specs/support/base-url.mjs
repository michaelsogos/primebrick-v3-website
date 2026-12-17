/**
 * Base-URL resolution — the ONE place specs learn where the site is served.
 *
 * Contract (bugfix-website-verification-chain.md Part I-bis):
 *   1. explicit process.env.BASE_URL — the caller owns the server, honored first;
 *   2. the harness endpoint file — written by server-setup.mjs when it boots
 *      an ephemeral server, the mechanism-independent handoff (the 3.16.2 CI
 *      log proved process.env mutations never reach workers reliably: 205
 *      tests hit the fallback on a booted, prewarmed ephemeral server);
 *   3. the dev default 4321 — correct in reuse mode, where no file exists
 *      BY DESIGN (reuse suppresses stale files at setup).
 *
 * The file name carries a hash of the project root so parallel checkouts or
 * worktrees on one machine never share an endpoint. It lives in os.tmpdir —
 * never in the repo, never committed.
 */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

export const endpointFilePath = join(
  tmpdir(),
  `primebrick-specs-endpoint-${createHash('sha1').update(process.cwd()).digest('hex').slice(0, 12)}.json`,
);

export function resolveBase() {
  const envBase = process.env.BASE_URL;
  if (envBase && /^https?:\/\//.test(envBase)) return envBase.replace(/\/$/, '');
  try {
    if (existsSync(endpointFilePath)) {
      const endpoint = JSON.parse(readFileSync(endpointFilePath, 'utf8'));
      if (endpoint && typeof endpoint.base === 'string' && /^https?:\/\//.test(endpoint.base)) {
        return endpoint.base.replace(/\/$/, '');
      }
    }
  } catch {
    // a corrupt or partially-written endpoint file is inadmissible evidence —
    // fall through to the dev default rather than crash resolution
  }
  return 'http://localhost:4321';
}
