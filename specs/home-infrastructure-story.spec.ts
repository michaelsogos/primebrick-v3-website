/**
 * Home infrastructure story — end-user contract for the product-story resume.
 *
 * P0: PostgreSQL and Enterprise/Redis are rendered product sections, after S3
 * P1: PostgreSQL/Redis replaceability is a visible BYO row inside those sections
 * P2: multicloud badge, collaboration pills-as-cards, verbatim Lucide icons
 * P3: bricks title option B — foundations already built
 *
 * Requires the dev server on http://localhost:4321.
 */
import { describe, test, expect } from 'vitest';
import { translations, LANGUAGES } from '../src/i18n/translations';
import { extractVisibleText } from './support/html-text.mjs';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';
const LANGS = LANGUAGES.map((l) => l.code);

type Copy = Record<string, any>;

type RenderedPage = { status: number; html: string; fragments: string[]; visible: string };

async function pageOf(lang: string): Promise<RenderedPage> {
  const res = await fetch(`${BASE}/${lang}/`);
  const html = await res.text();
  const fragments = extractVisibleText(html);
  return { status: res.status, html, fragments, visible: fragments.join(' ') };
}

function copyFor(lang: string): Copy {
  return (translations as unknown as Record<string, Copy>)[lang];
}

function htmlIndexOfRendered(html: string, text: string): number {
  const direct = html.indexOf(text);
  if (direct >= 0) return direct;
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/'/g, '&#39;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return html.indexOf(escaped);
}

const BYO_LABELS: Record<string, { postgres: string; cache: string }> = {
  en: { postgres: 'Bring your own PostgreSQL', cache: 'Bring your own cache' },
  it: { postgres: 'Porta il tuo PostgreSQL', cache: 'Porta la tua cache' },
  de: { postgres: 'Bringen Sie Ihr eigenes PostgreSQL mit', cache: 'Bringen Sie Ihren eigenen Cache mit' },
  es: { postgres: 'Trae tu propio PostgreSQL', cache: 'Trae tu propia caché' },
  pt: { postgres: 'Traga seu próprio PostgreSQL', cache: 'Traga seu próprio cache' },
  fr: { postgres: 'Apportez votre propre PostgreSQL', cache: 'Apportez votre propre cache' },
};

const MULTICLOUD_BADGES: Record<string, string> = {
  en: 'Deploy anywhere',
  it: 'Deploy ovunque',
  de: 'Überall deploybar',
  es: 'Deploy en cualquier lugar',
  pt: 'Deploy em qualquer lugar',
  fr: 'Déploiement partout',
};

const COLLAB_NEW_CARD_TITLES: Record<string, string[]> = {
  en: ['Real-time transport included', 'One decorator to enable it'],
  it: ['Trasporto real-time incluso', 'Un decorator per attivarla'],
  de: ['Echtzeit-Transport inklusive', 'Ein Decorator zur Aktivierung'],
  es: ['Transporte en tiempo real incluido', 'Un decorator para activarla'],
  pt: ['Transporte em tempo real incluído', 'Um decorator para ativá-la'],
  fr: ['Transport temps réel inclus', "Un decorator pour l'activer"],
};

const PG_FEATURE_PROBES: Record<string, string[]> = {
  en: ['UUIDv7 keys', 'pgvector inside'],
  it: ['Chiavi UUIDv7', 'pgvector dentro'],
  de: ['UUIDv7-Schlüssel', 'pgvector integriert'],
  es: ['Claves UUIDv7', 'pgvector integrado'],
  pt: ['Chaves UUIDv7', 'pgvector integrado'],
  fr: ['Clés UUIDv7', 'pgvector intégré'],
};

const BRICKS_TITLES: Record<string, string> = {
  en: 'The foundations are already built.',
  it: 'Le fondamenta sono già costruite.',
  de: 'Das Fundament ist bereits gelegt.',
  es: 'Los cimientos ya están construidos.',
  pt: 'As fundações já estão construídas.',
  fr: 'Les fondations sont déjà construites.',
};

const FINGERPRINT_LUCIDE_PATHS = [
  'M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4',
  'M14 13.12c0 2.38 0 6.38-1 8.88',
  'M17.29 21.02c.12-.6.43-2.3.5-3.02',
  'M2 12a10 10 0 0 1 18-6',
  'M2 16h.01',
  'M21.8 16c.2-2 .131-5.354 0-6',
  'M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2',
  'M8.65 22c.21-.66.45-1.32.57-2',
  'M9 6.8a6 6 0 0 1 9 5.2v2',
];

const TRIANGLE_ALERT_LUCIDE_PATH = 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3';

describe('P0 — PostgreSQL and Enterprise/Redis are rendered product sections after S3', () => {
  for (const lang of LANGS) {
    test(`${lang}: both sections render after S3 and before openSource`, async () => {
      const page = await pageOf(lang);
      const copy = copyFor(lang);
      expect(page.status).toBe(200);

      for (const probe of [
        copy.postgres.badge,
        copy.postgres.title,
        copy.postgres.text,
        copy.enterprise.badge,
        copy.enterprise.title,
        copy.enterprise.text,
      ]) {
        expect(page.visible, `${lang}: missing rendered probe ${probe}`).toContain(probe);
      }

      const s3At = htmlIndexOfRendered(page.html, copy.s3.title);
      const postgresAt = htmlIndexOfRendered(page.html, copy.postgres.title);
      const enterpriseAt = htmlIndexOfRendered(page.html, copy.enterprise.title);
      const openSourceAt = htmlIndexOfRendered(page.html, copy.openSource.title);
      expect(s3At, `${lang}: s3 section missing`).toBeGreaterThan(-1);
      expect(postgresAt, `${lang}: postgres must render after s3`).toBeGreaterThan(s3At);
      expect(enterpriseAt, `${lang}: enterprise must render after postgres`).toBeGreaterThan(postgresAt);
      expect(openSourceAt, `${lang}: openSource must remain after enterprise`).toBeGreaterThan(enterpriseAt);
    });

    test(`${lang}: PostgreSQL renders five grounded feature boxes, never a code terminal`, async () => {
      const page = await pageOf(lang);
      const copy = copyFor(lang);
      expect(copy.postgres.features, `${lang}: postgres.features missing`).toHaveLength(5);
      expect(copy.postgres.codeTitle, 'code terminal copy must be gone').toBeUndefined();
      expect(copy.postgres.codeLines, 'code terminal copy must be gone').toBeUndefined();
      expect(page.visible).toContain(copy.postgres.moreDbs);

      const postgresAt = htmlIndexOfRendered(page.html, copy.postgres.title);
      const enterpriseAt = htmlIndexOfRendered(page.html, copy.enterprise.title);
      const section = page.html.slice(postgresAt, enterpriseAt);
      expect(section, 'SQL terminal must be gone from the PG section').not.toContain('embedding &lt;=&gt;');
      expect(section, 'SQL terminal must be gone from the PG section').not.toContain('embedding <=>');
      expect(section).not.toContain('LIMIT 5;');

      for (const probe of PG_FEATURE_PROBES[lang]) {
        expect(page.visible, `${lang}: missing PG feature probe ${probe}`).toContain(probe);
      }
      for (const feature of copy.postgres.features) {
        expect(page.visible, `${lang}: feature title not rendered`).toContain(feature.title);
        expect(page.visible, `${lang}: feature text not rendered`).toContain(feature.text);
      }
    });

    test(`${lang}: BYO PostgreSQL is a sibling box inside the same feature grid`, async () => {
      const page = await pageOf(lang);
      const copy = copyFor(lang);
      const gridAt = page.html.indexOf('data-pg-grid');
      const enterpriseAt = page.html.indexOf('data-enterprise-section');
      expect(gridAt, `${lang}: data-pg-grid missing`).toBeGreaterThan(-1);
      expect(enterpriseAt, `${lang}: enterprise section missing`).toBeGreaterThan(gridAt);
      const grid = page.html.slice(gridAt, enterpriseAt);
      expect(grid, 'BYO must live inside the feature grid').toContain('data-byo-postgres');
      expect(grid).toContain(copy.postgres.features[0].title);
      expect(grid, 'grid must hold all five features plus the BYO sibling').toContain(copy.postgres.features[4].title);
      const byoAt = grid.indexOf('data-byo-postgres');
      const firstFeatureAt = grid.indexOf(copy.postgres.features[0].title);
      expect(byoAt, 'BYO must render after the feature boxes as their sibling').toBeGreaterThan(firstFeatureAt);
    });

    test(`${lang}: Enterprise/Redis renders all four product cards`, async () => {
      const page = await pageOf(lang);
      const copy = copyFor(lang);
      expect(copy.enterprise.cards).toHaveLength(4);
      for (const card of copy.enterprise.cards) {
        expect(page.visible, `${lang}: enterprise card title missing`).toContain(card.title);
        expect(page.visible, `${lang}: enterprise card text missing`).toContain(card.text);
      }
    });
  }
});

describe('P1 — replaceability is visually salient inside PostgreSQL and Enterprise, not buried in multicloud', () => {
  for (const lang of LANGS) {
    test(`${lang}: BYO rows render inside their own sections with exact localized labels`, async () => {
      const page = await pageOf(lang);
      const copy = copyFor(lang);
      const expected = BYO_LABELS[lang];

      expect(copy.postgres.byoLabel).toBe(expected.postgres);
      expect(copy.enterprise.byoLabel).toBe(expected.cache);
      expect(page.visible).toContain(expected.postgres);
      expect(page.visible).toContain(expected.cache);
      expect(page.visible).toContain(copy.postgres.byoText);
      expect(page.visible).toContain(copy.enterprise.byoText);

      const postgresAt = htmlIndexOfRendered(page.html, copy.postgres.title);
      const enterpriseAt = htmlIndexOfRendered(page.html, copy.enterprise.title);
      const openSourceAt = htmlIndexOfRendered(page.html, copy.openSource.title);
      const postgresSection = page.html.slice(postgresAt, enterpriseAt);
      const enterpriseSection = page.html.slice(enterpriseAt, openSourceAt);

      expect(postgresSection, `${lang}: postgres BYO row hook missing`).toContain('data-byo-postgres');
      expect(enterpriseSection, `${lang}: enterprise BYO row hook missing`).toContain('data-byo-enterprise');
      expect(postgresSection).toMatch(/border-emerald-|border-green-|bg-emerald-/);
      expect(enterpriseSection).toMatch(/border-sky-|border-red-|bg-sky-/);
    });

    test(`${lang}: component-specific replaceability leaves the multicloud paragraph`, () => {
      const copy = copyFor(lang);
      expect(copy.multicloud.text.includes('Valkey'), `${lang}: redis-specific row still buried in multicloud`).toBe(false);
      expect(copy.multicloud.text.includes('ElastiCache'), `${lang}: ElastiCache still buried in multicloud`).toBe(false);
      expect(copy.multicloud.text.includes('Cloud SQL'), `${lang}: postgres-specific row still buried in multicloud`).toBe(false);
      expect(String(copy.enterprise.byoText)).toContain('Valkey');
      expect(String(copy.enterprise.byoText)).toContain('ElastiCache');
      expect(String(copy.postgres.byoText)).toContain('Cloud SQL');
    });
  }
});

describe('P2 — visual defects V1/V2/V3 corrected as user-visible surface', () => {
  for (const lang of LANGS) {
    test(`${lang}: multicloud and modularity sticky headers both render badge chips`, async () => {
      const page = await pageOf(lang);
      const copy = copyFor(lang);
      expect(copy.multicloud.badge).toBe(MULTICLOUD_BADGES[lang]);
      expect(page.visible).toContain(MULTICLOUD_BADGES[lang]);
      expect(page.visible).toContain(copy.modularity.badge);

      const multicloudAt = htmlIndexOfRendered(page.html, copy.multicloud.title);
      const multicloudHeader = page.html.slice(Math.max(0, multicloudAt - 1200), multicloudAt);
      expect(multicloudHeader, `${lang}: multicloud badge must be a chip before the title`).toContain(MULTICLOUD_BADGES[lang]);
      expect(multicloudHeader).toMatch(/rounded-full border/);
    });

    test(`${lang}: collaboration renders six descriptive cards`, () => {
      const copy = copyFor(lang);
      expect(copy.collaboration.cards).toHaveLength(6);
      const titles = copy.collaboration.cards.map((card: { title: string }) => card.title);
      for (const title of COLLAB_NEW_CARD_TITLES[lang]) {
        expect(titles).toContain(title);
      }
    });

    test(`${lang}: former collaboration pills render as cards, never as bottom pill UI`, async () => {
      const page = await pageOf(lang);
      const copy = copyFor(lang);
      for (const title of COLLAB_NEW_CARD_TITLES[lang]) {
        expect(page.visible, `${lang}: collaboration card title missing`).toContain(title);
      }
      const collaborationAt = htmlIndexOfRendered(page.html, copy.collaboration.title);
      const securityAt = htmlIndexOfRendered(page.html, copy.security.title);
      const section = page.html.slice(collaborationAt, securityAt);
      expect(section).not.toContain('inline-flex items-center gap-2 rounded-full border border-violet-500/20');
      expect(section).not.toContain('inline-flex items-center gap-2 rounded-full border border-emerald-500/20');
      expect(copy.collaboration.techNote).toBeUndefined();
      expect(copy.collaboration.autoEnabled).toBeUndefined();
    });
  }

  test('fingerprint icon uses the complete Lucide verbatim path set — never hand-truncated', async () => {
    const page = await pageOf('en');
    for (const path of FINGERPRINT_LUCIDE_PATHS) {
      expect(page.html, `missing Lucide fingerprint path ${path}`).toContain(`d="${path}"`);
    }
  });

  test('triangle alert icon uses the Lucide verbatim path', async () => {
    const page = await pageOf('en');
    expect(page.html).toContain(`d="${TRIANGLE_ALERT_LUCIDE_PATH}"`);
  });
});

describe('P3 — bricks title option B is the localized end-user headline', () => {
  for (const lang of LANGS) {
    test(`${lang}: bricks title is option B and renders in the home`, async () => {
      const copy = copyFor(lang);
      const page = await pageOf(lang);
      expect(copy.bricks.title).toBe(BRICKS_TITLES[lang]);
      expect(page.visible).toContain(BRICKS_TITLES[lang]);
    });
  }
});

describe('KS — KMS secrets-never-retrievable card carries the four governing standards', () => {
  for (const lang of LANGS) {
    test(`${lang}: KMS renders the secrets-standards card with all four references end-user visible`, async () => {
      const page = await pageOf(lang);
      const copy = copyFor(lang);
      expect(page.status).toBe(200);

      const card = (copy.kms.cards as Array<{ title: string; cite: string; text: string }>).find((c) =>
        c.cite.includes('800-53'),
      );
      expect(card, `${lang}: kms secrets-standards card missing from copy`).toBeTruthy();
      expect(page.visible, `${lang}: card title not rendered`).toContain(card!.title);
      expect(page.visible, `${lang}: card text not rendered`).toContain(card!.text);

      for (const probe of [
        'ISO/IEC 27002:2022 5.17',
        'NIST SP 800-53 IA-5',
        'OWASP Secrets Management',
        '5(2)',
      ]) {
        expect(page.visible, `${lang}: missing normative reference ${probe}`).toContain(probe);
      }

      const kmsAt = htmlIndexOfRendered(page.html, copy.kms.title);
      const s3At = htmlIndexOfRendered(page.html, copy.s3.title);
      expect(kmsAt, `${lang}: kms section missing`).toBeGreaterThan(-1);
      expect(s3At, `${lang}: s3 section missing`).toBeGreaterThan(kmsAt);
      const kmsSection = page.html.slice(kmsAt, s3At);
      expect(kmsSection, `${lang}: the standards cite must live inside the KMS section`).toContain(
        'OWASP Secrets Management',
      );
      expect(kmsSection).toContain('800-53');
    });

    test(`${lang}: the card tells separation of duties as a product story, never a norm dump`, async () => {
      const copy = copyFor(lang);
      const card = (copy.kms.cards as Array<{ title: string; cite: string; text: string }>).find((c) =>
        c.cite.includes('800-53'),
      );
      expect(card, `${lang}: card missing`).toBeTruthy();
      // the normative references live ONLY in the cite line — the story text never
      // degenerates into a list of standard codes (end-user readability contract)
      expect(card!.text, 'story text must not mention standard codes').not.toContain('ISO/IEC');
      expect(card!.text).not.toContain('800-53');
      expect(card!.text).not.toContain('OWASP');
      expect(card!.title).not.toContain('ISO');
    });
  }
});
