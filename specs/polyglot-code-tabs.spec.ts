/**
 * Polyglot code tabs — I1 end-user/static contract.
 *
 * Scope discipline (workspace plan feature-website-polyglot-code-tabs.md,
 * Parte D1): only blocks whose examples are concrete today are tabbed.
 * OpenAPI source, SSE and typed errors are TS+PY because those Python APIs
 * exist; S3 is TS+PY+C# because it uses external AWS SDKs. Everything else
 * stays untouched — no placeholders, no invented Primebrick C# authoring.
 */
import { describe, expect, test } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { extractVisibleText } from './support/html-text.mjs';
import { resolveBase } from './support/base-url.mjs';

const BASE = resolveBase();
const PAGE = '/en/use-cases/developer/';

type ExampleContract = {
  tabs: Array<{ key: 'ts' | 'py' | 'cs'; label: 'TS' | 'PY' | 'C#' }>;
  tsMarkers: string[];
  pyMarkers?: string[];
  csMarkers?: string[];
};

const EXAMPLES: Record<string, ExampleContract> = {
  'openapi-source': {
    tabs: [
      { key: 'ts', label: 'TS' },
      { key: 'py', label: 'PY' },
    ],
    tsMarkers: ['@Entity', 'makeServiceRoutes'],
    pyMarkers: ['EntityDecl(', 'make_service_routes'],
  },
  'sse-route': {
    tabs: [
      { key: 'ts', label: 'TS' },
      { key: 'py', label: 'PY' },
    ],
    tsMarkers: ['streaming', 'sse'],
    pyMarkers: ['RpcRoute', 'ctx["sse"]'],
  },
  'typed-errors': {
    tabs: [
      { key: 'ts', label: 'TS' },
      { key: 'py', label: 'PY' },
    ],
    tsMarkers: ['throw new', 'ValidationError'],
    pyMarkers: ['raise ValidationError', 'def recalculate_credit'],
  },
  's3-client': {
    tabs: [
      { key: 'ts', label: 'TS' },
      { key: 'py', label: 'PY' },
      { key: 'cs', label: 'C#' },
    ],
    tsMarkers: ['S3Client', 'PutObjectCommand'],
    pyMarkers: ['boto3.client', 'addressing_style', 'put_object'],
    csMarkers: ['AmazonS3Client', 'ForcePathStyle', 'PutObjectAsync'],
  },
};

async function fetchPage(): Promise<string> {
  const res = await fetch(`${BASE}${PAGE}`);
  expect(res.status).toBe(200);
  return res.text();
}

/** Extract the balanced outer <div> carrying a marker. The generated page is
 *  controlled HTML; this is intentionally small and deterministic, not a
 *  general-purpose parser dependency. */
function extractDivBlock(html: string, marker: string): string {
  const markerAt = html.indexOf(marker);
  expect(markerAt, `marker ${marker} must exist in the rendered page`).toBeGreaterThanOrEqual(0);
  const start = html.lastIndexOf('<div', markerAt);
  expect(start, `marker ${marker} must be inside a div`).toBeGreaterThanOrEqual(0);
  const re = /<\/?div\b[^>]*>/g;
  re.lastIndex = start;
  let depth = 0;
  for (let match = re.exec(html); match; match = re.exec(html)) {
    depth += match[0].startsWith('</') ? -1 : 1;
    if (depth === 0) return html.slice(start, re.lastIndex);
  }
  throw new Error(`unbalanced div extraction for ${marker}`);
}

describe('polyglot code tabs I1 — SSR contract', () => {
  test('each in-scope example renders the truthful language tab set with TS active by default', async () => {
    const html = await fetchPage();
    for (const [slug, contract] of Object.entries(EXAMPLES)) {
      const block = extractDivBlock(html, `data-polyglot-example="${slug}"`);
      expect(block).toContain('role="tablist"');

      const positions: number[] = [];
      for (const tab of contract.tabs) {
        const tabId = `${slug}-tab-${tab.key}`;
        const panelId = `${slug}-panel-${tab.key}`;
        const at = block.indexOf(`id="${tabId}"`);
        expect(at, `${slug} must render tab ${tab.label}`).toBeGreaterThanOrEqual(0);
        positions.push(at);
        expect(block).toContain(`aria-controls="${panelId}"`);
      }
      expect([...positions].sort((a, b) => a - b)).toEqual(positions);

      expect(block).toContain(`id="${slug}-panel-ts"`);
      expect(block).toContain('data-example-lang="ts"');
      expect(block).toContain('aria-selected="true"');
      for (const tab of contract.tabs.filter((t) => t.key !== 'ts')) {
        expect(block, `${slug}/${tab.key} must not render its panel in initial SSR`).not.toContain(`id="${slug}-panel-${tab.key}"`);
      }

      const visible = extractVisibleText(block).join('\n');
      for (const marker of contract.tsMarkers) expect(visible, `${slug} TS marker`).toContain(marker);
      for (const marker of contract.pyMarkers ?? []) expect(visible, `${slug} PY must stay inactive in SSR`).not.toContain(marker);
      for (const marker of contract.csMarkers ?? []) expect(visible, `${slug} C# must stay inactive in SSR`).not.toContain(marker);
    }
  });

  test('out-of-scope previews are not tabbed in I1', async () => {
    const html = await fetchPage();
    for (const forbidden of [
      'hero-entity',
      'zero-gen',
      'entity-fe',
      'relatability',
      'ref-display',
      'cascade',
      'data-protection',
      'iana-write-once',
      'behaviors',
      'caching',
      'events',
      'mfa-delete-hook',
      'writemode',
    ]) {
      expect(html).not.toContain(`data-polyglot-example="${forbidden}"`);
    }
  });

  test('no visible panel is a placeholder or roadmap disguised as code', async () => {
    const html = await fetchPage();
    for (const slug of Object.keys(EXAMPLES)) {
      const block = extractDivBlock(html, `data-polyglot-example="${slug}"`);
      const visible = extractVisibleText(block).join('\n');
      for (const pattern of [/coming soon/i, /not implemented/i, /in costruzione/i, /roadmap/i, /pseudo[- ]?code/i]) {
        expect(pattern.test(visible), `${slug} contains forbidden placeholder language`).toBe(false);
      }
    }
  });
});

describe('polyglot code tabs I1 — provenance registry', () => {
  test('every rendered panel is backed by explicit local or external provenance', () => {
    const registryPath = 'specs/fixtures/polyglot-example-provenance.json';
    expect(existsSync(registryPath), 'provenance registry must exist').toBe(true);
    const registry = JSON.parse(readFileSync(registryPath, 'utf8')) as Record<string, {
      meaning_key: string;
      artifact: string;
      languages: Record<string, {
        meaning_key: string;
        symbols: string[];
        local_refs?: Array<{ repo: string; path: string; line: number; contains: string }>;
        external_refs?: Array<{ kind: string; label: string; url?: string; note?: string }>;
      }>;
    }>;

    for (const [slug, contract] of Object.entries(EXAMPLES)) {
      const entry = registry[slug];
      expect(entry, `${slug} registry entry`).toBeTruthy();
      expect(Object.keys(entry.languages).sort()).toEqual(contract.tabs.map((t) => t.key).slice().sort());
      for (const tab of contract.tabs) {
        const language = entry.languages[tab.key];
        expect(language.meaning_key).toBe(entry.meaning_key);
        expect(language.symbols.length, `${slug}/${tab.key} must declare semantic symbols`).toBeGreaterThan(0);
        const refs = [...(language.local_refs ?? []), ...(language.external_refs ?? [])];
        expect(refs.length, `${slug}/${tab.key} must carry provenance`).toBeGreaterThan(0);
        for (const symbol of language.symbols) {
          expect(symbol, `${slug}/${tab.key} must never use planned/future symbols`).not.toMatch(/coming soon|not implemented|roadmap/i);
        }
        for (const ref of language.local_refs ?? []) {
          const absolute = resolve('..', ref.repo, ref.path);
          expect(existsSync(absolute), `${slug}/${tab.key} missing local evidence ${ref.repo}/${ref.path}`).toBe(true);
          const lines = readFileSync(absolute, 'utf8').split(/\r?\n/);
          expect(lines.length, `${ref.repo}/${ref.path}:${ref.line} outside file`).toBeGreaterThanOrEqual(ref.line);
          const window = lines.slice(Math.max(0, ref.line - 4), Math.min(lines.length, ref.line + 4)).join('\n');
          expect(window, `${ref.repo}/${ref.path}:${ref.line} must contain ${ref.contains}`).toContain(ref.contains);
        }
      }
    }
  });
});
