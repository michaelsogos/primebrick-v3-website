/**
 * Compliance IA — the DEFINITIVE structure spec (feature-website-compliance-pages.md,
 * Part P — user-ratified verbatim 2026-12-18, TIC redo): TWO levels, like use cases.
 * The megamenu is the EXACT mirror of the use cases megamenu: SMALL — first entry
 * all-compliances, then exactly 7 tiles, ONE PER SECTOR PAGE. Acronym tiles NEVER
 * appear in the megamenu — acronyms are inner-page sections, not pages. The overview
 * is the detailed view: 7 sectors with their acronym tiles linking to section anchors.
 * Navigation is COMPLETE: all 7 sector pages exist, nothing is ever dead.
 * Sector page anatomy (user verbatim): a super-hero at top, then "una serie di
 * HEROS WOW che URLANO" — each acronym section carries the GDPR-style hero;
 * deep content lives inside sections that have it. Tiles are live only where
 * the target exists — honest state, zero fake navigation.
 *
 * Requires the harness server — reuses the live dev server on :4321.
 */
import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';
import { extractVisibleText } from './support/html-text.mjs';

const BASE = resolveBase();

async function visibleText(path: string): Promise<{ status: number; fragments: string[] }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, fragments: res.status === 200 ? extractVisibleText(await res.text()) : [] };
}

const LANGS = ['en', 'it', 'de', 'es', 'pt', 'fr'];

const FAMILY = [
  'GDPR', 'CCPA+CPRA', 'ISO 27701', 'ISO 27018', 'ISO 27555', 'EU Data Act',
  'ISO 27001', 'ISO 27002', 'ISO 27017', 'SOC 2', 'NIST CSF', 'CISA ZTMM', 'NIS2', 'OWASP', 'Cyber Resilience Act',
  'HIPAA',
  'GLBA', 'PCI DSS', 'DORA',
  'FERPA',
  'AI Act', 'ISO 42001', 'ISO 23894', 'ISO 42005', 'NIST AI RMF',
  'WCAG', 'VPAT', 'Section 508', 'EN 301 549',
];

const PRIVACY_MEMBERS = ['gdpr', 'ccpa-cpra', 'iso-27701', 'iso-27018', 'iso-27555', 'eu-data-act'];

const FABRICATION_GUARDS = [
  'GDPR certified',
  'certified GDPR',
  'we are GDPR compliant',
  'certificazione GDPR',
  'certificati GDPR',
  'siamo conformi al GDPR',
];

describe('megamenu — the exact use-cases mirror: small, 7 sector tiles, never acronyms', () => {
  const SECTOR_SLUGS = ['privacy', 'security', 'health', 'fintech', 'education', 'ai-governance', 'accessibility'];

  test('home /en/ nav SSR carries trigger, all-entry and the 7 sector page links', async () => {
    const res = await fetch(`${BASE}/en/`);
    const html = await res.text();
    expect(html).toContain('Compliances');
    expect(html).toContain('All compliances');
    expect(html).toContain('href="/en/compliance/"');
    for (const slug of SECTOR_SLUGS) {
      expect(html, `missing sector tile /en/compliance/${slug}/`).toContain(`href="/en/compliance/${slug}/"`);
    }
  });

  test('home /en/ megamenu NEVER carries acronym tiles nor section anchors', async () => {
    const res = await fetch(`${BASE}/en/`);
    const html = await res.text();
    // acronyms are inner-page sections — they have no place in the megamenu:
    // no anchor links, and no acronym tile hrefs of any kind
    expect(html).not.toContain('/compliance/privacy/#');
    expect(html).not.toContain('#gdpr"');
    expect(html).not.toContain('#iso-27001"');
  });

  test('home /it/ nav SSR carries the Italian chrome and sector links', async () => {
    const res = await fetch(`${BASE}/it/`);
    const html = await res.text();
    expect(html).toContain('Tutte le compliances');
    expect(html).toContain('href="/it/compliance/privacy/"');
    expect(html).toContain('href="/it/compliance/security/"');
  });

  test('acronym routes NEVER exist — /en/compliance/gdpr/ is not a page', async () => {
    const res = await fetch(`${BASE}/en/compliance/gdpr/`);
    expect(res.status).not.toBe(200);
  });
});

describe('overview /compliance/ — the L1 catalog in all six languages', () => {
  for (const lang of LANGS) {
    test(`/${lang}/compliance/ renders 200 with all 29 family members`, async () => {
      const { status, fragments } = await visibleText(`/${lang}/compliance/`);
      expect(status).toBe(200);
      const text = fragments.join(' ');
      for (const name of FAMILY) {
        expect(text, `missing family member ${name} in /${lang}/`).toContain(name);
      }
    });

    test(`/${lang}/compliance/ NEVER carries certification self-claims`, async () => {
      const { fragments } = await visibleText(`/${lang}/compliance/`);
      const text = fragments.join(' ');
      for (const guard of FABRICATION_GUARDS) {
        expect(text, `fabrication guard hit in /${lang}/: ${guard}`).not.toContain(guard);
      }
    });

    test(`/${lang}/compliance/ every acronym tile is a live anchor — navigation is complete`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/`);
      const html = await res.text();
      // spot-check one live anchor per sector across the family
      const expected = [
        `href="/${lang}/compliance/privacy/#gdpr"`,
        `href="/${lang}/compliance/security/#iso-27001"`,
        `href="/${lang}/compliance/security/#cra"`,
        `href="/${lang}/compliance/health/#hipaa"`,
        `href="/${lang}/compliance/fintech/#pci-dss"`,
        `href="/${lang}/compliance/education/#ferpa"`,
        `href="/${lang}/compliance/ai-governance/#ai-act"`,
        `href="/${lang}/compliance/accessibility/#wcag"`,
      ];
      for (const link of expected) {
        expect(html, `missing live tile ${link}`).toContain(link);
      }
    });
  }
});

describe('overview /compliance/ — the family stamp (P29 deep treatment)', () => {
  // user verbatim 2026-12-20: "non presentarmi una pagina così vuota dopo che
  // hai visto come abbiamo fatto le altre" — the overview rises to the sector
  // stamp: super-hero, family proof section, honest note, closing gradient.
  const TAGLINE: Record<string, string> = {
    en: 'Zero adjectives', it: 'Zero aggettivi', de: 'Null Adjektive',
    fr: 'Zéro adjectif', es: 'Cero adjetivos', pt: 'Zero adjetivos',
  };
  const FAMILY_TITLE: Record<string, string> = {
    en: 'One construction, twenty-nine', it: 'Una costruzione sola, ventinove', de: 'Eine Konstruktion, neunundzwanzig',
    fr: 'Une seule construction, vingt-neuf', es: 'Una sola construcción, veintinueve', pt: 'Uma só construção, vinte e nove',
  };
  const P2_TITLE: Record<string, string> = {
    en: 'Memory that cannot be rewritten', it: 'Memoria che non si riscrive', de: 'Gedächtnis, das sich nicht umschreiben lässt',
    fr: 'Une mémoire qui ne se réécrit pas', es: 'Memoria que no se reescribe', pt: 'Memória que não se reescreve',
  };
  const P3_TITLE: Record<string, string> = {
    en: 'The backup is ciphertext', it: 'Il backup è ciphertext', de: 'Das Backup ist Ciphertext',
    fr: 'La sauvegarde est du ciphertext', es: 'El backup es ciphertext', pt: 'O backup é ciphertext',
  };
  const HONEST: Record<string, string> = {
    en: 'certifications are issued to organizations by auditors', it: 'emesse alle organizzazioni dagli auditor',
    de: 'werden Organisationen von Auditoren ausgestellt', fr: 'délivrées aux organisations par des auditeurs',
    es: 'las emiten los auditores para las organizaciones', pt: 'emitidas para organizações por auditores',
  };
  const CLOSING: Record<string, string> = {
    en: 'Mechanisms are built.', it: 'I meccanismi si costruiscono.', de: 'Mechanismen werden gebaut.',
    fr: 'Les mécanismes se construisent.', es: 'Los mecanismos se construyen.', pt: 'Os mecanismos constroem-se.',
  };
  const SEC_TAGLINE: Record<string, string> = {
    en: 'Every framework demands proof', it: 'Ogni framework chiede una prova', de: 'Jedes Framework verlangt einen Beweis',
    fr: 'Chaque framework exige une preuve', es: 'Cada framework exige una prueba', pt: 'Cada framework exige uma prova',
  };
  const VERDICT: Record<string, string> = {
    en: 'four answers every framework shares', it: 'quattro risposte che ogni framework condivide',
    de: 'vier Antworten, die jedes Framework teilt', fr: 'quatre réponses que chaque cadre partage',
    es: 'cuatro respuestas que cada marco comparte', pt: 'quatro respostas que cada framework partilha',
  };

  for (const lang of LANGS) {
    test(`/${lang}/compliance/ carries the stamp: tagline, pillars, honest note, taglines, closing`, async () => {
      const { status, fragments } = await visibleText(`/${lang}/compliance/`);
      expect(status).toBe(200);
      const text = fragments.join(' ');
      expect(text, 'super-hero tagline missing').toContain(TAGLINE[lang]);
      expect(text, 'family proof title missing').toContain(FAMILY_TITLE[lang]);
      expect(text, 'pillar P2 (the stream) missing').toContain(P2_TITLE[lang]);
      expect(text, 'pillar P3 (the envelope) missing').toContain(P3_TITLE[lang]);
      expect(text, 'honest family note missing').toContain(HONEST[lang]);
      expect(text, 'sector tagline missing from elevated headers').toContain(SEC_TAGLINE[lang]);
      expect(text, 'pillars visual verdict missing').toContain(VERDICT[lang]);
      expect(text, 'closing thesis missing').toContain(CLOSING[lang]);
    });

    test(`/${lang}/compliance/ geometry — the family proof renders before the catalog tiles`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/`);
      const html = await res.text();
      const iProof = html.indexOf(VERDICT[lang]);
      const iTiles = html.indexOf(`href="/${lang}/compliance/privacy/#gdpr"`);
      expect(iProof, 'pillars visual verdict must render').toBeGreaterThan(-1);
      expect(iTiles, 'the catalog tiles must render').toBeGreaterThan(-1);
      expect(iProof, 'the family proof must precede the catalog — doctrine first, navigation after').toBeLessThan(iTiles);
      expect(html, 'the closing block carries the canon attribute').toContain('data-closing');
    });
  }
});

describe('sector page /compliance/privacy/ — super-hero + series of section heroes', () => {
  for (const lang of LANGS) {
    test(`/${lang}/compliance/privacy/ renders 200 with sector hero and all 6 sections`, async () => {
      const { status, fragments } = await visibleText(`/${lang}/compliance/privacy/`);
      expect(status).toBe(200);
      const text = fragments.join(' ');
      // the super-hero carries the sector name as the page identity
      expect(text).toMatch(/Priv|Datenschutz|Confidentialit/i);
      // all six privacy acronyms appear as sections
      for (const name of ['GDPR', 'CCPA+CPRA', 'ISO 27701', 'ISO 27018', 'ISO 27555', 'EU Data Act']) {
        expect(text, `missing section ${name} in /${lang}/privacy`).toContain(name);
      }
    });

    test(`/${lang}/compliance/privacy/ carries section anchors for every acronym`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/privacy/`);
      const html = await res.text();
      for (const anchor of PRIVACY_MEMBERS) {
        expect(html, `missing anchor id=${anchor}`).toContain(`id="${anchor}"`);
      }
    });

    test(`/${lang}/compliance/privacy/ GDPR section carries the deep proof content`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/privacy/`);
      const html = await res.text();
      const { fragments } = await visibleText(`/${lang}/compliance/privacy/`);
      const text = fragments.join(' ');
      // the flagship visual — the FLE backup-by-construction proof
      expect(html).toContain('data-proof="fle-backup"');
      // the regulation map and the two flagship articles
      expect(text).toMatch(/Art\. 32/);
      expect(text).toMatch(/Art\. 17/);
      // the honesty box — roadmap truth never implied as shipped
      expect(text).toMatch(/in sviluppo attivo|in active development|aktive[rn] Entwicklung|en desarrollo activo|em desenvolvimento ativo|en cours de développement/i);
      // NEVER certification self-claims
      for (const guard of FABRICATION_GUARDS) {
        expect(text, `fabrication guard hit: ${guard}`).not.toContain(guard);
      }
    });
  }
});


describe('all seven sector pages exist — navigation is never incomplete', () => {
  const SECTORS: Record<string, string[]> = {
    privacy: ['GDPR', 'CCPA+CPRA', 'ISO 27701', 'ISO 27018', 'ISO 27555', 'EU Data Act'],
    security: ['ISO 27001', 'ISO 27002', 'ISO 27017', 'SOC 2', 'NIST CSF', 'CISA ZTMM', 'NIS2', 'OWASP', 'Cyber Resilience Act'],
    health: ['HIPAA'],
    fintech: ['GLBA', 'PCI DSS', 'DORA'],
    education: ['FERPA'],
    'ai-governance': ['AI Act', 'ISO 42001', 'ISO 23894', 'ISO 42005', 'NIST AI RMF'],
    accessibility: ['WCAG', 'VPAT', 'Section 508', 'EN 301 549'],
  };

  for (const lang of LANGS) {
    for (const [slug, members] of Object.entries(SECTORS)) {
      test(`/${lang}/compliance/${slug}/ renders 200 with super-hero and every section + anchor`, async () => {
        const res = await fetch(`${BASE}/${lang}/compliance/${slug}/`);
        expect(res.status).toBe(200);
        const html = await res.text();
        const { fragments } = await visibleText(`/${lang}/compliance/${slug}/`);
        const text = fragments.join(' ');
        for (const name of members) {
          expect(text, `missing section ${name}`).toContain(name);
        }
        // every acronym section carries its anchor — tiles land somewhere real
        for (const anchor of html.match(/id="([a-z0-9-]+)"/g) ?? []) {
          void anchor;
        }
        const ids = [...html.matchAll(/id="([a-z0-9-]+)"/g)].map((m) => m[1]);
        const expectedAnchors: Record<string, string[]> = {
          privacy: ['gdpr', 'ccpa-cpra', 'iso-27701', 'iso-27018', 'iso-27555', 'eu-data-act'],
          security: ['iso-27001', 'iso-27002', 'iso-27017', 'soc-2', 'nist-csf', 'cisa-ztmm', 'nis2', 'owasp', 'cra'],
          health: ['hipaa'],
          fintech: ['glba', 'pci-dss', 'dora'],
          education: ['ferpa'],
          'ai-governance': ['ai-act', 'iso-42001', 'iso-23894', 'iso-42005', 'nist-ai-rmf'],
          accessibility: ['wcag', 'vpat', 'section-508', 'en-301-549'],
        };
        for (const a of expectedAnchors[slug]) {
          expect(ids, `missing anchor ${a} in ${slug}`).toContain(a);
        }
      });
    }
  }
});

describe('sector page anatomy — the ratified iteration (user directives 2026-12-19)', () => {
  const SECTOR_SLUGS_ALL = ['privacy', 'security', 'health', 'fintech', 'education', 'ai-governance', 'accessibility'];

  for (const lang of LANGS) {
    for (const slug of SECTOR_SLUGS_ALL) {
      test(`/${lang}/compliance/${slug}/ hero closes with CTAs — the section index is dead`, async () => {
        const res = await fetch(`${BASE}/${lang}/compliance/${slug}/`);
        const html = await res.text();
        // no in-page anchor links anywhere — the visual index below the hero
        // was the only carrier; sections keep their id anchors (external
        // deep-links must keep landing) but nothing links TO them in-page
        expect(html).not.toMatch(/href="#[a-z0-9-]+"/);
      });

      test(`/${lang}/compliance/${slug}/ width is the site canon — max-w-5xl, never 6xl`, async () => {
        const res = await fetch(`${BASE}/${lang}/compliance/${slug}/`);
        const html = await res.text();
        // the pin is on MARKUP class usage — the compiled Tailwind css inside
        // <style> legitimately defines the utility because other pages use it
        expect(html).not.toMatch(/class="[^"]*max-w-6xl/);
        expect(html).toMatch(/class="[^"]*max-w-5xl/);
      });

      test(`/${lang}/compliance/${slug}/ CTAs carry the canon shape — rounded-xl gradient primary, scale hover`, async () => {
        const res = await fetch(`${BASE}/${lang}/compliance/${slug}/`);
        const html = await res.text();
        // the canon anatomy is the HOME hero pair (index.astro:97-107 +
        // GitHubCTAButton.svelte:76-81): primary gradient sky-500→indigo-500
        // px-7 py-3.5 with icon, secondary LIGHT neutral gradient — never the
        // small inner-page variant, never flat blue
        expect(html).toContain('rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500');
        expect(html).toContain('px-7 py-3.5');
        expect(html).toContain('bg-gradient-to-r from-neutral-100 to-neutral-400');
        expect(html).toContain('hover:scale-105');
        expect(html).not.toContain('rounded-lg bg-blue-500 px-6 py-3');
        expect(html).not.toContain('from-sky-500 to-cyan-600');
        // the docs CTA label is the canonical localized ctaDocs — never the
        // literal URL string (user 2026-12-19: "non è quella la label giusta")
        expect(html).not.toContain('>\n              docs.primebrick.dev');
        // the docs icon is book-open-TEXT (book with text lines inside) —
        // the standing user directive, never plain book-open
        expect(html).toContain('M12 7v14');
        expect(html).toContain('M16 12h2');
      });
    }
  }

describe('docs CTA label — canonical localized ctaDocs in every language (user 2026-12-19)', () => {
  test('/en/compliance/privacy/ docs CTA reads "Read the documentation"', async () => {
    const res = await fetch(`${BASE}/en/compliance/privacy/`);
    const html = await res.text();
    expect(html).toContain('Read the documentation');
    expect(html).not.toContain('>docs.primebrick.dev<');
  });
  test('/it/compliance/privacy/ docs CTA reads "Leggi la Documentazione"', async () => {
    const res = await fetch(`${BASE}/it/compliance/privacy/`);
    const html = await res.text();
    expect(html).toContain('Leggi la Documentazione');
    expect(html).not.toContain('>docs.primebrick.dev<');
  });
  test('/de/compliance/privacy/ docs CTA reads "Dokumentation lesen"', async () => {
    const res = await fetch(`${BASE}/de/compliance/privacy/`);
    const html = await res.text();
    expect(html).toContain('Dokumentation lesen');
    expect(html).not.toContain('>docs.primebrick.dev<');
  });
  test('/es/compliance/privacy/ docs CTA reads "Leer la documentación"', async () => {
    const res = await fetch(`${BASE}/es/compliance/privacy/`);
    const html = await res.text();
    expect(html).toContain('Leer la documentación');
    expect(html).not.toContain('>docs.primebrick.dev<');
  });
  test('/fr/compliance/privacy/ docs CTA reads "Lire la documentation"', async () => {
    const res = await fetch(`${BASE}/fr/compliance/privacy/`);
    const html = await res.text();
    expect(html).toContain('Lire la documentation');
    expect(html).not.toContain('>docs.primebrick.dev<');
  });
  test('/pt/compliance/privacy/ docs CTA reads "Ler a documentação"', async () => {
    const res = await fetch(`${BASE}/pt/compliance/privacy/`);
    const html = await res.text();
    expect(html).toContain('Ler a documentação');
    expect(html).not.toContain('>docs.primebrick.dev<');
  });
});

describe('privacy page completion — the five sections carry deep demand→mechanism content (user 2026-12-19: "la pagina è da completare")', () => {
  // language-invariant legal/standard references — the strongest end-user pins
  const REFS: Record<string, string[]> = {
    'ccpa-cpra': ['§1798.110', '§1798.105', '§1798.121'],
    'iso-27701': ['ISO/IEC 27701'],
    'iso-27018': ['ISO/IEC 27018'],
    'iso-27555': ['ISO/IEC 27555'],
    'eu-data-act': ['Data Act'],
  };
  for (const lang of LANGS) {
    for (const [anchorId, refs] of Object.entries(REFS)) {
      test(`/${lang}/compliance/privacy/ #${anchorId} carries its mechanism entries`, async () => {
        const res = await fetch(`${BASE}/${lang}/compliance/privacy/`);
        const html = await res.text();
        // isolate the section: from its anchor div to the next section anchor or main end
        const start = html.indexOf(`id="${anchorId}"`);
        expect(start).toBeGreaterThan(-1);
        const rest = html.slice(start);
        for (const ref of refs) {
          expect(rest).toContain(ref);
        }
        // the ratified demand→mechanism register: what/how label pairs exist inside the section
        const whatCount = (rest.match(/data-mechanism=/g) ?? []).length;
        expect(whatCount).toBeGreaterThanOrEqual(3);
      });
    }
  }
});

describe('privacy sections — one meaningful skeleton visual proof per section (user 2026-12-19)', () => {
  const PROOFS: Record<string, { proof: string; pins: string[] }> = {
    'ccpa-cpra': { proof: 'gpc-flow', pins: ['Sec-GPC'] },
    'iso-27701': { proof: 'audit-stream', pins: ['ANONYMIZE'] },
    'iso-27018': { proof: 'infrastructure-boundary', pins: ['data-boundary'] },
    'iso-27555': { proof: 'erasure-copies', pins: ['data-copy-frame'] },
    'eu-data-act': { proof: 'open-exit', pins: ['.json'] },
  };
  for (const lang of LANGS) {
    for (const [anchorId, { proof, pins }] of Object.entries(PROOFS)) {
      test(`/${lang}/compliance/privacy/ #${anchorId} carries its skeleton visual ${proof}`, async () => {
        const res = await fetch(`${BASE}/${lang}/compliance/privacy/`);
        const html = await res.text();
        const start = html.indexOf(`id="${anchorId}"`);
        expect(start).toBeGreaterThan(-1);
        const rest = html.slice(start);
        expect(rest).toContain(`data-proof="${proof}"`);
        for (const pin of pins) {
          expect(rest).toContain(pin);
        }
      });
    }
  }
});

describe('privacy closing block — the thesis lands at the bottom (user 2026-12-19)', () => {
  const LINES: Record<string, string> = {
    en: 'The laws change.',
    it: 'Le leggi cambiano.',
    de: 'Die Gesetze ändern sich.',
    fr: 'Les lois changent.',
    es: 'Las leyes cambian.',
    pt: 'As leis mudam.',
  };
  for (const lang of LANGS) {
    test(`/${lang}/compliance/privacy/ closes with the thesis block + repeated CTAs`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/privacy/`);
      const html = await res.text();
      expect(html).toContain('data-closing');
      expect(html).toContain(LINES[lang]);
      // the closing carries the home-canon CTA pair again — the page never strands the reader
      const closing = html.slice(html.indexOf('data-closing'));
      expect(closing).toContain('from-sky-500 to-indigo-500');
      expect(closing).toContain('from-neutral-100 to-neutral-400');
    });
  }
});

describe('security sector page — full stamp (user 2026-12-19: avanti il prossimo)', () => {
  const SECURITY_SECTIONS = ['iso-27001', 'iso-27002', 'iso-27017', 'soc-2', 'nist-csf', 'cisa-ztmm', 'nis2', 'owasp', 'cra'];
  const CLOSING_LINE: Record<string, string> = {
    en: 'The frameworks change.',
    it: 'I framework cambiano.',
    de: 'Die Frameworks ändern sich.',
    fr: 'Les référentiels changent.',
    es: 'Los marcos cambian.',
    pt: 'Os frameworks mudam.',
  };
  const sliceSection = (html: string, key: string, nextKey: string | null): string => {
    const start = html.indexOf(`id="${key}"`);
    if (start === -1) return '';
    const end = nextKey ? html.indexOf(`id="${nextKey}"`, start) : html.indexOf('data-closing', start);
    return html.slice(start, end === -1 ? undefined : end);
  };
  for (const lang of LANGS) {
    test(`/${lang}/compliance/security/ — every section carries entries + one proof visual`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/security/`);
      expect(res.status).toBe(200);
      const html = await res.text();
      for (let i = 0; i < SECURITY_SECTIONS.length; i++) {
        const key = SECURITY_SECTIONS[i];
        const next = i + 1 < SECURITY_SECTIONS.length ? SECURITY_SECTIONS[i + 1] : null;
        const slice = sliceSection(html, key, next);
        expect(slice.length, `section ${key} missing`).toBeGreaterThan(0);
        const entries = (slice.match(/data-mechanism=/g) ?? []).length;
        expect(entries, `section ${key} must carry >=2 demand→mechanism entries`).toBeGreaterThanOrEqual(2);
        const proofs = (slice.match(/data-proof=/g) ?? []).length;
        expect(proofs, `section ${key} must carry its skeleton proof visual`).toBeGreaterThanOrEqual(1);
      }
    });
    test(`/${lang}/compliance/security/ closes with the sector thesis block + CTAs`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/security/`);
      const html = await res.text();
      expect(html).toContain('data-closing');
      expect(html).toContain(CLOSING_LINE[lang]);
      const closing = html.slice(html.indexOf('data-closing'));
      expect(closing).toContain('from-sky-500 to-indigo-500');
    });
  }
});

describe('health sector page — full stamp with the HIPAA truth frame (user 2026-12-19)', () => {
  const CLOSING_LINE: Record<string, string> = {
    en: 'Protection is not a policy.',
    it: 'La protezione non è una policy.',
    de: 'Schutz ist keine Richtlinie.',
    fr: 'La protection n’est pas une politique.',
    es: 'La protección no es una política.',
    pt: 'A proteção não é uma política.',
  };
  // the honesty doctrine made visible: the page refuses the words "HIPAA ready"
  const HONESTY_FRAGMENT: Record<string, string> = {
    en: 'HIPAA ready',
    it: 'HIPAA ready',
    de: 'HIPAA ready',
    fr: 'HIPAA ready',
    es: 'HIPAA ready',
    pt: 'HIPAA ready',
  };
  for (const lang of LANGS) {
    test(`/${lang}/compliance/health/ — hipaa section carries 4+ entries + proof visual + honest scope note`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/health/`);
      expect(res.status).toBe(200);
      const html = await res.text();
      const start = html.indexOf('id="hipaa"');
      expect(start, 'hipaa anchor missing').toBeGreaterThan(-1);
      const end = html.indexOf('data-closing', start);
      const slice = html.slice(start, end === -1 ? undefined : end);
      const entries = (slice.match(/data-mechanism=/g) ?? []).length;
      expect(entries, 'hipaa must carry >=4 demand→mechanism entries (depth concentrated — single-acronym sector)').toBeGreaterThanOrEqual(4);
      const proofs = (slice.match(/data-proof=/g) ?? []).length;
      expect(proofs, 'hipaa must carry its skeleton proof visual').toBeGreaterThanOrEqual(1);
      expect(slice, 'the honest scope note must refuse the HIPAA-ready claim').toContain(HONESTY_FRAGMENT[lang]);
    });
    test(`/${lang}/compliance/health/ closes with the sector thesis block + CTAs`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/health/`);
      const html = await res.text();
      expect(html).toContain('data-closing');
      expect(html).toContain(CLOSING_LINE[lang]);
      const closing = html.slice(html.indexOf('data-closing'));
      expect(closing).toContain('from-sky-500 to-indigo-500');
    });
  }
});

describe('fintech sector page — full stamp with GLBA/PCI-DSS/DORA truth frames (user 2026-12-19)', () => {
  const FINTECH_ACRONYMS = ['glba', 'pci-dss', 'dora'] as const;
  // the honesty doctrine made visible: each section refuses its compliance
  // badge verbatim — the terms are English jargon carried identically across
  // all six languages.
  const REFUSED: Record<(typeof FINTECH_ACRONYMS)[number], string> = {
    glba: 'GLBA compliant',
    'pci-dss': 'PCI compliant',
    dora: 'DORA compliant',
  };
  const CLOSING_LINE: Record<string, string> = {
    en: 'Different angles.',
    it: 'Angoli diversi.',
    de: 'Verschiedene Blickwinkel.',
    fr: 'Des angles différents.',
    es: 'Ángulos diferentes.',
    pt: 'Ângulos diferentes.',
  };
  for (const lang of LANGS) {
    for (const acr of FINTECH_ACRONYMS) {
      test(`/${lang}/compliance/fintech/ — ${acr} carries 2+ entries + proof visual + honest scope note`, async () => {
        const res = await fetch(`${BASE}/${lang}/compliance/fintech/`);
        expect(res.status).toBe(200);
        const html = await res.text();
        const start = html.indexOf(`id="${acr}"`);
        expect(start, `${acr} anchor missing`).toBeGreaterThan(-1);
        const rest = html.slice(start);
        // slice ends at the next section anchor or the closing block
        const nextAnchor = FINTECH_ACRONYMS.map((a) => (a === acr ? -1 : rest.indexOf(`id="${a}"`))).filter((i) => i > 0);
        const closingAt = rest.indexOf('data-closing');
        const end = Math.min(...[...nextAnchor, closingAt].filter((i) => i > 0));
        const slice = rest.slice(0, end === Infinity ? undefined : end);
        const entries = (slice.match(/data-mechanism=/g) ?? []).length;
        expect(entries, `${acr} must carry >=2 demand→mechanism entries`).toBeGreaterThanOrEqual(2);
        const proofs = (slice.match(/data-proof=/g) ?? []).length;
        expect(proofs, `${acr} must carry its skeleton proof visual`).toBeGreaterThanOrEqual(1);
        expect(slice, `${acr} must refuse its compliance badge in the honest scope note`).toContain(REFUSED[acr]);
      });
    }
    test(`/${lang}/compliance/fintech/ closes with the sector thesis block + CTAs`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/fintech/`);
      const html = await res.text();
      expect(html).toContain('data-closing');
      expect(html).toContain(CLOSING_LINE[lang]);
      const closing = html.slice(html.indexOf('data-closing'));
      expect(closing).toContain('from-sky-500 to-indigo-500');
    });
  }
});

describe('education sector page — full stamp with the weakest FERPA truth frame (user 2026-12-19)', () => {
  const CLOSING_LINE: Record<string, string> = {
    en: 'The machinery is unfinished.',
    it: 'Il machinery è incompiuto.',
    de: 'Das Machinery ist unvollendet.',
    fr: 'Le machinery est inachevé.',
    es: 'El machinery está inacabado.',
    pt: 'O machinery está inacabado.',
  };
  for (const lang of LANGS) {
    test(`/${lang}/compliance/education/ — ferpa carries 4+ entries + proof visual + honest scope note`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/education/`);
      expect(res.status).toBe(200);
      const html = await res.text();
      const start = html.indexOf('id="ferpa"');
      expect(start, 'ferpa anchor missing').toBeGreaterThan(-1);
      const end = html.indexOf('data-closing', start);
      const slice = html.slice(start, end === -1 ? undefined : end);
      const entries = (slice.match(/data-mechanism=/g) ?? []).length;
      expect(entries, 'ferpa must carry >=4 demand→mechanism entries (depth concentrated — single-acronym sector)').toBeGreaterThanOrEqual(4);
      const proofs = (slice.match(/data-proof=/g) ?? []).length;
      expect(proofs, 'ferpa must carry its skeleton proof visual').toBeGreaterThanOrEqual(1);
      expect(slice, 'the honest scope note must refuse the FERPA-compliance badge').toContain('FERPA compliant');
    });
    test(`/${lang}/compliance/education/ closes with the sector thesis block + CTAs`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/education/`);
      const html = await res.text();
      expect(html).toContain('data-closing');
      expect(html).toContain(CLOSING_LINE[lang]);
      const closing = html.slice(html.indexOf('data-closing'));
      expect(closing).toContain('from-sky-500 to-indigo-500');
    });
  }
});

describe('ai-governance sector page — full stamp on the partial-strong truth frame (user 2026-12-20)', () => {
  const CLOSING_LINE: Record<string, string> = {
    en: 'The laws are young.',
    it: 'Le leggi sono giovani.',
    de: 'Die Gesetze sind jung.',
    fr: 'Les lois sont jeunes.',
    es: 'Las leyes son jóvenes.',
    pt: 'As leis são jovens.',
  };
  const ANCHORS = ['ai-act', 'iso-42001', 'iso-23894', 'iso-42005', 'nist-ai-rmf'];
  for (const lang of LANGS) {
    test(`/${lang}/compliance/ai-governance/ — 5 sections carry 14+ entries + 5 proof visuals + honest refusal`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/ai-governance/`);
      expect(res.status).toBe(200);
      const html = await res.text();
      const end = html.indexOf('data-closing');
      const slice = html.slice(0, end === -1 ? undefined : end);
      for (const a of ANCHORS) {
        expect(html.includes(`id="${a}"`), `anchor ${a} missing`).toBe(true);
      }
      const entries = (slice.match(/data-mechanism=/g) ?? []).length;
      expect(entries, 'ai-governance must carry >=14 demand→mechanism entries across the 5 sections').toBeGreaterThanOrEqual(14);
      const proofs = (slice.match(/data-proof=/g) ?? []).length;
      expect(proofs, 'each of the 5 sections must carry its skeleton proof visual').toBeGreaterThanOrEqual(5);
      const start = html.indexOf('id="ai-act"');
      const aiSlice = html.slice(start, end === -1 ? undefined : end);
      expect(aiSlice, 'the honest scope note must refuse the AI-Act-compliance badge').toContain('AI Act compliant');
    });
    test(`/${lang}/compliance/ai-governance/ hero carries the user-ratified tagline — never the rejected purple prose`, async () => {
      const TAGLINE: Record<string, string> = {
        en: 'Even AI, the new world, already has its own laws.',
        it: 'Anche l’AI, il nuovo mondo, ha già le proprie leggi.',
        de: 'Auch die KI, die neue Welt, hat bereits ihre eigenen Gesetze.',
        fr: 'Même l’IA, le nouveau monde, a déjà ses propres lois.',
        es: 'Incluso la IA, el nuevo mundo, ya tiene sus propias leyes.',
        pt: 'Mesmo a IA, o novo mundo, já tem as suas próprias leis.',
      };
      const REJECTED = [
        'youngest laws on Earth',
        'più giovani della Terra',
        'jüngsten Gesetze der Erde',
        'plus jeunes de la planète',
        'más jóvenes de la Tierra',
        'mais jovens da Terra',
      ];
      const res = await fetch(`${BASE}/${lang}/compliance/ai-governance/`);
      expect(res.status).toBe(200);
      const html = await res.text();
      expect(html, 'user-ratified tagline missing (P26)').toContain(TAGLINE[lang]);
      for (const r of REJECTED) {
        expect(html, `rejected purple-prose tagline still present in ${lang}`).not.toContain(r);
      }
    });
    test(`/${lang}/compliance/ai-governance/ closes with the sector thesis block + CTAs`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/ai-governance/`);
      const html = await res.text();
      expect(html).toContain('data-closing');
      expect(html).toContain(CLOSING_LINE[lang]);
      const closing = html.slice(html.indexOf('data-closing'));
      expect(closing).toContain('from-sky-500 to-indigo-500');
    });
  }
});

describe('accessibility sector page — full stamp on the measured-truth frame (user 2026-12-20)', () => {
  const CLOSING_LINE: Record<string, string> = {
    en: 'Accessibility is not declared.',
    it: 'L’accessibilità non si dichiara.',
    de: 'Barrierefreiheit wird nicht deklariert.',
    fr: 'L’accessibilité ne se déclare pas.',
    es: 'La accesibilidad no se declara.',
    pt: 'A acessibilidade não se declara.',
  };
  const ANCHORS = ['wcag', 'vpat', 'section-508', 'en-301-549'];
  for (const lang of LANGS) {
    test(`/${lang}/compliance/accessibility/ — 4 sections carry 10+ entries + 4 proof visuals + honest refusal`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/accessibility/`);
      expect(res.status).toBe(200);
      const html = await res.text();
      const end = html.indexOf('data-closing');
      const slice = html.slice(0, end === -1 ? undefined : end);
      for (const a of ANCHORS) {
        expect(html.includes(`id="${a}"`), `anchor ${a} missing`).toBe(true);
      }
      const entries = (slice.match(/data-mechanism=/g) ?? []).length;
      expect(entries, 'accessibility must carry >=10 demand→mechanism entries across the 4 sections').toBeGreaterThanOrEqual(10);
      const proofs = (slice.match(/data-proof=/g) ?? []).length;
      expect(proofs, 'each of the 4 sections must carry its skeleton proof visual').toBeGreaterThanOrEqual(4);
      const start = html.indexOf('id="wcag"');
      const wcagSlice = html.slice(start, end === -1 ? undefined : end);
      expect(wcagSlice, 'the honest scope note must refuse the WCAG-compliance badge').toContain('WCAG compliant');
    });
    test(`/${lang}/compliance/accessibility/ closes with the sector thesis block + CTAs`, async () => {
      const res = await fetch(`${BASE}/${lang}/compliance/accessibility/`);
      const html = await res.text();
      expect(html).toContain('data-closing');
      expect(html).toContain(CLOSING_LINE[lang]);
      const closing = html.slice(html.indexOf('data-closing'));
      expect(closing).toContain('from-sky-500 to-indigo-500');
    });
  }
});

describe('home + CTO scan-truth alignment — the vera verità frame (user 2026-12-20, P28)', () => {
  // user verbatim: "diciamo la vera verità che sarà… forniamo solo una VERA
  // e SOLIDA auto certificazione… se lo facciamo male lo risolveremo ma
  // diciamo che lo facciamo perché è quello l'intento". The copy asserts the
  // real self-scan substance; the false literals (every route / every build /
  // continuously / the phantom scanner) must never come back.
  const SELF_SCAN: Record<string, string> = {
    en: 'scans itself',
    it: 'scansiona se stesso',
    de: 'scannt sich selbst',
    fr: 'se scanne lui-même',
    es: 'se escanea a sí mismo',
    pt: 'varre-se a si próprio',
  };
  const FALSE_HOME: Record<string, string[]> = {
    en: ['every route, every build', 'runs on every route via axe-core'],
    it: ['ogni route, ogni build', 'su ogni route tramite axe-core'],
    de: ['jeder Route, jedem Build', 'auf jeder Route via axe-core'],
    fr: ['chaque route, chaque build', 'sur chaque route via axe-core'],
    es: ['cada ruta, cada build', 'en cada ruta vía axe-core'],
    pt: ['cada rota, cada build', 'em cada rota via axe-core'],
  };
  const FALSE_SCANNER: Record<string, string> = {
    en: 'The compliance scanner checks for common accessibility issues',
    it: 'Lo scanner di compliance rileva i problemi',
    de: 'Der Compliance-Scanner prüft',
    fr: 'Le scanner de compliance détecte',
    es: 'El scanner de compliance detecta',
    pt: 'O scanner de compliance deteta',
  };
  const FALSE_CADENCE: Record<string, string> = {
    en: 'on every build',
    it: 'a ogni build',
    de: 'bei jedem Build',
    fr: 'à chaque build',
    es: 'en cada build',
    pt: 'em cada build',
  };
  const SELF_CERT: Record<string, string> = {
    en: 'self-certification',
    it: 'auto-certificazione',
    de: 'Selbstzertifizierung',
    fr: 'auto-certification',
    es: 'autocertificación',
    pt: 'autocertificação',
  };
  for (const lang of LANGS) {
    test(`/${lang}/ home — the false scan literals never render (guard; home is ratified untouched)`, async () => {
      const res = await fetch(`${BASE}/${lang}/`);
      expect(res.status).toBe(200);
      const html = await res.text();
      for (const frag of FALSE_HOME[lang]) {
        expect(html, `false literal must never render on the home: ${frag}`).not.toContain(frag);
      }
    });
    test(`/${lang}/use-cases/cto/ — self-certification truth present, phantom scanner + false cadence absent`, async () => {
      const res = await fetch(`${BASE}/${lang}/use-cases/cto/`);
      expect(res.status).toBe(200);
      const html = await res.text();
      expect(html, 'the self-scan truth must open the answer').toContain(SELF_SCAN[lang]);
      expect(html, 'the self-certification frame must be on the CTO page').toContain(SELF_CERT[lang]);
      expect(html, 'the phantom scanner claim must be gone').not.toContain(FALSE_SCANNER[lang]);
      expect(html, 'the false build-cadence claim must be gone').not.toContain(FALSE_CADENCE[lang]);
    });
  }
});

describe('hero hierarchy — the super-hero dominates, section titles are subordinate (user 2026-12-19)', () => {
  const SECTOR_SLUGS_ALL = ['privacy', 'security', 'health', 'fintech', 'education', 'ai-governance', 'accessibility'];
  for (const lang of LANGS) {
    for (const slug of SECTOR_SLUGS_ALL) {
      test(`/${lang}/compliance/${slug}/ section h2 titles are small — never rival the super-hero`, async () => {
        const res = await fetch(`${BASE}/${lang}/compliance/${slug}/`);
        const html = await res.text();
        // the trial size: text-3xl sm:text-4xl on every section h2
        expect(html).toMatch(/<h2 class="[^"]*text-3xl/);
        // no section h2 may carry the rival sizes — the inversion is dead
        expect(html).not.toMatch(/<h2 class="[^"]*text-5xl/);
        expect(html).not.toMatch(/<h2 class="[^"]*text-6xl/);
      });
    }
  }
});

  test('privacy intro is PrimeBrick-centric in every language — never the banal importance lecture', async () => {
    const PRIME = {
      en: 'PrimeBrick encrypts',
      it: 'PrimeBrick cifra',
      de: 'PrimeBrick verschlüsselt',
      fr: 'PrimeBrick chiffre',
      es: 'PrimeBrick cifra',
      pt: 'PrimeBrick cifra',
    } as Record<string, string>;
    const BANAL = [
      'most regulated material',
      'materiale più regolamentato',
      'am stärksten regulierte Material',
      'matériau le plus réglementé',
      'material más regulado',
      'material mais regulamentado',
    ];
    for (const lang of LANGS) {
      const { fragments } = await visibleText(`/${lang}/compliance/privacy/`);
      const text = fragments.join(' ');
      expect(text, `missing PrimeBrick-centric intro in ${lang}`).toContain(PRIME[lang]);
      for (const b of BANAL) {
        expect(text, `banal intro still present in ${lang}`).not.toContain(b);
      }
    }
  });
});

describe('canonization discipline — previews are dead forever', () => {
  test('/en/preview/compliance/ no longer exists', async () => {
    const res = await fetch(`${BASE}/en/preview/compliance/`);
    expect(res.status).not.toBe(200);
  });
  test('/en/preview/compliance-gdpr/ no longer exists — canonized into the privacy page', async () => {
    const res = await fetch(`${BASE}/en/preview/compliance-gdpr/`);
    expect(res.status).not.toBe(200);
  });
});
