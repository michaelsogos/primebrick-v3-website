// W14 — end-user contract for the smooth turnstile experience:
// interaction-only appearance (invisible in the common case, challenge UI
// only when CF actually demands it), dark theme blending into the card,
// widget container centered, programmatic execute wired into submit.

import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

describe('W14 — smooth turnstile', () => {
  const investorSrc = readFileSync('src/components/svelte/InvestorAccessForm.svelte', 'utf8');
  const contactSrc = readFileSync('src/components/svelte/ContactForm.svelte', 'utf8');

  it('investors renders interaction-only, dark, and non-auto-executing', () => {
    expect(investorSrc).toContain("appearance: 'interaction-only'");
    expect(investorSrc).toContain("theme: 'dark'");
    expect(investorSrc).toContain("execution: 'execute'");
  });

  it('contact renders interaction-only, dark, and non-auto-executing', () => {
    expect(contactSrc).toContain("appearance: 'interaction-only'");
    expect(contactSrc).toContain("theme: 'dark'");
    expect(contactSrc).toContain("execution: 'execute'");
  });

  it('investors submit orchestrates programmatic execute when no token yet', () => {
    expect(investorSrc).toMatch(/turnstile\.execute|\.execute\(/);
  });

  it('contact submit orchestrates programmatic execute when no token yet', () => {
    expect(contactSrc).toMatch(/turnstile\.execute|\.execute\(/);
  });

  it('the investors widget container is centered in the card', () => {
    expect(investorSrc).toMatch(/justify-center|mx-auto/);
  });

  it('the contact widget container is centered in the card', () => {
    expect(contactSrc).toMatch(/justify-center|mx-auto/);
  });

  it('challenge infrastructure failures surface honest errors instead of impossible instructions', () => {
    expect(investorSrc).toContain('errorMsg = labels.statusErrorGeneric;');
    expect(contactSrc).toContain('failPendingTurnstile(labels.error)');
  });
});
