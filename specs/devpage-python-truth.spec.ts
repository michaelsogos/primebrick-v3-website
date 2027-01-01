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

  it('ref: relation class-level honestly marked as not-yet-ported — never a silent omission', () => {
    const py = extractSlot('ref', 'py') ?? '';
    expect(py).toContain('ref_entity=');
    // authoring.py carries zero relation support — the snippet must SAY it, not hide it
    expect(py).toMatch(/relation/i);
    expect(py).toMatch(/not yet|coming soon|non ancora/i);
  });

  it('cascade: python honestly coming-soon — depends_on is absent from the library vocabulary', () => {
    const py = extractSlot('cascade', 'py') ?? '';
    expect(py).toMatch(/coming soon/i);
    expect(py).not.toContain('def ');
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

  it('events: python honestly states automatic emission + opt-out not yet ported', () => {
    const py = extractSlot('events', 'py') ?? '';
    // the emission needs zero code — the snippet teaches that truth
    expect(py).toMatch(/automatic|per construction|costruzioni?e?|nothing to write|zero code/i);
    expect(py).toMatch(/not yet|coming soon|non ancora/i);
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
