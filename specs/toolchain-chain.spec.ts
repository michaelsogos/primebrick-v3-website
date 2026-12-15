// Toolchain verification-chain spec — end-user contract (plan:
// primebrick-workspace/ai-plans/bugfix-website-verification-chain.md Part D).
// End-user: the developer/agent working on this repo. The gates must be
// INSIDE the commands they already run — never optional side commands.
// RED until the chain wiring lands: this file IS the enforcement contract.

import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as {
  scripts: Record<string, string>;
  devDependencies: Record<string, string>;
};
const scripts = pkg.scripts;

describe('typescript alignment — ecosystem standard, native-port trap removed', () => {
  it('typescript is pinned exactly 6.0.3 (no ranges, no TS7)', () => {
    expect(pkg.devDependencies.typescript).toBe('6.0.3');
  });
});

describe('verification gates are lifecycle-chained, never optional', () => {
  it('predev runs the typecheck gate before the dev server', () => {
    expect(scripts.predev, 'predev missing — dev must typecheck first').toContain('check');
    expect(scripts.dev).toBe('astro dev');
  });

  it('prebuild runs typecheck + static specs before every build', () => {
    expect(scripts.prebuild, 'prebuild missing — build must gate first').toContain('check');
    expect(scripts.prebuild).toContain('test:static');
    expect(scripts.build).toBe('astro build');
  });

  it('postbuild runs the orphan-pages SEO gate after every build', () => {
    expect(scripts.postbuild, 'postbuild missing — check-orphans must follow every build').toContain('check-orphans');
  });

  it('build:full routes through pnpm run build — never astro build directly', () => {
    expect(scripts['build:full']).toContain('pnpm run build');
    expect(scripts['build:full']).not.toMatch(/(^|&&\s*)astro build/);
  });

  it('deploy routes through pnpm run build — never astro build directly', () => {
    expect(scripts.deploy).toContain('pnpm run build');
    expect(scripts.deploy).not.toMatch(/(^|&&\s*)astro build/);
  });

  it('test chains the typecheck gate before vitest', () => {
    expect(scripts.test).toContain('check');
    expect(scripts.test).toContain('vitest run');
  });

  it('test:static exists as the recursion-free vitest entry', () => {
    expect(scripts['test:static']).toBe('vitest run');
  });

  it('test:e2e alias exists for playwright (second net, in-session)', () => {
    expect(scripts['test:e2e']).toBe('playwright test');
  });
});

describe('negative probe — a failed gate blocks the build before it starts', () => {
  it('prebuild failure prevents the build script from executing', () => {
    const fixtureDir = mkdtempSync(join(tmpdir(), 'primebrick-chain-negative-'));
    try {
      writeFileSync(
        join(fixtureDir, 'package.json'),
        JSON.stringify({
          name: 'primebrick-chain-negative-probe',
          private: true,
          scripts: {
            prebuild: 'node failing-gate.js',
            build: 'node build-must-not-run.js',
          },
        }),
      );
      writeFileSync(
        join(fixtureDir, 'failing-gate.js'),
        "process.stdout.write('negative gate failed\\n');\nprocess.exit(1);\n",
      );
      writeFileSync(
        join(fixtureDir, 'build-must-not-run.js'),
        "require('node:fs').writeFileSync('build-ran.txt', 'build executed');\n",
      );

      const result = process.platform === 'win32'
        ? spawnSync('cmd.exe', ['/d', '/s', '/c', 'pnpm run build'], {
          cwd: fixtureDir,
          encoding: 'utf8',
        })
        : spawnSync('pnpm', ['run', 'build'], {
          cwd: fixtureDir,
          encoding: 'utf8',
        });
      const output = `${result.stdout}\n${result.stderr}`;

      expect(result.status, output).not.toBe(0);
      expect(output).toContain('negative gate failed');
      expect(existsSync(join(fixtureDir, 'build-ran.txt'))).toBe(false);
    } finally {
      rmSync(fixtureDir, { recursive: true, force: true });
    }
  });
});

describe('slow extraction specs never hit the 5s boundary flake', () => {
  it('a vitest config or per-file timeout covers the live-extraction specs', () => {
    const hasConfig = existsSync('vitest.config.ts') || existsSync('vitest.config.mts') || existsSync('vitest.config.js');
    const inventory = readFileSync('specs/content-inventory.spec.ts', 'utf8');
    const nav = readFileSync('specs/nav-reorganization.spec.ts', 'utf8');
    const perFile = inventory.includes('30000') && nav.includes('30000');
    expect(hasConfig || perFile, 'no vitest timeout coverage — the two extraction specs flake at the 5s boundary').toBe(true);
  });
});
