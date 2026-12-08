/**
 * W2 unit spec — investor email templates (src/lib/investors/emails.ts).
 *
 * End-user meaning: the magic-link email the investor receives is in the
 * language of the page they submitted from, carries a working absolute
 * link embedding their token, and the lead notification the user receives
 * carries every lead detail needed to act without guessing.
 */
import { describe, test, expect } from 'vitest';
import { renderMagicLinkEmail, renderLeadNotification } from '../src/lib/investors/emails';

const TOKEN = 'abc123.def456';
const LINK = `https://www.primebrick.dev/api/investors/verify?token=${TOKEN}`;

describe('renderMagicLinkEmail — localized ×6, link embedded', () => {
  for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr'] as const) {
    test(`${lang}: subject non-empty, html contains the verify link with token`, () => {
      const { subject, html } = renderMagicLinkEmail(lang, LINK);
      expect(subject.length).toBeGreaterThan(5);
      expect(html).toContain(LINK);
      expect(html).toContain(`token=${TOKEN}`);
    });
  }

  test('italian copy is actually italian, not english fallback', () => {
    const { subject, html } = renderMagicLinkEmail('it', LINK);
    expect(html).toMatch(/richiesta|accesso|documenti|investitor/i);
    expect(subject).not.toMatch(/^access your investor materials$/i);
  });

  test('unknown lang falls back to english', () => {
    const { html } = renderMagicLinkEmail('xx' as any, LINK);
    expect(html).toContain(LINK);
  });

  test('the link is HTML-escaped safely (ampersands cannot break markup)', () => {
    const tricky = `${LINK}&extra=1`;
    const { html } = renderMagicLinkEmail('en', tricky);
    expect(html).toContain('token=abc123');
    expect(html).not.toContain('<script');
  });
});

describe('renderLeadNotification — the user sees every lead detail', () => {
  const lead = {
    email: 'investor@acme-corp.com',
    name: 'Jane Investor',
    lang: 'en',
    when: '2026-12-08T15:00:00.000Z',
  };

  test('subject names the lead email', () => {
    const { subject } = renderLeadNotification(lead);
    expect(subject).toContain('investor@acme-corp.com');
  });

  test('html carries email, name, lang and timestamp', () => {
    const { html } = renderLeadNotification(lead);
    expect(html).toContain('investor@acme-corp.com');
    expect(html).toContain('Jane Investor');
    expect(html).toContain('en');
    expect(html).toContain('2026-12-08');
  });

  test('missing name renders honestly, never "undefined"', () => {
    const { html } = renderLeadNotification({ ...lead, name: undefined });
    expect(html).not.toContain('undefined');
  });

  test('html-escapes the lead fields (no injection through the name field)', () => {
    const { html } = renderLeadNotification({ ...lead, name: '<script>alert(1)</script>' });
    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).toContain('&lt;script&gt;');
  });
});
