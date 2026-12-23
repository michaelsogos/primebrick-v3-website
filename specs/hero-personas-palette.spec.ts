// End-user contract, user directives 2026-12-09:
// 1. rotating claims address PERSONAS — every phrase carries an explicit
//    persona anchor noun, never a bare elliptical relative clause
//    ("for who start…" / "per che partono…" are broken grammar);
// 2. rotating-claim gradients must NOT use the brand-identity family
//    (sky/indigo/cyan/violet) — those are reserved for the
//    BACKOFFICE + PLATFORM hero accent;
// 3. subheadline positioning aligned to platform in all six languages.
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { translations, LANGUAGES } from '../src/i18n/translations';

const langs = LANGUAGES.map((l) => l.code);

// persona anchors per language — the audience the site actually addresses
// (persona names + craft nouns), matched case-insensitively.
// note: \b is ASCII-only in JS — accented initials (équipes…) need
// unicode-aware boundaries instead.
const PERSONA_ANCHORS: Record<string, RegExp> = {
  en: /(?<![\p{L}\p{N}])(builders?|architects?|ctos?|entrepreneurs?|tech leaders?|developers?|engineers?|founders?|soc teams?|solution architects?|tech factories)(?![\p{L}\p{N}])/iu,
  it: /(?<![\p{L}\p{N}])(builder|architett[oi]|cto|imprenditor[ie]|tech leader|sviluppator[ie]|ingegner[ie]|founder|fondator[ie]|team soc|solution architect|fabbriche tech)(?![\p{L}\p{N}])/iu,
  de: /(?<![\p{L}\p{N}])(builder|architekten?|ctos?|unternehmer|tech-leader|entwickler|ingenieure?|gründer|soc-teams?|solution architects?|tech-fabriken)(?![\p{L}\p{N}])/iu,
  es: /(?<![\p{L}\p{N}])(builders?|arquitectos?|ctos?|emprendedor(es)?|tech leaders?|desarrollador(es)?|ingenieros?|fundador(es)?|equipos? soc|solution architects?|fábricas tech)(?![\p{L}\p{N}])/iu,
  pt: /(?<![\p{L}\p{N}])(builders?|arquitetos?|ctos?|empreendedor(es)?|tech leaders?|desenvolvedor(es)?|engenheiros?|fundador(es)?|equipes? soc|solution architects?|fábricas tech)(?![\p{L}\p{N}])/iu,
  fr: /(?<![\p{L}\p{N}])(builders?|architectes?|cto|entrepreneurs?|tech leaders?|développeurs?|ingénieurs?|fondateurs?|équipes? soc|solution architects?|usines tech)(?![\p{L}\p{N}])/iu,
};

// broken elliptical openers — a rotation starting like this cannot compose
// with the static "…platform for/per/für/para/pour" prefix.
const BROKEN_OPENERS = /^(who|that|tired of|che |chi |stanchi|die |das |que |cansados|qui |fatigués)/i;

describe('rotating claims — persona-anchored grammar (no generic teams)', () => {
  for (const lang of langs) {
    const t = translations[lang as keyof typeof translations];
    it(`${lang}: all 13 phrases survive`, () => {
      expect(t.hero.rotatingPhrases).toHaveLength(13);
    });
    it(`${lang}: every phrase carries a persona anchor and no broken opener`, () => {
      for (const phrase of t.hero.rotatingPhrases) {
        expect(
          PERSONA_ANCHORS[lang].test(phrase),
          `${lang}: no persona anchor in "${phrase}"`,
        ).toBe(true);
        expect(
          BROKEN_OPENERS.test(phrase.trim()),
          `${lang}: broken elliptical opener in "${phrase}"`,
        ).toBe(false);
      }
    });
    it(`${lang}: no phrase addresses generic "teams" as the audience`, () => {
      for (const phrase of t.hero.rotatingPhrases) {
        // "SOC team(s)" is a persona proper name — allowed; bare generic
        // teams/team as the audience anchor is the banned lazy noun.
        const scrubbed = phrase.replace(/soc[ -]?teams?/gi, '');
        expect(/\bteams\b/i.test(scrubbed), `${lang}: generic "teams" in "${phrase}"`).toBe(false);
      }
    });
  }
});

describe('rotating palette census — brand family reserved', () => {
  const BRAND_FAMILY = ['#38bdf8', '#818cf8', '#22d3ee', '#a78bfa']; // sky/indigo/cyan/violet-400
  it('no rotating gradient endpoint belongs to the sky/indigo/cyan/violet family', () => {
    const src = readFileSync(join(__dirname, '../src/components/svelte/RotatingHeadline.svelte'), 'utf8');
    const hexes = [...src.matchAll(/\{ from: '(#[0-9a-f]{6})', to: '(#[0-9a-f]{6})' \}/gi)]
      .flatMap((m) => [m[1].toLowerCase(), m[2].toLowerCase()]);
    expect(hexes.length).toBeGreaterThan(0);
    for (const hex of hexes) {
      expect(BRAND_FAMILY, `brand-family hex ${hex} leaked into rotating palettes`).not.toContain(hex);
    }
  });
  it('the last phrase carries a gradient no other slogan uses (user 2026-12-23)', () => {
    const src = readFileSync(join(__dirname, '../src/components/svelte/RotatingHeadline.svelte'), 'utf8');
    const unique = src.match(/uniqueGradient\s*=\s*\{ from: '(#[0-9a-f]{6})', to: '(#[0-9a-f]{6})' \}/i);
    expect(unique, 'uniqueGradient missing').toBeTruthy();
    const paletteBlock = src.match(/gradientPalettes\s*=\s*\[([\s\S]*?)\]/);
    const shared = [...paletteBlock![1].matchAll(/#[0-9a-fA-F]{6}/g)].map((m) => m[0].toLowerCase());
    expect(shared).not.toContain(unique![1].toLowerCase());
    expect(shared).not.toContain(unique![2].toLowerCase());
    for (const lang of langs) {
      const phrases = translations[lang as keyof typeof translations].hero.rotatingPhrases;
      expect(phrases[phrases.length - 1], `${lang}: last phrase is the SaaS/PaaS one`).toMatch(/SaaS/);
      expect(phrases[phrases.length - 1], `${lang}: last phrase is the SaaS/PaaS one`).toMatch(/PaaS/);
    }
  });
  it('every palette entry is a real gradient (from ≠ to), not a flat duplicate', () => {
    const src = readFileSync(join(__dirname, '../src/components/svelte/RotatingHeadline.svelte'), 'utf8');
    const pairs = [...src.matchAll(/\{ from: '(#[0-9a-f]{6})', to: '(#[0-9a-f]{6})' \}/gi)];
    expect(pairs.length).toBeGreaterThan(0);
    for (const [, from, to] of pairs) {
      expect(from.toLowerCase() === to.toLowerCase(), `flat fake gradient ${from}→${to}`).toBe(false);
    }
  });
});

describe('subheadline — platform positioning aligned', () => {
  const PLATFORM_WORD: Record<string, RegExp> = {
    en: /\bplatform\b/i, it: /\bpiattaforma\b/i, de: /\bplattform\b/i,
    es: /\bplataforma\b/i, pt: /\bplataforma\b/i, fr: /\bplateforme\b/i,
  };
  for (const lang of langs) {
    const t = translations[lang as keyof typeof translations];
    it(`${lang}: subheadline says platform, not framework`, () => {
      expect(PLATFORM_WORD[lang].test(t.hero.subheadline), `${lang}: no platform word in subheadline`).toBe(true);
      expect(/\bframework\b/i.test(t.hero.subheadline), `${lang}: still says framework`).toBe(false);
    });
  }
});
