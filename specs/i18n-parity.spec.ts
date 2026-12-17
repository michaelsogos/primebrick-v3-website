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

describe('locale consistency — register and native terminology (user mandate 2026-12-15)', () => {
  function leaves(obj: Record<string, unknown>, out: string[] = []): string[] {
    for (const v of Object.values(obj)) {
      if (typeof v === 'string') out.push(v);
      else if (v && typeof v === 'object') leaves(v as Record<string, unknown>, out);
    }
    return out;
  }

  test('pt is uniformly Brazilian register — zero European teu/tua forms anywhere', () => {
    const bad = leaves(translations.pt as Record<string, unknown>).filter((s) => new RegExp('\\b(teu|tua|teus|tuas)\\b', 'i').test(s));
    expect(bad, `PT-PT forms survive: ${bad.slice(0, 3).join(' | ')}`).toEqual([]);
  });

  test('de uses native KI for generic AI references — only OpenAI and the AI Chat feature name survive', () => {
    // Germany is the opposite of Italy: KI is the everyday native norm (press,
    // government, EU "KI-Verordnung"); bare AI is an anglicism. "AI Chat" is the
    // cross-locale feature NAME and OpenAI the company — both legitimate.
    const bad = leaves(translations.de as Record<string, unknown>).filter((s) => new RegExp('(?<!Open)\\bAI\\b(?! Chat)').test(s));
    expect(bad, `bare AI anglicisms survive in de: ${bad.slice(0, 3).join(' | ')}`).toEqual([]);
  });

  test('de gdpr title is fully German — no english "By construction" fragment', () => {
    const title = (translations.de as { gdpr: { title: string } }).gdpr.title;
    expect(title).not.toContain('By construction');
    expect(title).toContain('Per Konstruktion');
  });
});

describe('localization audit fixes — user decisions 2026-12-16 (plan feature-website-i18n-audit)', () => {
  function leaves(obj: Record<string, unknown>, out: string[] = []): string[] {
    for (const v of Object.values(obj)) {
      if (typeof v === 'string') out.push(v);
      else if (v && typeof v === 'object') leaves(v as Record<string, unknown>, out);
    }
    return out;
  }

  test('the regulation name is natively localized — zero GDPR in de/es/pt/fr, verbatim in en+it', () => {
    // The EU itself localizes the regulation name: DSGVO (de), RGPD (es/pt/fr) —
    // amazon.fr writes RGPD, microsoft.de writes DSGVO. Italy is the exception
    // that natively uses GDPR, so en+it keep it verbatim (guard pin below).
    for (const l of ['de', 'es', 'pt', 'fr']) {
      const bad = leaves((translations as Record<string, unknown>)[l] as Record<string, unknown>).filter((s) => s.includes('GDPR'));
      expect(bad, `${l}: non-localized GDPR survives: ${bad.slice(0, 2).join(' | ')}`).toEqual([]);
    }
    expect(
      leaves(translations.en as Record<string, unknown>).some((s) => s.includes('GDPR')),
      'en must keep GDPR verbatim',
    ).toBe(true);
    expect(
      leaves(translations.it as Record<string, unknown>).some((s) => s.includes('GDPR')),
      'it must keep GDPR verbatim (native Italian usage)',
    ).toBe(true);
  });

  test('de never uses the pseudo-words governtiert/governten/governiert — native Governance restructure', () => {
    // "governtiert" is a malformed hybrid that exists in neither language; the
    // oracle (it) uses the fully native "governate". German natively restructures
    // around the accepted noun "Governance".
    const bad = leaves(translations.de as Record<string, unknown>).filter((s) => /governt|governier/i.test(s));
    expect(bad, `de pseudo-forms survive: ${bad.slice(0, 2).join(' | ')}`).toEqual([]);
    const all = leaves(translations.de as Record<string, unknown>).join(' ');
    expect(all).toContain('KI unter Governance');
    expect(all).toContain('über APIs unter Governance');
    expect(all).toContain('KI-Chat unter Governance');
  });

  test('bricks /DATA card uses the native emphasized connective — no bare uppercase AND outside en', () => {
    // The uppercase connective is deliberate emphasis from the en oracle; de/fr
    // already localize both occurrences — it/es/pt were internally inconsistent
    // (native connective in the tagline, english AND in the /DATA card).
    const card = (l: string) =>
      leaves(get((translations as Record<string, unknown>)[l], 'bricks') as Record<string, unknown>)
        .filter((s) => s.includes('PostgreSQL'))
        .sort((a, b) => b.length - a.length)[0] ?? '';
    expect(card('it'), 'it: native E like the ratified tagline').toContain('server DB E server vector');
    expect(card('es'), 'es: native Y').toContain('servidor BD Y servidor vector');
    expect(card('pt'), 'pt: native E').toContain('servidor BD E servidor vector');
    expect(card('en'), 'en oracle keeps AND').toContain('DB server AND vector server');
    expect(card('de'), 'de already correct — guard').toContain('DB-Server UND Vektorserver');
    expect(card('fr'), 'fr already correct — guard').toContain('serveur BD ET serveur vectoriel');
  });

  test('native phrasing polish — de casing/loanwords and fr bare-verb anglicisms (user: sistema anche questi)', () => {
    // Round-2 judgment fixes, exact end-user strings — plan feature-website-i18n-audit.
    const deAll = leaves(translations.de as Record<string, unknown>).join(' ');
    expect(deAll, 'de: lowercase deine mid-sentence, consistent within the same sentence').not.toContain('Scheibe: Deine Nutzer');
    expect(deAll).toContain('Scheibe: deine Nutzer');
    expect(deAll, 'de: no awkward shipped-loanword — native in Produktion like oracle in produzione').not.toContain('heute shipped');
    expect(deAll).toContain('heute bereits in Produktion');
    const frAll = leaves(translations.fr as Record<string, unknown>).join(' ');
    expect(frAll, 'fr: drill is not a french verb').not.toContain('cellule drill');
    expect(frAll).toContain('cellule mène jusqu');
    expect(frAll, 'fr: se review pseudo-reflexive — native relecture').not.toContain('se review');
    expect(frAll).toContain('se relit comme le travail');
  });
});

describe('product-story surface — ratified standards claims (plan feature-website-product-story, user 2026-12-16)', () => {
  function leaves(obj: Record<string, unknown>, out: string[] = []): string[] {
    for (const v of Object.values(obj)) {
      if (typeof v === 'string') out.push(v);
      else if (v && typeof v === 'object') leaves(v as Record<string, unknown>, out);
    }
    return out;
  }

  test('NIST SP 800-57 key management is cited on the FLE crypto-shredding card in all six locales', () => {
    // Ratified commitment crm-customer-model-local-address.md:358 — crypto-shredding IS the
    // destruction phase of the key lifecycle, and 800-57 is THE key management standard.
    for (const l of langs) {
      const cite = leaves(get(translations[l], 'fle') as Record<string, unknown>).find((s) => s.includes('800-88')) ?? '';
      expect(cite, `${l}: FLE erase-card cite carries 800-57 next to 800-88`).toContain('NIST SP 800-57 key management');
    }
  });

  test('the ratified MFA claim is complete — CISA ZTMM + phishing-resistant Optimal tier in all six locales', () => {
    // feature-mfa-2fa-plan.md:328-344 ratified THREE frameworks; the site carried only
    // NIS2+ISO27001. Binding constraint: "aligned with", never "certified".
    for (const l of langs) {
      const all = leaves(translations[l] as Record<string, unknown>).join(' ');
      expect(all, `${l}: CISA ZTMM present`).toContain('CISA Zero Trust Maturity Model v2.0');
      expect(all, `${l}: phishing-resistant passkey claim`).toContain('phishing-resistant');
      expect(all, `${l}: Optimal tier`).toContain('Optimal');
    }
  });
});

describe('KMS + S3 dedicated home sections — user: sono prodotto, sezione dedicata (2026-12-16)', () => {
  function leaves(obj: Record<string, unknown>, out: string[] = []): string[] {
    for (const v of Object.values(obj)) {
      if (typeof v === 'string') out.push(v);
      else if (v && typeof v === 'object') leaves(v as Record<string, unknown>, out);
    }
    return out;
  }

  test('kms section exists with 7 cards in all six locales — scale-to-zero + custody + secrets-standards concepts inviolable', () => {
    // Verbatim concepts feature-field-security-fle.md:879 — cost zero because always off
    // thanks to the mesh, ceremonial recovery, custody unification, nothing hardcoded.
    // Count updated 6→7 by the KMS-SECRETS-STANDARDS batch (2026-12-15 sera, user-ratified
    // in feature-website-product-story.md): the secrets-never-retrievable card carries
    // ISO/IEC 27002:2022 5.17, NIST SP 800-53 IA-5, OWASP Secrets Management, GDPR art. 5(2).
    for (const l of langs) {
      const kms = get(translations[l], 'kms') as { cards?: unknown[]; title?: string; badge?: string };
      expect(kms?.cards?.length, `${l}: kms 7 cards`).toBe(7);
      const all = leaves(kms as Record<string, unknown>).join(' ');
      expect(all, `${l}: scale-to-zero economics claim`).toContain('scale-to-zero');
      expect(all, `${l}: key management standard`).toContain('NIST SP 800-57');
      expect(all, `${l}: ceremony`).toMatch(/ceremony|cerimonia|Zeremonie|ceremonia|cérémonie/i);
      expect(all, `${l}: secrets management standard`).toContain('NIST SP 800-53 IA-5');
      expect(all, `${l}: authentication-information control`).toContain('ISO/IEC 27002:2022 5.17');
      expect(all, `${l}: OWASP secrets management practice`).toContain('OWASP Secrets Management');
    }
  });

  test('s3 section exists with 6 cards in all six locales — capabilities honest to the proven substance', () => {
    // Directive arch-object-storage.md:158 — capabilities x/y/z: S3-compatible, SeaweedFS
    // cluster, never blobs in PG, malware scanning, BE shield, backoffice-managed.
    for (const l of langs) {
      const s3 = get(translations[l], 's3') as { cards?: unknown[] };
      expect(s3?.cards?.length, `${l}: s3 6 cards`).toBe(6);
      const all = leaves(s3 as Record<string, unknown>).join(' ');
      expect(all, `${l}: S3 compatibility`).toContain('S3');
      expect(all, `${l}: cluster engine named`).toContain('SeaweedFS');
      expect(all, `${l}: scanning engine named`).toContain('ClamAV');
    }
  });
});
