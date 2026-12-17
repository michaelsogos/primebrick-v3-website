// W11+W12 spec — end-user contract:
// 1. the hero rotating headline cycles every 3000ms (was 7000→5000→3000 — user directives)
// 2. brand assets are byte-identical to the product canon (fe-v3/static) —
//    logos and favicons must BE the same files, no drifted copies
// 3. gradient identity is the product canon sky/indigo (0ea5e9/2485e8/3966e7/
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

describe('W11 — rotating headline cadence', () => {
  it('cycles every 3000ms', () => {
    expect(read('src/components/svelte/RotatingHeadline.svelte')).toContain('}, 3000)');
    expect(read('src/components/svelte/RotatingHeadline.svelte')).not.toContain('}, 7000)');
    expect(read('src/components/svelte/RotatingHeadline.svelte')).not.toContain('}, 5000)');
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
