/**
 * W2 unit spec — stateless HMAC access token (src/lib/investors/token.ts).
 *
 * End-user meaning: the magic link in the investor's inbox must open the
 * library within 72h, and must be unforgeable — a tampered or expired link
 * is a dead end, never a leak of confidential materials.
 */
import { describe, test, expect } from 'vitest';
import { signAccessToken, verifyAccessToken } from '../src/lib/investors/token';

const SECRET = 'test-secret-not-production';
const EMAIL = 'investor@acme-corp.com';
const NOW = 1_800_000_000; // fixed epoch seconds for deterministic tests

describe('access token — sign/verify round trip', () => {
  test('a freshly signed token verifies and returns the email', async () => {
    const token = await signAccessToken(EMAIL, SECRET, 72 * 3600, NOW);
    const result = await verifyAccessToken(token, SECRET, NOW + 60);
    expect(result).toEqual({ valid: true, email: EMAIL });
  });

  test('token format is payload.signature, both base64url', async () => {
    const token = await signAccessToken(EMAIL, SECRET, 3600, NOW);
    const parts = token.split('.');
    expect(parts).toHaveLength(2);
    for (const p of parts) expect(p).toMatch(/^[A-Za-z0-9_-]+$/);
  });

  test('the same input produces the same token (stateless, deterministic)', async () => {
    const a = await signAccessToken(EMAIL, SECRET, 3600, NOW);
    const b = await signAccessToken(EMAIL, SECRET, 3600, NOW);
    expect(a).toBe(b);
  });
});

describe('access token — language ride-along (W3)', () => {
  test('a token signed with a language verifies and returns it', async () => {
    const token = await signAccessToken(EMAIL, SECRET, 3600, NOW, 'it');
    const result = await verifyAccessToken(token, SECRET, NOW + 10);
    expect(result).toEqual({ valid: true, email: EMAIL, lang: 'it' });
  });

  test('a token signed without language verifies with lang undefined', async () => {
    const token = await signAccessToken(EMAIL, SECRET, 3600, NOW);
    const result = await verifyAccessToken(token, SECRET, NOW + 10);
    expect(result.valid).toBe(true);
    if (result.valid) expect(result.lang).toBeUndefined();
  });
});

describe('access token — rejection cases (unforgeable, expiring)', () => {
  test('expired token is invalid', async () => {
    const token = await signAccessToken(EMAIL, SECRET, 3600, NOW);
    const result = await verifyAccessToken(token, SECRET, NOW + 3601);
    expect(result.valid).toBe(false);
  });

  test('token at exact expiry boundary is invalid (exp inclusive)', async () => {
    const token = await signAccessToken(EMAIL, SECRET, 3600, NOW);
    const result = await verifyAccessToken(token, SECRET, NOW + 3600);
    expect(result.valid).toBe(false);
  });

  test('tampered payload is invalid', async () => {
    const token = await signAccessToken(EMAIL, SECRET, 3600, NOW);
    const [payload, sig] = token.split('.');
    const tamperedPayload = payload.slice(0, -2) + (payload.endsWith('AA') ? 'BB' : 'AA');
    const result = await verifyAccessToken(`${tamperedPayload}.${sig}`, SECRET, NOW + 10);
    expect(result.valid).toBe(false);
  });

  test('tampered signature is invalid', async () => {
    const token = await signAccessToken(EMAIL, SECRET, 3600, NOW);
    const [payload, sig] = token.split('.');
    const tamperedSig = sig.slice(0, -2) + (sig.endsWith('AA') ? 'BB' : 'AA');
    const result = await verifyAccessToken(`${payload}.${tamperedSig}`, SECRET, NOW + 10);
    expect(result.valid).toBe(false);
  });

  test('wrong secret is invalid', async () => {
    const token = await signAccessToken(EMAIL, SECRET, 3600, NOW);
    const result = await verifyAccessToken(token, 'a-different-secret', NOW + 10);
    expect(result.valid).toBe(false);
  });

  test('malformed tokens are invalid, never throw', async () => {
    for (const bad of ['', 'abc', 'a.b.c', '.', '..', '!!!.###']) {
      const result = await verifyAccessToken(bad, SECRET, NOW + 10);
      expect(result.valid, `token "${bad}"`).toBe(false);
    }
  });

  test('verification is constant-time-shaped: lengths do not leak via exceptions', async () => {
    // a truncated signature must fail cleanly, not throw
    const token = await signAccessToken(EMAIL, SECRET, 3600, NOW);
    const [payload, sig] = token.split('.');
    const result = await verifyAccessToken(`${payload}.${sig.slice(0, 8)}`, SECRET, NOW + 10);
    expect(result.valid).toBe(false);
  });
});
