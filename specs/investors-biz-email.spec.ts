/**
 * W2 unit spec — business-email gate (src/lib/investors/biz-email.ts).
 *
 * End-user meaning: an investor typing gmail.com is politely rejected;
 * a real company address passes. Datasets: @visulima/free-email-domains
 * (~4.4k free providers) + @visulima/disposable-email-domains — curated
 * lists, no wheel reinvented.
 */
import { describe, test, expect } from 'vitest';
import { classifyEmail, isBusinessEmail } from '../src/lib/investors/biz-email';

describe('classifyEmail — free providers are not business', () => {
  const free = [
    'user@gmail.com',
    'user@googlemail.com',
    'user@outlook.com',
    'user@hotmail.com',
    'user@yahoo.com',
    'user@icloud.com',
    'user@proton.me',
    'user@gmx.net',
    'user@libero.it',
    'user@web.de',
    'user@free.fr',
  ];
  for (const addr of free) {
    test(`${addr} → free`, () => {
      expect(classifyEmail(addr)).toBe('free');
      expect(isBusinessEmail(addr)).toBe(false);
    });
  }
});

describe('classifyEmail — disposable providers are not business', () => {
  const disposable = [
    'user@mailinator.com',
    'user@tempmail.com',
    'user@10minutemail.com',
    'user@guerrillamail.com',
  ];
  for (const addr of disposable) {
    test(`${addr} → disposable`, () => {
      expect(classifyEmail(addr)).toBe('disposable');
      expect(isBusinessEmail(addr)).toBe(false);
    });
  }
});

describe('classifyEmail — company domains pass', () => {
  const business = [
    'investor@acme-corp.com',
    'partner@sequoia.com',
    'michael@primebrick.dev',
    'michael.sogos@gurustudioweb.it',
    'cto@some-startup.io',
    'person@university.edu',
  ];
  for (const addr of business) {
    test(`${addr} → business`, () => {
      expect(classifyEmail(addr)).toBe('business');
      expect(isBusinessEmail(addr)).toBe(true);
    });
  }
});

describe('classifyEmail — robustness', () => {
  test('case-insensitive: USER@GMAIL.COM is still free', () => {
    expect(classifyEmail('USER@GMAIL.COM')).toBe('free');
  });

  test('whitespace-trimmed input still classifies', () => {
    expect(classifyEmail('  user@gmail.com  ')).toBe('free');
  });

  test('malformed input never throws — treats as not-business', () => {
    for (const bad of ['', 'no-at-sign', '@nodomain', 'user@']) {
      expect(() => classifyEmail(bad)).not.toThrow();
      expect(isBusinessEmail(bad)).toBe(false);
    }
  });
});
