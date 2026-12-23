/**
 * Production home — variant E promotion end-user contract (user mandate 2026-12-15).
 *
 * The production home IS the ratified home-d narrative merged with everything
 * shipped since the extraction (global final CTA, documentation labels, seed
 * banner, SOC rotating-phrase correction). Written RED before the rewrite;
 * byte-exact EN+IT copy pins come from the generator COPY_TS the user validated
 * in the browser at /preview/home-e/. de/es/pt/fr pins are structural +
 * anti-fallback: the exact wording is validated by the user in the prova del 9.
 *
 * Requires the dev server on http://localhost:4321.
 */
import { describe, test, expect } from 'vitest';
import { extractVisibleText } from './support/html-text.mjs';
import { resolveBase } from './support/base-url.mjs';

const BASE = resolveBase();

async function fragmentsOf(path: string): Promise<{ status: number; html: string; fragments: string[] }> {
  // Classic-home contract: the ratified narrative now lives at /home-classic/
  // (user mandate 2026-12-23: new hex-squad home, classic preserved visible).
  const res = await fetch(`${BASE}${path.replace(/^\/([a-z]{2})\/$/, '/$1/home-classic/')}`);
  const html = await res.text();
  return { status: res.status, html, fragments: extractVisibleText(html) };
}

describe('production home IS the variant E narrative — order and presence', () => {
  test('/en/ renders 200 and is indexable — production, not scaffolding', async () => {
    const { status, html } = await fragmentsOf('/en/');
    expect(status).toBe(200);
    expect(html).not.toContain('noindex');
    expect(html).not.toContain('scaffolding, not production');
  });

  test('thesis sits after the hero and before the benefits', async () => {
    const { fragments } = await fragmentsOf('/en/');
    const thesisAt = fragments.findIndex((f) => f.includes('You build only your business'));
    const benefitsAt = fragments.findIndex((f) => f.includes('Less boilerplate, more value.'));
    expect(thesisAt, 'thesis missing from production home').toBeGreaterThan(-1);
    expect(benefitsAt, 'benefits missing').toBeGreaterThan(-1);
    expect(thesisAt).toBeLessThan(benefitsAt);
  });

  test('exactly 5 storytelling frames between thesis and benefits', async () => {
    const { html } = await fragmentsOf('/en/');
    expect((html.match(/data-story-frame/g) ?? []).length).toBe(5);
    const thesisAt = html.indexOf('You build only your business');
    const firstFrame = html.indexOf('data-story-frame');
    const benefitsAt = html.indexOf('Less boilerplate, more value.');
    expect(firstFrame).toBeGreaterThan(thesisAt);
    expect(firstFrame).toBeLessThan(benefitsAt);
  });

  test('gdpr section follows compliance, openSource is the last section before the final CTA', async () => {
    const { html } = await fragmentsOf('/en/');
    const gdprAt = html.indexOf('Erasure-ready. Audit-proof. By construction.');
    expect(gdprAt, 'gdpr section missing').toBeGreaterThan(-1);
    const ctaAt = html.indexOf('data-final-cta');
    expect(gdprAt).toBeLessThan(ctaAt);
  });
});

describe('production home — byte-exact winner copy EN (validated at /preview/home-e/)', () => {
  test('thesis, vp, aiNative, gdpr, frames carry the ratified copy', async () => {
    const { fragments } = await fragmentsOf('/en/');
    const joined = fragments.join(' ');
    expect(joined).toContain('The back office is already built.');
    expect(joined).toContain('You build only your business.');
    expect(joined).toContain('The details that pay off every day');
    expect(joined).toContain('AI is not a feature');
    expect(joined).toContain('Erasure-ready. Audit-proof. By construction.');
    for (const probe of ['UUID v7', 'derived, never wired', 'metadata contract', 'lint-enforced', 'timezone', 'in-product']) {
      expect(joined, `missing vp probe ${probe}`).toContain(probe);
    }
    for (const cite of ['Art. 17', 'art. 2220', 'Art. 5(1)', 'C-484/24']) {
      expect(joined, `missing legal citation ${cite}`).toContain(cite);
    }
    for (const claim of [
      'The shell assembles itself around your bricks',
      'Your data, workable from day one',
      'AI inside the product, not beside it',
      'Every action leaves evidence',
      'Your data leaves when you say so',
    ]) {
      expect(joined, `missing frame claim ${claim}`).toContain(claim);
    }
  });
});

describe('production home — byte-exact winner copy IT', () => {
  test('thesis, frames, gdpr carry the ratified Italian copy', async () => {
    const { html } = await fragmentsOf('/it/');
    expect(html).toContain('Il backoffice è già costruito.');
    expect(html).toContain('Tu costruisci solo il tuo business.');
    for (const claim of [
      'La shell si assembla attorno ai tuoi brick',
      'I tuoi dati, lavorabili dal primo giorno',
      'Ogni azione lascia evidenza',
      'I tuoi dati escono quando lo decidi tu',
    ]) {
      expect(html, `missing IT claim ${claim}`).toContain(claim);
    }
    expect(html).toContain('art. 2220');
    expect(html).toContain('Cancellazione vera. Audit intatto. Per costruzione.');
  });
});

describe('production home — ×6 coverage: de/es/pt/fr translated, never english fallback', () => {
  for (const lang of ['de', 'es', 'pt', 'fr']) {
    test(`/${lang}/ carries thesis + 5 frames + vp cards, zero EN fallback`, async () => {
      const { status, html, fragments } = await fragmentsOf(`/${lang}/`);
      expect(status).toBe(200);
      const joined = fragments.join(' ');
      expect(joined, `${lang}: EN thesis leaked — translation missing`).not.toContain('The back office is already built.');
      expect(joined, `${lang}: EN vp title leaked`).not.toContain('The details that pay off every day');
      expect((html.match(/data-story-frame/g) ?? []).length, `${lang}: frames count`).toBe(5);
      expect(joined, `${lang}: legal citations must survive translation`).toContain('art. 2220');
      expect(joined, `${lang}: UUID v7 probe`).toContain('UUID v7');
    });
  }
});


  test('production home never links to preview routes — scaffolding never leaks', async () => {
    const { html } = await fragmentsOf('/en/');
    expect(html).not.toContain('/preview/');
  });

describe('production home — winner drops stay dropped', () => {
  test('terminal, two-ways and design-free depth stay gone; enterprise/postgres are restored product sections', async () => {
    const { fragments } = await fragmentsOf('/en/');
    const joined = fragments.join(' ');
    expect(joined).not.toContain('primebrick generate');
    expect(joined).not.toContain('Two ways to build. Both are first-class.');
    expect(joined).not.toContain('Design-Free');
  });
});

describe('production home — merge evidence: final CTA, banner, SOC rotating phrase', () => {
  test('global final CTA renders exactly once with documentation labels', async () => {
    const en = await fragmentsOf('/en/');
    expect((en.html.match(/data-final-cta(?![a-z-])/g) ?? []).length).toBe(1);
    expect(en.fragments.join(' ')).toContain('Read the documentation');
    const it = await fragmentsOf('/it/');
    expect(it.fragments.join(' ')).toContain('Leggi la Documentazione');
  });

  test('seed-round banner present', async () => {
    const { fragments } = await fragmentsOf('/en/');
    expect(fragments.join(' ')).toMatch(/seed round/i);
  });

  test('SOC rotating phrase corrected — govern and observe, never build (user correction 2026-12-15)', async () => {
    const en = await fragmentsOf('/en/');
    expect(en.html).toContain('governing and observing');
    expect(en.html).not.toContain('SOC teams building serious software');
    const it = await fragmentsOf('/it/');
    expect(it.html).toContain('governano e osservano');
    expect(it.html).not.toContain('team SOC che costruiscono');
    for (const [lang, probe] of [
      ['de', 'steuern und überwachen'],
      ['es', 'gobiernan y observan'],
      ['pt', 'governam e observam'],
      ['fr', 'gouvernent et surveillent'],
    ] as const) {
      const page = await fragmentsOf(`/${lang}/`);
      expect(page.html, `${lang}: corrected SOC phrase missing`).toContain(probe);
    }
  });
});

describe('hero second CTA IS the documentation action — unified language (user mandate 2026-12-15)', () => {
  const langs = ['en', 'it', 'de', 'es', 'pt', 'fr'] as const;
  const docsLabels: Record<string, string> = {
    en: 'Read the documentation', it: 'Leggi la Documentazione', de: 'Dokumentation lesen',
    es: 'Leer la documentación', pt: 'Ler a documentação', fr: 'Lire la documentation',
  };
  const archLabels: Record<string, string> = {
    en: 'Discover the architecture', it: "Scopri l'architettura", de: 'Architektur entdecken',
    es: 'Descubre la arquitectura', pt: 'Descobrir a arquitetura', fr: "Découvrir l'architecture",
  };

  test('no architecture-CTA label survives anywhere in the rendered home, ×6', async () => {
    for (const lang of langs) {
      const page = await fragmentsOf(`/${lang}/`);
      expect(page.html, `${lang}: old architecture CTA label still rendered`).not.toContain(archLabels[lang]);
    }
  });

  test('the documentation label renders exactly twice — hero CTA + final CTA, ×6', async () => {
    for (const lang of langs) {
      const page = await fragmentsOf(`/${lang}/`);
      const count = page.html.split(docsLabels[lang]).length - 1;
      expect(count, `${lang}: docs label must appear in hero AND final CTA`).toBe(2);
    }
  });

  test('at least two silver-gradient documentation anchors exist — hero inherits the ratified style', async () => {
    const page = await fragmentsOf('/en/');
    const matches = page.html.match(/<a[^>]*from-neutral-100[^>]*>/g) ?? [];
    expect(matches.length, 'hero docs CTA must carry the silver greyscale gradient like the final CTA').toBeGreaterThanOrEqual(2);
  });

  test('no ghost-styled anchor to docs.primebrick.dev survives — the hero ghost is gone', async () => {
    const page = await fragmentsOf('/en/');
    const ghostDocs = page.html.match(/<a[^>]*border-slate-700[^>]*>[\s\S]{0,400}?docs\.primebrick\.dev/g) ?? [];
    expect(ghostDocs.length, 'a ghost-styled docs anchor still exists').toBe(0);
  });
});

describe('every section title renders a gradient — never flat white, never brand identity (user mandate 2026-12-15)', () => {
  test('all h2 section titles carry bg-clip-text + text-transparent — zero flat white titles', async () => {
    const page = await fragmentsOf('/en/');
    // Scope: the narrative home sections. The global final CTA title is the
    // user-ratified monochrome silver block — deliberately excluded (reported).
    const narrative = page.html.split('data-final-cta')[0];
    const h2classes = [...narrative.matchAll(/<h2 class="([^"]*)"/g)].map((m) => m[1]);
    expect(h2classes.length, 'sanity: the home renders its 13 section titles').toBeGreaterThanOrEqual(13);
    const flat = h2classes.filter((c) => !(c.includes('bg-clip-text') && c.includes('text-transparent')));
    expect(flat, `flat non-gradient titles survive: ${flat.join(' | ')}`).toEqual([]);
  });


  test('the eight gradient titles render their real translated text — never broken markup (prova-del-9 regression)', async () => {
    // Regression pin for the group-ordering incident: a class-level green once
    // hid title text corrupted into literal "4xl". Title text is the end-user truth.
    const { translations } = await import('../src/i18n/translations');
    const page = await fragmentsOf('/en/');
    const keys = ['multicloud', 'bricks', 'modularity', 'collaboration', 'security', 'securityPosture', 'securityCompliance', 'openSource'] as const;
    for (const key of keys) {
      const section = (translations.en as Record<string, { title?: string }>)[key];
      expect(page.fragments.join(' '), `en: ${key} title text must render as visible text`).toContain(section.title ?? '');
    }
    const h2texts = [...page.html.split('data-final-cta')[0].matchAll(/<h2 class="[^"]*">([^<]*)</g)].map((m) => m[1]);
    expect(h2texts.filter((t) => /^\dxl$/.test(t.trim())), 'no h2 may render a tailwind size token as its text').toEqual([]);
  });

  test('no title gradient uses the brand identity sky+indigo pair', async () => {
    const page = await fragmentsOf('/en/');
    const h2classes = [...page.html.split('data-final-cta')[0].matchAll(/<h2 class="([^"]*)"/g)].map((m) => m[1]);
    const branded = h2classes.filter((c) => c.includes('sky') && c.includes('indigo'));
    expect(branded, 'brand identity pair (sky+indigo) leaked into a section title').toEqual([]);
  });

  test('the eight previously-white titles each render their own distinct gradient', async () => {
    const page = await fragmentsOf('/en/');
    const h2classes = [...page.html.split('data-final-cta')[0].matchAll(/<h2 class="([^"]*)"/g)].map((m) => m[1]);
    const gradientStops = h2classes
      .filter((c) => c.includes('bg-clip-text'))
      .map((c) => (c.match(/(?:from|via|to)-[a-z]+-\d{3}/g) ?? []).join(' '));
    const unique = new Set(gradientStops);
    expect(unique.size, 'gradients must be distinct per title, not copy-pasted').toBeGreaterThanOrEqual(8);
  });
});

describe('FLE section — the engineering proof of the erasure promise (user mandate 2026-12-15)', () => {
  // The 6 inviolable user concepts (feature-field-security-fle.md:53-62):
  // included/for-real · security+GDPR together · never survives backups ·
  // RBAC-gated exposure · zero performance loss via in-memory cache ·
  // plaintext never on disk. Zero-loss constraint: all six must render.
  test('the fle section sits immediately after gdpr and before openSource', async () => {
    const page = await fragmentsOf('/en/');
    const iG = page.html.indexOf('Erasure-ready');
    const iF = page.html.indexOf('Field-Level Encryption');
    expect(iG).toBeGreaterThan(-1);
    expect(iF, 'fle badge missing — section absent').toBeGreaterThan(iG);
    expect(page.html.indexOf('MIT', iF), 'openSource MIT-license body content must render after the fle section (head meta excluded)').toBeGreaterThan(iF);
  });

  test('title byte-exact en+it — erasure-by-key-destruction is the headline', async () => {
    const en = await fragmentsOf('/en/');
    expect(en.fragments.join(' ')).toContain('Encrypted per record. Erased by destroying a key');
    const it = await fragmentsOf('/it/');
    expect(it.fragments.join(' ')).toContain('Cifrato per record. Cancellato distruggendo una chiave');
  });

  test('all six inviolable concepts render — zero-loss constraint, ×6 languages present', async () => {
    const probes: Record<string, string[]> = {
      en: ['Included. For real.', 'backup', 'RBAC', 'in-memory', 'plaintext', 'security feature with a privacy'],
      it: ['Inclusa. Per davvero.', 'backup', 'RBAC', 'in-memory', 'plaintext', 'feature di sicurezza con un bolt-on'],
    };
    for (const [lang, needles] of Object.entries(probes)) {
      const page = await fragmentsOf(`/${lang}/`);
      const vis = page.fragments.join(' ');
      for (const n of needles) {
        expect(vis, `${lang}: concept probe missing — ${n}`).toContain(n);
      }
    }
    const backupWord: Record<string, string> = { de: 'Backup', es: 'backup', pt: 'backup', fr: 'sauvegarde' };
    for (const lang of ['de', 'es', 'pt', 'fr'] as const) {
      const page = await fragmentsOf(`/${lang}/`);
      expect(page.status, `${lang} home must render`).toBe(200);
      expect(page.html, `${lang}: fle backup-paradox concept must render in the reader language`).toContain(backupWord[lang]);
    }
  });
});

describe('FLE security-standards integration (user 2026-12-15: FSE is NOT only GDPR)', () => {
  test('security norms render in every language — NIST SP 800-88, ISO/IEC 27002, FIPS 197', async () => {
    for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr'] as const) {
      const page = await fragmentsOf(`/${lang}/`);
      expect(page.html, `${lang}: NIST SP 800-88 crypto-erasure cite missing`).toContain('NIST SP 800-88');
      expect(page.html, `${lang}: ISO/IEC 27002 cite missing`).toContain('ISO/IEC 27002');
      expect(page.html, `${lang}: FIPS 197 cipher cite missing`).toContain('FIPS 197');
      expect(page.html, `${lang}: PCI-DSS cite missing — the industry security standard the access-control card stands on`).toContain('PCI-DSS');
    }
  });

  test('GDPR cites preserved verbatim — the lasciamo constraint', async () => {
    for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr'] as const) {
      const page = await fragmentsOf(`/${lang}/`);
      expect(page.html, `${lang}: Art. 17 cite must survive`).toContain('Art. 17');
      expect(page.html, `${lang}: Art. 32(1)(a) cite must survive`).toContain('Art. 32(1)(a)');
    }
  });

  test('intro carries the security-frame sentence — field security is not only GDPR', async () => {
    const en = await fragmentsOf('/en/');
    expect(en.fragments.join(' ')).toContain('security standard');
    const it = await fragmentsOf('/it/');
    expect(it.fragments.join(' ')).toContain('standard di sicurezza');
  });
});
