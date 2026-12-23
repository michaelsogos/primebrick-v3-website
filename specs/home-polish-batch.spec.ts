import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';

/**
 * Home polish batch — end-user contract for the 2026-12-16 refinement round.
 * Every assertion pins a user-visible property of the home page:
 *   H2  badge hue coherent with its section gradient; sticky headers uniform;
 *       security card icons; compliance gradient red-tending (SECOPS/AUTH)
 *   H3  no chip UI inside gdpr/fle/kms/s3 cards — cite survives as sober text
 *   H4  replaceability honesty lines (Key Vault / ElastiCache / Entra / BYO)
 *       and the open-source heart link to the thank-you page
 */
const astro = readFileSync('src/pages/[lang]/home-classic.astro', 'utf-8');
const translations = readFileSync('src/i18n/translations.ts', 'utf-8');

const LANGS = ['en', 'it', 'de', 'es', 'pt', 'fr'];

function langBlock(lang: string): string {
  const start = translations.indexOf(`  ${lang}: {`);
  const next = LANGS.map((l) => translations.indexOf(`  ${l}: {`, start + 5)).filter((i) => i > start);
  const end = next.length ? Math.min(...next) : translations.length;
  return translations.slice(start, end);
}

describe('H2 — badge/gradient coherence + sticky + icons + compliance red', () => {
  it('compliance title gradient is red-tending (SECOPS/AUTH), never violet/purple', () => {
    const sec = astro.indexOf('securityCompliance.title');
    const chunk = astro.slice(Math.max(0, sec - 500), sec);
    expect(chunk).not.toMatch(/violet-400 via-purple-400/);
    const line = astro.slice(astro.lastIndexOf('bg-gradient-to-r', sec), sec);
    expect(line).toMatch(/red|rose/);
  });

  it('security badge hue matches its red/rose gradient — never amber', () => {
    const sec = astro.indexOf('t.security.badge');
    const chunk = astro.slice(sec - 600, sec);
    expect(chunk).toMatch(/text-red-300|text-rose-300/);
    expect(chunk).not.toMatch(/text-amber-300/);
  });

  it('posture badge hue matches its yellow/amber gradient — never red', () => {
    const sec = astro.indexOf('t.securityPosture.badge');
    const chunk = astro.slice(sec - 600, sec);
    expect(chunk).toMatch(/text-amber-300|text-yellow-300/);
    expect(chunk).not.toMatch(/text-red-300/);
  });

  it('security/posture/compliance cards render icons — svg inside card mapping', () => {
    for (const key of ['security.cards.map', 'securityPosture.cards.map', 'securityCompliance.cards.map']) {
      const idx = astro.indexOf(key);
      expect(idx, key).toBeGreaterThan(-1);
      const cardBlock = astro.slice(idx, idx + 700);
      expect(cardBlock, `${key} card has icon`).toMatch(/<svg/);
    }
  });

  it('sticky headers uniform: gdpr/fle/kms/s3 + security sections are sticky', () => {
    const stickyCount = (astro.match(/sticky top-24/g) ?? []).length;
    expect(stickyCount).toBeGreaterThanOrEqual(9);
  });
});

describe('H3 — no chip UI inside gdpr/fle/kms/s3 cards, cite as sober text', () => {
  it('card rendering never uses chip arrays for gdpr/fle/kms/s3', () => {
    expect(astro).not.toMatch(/GDPR_CHIPS\[/);
    expect(astro).not.toMatch(/FLE_CHIPS\[/);
    expect(astro).not.toMatch(/KMS_CHIPS\[/);
    expect(astro).not.toMatch(/S3_CHIPS\[/);
  });

  it('cite survives as subdued inline text, not a bordered chip', () => {
    const matches = astro.match(/card-cite/g) ?? [];
    expect(matches.length).toBeGreaterThanOrEqual(4);
  });
});

describe('H4 — replaceability honesty + heart link, x6', () => {
  for (const lang of LANGS) {
    it(`${lang}: KMS names Azure Key Vault + Google Cloud KMS`, () => {
      const block = langBlock(lang);
      expect(block).toContain('Key Vault');
      expect(block).toContain('Cloud KMS');
    });

    it(`${lang}: auth federation names Entra + Keycloak`, () => {
      expect(langBlock(lang)).toContain('Entra');
      expect(langBlock(lang)).toContain('Keycloak');
    });

    it(`${lang}: redis names Valkey + ElastiCache`, () => {
      expect(langBlock(lang)).toContain('Valkey');
      expect(langBlock(lang)).toContain('ElastiCache');
    });
  }

  it('openSource section links the thank-you page with a heart', () => {
    expect(astro).toMatch(/thank-you[^"]*"|href=\{[^}]*thank-you/);
    const idx = astro.indexOf('thank-you');
    const near = astro.slice(Math.max(0, idx - 400), idx + 400);
    expect(near).toMatch(/heart|Heart/i);
  });
});

describe('heartlink label — direction explicit (we thank open source), x6', () => {
  const EXPECT: Record<string, string> = {
    en: 'Our thanks to open source',
    it: "Il nostro grazie all'open source",
    de: 'Unser Dank an Open Source',
    es: 'Nuestro agradecimiento al open source',
    pt: 'O nosso agradecimento ao open source',
    fr: "Nos remerciements à l'open source",
  };
  for (const lang of ['en','it','de','es','pt','fr']) {
    it(lang + ': heartLink carries explicit direction', () => {
      expect(langBlock(lang)).toContain('heartLink:');
      const block = langBlock(lang);
      const m = block.match(/heartLink: '((?:[^'\\]|\\.)*)'/);
      expect(m, lang + ' heartLink present').toBeTruthy();
      const val = m![1].replace(/\\'/g, "'");
      expect(val).toBe(EXPECT[lang]);
    });
  }
});
