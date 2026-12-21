/**
 * W2 live spec — POST /api/investors/access-request on the dev server.
 *
 * End-user meaning: submitting the access form with a free/disposable
 * email is rejected BEFORE any email is sent; malformed input never
 * crashes the worker; a valid business email passes the gates that are
 * locally verifiable (validation → biz-gate → turnstile). The final
 * Brevo round-trip is the production prova del 9 (W5) — local dev has
 * no real BREVO_API_KEY by design.
 *
 * Requires dev server on BASE_URL (default http://localhost:4321).
 */
import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';

const BASE = resolveBase();

async function post(body: unknown): Promise<{ status: number; data: any }> {
  const res = await fetch(`${BASE}/api/investors/access-request`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => null);
  return { status: res.status, data };
}

describe('POST /api/investors/access-request — input rejection (end-user visible)', () => {
  test('gmail.com is rejected as non_business_email', async () => {
    const { status, data } = await post({ email: 'investor@gmail.com', turnstileToken: 'x'.repeat(20) });
    expect(status).toBe(400);
    expect(data?.error).toBe('non_business_email');
  });

  test('disposable mailinator.com is rejected as non_business_email', async () => {
    const { status, data } = await post({ email: 'quick@mailinator.com', turnstileToken: 'x'.repeat(20) });
    expect(status).toBe(400);
    expect(data?.error).toBe('non_business_email');
  });

  test('outlook.com is rejected as non_business_email', async () => {
    const { status, data } = await post({ email: 'someone@outlook.com', turnstileToken: 'x'.repeat(20) });
    expect(status).toBe(400);
    expect(data?.error).toBe('non_business_email');
  });

  test('malformed email is invalid_email, not a crash', async () => {
    const { status, data } = await post({ email: 'not-an-email', turnstileToken: 'x'.repeat(20) });
    expect(status).toBe(400);
    expect(data?.error).toBe('invalid_email');
  });

  test('missing turnstile token is rejected', async () => {
    const { status, data } = await post({ email: 'investor@acme-corp.com' });
    expect(status).toBe(400);
    expect(data?.error).toBe('missing_turnstile_token');
  });

  test('empty body is invalid_body', async () => {
    const res = await fetch(`${BASE}/api/investors/access-request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: 'not json at all',
    });
    expect(res.status).toBe(400);
    const data = await res.json();
    expect(data?.error).toBe('invalid_body');
  });

  test('GET is method_not_allowed', async () => {
    const res = await fetch(`${BASE}/api/investors/access-request`);
    expect(res.status).toBe(405);
  });
});

describe('POST /api/investors/access-request — business email passes the locally-verifiable gates', () => {
  test('a business email is NOT rejected at validation/biz-gate/turnstile stages', async () => {
    const { status, data } = await post({
      email: 'investor@acme-corp.com',
      name: 'Test Investor',
      turnstileToken: 'x'.repeat(40),
    });
    // Locally the chain can end in two honest ways:
    //  - email_send_failed (502): turnstile test-secret accepted the token,
    //    token was signed, but no real BREVO_API_KEY exists in dev — proof
    //    that every gate BEFORE Brevo passed.
    //  - turnstile_failed (400): dev has no test secret configured — proof
    //    that validation + biz-gate passed and the turnstile stage was reached.
    //  - turnstile_unreachable (502): docker-dev workerd egress cannot complete
    //    the external siteverify round-trip on this host — still proof that the
    //    request reached the turnstile stage through validation + biz-gate.
    // Anything else (invalid_email, non_business_email, missing token, 404,
    // internal_error) is a contract violation.
    expect([400, 502]).toContain(status);
    expect(['turnstile_failed', 'turnstile_unreachable', 'email_send_failed']).toContain(data?.error);
  });
});
