/**
 * i18n parity — every locale carries the same keyset, no silent en fallback.
 * Born from the user question 2026-12-15: "tutte le lingue di home sono
 * allineate tra tutte?" — the answer is enforced here permanently, not probed once.
 */
import { describe, test, expect } from 'vitest';
import { translations, LANGUAGES } from '../src/i18n/translations';

function leafPaths(obj: Record<string, unknown>, prefix: string, out: Set<string>): Set<string> {
  for (const k of Object.keys(obj)) {
    const v = obj[k];
    const p = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === 'object') leafPaths(v as Record<string, unknown>, p, out);
    else out.add(p);
  }
  return out;
}

function get(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((o, k) => (o as Record<string, unknown> | undefined)?.[k], obj);
}

const langs = LANGUAGES.map((l) => l.code);
const sets: Record<string, Set<string>> = {};
for (const l of langs) sets[l] = leafPaths(translations[l] as Record<string, unknown>, '', new Set());

describe('i18n parity — keyset alignment across all six locales', () => {
  test('every locale exposes exactly the en keyset — zero missing, zero extra', () => {
    const base = sets['en'];
    for (const l of langs) {
      const missing = [...base].filter((p) => !sets[l].has(p));
      const extra = [...sets[l]].filter((p) => !base.has(p));
      expect(missing, `${l}: missing keys vs en`).toEqual([]);
      expect(extra, `${l}: extra keys vs en`).toEqual([]);
    }
  });

  test('home narrative keys are never identical to en — no silent untranslated fallback', async () => {
    // Values that coincidentally match en (brand nouns, very short labels) are
    // legitimate; the pin covers the long narrative copy where identity means fallback.
    const homeKeys = [...sets['en']].filter(
      (p) => /^(thesis|story|vp|aiNative|gdpr)\./.test(p) && !p.endsWith('.cite'),
    );
    expect(homeKeys.length, 'sanity: the injected home narrative keys exist').toBeGreaterThan(30);
    for (const l of langs.filter((x) => x !== 'en')) {
      const lazy = homeKeys.filter((p) => {
        const v = get(translations[l], p);
        return typeof v === 'string' && v.length > 40 && v === get(translations.en, p);
      });
      expect(lazy, `${l}: long narrative strings identical to en — untranslated fallback`).toEqual([]);
    }
  });
});
