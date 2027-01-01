/**
 * devpage-python-truth — the python snippets on the developer use-case page
 * MUST tell the truth of the published python libraries (primebrick-core/dal/sdk
 * 3.0.4 on PyPI). Every assertion here cites the verified library surface;
 * a snippet that shows a fantasy API, or hides a real one behind a false
 * "coming soon", fails this spec.
 *
 * Receipts (verified 2027-01-01 against the published libraries):
 *  - dal-py authoring.py:690 — entity(table, schema, audit_trail, unique_indexes); no events/relation params
 *  - authoring.py:156-157,165 — sequence/iana_of/personal_data kwargs REAL
 *  - authoring.py:410 — Clonable exists; zero occurrences of relation/depends_on
 *  - sdk-py cache/decorators.py:19 — cached(ttl) REAL — the boilerplate carries it as the canonical living example
 *  - sdk-py rpc_router.py:53 — ValidationError(message, internal_code, extra); :187-188 — RpcRoute mfa+streaming REAL
 *  - py-boilerplate service_routes.py — canonical EntityRouteDecl: per-action permissions + EntitySpec + EntitySchemas
 *  - py-boilerplate entities.py:33-55 — @cached(300_000) + field_secured/secured_hot real usage
 */
import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const DEV_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'components', 'use-cases', 'dev');

function extractSlot(file: string, slot: 'ts' | 'py'): string | null {
  const content = readFileSync(join(DEV_DIR, `${file}-proof.astro`), 'utf-8');
  const marker = `<pre slot="${slot}"`;
  const start = content.indexOf(marker);
  if (start === -1) return null;
  const openEnd = content.indexOf('>', start) + 1;
  const end = content.indexOf('</pre>', openEnd);
  const inner = content.slice(openEnd, end);
  // strip html tags, decode the entities the snippets use, one line per div
  const lines: string[] = [];
  for (const div of inner.matchAll(/<div[^>]*>([\s\S]*?)<\/div>/g)) {
    const txt = div[1]
      .replace(/<[^>]+>/g, '')
      .replace(/&lbrace;/g, '{').replace(/&rbrace;/g, '}')
      .replace(/&hellip;/g, '…').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    lines.push(txt);
  }
  return lines.join('\n');
}

describe('devpage python snippets — library truth', () => {
  it('every proof file exists', () => {
    const files = readdirSync(DEV_DIR).filter((f) => f.endsWith('-proof.astro'));
    expect(files.length).toBeGreaterThanOrEqual(16);
  });

  it('zero-gen: python route decl carries the canonical per-action permissions + spec/schemas', () => {
    const py = extractSlot('zero-gen', 'py') ?? '';
    // the boilerplate canonical composition — never a two-action fiction
    expect(py).toContain('restore=write_perms');
    expect(py).toContain('audit=write_perms');
    expect(py).toContain('EntitySpec(');
    expect(py).toContain('EntitySchemas(');
  });

  it('entity-fe: python entity carries @cached — the surface EXISTS (sdk-py cache/decorators.py:19)', () => {
    const py = extractSlot('entity-fe', 'py') ?? '';
    expect(py).toContain('@cached(300_000)');
    expect(py).toContain('schema=');
  });

  it('relatability: ref_entity real vocabulary present', () => {
    const py = extractSlot('relatability', 'py') ?? '';
    expect(py).toContain('ref_entity=');
  });

  it('ref: python shows the real ref_entity vocabulary — pure code, zero commentary', () => {
    const py = extractSlot('ref', 'py') ?? '';
    expect(py).toContain('ref_entity=');
    // the class-level relation declaration is absent from the python authoring —
    // the honest form is its absence from the code, never a comment confessing it
    // (user verbatim 2026-12-23: «HO DETTO NIENTE COMMENTI NEL CODICE»)
    expect(py).not.toMatch(/^\s*#/m);
  });

  it('cascade/events: no python slot, or real code only — absence IS the honest form', () => {
    // depends_on is absent from the python library vocabulary and event emission
    // needs zero per-entity code: the honest slot is no slot at all (or real code
    // once the authoring port lands). A comment-only slot is doubly illegal:
    // it violates the zero-comments directive and renders a single color species.
    for (const file of ['cascade', 'events'] as const) {
      const py = extractSlot(file, 'py');
      if (py !== null) {
        expect(py.trim().length, `${file}: a present python slot must carry real code`).toBeGreaterThan(0);
        expect(py, `${file}: comments are banned in code windows`).not.toMatch(/^\s*#/m);
        expect(py, `${file}: no fantasy coming-soon prose in the code window`).not.toMatch(/coming soon/i);
      }
    }
  });

  it('zero commentary in every python slot — the 2026-12-23 law holds on the python surface', () => {
    const files = readdirSync(DEV_DIR).filter((f) => f.endsWith('-proof.astro'));
    for (const f of files) {
      const py = extractSlot(f.replace('-proof.astro', ''), 'py');
      if (py === null) continue;
      expect(py, `${f}: python full-line comment`).not.toMatch(/^\s*#/m);
      expect(py, `${f}: python trailing comment`).not.toMatch(/\s#\s/);
    }
  });

  it('data-protection: personal_data is REAL (authoring.py:165) — field_secured pair present', () => {
    const py = extractSlot('data-protection', 'py') ?? '';
    expect(py).toContain('field_secured=True');
    expect(py).toContain('personal_data=True');
  });

  it('caching: python slot shows the REAL @cached — never a false coming-soon', () => {
    const py = extractSlot('caching', 'py') ?? '';
    expect(py).toContain('@cached(300_000)');
    expect(py).toContain('@cache_key(');
    expect(py).not.toMatch(/coming soon/i);
  });

  it('openapi/sse/errors: regression guards on already-truthful snippets', () => {
    expect(extractSlot('openapi', 'py') ?? '').toContain('make_service_routes(');
    expect(extractSlot('sse', 'py') ?? '').toContain('streaming="sse"');
    expect(extractSlot('errors', 'py') ?? '').toContain('ValidationError(');
  });

  it('writemode: python carries BOTH modes — write-never-read is the interesting half', () => {
    const py = extractSlot('writemode', 'py') ?? '';
    expect(py).toContain('write_mode="only"');
    expect(py).toMatch(/write_mode="once"|write_once=True/);
  });

  it('mfa-stepup: mfa dict real but entity-standard surface honestly bounded', () => {
    const py = extractSlot('mfa-stepup', 'py') ?? '';
    expect(py).toContain('mfa=');
  });
});
