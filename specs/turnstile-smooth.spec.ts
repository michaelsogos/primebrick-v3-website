// W14 — end-user contract for the smooth turnstile experience:
// interaction-only appearance (invisible in the common case, challenge UI
// only when CF actually demands it), dark theme blending into the card,
// widget container centered, programmatic execute wired into submit.

import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

describe('W14 — smooth turnstile', () => {
  const src = readFileSync('src/components/svelte/InvestorAccessForm.svelte', 'utf8');

  it('renders with interaction-only appearance and dark theme', () => {
    expect(src).toContain('interaction-only');
    expect(src).toContain("'dark'");
  });

  it('submit orchestrates programmatic execute when no token yet', () => {
    expect(src).toMatch(/turnstile\.execute|\.execute\(/);
  });

  it('the widget container is centered in the card', () => {
    expect(src).toMatch(/justify-center|mx-auto/);
  });
});
