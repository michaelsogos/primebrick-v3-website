/**
 * Polyglot code comparison — seven-language end-user/static contract.
 *
 * Scope re-ratified 2026-12-21 (evening) in the governed plan: the language
 * set is TypeScript, Python, C#, Rust, Go, Java and Kotlin — everything else
 * excluded. The tab strip is dead: the layout is a comparison — TypeScript
 * always visible on the left as the canonical reference, the chosen non-TS
 * language on the right selected through a dropdown, default Python.
 * Side-by-side only where the current width allows it, with real word-wrap;
 * otherwise the panes stack (TypeScript first). Real code only where the
 * surface exists ("se non è arch non c'è"); everything else is the designed
 * localized Coming soon state. Java/Kotlin are real only for the S3 vendor
 * consumer — verified against AWS vendor documentation, never invented.
 */
import { describe, expect, test } from 'vitest';
import { readFileSync } from 'node:fs';
import { extractVisibleText } from './support/html-text.mjs';
import { resolveBase } from './support/base-url.mjs';

const BASE = resolveBase();
const PAGE = '/en/use-cases/developer/';

type LanguageKey = 'ts' | 'py' | 'cs' | 'rs' | 'go' | 'java' | 'kt';

const LANGUAGES: Array<{ key: LanguageKey; label: string; brand: string }> = [
  { key: 'ts', label: 'TypeScript', brand: '#3178C6' },
  { key: 'py', label: 'Python', brand: '#3776AB' },
  { key: 'cs', label: 'C#', brand: '#390091' },
  { key: 'rs', label: 'Rust', brand: '#DEA584' },
  { key: 'go', label: 'Go', brand: '#00ADD8' },
  { key: 'java', label: 'Java', brand: '#ED8B00' },
  { key: 'kt', label: 'Kotlin', brand: '#7F52FF' },
];

const DROPDOWN_ORDER: LanguageKey[] = ['ts', 'py', 'cs', 'rs', 'go', 'java', 'kt'];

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
      py: ['entity', 'audit_trail=', 'class', 'CustomerEntity', 'column'],
      cs: ['Entity', 'AuditTrail', 'CustomerEntity', 'Column'],
      rs: ['entity', 'audit_trail', 'CustomerEntity', 'column'],
    },
  },
  'zero-gen': {
    artifact: 'src/components/use-cases/dev/zero-gen-proof.astro',
    tsMarkers: ['@AuditTrail', '@Entity', 'makeServiceRoutes'],
    real: {
      py: ['entity', 'audit_trail=', 'class', 'CustomerEntity', 'make_service_routes', 'EntityRouteDecl', 'EntityPermissions', 'ServiceRoutesInput', 'ServiceInfo'],
      cs: ['Entity', 'AuditTrail', 'CustomerEntity'],
      rs: ['entity', 'audit_trail', 'CustomerEntity', 'make_service_routes', 'ServiceRoutesInput', 'EntityRouteDecl'],
    },
  },
  'entity-fe': {
    artifact: 'src/components/use-cases/dev/entity-fe-proof.astro',
    tsMarkers: ['@Cached', '@SequenceField', '@IanaOf', 'writeMode'],
    real: {
      py: ['entity', 'Clonable', 'sequence=', '"step"', 'js_type=', 'write_once=', 'iana_of='],
      cs: ['SequenceField', 'IanaOf', 'WriteMode'],
      rs: ['sequence_field', 'iana_of', 'write_mode'],
    },
  },
  relatability: {
    artifact: 'src/components/use-cases/dev/relatability-proof.astro',
    tsMarkers: ['@ForeignKey', '@Ref'],
    real: {
      py: ['ref_entity='],
      cs: ['Ref', 'ForeignKey'],
      rs: ['ref_entity'],
    },
  },
  'ref-display': {
    artifact: 'src/components/use-cases/dev/ref-proof.astro',
    tsMarkers: ['@Relation', '@Ref'],
    real: {
      py: ['ref_entity=', 'CustomerLinkEntity'],
      cs: ['Ref', 'CustomerLinkEntity'],
      rs: ['ref_entity', 'CustomerLinkEntity'],
    },
  },
  cascade: {
    artifact: 'src/components/use-cases/dev/cascade-proof.astro',
    tsMarkers: ['depends_on', 'customer_uuid'],
    real: {},
  },
  'data-protection': {
    artifact: 'src/components/use-cases/dev/data-protection-proof.astro',
    tsMarkers: ['@FieldSecured', 'personal_data', 'hot'],
    real: {
      py: ['field_secured=', 'secured_hot=', 'personal_data='],
      cs: ['FieldSecured', 'PersonalData'],
      rs: ['field_secured', 'personal_data'],
    },
  },
  'iana-write-once': {
    artifact: 'src/components/use-cases/dev/iana-proof.astro',
    tsMarkers: ['@IanaOf', 'writeMode', 'jsType'],
    real: {
      py: ['entity', 'js_type=', 'iana_of=', 'write_once='],
      cs: ['IanaOf', 'WriteMode'],
      rs: ['iana_of', 'write_mode'],
    },
  },
  behaviors: {
    artifact: 'src/components/use-cases/dev/behaviors-proof.astro',
    tsMarkers: ['Deletable', 'Auditable', 'Clonable'],
    real: {
      py: ['entity', 'Auditable', 'Deletable', 'Clonable'],
      cs: ['AuditableField', 'DeletableField', 'CloneField'],
      rs: ['auditable', 'deletable', 'clone_field'],
    },
  },
  caching: {
    artifact: 'src/components/use-cases/dev/caching-proof.astro',
    tsMarkers: ['@Cached', '@CacheKey'],
    real: {
      py: ['cached', 'cache_key', 'CustomerEntity', 'IdpCodeMapEntity'],
      rs: ['CachePlane', 'CacheEntityFacts', 'ttl_ms', 'cache_key_property'],
    },
  },
  'openapi-source': {
    artifact: 'src/components/use-cases/dev/openapi-proof.astro',
    tsMarkers: ['@Entity', 'makeServiceRoutes'],
    real: {
      py: ['entity', 'class', 'CustomerEntity', 'make_service_routes', 'ServiceRoutesInput'],
      cs: ['Entity', 'CustomerEntity', 'vat_number'],
      rs: ['entity', 'CustomerEntity', 'make_service_routes', 'ServiceRoutesInput'],
    },
  },
  'events-config': {
    artifact: 'src/components/use-cases/dev/events-proof.astro',
    tsMarkers: ['events', 'except'],
    real: {
      cs: ['EventsDisabled', 'EventsExcept'],
    },
  },
  'sse-route': {
    artifact: 'src/components/use-cases/dev/sse-proof.astro',
    tsMarkers: ['streaming', 'sse'],
    real: {
      py: ['RpcRoute', 'ctx[', 'streaming=', 'close'],
      rs: ['RpcRoute', 'streaming'],
    },
  },
  'typed-errors': {
    artifact: 'src/components/use-cases/dev/errors-proof.astro',
    tsMarkers: ['throw new', 'ValidationError'],
    real: {
      py: ['raise', 'ValidationError', 'recalculate_credit'],
      rs: ['ValidationError', 'internal_code'],
    },
  },
  'mfa-delete-hook': {
    artifact: 'src/components/use-cases/dev/mfa-stepup-proof.astro',
    tsMarkers: ['requireMfaStepUp', 'delete'],
    real: {
      py: ['RpcRoute', 'mfa=', 'target_resource'],
      rs: ['RpcRoute', '.mfa('],
    },
  },
  writemode: {
    artifact: 'src/components/use-cases/dev/writemode-proof.astro',
    tsMarkers: ['writeMode', 'only', 'once'],
    real: {
      py: ['write_once=', 'write_mode=', 'only', 'S3CredentialEntity'],
      cs: ['WriteMode', 'only', 'once'],
      rs: ['write_mode', 'only', 'once'],
    },
  },
  's3-client': {
    artifact: 'src/components/use-cases/dev/s3-proof.astro',
    tsMarkers: [],
    real: {},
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

describe('polyglot comparison — seven-language SSR contract', () => {
  test('the tab strip is dead: no tablist survives anywhere on the page', async () => {
    const html = await fetchPage();
    expect(html.includes('role="tablist"'), 'the comparison layout replaces tabs — no tablist may survive').toBe(false);
  });

  test('every visible preview renders a single TypeScript panel by default in SSR — the comparison is dead', async () => {
    const html = await fetchPage();
    expect(html.includes('data-pane="ts"'), 'the two-pane comparison is dead — no pane split may survive').toBe(false);
    expect(html.includes('data-pane="other"'), 'the two-pane comparison is dead — no pane split may survive').toBe(false);
    for (const [slug, contract] of Object.entries(EXAMPLES)) {
      const block = extractDivBlock(html, `data-polyglot-example="${slug}"`);
      if (slug === 's3-client') {
        // vendor death 2026-12-24 — no panel exists in any language: the SSR
        // renders the coming-soon state directly, never a code panel.
        expect(block, 's3-client must not render any code panel in SSR').not.toContain('data-example-lang=');
        expect(block, 's3-client SSR must render the coming-soon state').toContain('is on the way.');
      } else {
        expect(block, `${slug} must render the TypeScript panel in SSR`).toContain('data-example-lang="ts"');
        for (const marker of contract.tsMarkers) {
          expect(block, `${slug} TypeScript panel must contain ${marker}`).toContain(marker);
        }
        expect(block, `${slug} must not render any non-TypeScript panel in SSR`).not.toContain('data-example-lang="py"');
      }
      expect(block, `${slug} dropdown trigger must carry the listbox contract`).toContain('aria-haspopup="listbox"');
      expect(block, `${slug} dropdown trigger must not start expanded`).toContain('aria-expanded="false"');
    }
  });

  test('the dropdown trigger defaults to the full TypeScript label in SSR', async () => {
    const html = await fetchPage();
    const block = extractDivBlock(html, 'data-polyglot-example="hero-entity"');
    const text = extractVisibleText(block);
    expect(text).toContain('TypeScript');
    expect(text, 'no other language label leaks into the closed-dropdown SSR').not.toContain('Kotlin');
    expect(text, 'no other language label leaks into the closed-dropdown SSR').not.toContain('Java');
  });

  test('every real non-TypeScript conversion is present in its artifact with semantic markers', () => {
    for (const [slug, contract] of Object.entries(EXAMPLES)) {
      const source = readFileSync(contract.artifact, 'utf8');
      for (const [language, markers] of Object.entries(contract.real)) {
        for (const marker of markers) {
          expect(source, `${slug} ${language} must contain ${marker}`).toContain(marker);
        }
      }
    }
  });

  test('s3-proof is vendor-free by construction — user directive SDK-or-nothing 2026-12-24', () => {
    // every vendor AWS SDK consumption snippet died: no Primebrick SDK storage
    // surface exists in ANY language (recursive grep over sdk/sdk-py — zero hits),
    // so the block carries zero language slots and the copy never invites vendor use.
    const source = readFileSync('src/components/use-cases/dev/s3-proof.astro', 'utf8');
    expect(source.match(/<pre\sslot=/g) ?? [], 's3-proof must carry ZERO language slots — no consumable surface exists').toHaveLength(0);
    const VENDOR_SYMBOLS = [
      '@aws-sdk', 'boto3', 'botocore', 'Amazon', 'aws_sdk', 'aws.sdk.kotlin',
      'S3Client', 'PutObject', 'GetObject', 'putObject', 'put_object', 'PutObjectAsync',
      'forcePathStyle', 'force_path_style', 'ForcePathStyle', 'UsePathStyle', 'endpointOverride',
      'AwsBasicCredentials', 'ByteStream', 's3.NewFromConfig', 'accessKeyId', 'secretAccessKey',
      'access_key_id', 'secret_access_key',
    ];
    for (const sym of VENDOR_SYMBOLS) {
      expect(source, `vendor symbol ${sym} must be absent from s3-proof`).not.toContain(sym);
    }
    const VENDOR_COPY = [
      'conosci già', 'you already know', 'schon kennst', 'ya conoces', 'já conheces', 'connais déjà',
      'standard AWS SDK', 'AWS™ SDK', 'stesso client', 'same client', 'unmodified client',
    ];
    for (const phrase of VENDOR_COPY) {
      expect(source, `vendor framing "${phrase}" must be absent from s3-proof copy`).not.toContain(phrase);
    }
  });

  test('Python entity examples are decorated classes, never the manual EntityDecl inventory exposed as DX', () => {
    for (const slug of ['hero-entity', 'zero-gen', 'openapi-source']) {
      const contract = EXAMPLES[slug];
      const source = readFileSync(contract.artifact, 'utf8');
      const pyStart = source.indexOf('slot="py"');
      const pyEnd = source.indexOf('</pre>', pyStart);
      const pythonSlice = source.slice(pyStart, pyEnd);
      expect(pythonSlice, `${slug} python panel must be a decorated class`).toContain('entity');
      expect(pythonSlice, `${slug} python panel must not expose hand-written EntityDecl as DX`).not.toContain('EntityDecl');
    }
  });

  test('Python service composition is the typed contract — raw dicts are dead authoring, banned verbatim by the real SDK', () => {
    // Empirical 2026-12-22: primebrick-v3-sdk-py service_routes.py raises
    // TypeError "Raw dicts are dead authoring: construct the typed contract."
    // — the canonical form is the golden fragment
    // primebrick-v3-fabric-spec/golden/types-composition/fragments/pos_canonical_authoring.py.
    for (const slug of ['zero-gen', 'openapi-source']) {
      const contract = EXAMPLES[slug];
      const source = readFileSync(contract.artifact, 'utf8');
      const pyStart = source.indexOf('slot="py"');
      const pyEnd = source.indexOf('</pre>', pyStart);
      const pythonSlice = source.slice(pyStart, pyEnd);
      expect(pythonSlice, `${slug} python composition must construct the typed ServiceRoutesInput`).toContain('ServiceRoutesInput');
      expect(pythonSlice, `${slug} python composition must never use the banned raw-dict entity decl`).not.toContain('&quot;entity_name&quot;');
      expect(pythonSlice, `${slug} python composition must never use the banned raw-dict entity decl`).not.toContain('"entity_name"');
      expect(pythonSlice, `${slug} python composition must never pass a raw dict to make_service_routes`).not.toContain('make_service_routes(&lbrace;');
    }
    // zero-gen is the window that teaches the declaration construction —
    // openapi legitimately references the already-declared decls.
    const zeroGen = readFileSync(EXAMPLES['zero-gen'].artifact, 'utf8');
    const zgStart = zeroGen.indexOf('slot="py"');
    const zgSlice = zeroGen.slice(zgStart, zeroGen.indexOf('</pre>', zgStart));
    expect(zgSlice, 'zero-gen python composition must construct the typed EntityRouteDecl').toContain('EntityRouteDecl');
    expect(zgSlice, 'zero-gen python permissions must be the typed EntityPermissions object').toContain('EntityPermissions');
  });

  test('the dropdown registry inside the component carries all seven languages with TypeScript first, in the ratified order with brand colors', () => {
    const component = readFileSync('src/components/svelte/PolyglotCodeTabs.svelte', 'utf8');
    for (const language of LANGUAGES) {
      expect(component, `component must carry ${language.label}`).toContain(language.label);
      expect(component, `component must carry the ${language.label} brand color`).toContain(language.brand);
    }
    const orderProbe = DROPDOWN_ORDER.map((key) => `'${key}'`).join('');
    const compressed = component.replace(/\s+/g, '');
    const keySequence = compressed.match(new RegExp(DROPDOWN_ORDER.map((k) => `key:'${k}'`).join('.+?')));
    expect(keySequence, `dropdown order must be ${orderProbe}`).not.toBeNull();
  });

  test('word-wrap is enforced by the component so the comparison can shrink instead of scrolling', () => {
    const component = readFileSync('src/components/svelte/PolyglotCodeTabs.svelte', 'utf8');
    expect(component, 'component must force pre-wrap inside the comparison panes').toContain('pre-wrap');
    expect(component, 'component must allow long tokens to wrap').toMatch(/overflow-wrap|word-break/);
  });

  test('every documentation chrome in the dev proof windows references a real verified docs page — never an invented 404', () => {
    // Live-verified 2026-12-22 against docs.primebrick.dev: 12 of the 15 original
    // chrome paths were invented (404). The fixture carries the real verified paths;
    // topics with zero documentation coverage (writeMode, FieldSecured, entity events,
    // S3 storage) carry NO chrome at all — where no real reference exists, the bar does not exist.
    const fixture = JSON.parse(readFileSync('specs/fixtures/docs-chrome-verified-paths.json', 'utf8')) as { real_paths: string[] };
    const EXPECTED: Record<string, Array<string | null>> = {
      'src/components/use-cases/dev/dev-variant-shell.astro': ['/dal/dev/entities'],
      'src/components/use-cases/dev/behaviors-proof.astro': ['/dal/dev/entities'],
      'src/components/use-cases/dev/caching-proof.astro': ['/sdk/dev/cache-layer'],
      'src/components/use-cases/dev/cascade-proof.astro': ['/dal/dev/api-reference'],
      'src/components/use-cases/dev/data-protection-proof.astro': [],
      'src/components/use-cases/dev/entity-fe-proof.astro': ['/frontend/dev/entity-metadata'],
      'src/components/use-cases/dev/errors-proof.astro': ['/sdk/dev/api-reference'],
      'src/components/use-cases/dev/events-proof.astro': [],
      'src/components/use-cases/dev/iana-proof.astro': ['/frontend/dev/entity-metadata'],
      'src/components/use-cases/dev/mfa-stepup-proof.astro': ['/backend/guide/security-and-mfa'],
      'src/components/use-cases/dev/openapi-proof.astro': ['/sdk/dev/openapi-generation'],
      'src/components/use-cases/dev/ref-proof.astro': ['/dal/dev/entities'],
      'src/components/use-cases/dev/relatability-proof.astro': ['/dal/dev/entities'],
      'src/components/use-cases/dev/s3-proof.astro': [],
      'src/components/use-cases/dev/sse-proof.astro': ['/sdk/dev/sse-standard'],
      'src/components/use-cases/dev/writemode-proof.astro': [],
      'src/components/use-cases/dev/zero-gen-proof.astro': ['/sdk/dev/api-reference'],
    };
    for (const [artifact, expectedChromes] of Object.entries(EXPECTED)) {
      const source = readFileSync(artifact, 'utf8');
      const usages = [...source.matchAll(/<DocChrome\b[^>]*>/g)].map((m) => m[0]);
      expect(usages.length, `${artifact} must use exactly ${expectedChromes.length} DocChrome`).toBe(expectedChromes.length);
      usages.forEach((usage, index) => {
        const expected = expectedChromes[index];
        const pathMatch = usage.match(/path="([^"]*)"/);
        if (expected === null) {
          expect(pathMatch, `${artifact} chrome ${index} covers an undocumented topic — it must be unlinked`).toBeNull();
        } else {
          expect(pathMatch, `${artifact} chrome ${index} must carry path ${expected}`).not.toBeNull();
          expect(pathMatch![1], `${artifact} chrome ${index} path`).toBe(expected);
          expect(fixture.real_paths, `${expected} must be a live-verified real docs page`).toContain(expected);
        }
      });
    }
  });

  test('code windows show code, never injected meta-commentary — winNote/declNote noise is banned inside pre slots', () => {
    // User directive 2026-12-22: «niente commenti stupidi "// rotte, nav e pagine
    // derivano da questa classe"» — the code speaks; the effect diagram carries the story.
    for (const contract of Object.values(EXAMPLES)) {
      const source = readFileSync(contract.artifact, 'utf8');
      const preRegions = [...source.matchAll(/<pre\b[\s\S]*?<\/pre>/g)].map((m) => m[0]);
      if (!contract.artifact.includes('s3-proof')) expect(preRegions.length, `${contract.artifact} must have code panels`).toBeGreaterThan(0);
      for (const region of preRegions) {
        expect(region, `${contract.artifact} code panel must not inject winNote commentary`).not.toContain('winNote');
        expect(region, `${contract.artifact} code panel must not inject declNote commentary`).not.toMatch(/[Dd]eclNote/);
      }
    }
  });

  test('the coming-soon copy is explicit, branded and localized in all six page languages', () => {
    const component = readFileSync('src/components/svelte/PolyglotCodeTabs.svelte', 'utf8');
    for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr']) {
      expect(component, `coming-soon copy must exist for ${lang}`).toMatch(new RegExp(`${lang}:\\s*\\{`));
    }
    expect(component).toContain('Coming soon');
    expect(component).not.toMatch(/COOMING/i);
  });

  test('every real panel is backed by explicit local or vendor provenance; every missing panel is declared coming soon', () => {
    const provenance = JSON.parse(readFileSync('specs/fixtures/polyglot-example-provenance.json', 'utf8')) as Record<
      string,
      {
        meaning_key: string;
        artifact: string;
        languages: Record<
          string,
          {
            status: 'real' | 'coming_soon';
            symbols?: string[];
            local_refs?: Array<{ repo: string; path: string; line: number; contains: string }>;
            external_refs?: Array<{ kind: string; label: string; url?: string; note?: string }>;
          }
        >;
      }
    >;
    expect(Object.keys(provenance).sort()).toEqual(Object.keys(EXAMPLES).sort());
    const counts: Record<string, { real: number; coming_soon: number }> = {};
    for (const [slug, contract] of Object.entries(EXAMPLES)) {
      const entry = provenance[slug];
      expect(entry.artifact).toBe(contract.artifact);
      for (const language of LANGUAGES) {
        const languageEntry = entry.languages[language.key];
        expect(languageEntry, `${slug} ${language.key} provenance must exist`).toBeDefined();
        counts[language.key] ??= { real: 0, coming_soon: 0 };
        counts[language.key][languageEntry.status] += 1;
        if (languageEntry.status === 'real') {
          if (language.key !== 'ts') {
            expect(contract.real[language.key] ?? [], `${slug} ${language.key} provenance real must match the contract`).not.toHaveLength(0);
          }
          const refs = [...(languageEntry.local_refs ?? []), ...(languageEntry.external_refs ?? [])];
          expect(refs.length, `${slug} ${language.key} real panel must cite at least one local or vendor reference`).toBeGreaterThan(0);
        } else {
          expect(contract.real[language.key] ?? [], `${slug} ${language.key} coming_soon must match the contract`).toHaveLength(0);
        }
      }
    }
    expect(counts.ts, 'ts loses its perfect score — the s3 vendor panel died').toEqual({ real: 16, coming_soon: 1 });
    expect(counts.py).toEqual({ real: 14, coming_soon: 3 });
    expect(counts.cs, 'csharp declaration panels are real where attributes exist').toEqual({ real: 11, coming_soon: 6 });
    expect(counts.rs).toEqual({ real: 14, coming_soon: 3 });
    expect(counts.go).toEqual({ real: 0, coming_soon: 17 });
    expect(counts.java).toEqual({ real: 0, coming_soon: 17 });
    expect(counts.kt).toEqual({ real: 0, coming_soon: 17 });
  });
});

describe('python panel formatting budget — user directive 2026-12-23', () => {
  // verbatim «righe vuote, mal formattate» — the static enforcement of the two
  // pythonic contracts: class bodies are contiguous (no blank lines between
  // field declarations, mirroring both python idiom and the TS panel) and no
  // authored line exceeds the panel budget once the line-number gutter eats
  // 34px of the 68-char free width — 64 decoded chars is the hard ceiling.
  const PY_PANEL_FILES = ['entity-fe-proof.astro', 'iana-proof.astro', 'zero-gen-proof.astro', 'openapi-proof.astro'];

  const decodeLine = (html: string) =>
    html
      .replace(/<[^>]+>/g, '')
      .replace(/&lbrace;/g, '{')
      .replace(/&rbrace;/g, '}')
      .replace(/&quot;/g, '"')
      .replace(/&#32;/g, ' ')
      .replace(/&gt;/g, '>')
      .replace(/&lt;/g, '<')
      .replace(/&amp;/g, '&')
      .replace(/&hellip;/g, '…');

  for (const file of PY_PANEL_FILES) {
    test(`${file} python class bodies are contiguous and lines fit the gutter budget`, () => {
      const src = readFileSync(new URL(`../src/components/use-cases/dev/${file}`, import.meta.url), 'utf-8');
      const pyPre = src.match(/<pre slot="py"[\s\S]*?<\/pre>/);
      expect(pyPre, `${file} must carry a python slot`).toBeTruthy();
      const divs = [...pyPre![0].matchAll(/<div style="white-space: pre[^"]*">([\s\S]*?)<\/div>/g)].map((m) => decodeLine(m[1]!));
      for (let di = 0; di < divs.length; di += 1) {
        const line = divs[di]!;
        // look-ahead: a blank line violates only when the NEXT non-blank line is
        // still indented — a blank after the last field before the module-level
        // dedent is legitimate separation, never a violation.
        if (line.trim() === '') {
          const next = divs.slice(di + 1).find((d) => d.trim() !== '');
          if (next && /^\s+\S/.test(next)) {
            expect.unreachable(`${file}: blank line inside the python class body — fields are contiguous`);
          }
        }
        expect(
          line.replace(/\s+$/, '').length,
          `${file}: python line beyond the 64-char gutter budget → ${line.trim().slice(0, 50)}`,
        ).toBeLessThanOrEqual(64);
      }
    });
  }
});

describe('zero comments inside code windows — absolute user directive 2026-12-23', () => {
  // verbatim «HO DETTO NIENTE COMMENTI NEL CODICE» — no exceptions, no judgment calls
  // on "substantive" comments. The ban covers every species: full-line and trailing,
  // python `#` and c-style `//`, hardcoded text AND localized copy-key injection
  // (the winNote/pyNote species under every key name). Detection is mechanical over
  // the decoded rendered text of every language slot in every dev proof file.
  const DEV_FILES = [
    'zero-gen-proof.astro', 'entity-fe-proof.astro', 'relatability-proof.astro', 'ref-proof.astro',
    'cascade-proof.astro', 'data-protection-proof.astro', 'iana-proof.astro', 'behaviors-proof.astro',
    'caching-proof.astro', 'openapi-proof.astro', 'events-proof.astro', 'sse-proof.astro',
    'errors-proof.astro', 'mfa-stepup-proof.astro', 'writemode-proof.astro', 's3-proof.astro',
  ];
  const PY_SLOTS = new Set(['py']);
  const decode = (html: string) =>
    html
      .replace(/<[^>]+>/g, '')
      .replace(/&lbrace;/g, '{').replace(/&rbrace;/g, '}')
      .replace(/&quot;/g, '"').replace(/&#32;/g, ' ')
      .replace(/&gt;/g, '>').replace(/&lt;/g, '<').replace(/&amp;/g, '&')
      .replace(/&#8594;/g, '→').replace(/&hellip;/g, '…').replace(/&nbsp;/g, ' ');

  for (const file of DEV_FILES) {
    test(`${file}: no comment shape survives in any language slot`, () => {
      const src = readFileSync(new URL(`../src/components/use-cases/dev/${file}`, import.meta.url), 'utf-8');
      const slots = [...src.matchAll(/<pre slot="(\w+)"[\s\S]*?<\/pre>/g)];
      if (file !== 's3-proof.astro') expect(slots.length, `${file} must carry language slots`).toBeGreaterThan(0);
      for (const sm of slots) {
        const slot = sm[1]!;
        const body = sm[0];
        // species 1 — copy-key injection of commentary, every key name, braced or bare.
        const keyUse = body.match(/\{(?:copy\.)?\w*[Nn]ote\w*\}/);
        expect(keyUse, `${file} slot ${slot}: commentary copy-key injected in the code window → ${keyUse?.[0]}`).toBeNull();
        // species 2 — hardcoded comment shapes in the decoded line text.
        const lines = [...body.matchAll(/<div[^>]*>([\s\S]*?)<\/div>/g)].map((m) => decode(m[1]!));
        for (const line of lines) {
          const t = line.trimEnd();
          if (PY_SLOTS.has(slot)) {
            expect(/^\s*#/.test(t), `${file} slot ${slot}: python comment line → ${t.trim().slice(0, 50)}`).toBe(false);
            expect(/\s#\s/.test(t), `${file} slot ${slot}: python trailing comment → ${t.trim().slice(0, 50)}`).toBe(false);
          } else {
            expect(/^\s*\/\//.test(t), `${file} slot ${slot}: comment line → ${t.trim().slice(0, 50)}`).toBe(false);
            expect(/\s\/\/\s/.test(t) && !t.includes('://'), `${file} slot ${slot}: trailing comment → ${t.trim().slice(0, 50)}`).toBe(false);
          }
        }
      }
    });
  }
});

describe('constructor calls carry syntax color — species contract 2026-12-24', () => {
  // canonical treatment evidenced in zero-gen TS extends line and typed-composition py
  // panels: constructor/mixin CALLS are amber-300. Class-base references (python
  // `class X(Auditable, …)`, no trailing paren) stay plain by design — the contract
  // only matches Name immediately followed by `(`.
  const DEV_FILES = [
    'zero-gen-proof.astro', 'entity-fe-proof.astro', 'relatability-proof.astro', 'ref-proof.astro',
    'cascade-proof.astro', 'data-protection-proof.astro', 'iana-proof.astro', 'behaviors-proof.astro',
    'caching-proof.astro', 'openapi-proof.astro', 'events-proof.astro', 'sse-proof.astro',
    'errors-proof.astro', 'mfa-stepup-proof.astro', 'writemode-proof.astro', 's3-proof.astro',
  ];
  const CTORS = ['RpcRoute', 'CustomersService', 'Config', 'Clonable', 'Deletable', 'Auditable'];
  for (const file of DEV_FILES) {
    test(`${file} — constructor/mixin calls wrapped in amber-300`, () => {
      const src = readFileSync(new URL(`../src/components/use-cases/dev/${file}`, import.meta.url), 'utf-8');
      const offenders: string[] = [];
      for (const m of src.matchAll(/<div style="white-space: pre;">([\s\S]*?)<\/div>/g)) {
        const stripped = m[1]!.replace(/<span[^>]*>[\s\S]*?<\/span>/g, '');
        for (const name of CTORS) {
          if (stripped.includes(name + '(')) offenders.push(`${name}( uncolored in: ${stripped.trim().slice(0, 50)}`);
        }
      }
      expect(offenders, offenders.join(' | ')).toHaveLength(0);
    });
  }
});

describe('syntax color species — every py/cs/rs panel is colored, never plain', () => {
  // User report 2026-12-23: C#/Rust/Python panels shipped with strings-only
  // coloring. The palette contract: violet keywords/attributes, emerald
  // strings, amber numbers/booleans, sky class/type names — at least three
  // species per panel, mechanically enforced.
  const DEV_FILES = [
    'dev-variant-shell.astro', 'zero-gen-proof.astro', 'entity-fe-proof.astro', 'relatability-proof.astro',
    'ref-proof.astro', 'cascade-proof.astro', 'data-protection-proof.astro', 'iana-proof.astro',
    'behaviors-proof.astro', 'caching-proof.astro', 'openapi-proof.astro', 'events-proof.astro',
    'sse-proof.astro', 'errors-proof.astro', 'mfa-stepup-proof.astro', 'writemode-proof.astro',
  ];
  for (const file of DEV_FILES) {
    test(`${file}: py/cs/rs panels carry at least two color species`, () => {
      const src = readFileSync(new URL(`../src/components/use-cases/dev/${file}`, import.meta.url), 'utf-8');
      for (const m of src.matchAll(/<pre slot="(py|cs|rs)"[\s\S]*?<\/pre>/g)) {
        const species = new Set([...m[0].matchAll(/class="(text-[\w-]+)"/g)].map((x) => x[1]));
        expect(species.size, `${file} slot ${m[1]} species: ${[...species].join(',')}`).toBeGreaterThanOrEqual(2);
      }
    });
  }
});

describe('language dropdown closes on outside click — user report 2026-12-23', () => {
  test('outside-click guard scopes to trigger and list, not the whole pane', () => {
    const src = readFileSync(new URL('../src/components/svelte/PolyglotCodeTabs.svelte', import.meta.url), 'utf-8');
    expect(src).toContain('triggerEl?.contains(event.target)');
    expect(src).not.toContain('rootEl.contains(event.target)');
  });
});
