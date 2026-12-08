// W6 spec — the end-user contract that the regression violated:
// the Turnstile widget must be RENDERABLE on every page that carries a form,
// which means the production-shape sitekey must be inlined in the served HTML.
// Empty sitekey = no widget = dead form = the exact production failure the
// user hit. This spec would have caught it RED before any deploy.
//
// Runs against the dev server (default) or any BASE_URL — the contract is
// environment-independent BECAUSE the fix makes the key compile-time constant:
// public-by-design, visible in page source anyway, correct in every build.

import { describe, it, expect } from 'vitest';

// hardened guard — same pattern as the sibling specs: shells exporting
// BASE_URL="" (or otherwise malformed) must fall back to the dev default.
const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

const SITEKEY_SHAPE = /0x4[0-9a-zA-Z_-]{10,}/;

describe('turnstile sitekey injection (W6)', () => {
  it('investors page inlines a production-shape turnstile sitekey', async () => {
    const res = await fetch(`${BASE}/en/investors/`);
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toMatch(SITEKEY_SHAPE);
  });

  it('contact page inlines a production-shape turnstile sitekey', async () => {
    const res = await fetch(`${BASE}/en/contact/`);
    expect(res.status).toBe(200);
    const html = await res.text();
    expect(html).toMatch(SITEKEY_SHAPE);
  });

  it('the investors island carries an explicit config-error state distinct from the transient one', async () => {
    // D2 contract: when the challenge token can never exist (widget absent),
    // the user must NOT read "try again" — retrying cannot help a permanent
    // misconfiguration. The island source ships a distinct config-error label.
    const res = await fetch(`${BASE}/en/investors/`);
    const html = await res.text();
    // the serialized labels prop must carry the config-error entry
    expect(html).toMatch(/statusErrorConfig/);
  });
});
