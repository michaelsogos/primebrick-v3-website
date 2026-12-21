/**
 * Polyglot code tabs — five-language end-user/static contract.
 *
 * Scope ratified 2026-12-21 in the governed plan: every TypeScript code
 * preview visible on the developer use case gets five real tabs — TypeScript,
 * Python, C#, Rust and Go. TypeScript is the default. Real equivalent code is
 * shown only where the language surface exists; otherwise the panel is an
 * explicit, well-designed "Coming soon" state. Python entity examples must be
 * the real decorated-class authoring layer, never a hand-written EntityDecl
 * inventory presented as developer experience.
 */
import { describe, expect, test } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { extractVisibleText } from './support/html-text.mjs';
import { resolveBase } from './support/base-url.mjs';

const BASE = resolveBase();
const PAGE = '/en/use-cases/developer/';

type LanguageKey = 'ts' | 'py' | 'cs' | 'rs' | 'go';

const LANGUAGES: Array<{ key: LanguageKey; label: string; brand: string }> = [
  { key: 'ts', label: 'TypeScript', brand: '#3178C6' },
  { key: 'py', label: 'Python', brand: '#3776AB' },
  { key: 'cs', label: 'C#', brand: '#390091' },
  { key: 'rs', label: 'Rust', brand: '#DEA584' },
  { key: 'go', label: 'Go', brand: '#00ADD8' },
];

type ExampleContract = {
  artifact: string;
  tsMarkers: string[];
  real: Partial<Record<LanguageKey, string[]>>;
};

const EXAMPLES: Record<string, ExampleContract> = {
  'hero-entity': {
    artifact: 'src/components/use-cases/dev/dev-variant-shell.astro',
    tsMarkers: ['@AuditTrail', '@Entity', 'CustomerEntity'],
    real: {
      py: ['@entity', 'audit_trail=', 'class', 'CustomerEntity', 'column('],
    },
  },
  'zero-gen': {
    artifact: 'src/components/use-cases/dev/zero-gen-proof.astro',
    tsMarkers: ['@AuditTrail', '@Entity', 'makeServiceRoutes'],
    real: {
      py: ['@entity', 'audit_trail=', 'class', 'CustomerEntity', 'make_service_routes'],
    },
  },
  'entity-fe': {
    artifact: 'src/components/use-cases/dev/entity-fe-proof.astro',
    tsMarkers: ['@Cached', '@SequenceField', '@IanaOf', 'writeMode'],
    real: {},
  },
  relatability: {
    artifact: 'src/components/use-cases/dev/relatability-proof.astro',
    tsMarkers: ['@ForeignKey', '@Ref'],
    real: {},
  },
  'ref-display': {
    artifact: 'src/components/use-cases/dev/ref-proof.astro',
    tsMarkers: ['@Relation', '@Ref'],
    real: {},
  },
  cascade: {
    artifact: 'src/components/use-cases/dev/cascade-proof.astro',
    tsMarkers: ['depends_on', 'customer_uuid'],
    real: {},
  },
  'data-protection': {
    artifact: 'src/components/use-cases/dev/data-protection-proof.astro',
    tsMarkers: ['@FieldSecured', 'personal_data', 'hot'],
    real: {},
  },
  'iana-write-once': {
    artifact: 'src/components/use-cases/dev/iana-proof.astro',
    tsMarkers: ['@IanaOf', 'writeMode', 'jsType'],
    real: {
      py: ['@entity', 'js_type=', 'iana_of=', 'write_once='],
    },
  },
  behaviors: {
    artifact: 'src/components/use-cases/dev/behaviors-proof.astro',
    tsMarkers: ['Deletable', 'Auditable', 'Clonable'],
    real: {
      py: ['@entity', 'Auditable', 'Deletable', 'Clonable'],
    },
  },
  caching: {
    artifact: 'src/components/use-cases/dev/caching-proof.astro',
    tsMarkers: ['@Cached', '@CacheKey'],
    real: {},
  },
  'openapi-source': {
    artifact: 'src/components/use-cases/dev/openapi-proof.astro',
    tsMarkers: ['@Entity', 'makeServiceRoutes'],
    real: {
      py: ['@entity', 'class', 'CustomerEntity', 'make_service_routes'],
    },
  },
  'events-config': {
    artifact: 'src/components/use-cases/dev/events-proof.astro',
    tsMarkers: ['events', 'except'],
    real: {},
  },
  'sse-route': {
    artifact: 'src/components/use-cases/dev/sse-proof.astro',
    tsMarkers: ['streaming', 'sse'],
    real: {
      py: ['RpcRoute', 'ctx[', 'streaming=', 'close'],
    },
  },
  'typed-errors': {
    artifact: 'src/components/use-cases/dev/errors-proof.astro',
    tsMarkers: ['throw new', 'ValidationError'],
    real: {
      py: ['raise', 'ValidationError', 'recalculate_credit'],
    },
  },
  'mfa-delete-hook': {
    artifact: 'src/components/use-cases/dev/mfa-stepup-proof.astro',
    tsMarkers: ['requireMfaStepUp', 'delete'],
    real: {},
  },
  writemode: {
    artifact: 'src/components/use-cases/dev/writemode-proof.astro',
    tsMarkers: ['writeMode', 'only', 'once'],
    real: {},
  },
  's3-client': {
    artifact: 'src/components/use-cases/dev/s3-proof.astro',
    tsMarkers: ['S3Client', 'PutObjectCommand'],
    real: {
      py: ['boto3', 'addressing_style', 'put_object'],
      cs: ['AmazonS3Client', 'ForcePathStyle', 'PutObjectAsync'],
      rs: ['aws_sdk_s3', 'force_path_style', 'put_object'],
      go: ['s3.NewFromConfig', 'UsePathStyle', 'PutObject'],
    },
  },
};

async function fetchPage(): Promise<string> {
  const res = await fetch(`${BASE}${PAGE}`);
  expect(res.status).toBe(200);
  return res.text();
}

/** Extract the balanced outer div carrying a marker. The generated page is
 * controlled HTML; this is intentionally deterministic, not a general HTML
 * parser dependency. */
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

describe('polyglot code tabs — five-language SSR contract', () => {
  test('every visible TypeScript preview exposes all five full-label tabs in the ratified order', async () => {
    const html = await fetchPage();
    for (const [slug, contract] of Object.entries(EXAMPLES)) {
      const block = extractDivBlock(html, `data-polyglot-example="${slug}"`);
      expect(block).toContain('role="tablist"');

      const positions: number[] = [];
      for (const language of LANGUAGES) {
        const tabId = `${slug}-tab-${language.key}`;
        const panelId = `${slug}-panel-${language.key}`;
        const at = block.indexOf(`id="${tabId}"`);
        expect(at, `${slug} must render the ${language.label} tab`).toBeGreaterThanOrEqual(0);
        positions.push(at);
        expect(block).toContain(`aria-controls="${panelId}"`);
        expect(block).toContain(`data-language="${language.key}"`);
        expect(block).toContain(`data-brand-color="${language.brand}"`);
        expect(block).toContain(`>${language.label}<`);
      }
      expect([...positions].sort((a, b) => a - b), `${slug} tab order must be TS/Python/C#/Rust/Go`).toEqual(positions);

      expect(block).toContain(`id="${slug}-panel-ts"`);
      expect(block).toContain('data-example-lang="ts"');
      expect(block).toContain('aria-selected="true"');
      for (const language of LANGUAGES.filter((l) => l.key !== 'ts')) {
        expect(block, `${slug}/${language.key} must not render its panel in initial SSR`).not.toContain(`id="${slug}-panel-${language.key}"`);
      }

      const visible = extractVisibleText(block).join('\n');
      for (const marker of contract.tsMarkers) expect(visible, `${slug} TS marker`).toContain(marker);
      expect(visible, `${slug} must not render a placeholder before activation`).not.toMatch(/coming soon/i);
    }
  });

  test('source captions are language-neutral instead of labeling the active example as a TypeScript file', async () => {
    const html = await fetchPage();
    const visible = extractVisibleText(html).join('\n');
    expect(visible, 'polyglot examples must not carry a TypeScript-only filename caption').not.toContain('customer.entity.ts');
    expect(visible.match(/customer entity/g)?.length ?? 0, 'hero and zero-gen keep a language-neutral entity caption').toBeGreaterThanOrEqual(2);
  });

  test('every real non-TypeScript conversion is present in its artifact with semantic markers', () => {
    for (const [slug, contract] of Object.entries(EXAMPLES)) {
      const source = readFileSync(contract.artifact, 'utf8');
      for (const [language, markers] of Object.entries(contract.real)) {
        for (const marker of markers) {
          expect(source, `${slug}/${language} artifact marker ${marker}`).toContain(marker);
        }
      }
    }
  });

  test('Python entity examples are decorated classes, never the manual EntityDecl inventory exposed as DX', () => {
    for (const slug of ['hero-entity', 'zero-gen', 'openapi-source', 'iana-write-once', 'behaviors']) {
      const source = readFileSync(EXAMPLES[slug].artifact, 'utf8');
      expect(source, `${slug} must use the decorated-class Python authoring surface`).toContain('@entity');
      expect(source, `${slug} must not regress to hand-written EntityDecl inventory DX`).not.toContain('CUSTOMER_DECL = EntityDecl(');
    }
  });

  test('the coming-soon copy is explicit, branded and localized in all six page languages', () => {
    const component = readFileSync('src/components/svelte/PolyglotCodeTabs.svelte', 'utf8');
    expect(component).toContain('Coming soon');
    for (const fragment of [
      'Primebrick for',
      'Primebrick per',
      'Primebrick für',
      'Primebrick para',
      'Primebrick pour',
    ]) {
      expect(component, `missing localized coming-soon explanatory copy fragment ${fragment}`).toContain(fragment);
    }
    expect(component).not.toMatch(/COOMING/i);
  });
});

describe('polyglot code tabs — provenance registry', () => {
  test('every real panel is backed by explicit local or vendor provenance; every missing panel is declared coming soon', () => {
    const registryPath = 'specs/fixtures/polyglot-example-provenance.json';
    expect(existsSync(registryPath), 'provenance registry must exist').toBe(true);
    const registry = JSON.parse(readFileSync(registryPath, 'utf8')) as Record<string, {
      meaning_key: string;
      artifact: string;
      languages: Record<string, {
        status: 'real' | 'coming_soon';
        meaning_key?: string;
        symbols?: string[];
        local_refs?: Array<{ repo: string; path: string; line: number; contains: string }>;
        external_refs?: Array<{ kind: string; label: string; url?: string; note?: string }>;
      }>;
    }>;

    for (const [slug, contract] of Object.entries(EXAMPLES)) {
      const entry = registry[slug];
      expect(entry, `${slug} registry entry`).toBeTruthy();
      expect(entry.artifact).toBe(contract.artifact);
      expect(Object.keys(entry.languages).sort()).toEqual(['cs', 'go', 'py', 'rs', 'ts']);

      for (const language of LANGUAGES) {
        const languageEntry = entry.languages[language.key];
        expect(languageEntry, `${slug}/${language.key} registry language`).toBeTruthy();
        const expectedReal = Boolean(contract.real[language.key]) || language.key === 'ts';
        expect(languageEntry.status, `${slug}/${language.key} status`).toBe(expectedReal ? 'real' : 'coming_soon');

        if (languageEntry.status === 'coming_soon') {
          expect(languageEntry.symbols ?? [], `${slug}/${language.key} placeholder must not declare code symbols`).toEqual([]);
          continue;
        }

        expect(languageEntry.meaning_key).toBe(entry.meaning_key);
        expect((languageEntry.symbols ?? []).length, `${slug}/${language.key} must declare semantic symbols`).toBeGreaterThan(0);
        const refs = [...(languageEntry.local_refs ?? []), ...(languageEntry.external_refs ?? [])];
        expect(refs.length, `${slug}/${language.key} must carry provenance`).toBeGreaterThan(0);
        for (const symbol of languageEntry.symbols ?? []) {
          expect(symbol, `${slug}/${language.key} must never use planned/future symbols`).not.toMatch(/coming soon|not implemented|roadmap/i);
        }
        for (const ref of languageEntry.local_refs ?? []) {
          const absolute = resolve('..', ref.repo, ref.path);
          expect(existsSync(absolute), `${slug}/${language.key} missing local evidence ${ref.repo}/${ref.path}`).toBe(true);
          const lines = readFileSync(absolute, 'utf8').split(/\r?\n/);
          expect(lines.length, `${ref.repo}/${ref.path}:${ref.line} outside file`).toBeGreaterThanOrEqual(ref.line);
          const window = lines.slice(Math.max(0, ref.line - 4), Math.min(lines.length, ref.line + 4)).join('\n');
          expect(window, `${ref.repo}/${ref.path}:${ref.line} must contain ${ref.contains}`).toContain(ref.contains);
        }
      }
    }
  });
});
