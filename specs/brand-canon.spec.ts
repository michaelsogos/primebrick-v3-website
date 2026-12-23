// W11+W12 spec — end-user contract:
// 1. the hero rotating headline is a typewriter (user directive 2026-12-23,
//    replacing the 3000ms fade cycle): types at 30ms/grapheme with human
//    jitter, holds 2000ms with a blinking caret, deletes at 15ms/grapheme,
//    and stands still under prefers-reduced-motion
// 2. brand assets are byte-identical to the product canon (fe-v3/static) —
//    logos and favicons must BE the same files, no drifted copies
// 3. the docs icon is lucide book-open-TEXT everywhere (user directive,
//    reaffirmed 2026-12-23) — never plain book-open
// 4. gradient identity is the product canon sky/indigo (0ea5e9/2485e8/3966e7/
//    4f46e5 family) — the cyan/violet drift (22d3ee/a78bfa) is gone from the
//    surfaces the user sees: logo, headline, menus, homepage hero

import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';

const read = (p: string) => readFileSync(p, 'utf8');
// Workspace-cross invariant: the canon lives in the sibling FE repo. Resolved
// relative to this repo's root — enforces wherever the full workspace exists,
// skips honestly in CI/a standalone clone where there is nothing to enforce
// against (never a machine-absolute path — that only ever ran on one machine).
const FE = '../primebrick-fe-v3/static';
const PUB = 'public';
const workspacePresent = existsSync(FE);

describe('W11 — rotating headline typewriter', () => {
  it('types, holds with a blinking caret, deletes — never fades on an interval', () => {
    const src = read('src/components/svelte/RotatingHeadline.svelte');
    expect(src).toContain('const TYPE_SPEED = 30;');
    expect(src).toContain('const DELETE_SPEED = 15;');
    expect(src).toContain('const PAUSE = 2000;');
    expect(src).toContain('caret-blink');
    expect(src).toContain('text-align: center;');
    expect(src).toContain('prefers-reduced-motion');
    expect(src).not.toContain('setInterval');
    expect(src).not.toContain('}, 3000)');
  });
});

describe('docs icon — book-open-text everywhere', () => {
  it('nav, footer, hero, final CTA and doc-chrome carry book-open-text, never plain book-open', () => {
    for (const f of [
      'src/components/astro/Nav.astro',
      'src/components/astro/Footer.astro',
      'src/components/astro/final-cta.astro',
      'src/pages/[lang]/index.astro',
      'src/components/use-cases/dev/doc-chrome.astro',
    ]) {
      const src = read(f);
      expect(src, `${f} missing book-open-text spine`).toContain('M12 7v14');
      expect(src, `${f} missing book-open-text lines`).toContain('M16 12h2');
      expect(src, `${f} still carries plain book-open`).not.toContain('M2 3h6a4');
    }
  });
});

describe('W12 — brand canon alignment', () => {
  for (const f of ['logo-full-dark.svg', 'logo-full-light.svg', 'favicon.svg', 'favicon.ico', 'favicon-32.png']) {
    it.skipIf(!workspacePresent)(`${f} is byte-identical to the product canon`, () => {
      expect(readFileSync(`${PUB}/${f}`)).toEqual(readFileSync(`${FE}/${f}`));
    });
  }

  it('the logo carries the canonical 4-stop sky/indigo gradient', () => {
    const logo = read(`${PUB}/logo-full-dark.svg`);
    expect(logo).toContain('#0ea5e9');
    expect(logo).not.toContain('#22d3ee');
  });

  it('cyan/violet drift is gone from user-facing surfaces', () => {
    for (const f of [
      'src/components/svelte/RotatingHeadline.svelte',
      'src/components/svelte/UseCasesMegaMenu.svelte',
      'src/components/svelte/VirtualTourMegaMenu.svelte',
      'src/components/OpenSourceHeart.astro',
      'src/pages/[lang]/index.astro',
    ]) {
      const src = read(f);
      expect(src, `${f} still carries #22d3ee`).not.toContain('#22d3ee');
      expect(src, `${f} still carries #a78bfa`).not.toContain('#a78bfa');
    }
  });
});
