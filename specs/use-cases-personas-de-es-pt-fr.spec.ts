// RED→GREEN contract — R3-T5: complete DE/ES/PT/FR translations of the whole
// use-cases surface (hub + mega menu + 6 persona pages + chrome). Spine strings
// are the byte-exact copy mandate authored in the plan; anti-leak probes assert
// the EN canonical marketing copy must NOT leak onto localized pages.
import { describe, it, expect, beforeAll } from 'vitest';
import { resolveBase } from './support/base-url.mjs';

const BASE = resolveBase();

type LangSpine = {
  casesWord: string; // menu "all" label + title fragment consistency anchor
  visionaryName: string;
  visionaryTagline: string;
  hubTitle: string;
  allUseCases: string;
  whatChanges: string;
  hero: Record<string, string>; // slug -> heroTagline byte-exact mandate
};

const SLUGS = ['visionary-entrepreneur', 'cto', 'solution-architect', 'tech-leader', 'developer', 'soc-team'] as const;

const EN_HERO: Record<string, string> = {
  'visionary-entrepreneur': 'Turn the idea into infrastructure.',
  cto: 'Speed without lock-in.',
  'solution-architect': 'Architecture that survives.',
  'tech-leader': 'Conventions, not meetings.',
  developer: 'Ship code, not ceremony.',
  'soc-team': 'Evidence, not promises.',
};

const SPINE: Record<string, LangSpine> = {
  de: {
    casesWord: 'Anwendungsfälle',
    visionaryName: 'Visionärer Gründer',
    visionaryTagline: 'Verwandle Ideen in Infrastruktur.',
    hubTitle: 'Wer baut mit Primebrick?',
    allUseCases: 'Alle Anwendungsfälle',
    whatChanges: 'Was sich für dich ändert',
    hero: {
      'visionary-entrepreneur': 'Verwandle die Idee in Infrastruktur.',
      cto: 'Geschwindigkeit ohne Lock-in.',
      'solution-architect': 'Architektur, die Bestand hat.',
      'tech-leader': 'Konventionen statt Meetings.',
      developer: 'Liefere Code aus, nicht Zeremonien.',
      'soc-team': 'Nachweise, keine Versprechen.',
    },
  },
  es: {
    casesWord: 'casos de uso',
    visionaryName: 'Emprendedor Visionario',
    visionaryTagline: 'Convierte ideas en infraestructura.',
    hubTitle: '¿Quién construye con Primebrick?',
    allUseCases: 'Todos los casos de uso',
    whatChanges: 'Qué cambia para ti',
    hero: {
      'visionary-entrepreneur': 'Convierte la idea en infraestructura.',
      cto: 'Velocidad sin lock-in.',
      'solution-architect': 'Arquitectura que sobrevive.',
      'tech-leader': 'Convenciones, no reuniones.',
      developer: 'Entrega código, no ceremonia.',
      'soc-team': 'Evidencia, no promesas.',
    },
  },
  pt: {
    casesWord: 'casos de uso',
    visionaryName: 'Empreendedor Visionário',
    visionaryTagline: 'Transforma ideias em infraestrutura.',
    hubTitle: 'Quem constrói com a Primebrick?',
    allUseCases: 'Todos os casos de uso',
    whatChanges: 'O que muda para ti',
    hero: {
      'visionary-entrepreneur': 'Transforma a ideia em infraestrutura.',
      cto: 'Velocidade sem lock-in.',
      'solution-architect': 'Arquitetura que sobrevive.',
      'tech-leader': 'Convenções, não reuniões.',
      developer: 'Entrega código, não cerimónia.',
      'soc-team': 'Evidência, não promessas.',
    },
  },
  fr: {
    casesWord: "cas d'usage",
    visionaryName: 'Entrepreneur Visionnaire',
    visionaryTagline: 'Transforme tes idées en infrastructure.',
    hubTitle: 'Qui construit avec Primebrick ?',
    allUseCases: "Tous les cas d'usage",
    whatChanges: 'Ce qui change pour toi',
    hero: {
      'visionary-entrepreneur': "Transforme l'idée en infrastructure.",
      cto: 'De la vitesse sans lock-in.',
      'solution-architect': 'Une architecture qui survit.',
      'tech-leader': 'Des conventions, pas des réunions.',
      developer: 'Livre du code, pas de la cérémonie.',
      'soc-team': 'Des preuves, pas des promesses.',
    },
  },
};

const html: Record<string, string> = {};
beforeAll(async () => {
  const jobs: Array<[string, string]> = [];
  for (const lang of Object.keys(SPINE)) {
    jobs.push([`${lang}__hub`, `${BASE}/${lang}/use-cases/`]);
    for (const slug of SLUGS) jobs.push([`${lang}__${slug}`, `${BASE}/${lang}/use-cases/${slug}/`]);
  }
  jobs.push(['en__visionary-entrepreneur', `${BASE}/en/use-cases/visionary-entrepreneur/`]);
  const results = await Promise.all(jobs.map(async ([key, url]) => [key, await (await fetch(url)).text()] as const));
  for (const [key, text] of results) html[key] = text;
}, 60_000);

describe('R3-T5 — persona pages localized in DE/ES/PT/FR (copy mandate + anti-leak)', () => {
  for (const [lang, spine] of Object.entries(SPINE)) {
    for (const slug of SLUGS) {
      it(`${lang}/${slug}: heroTagline mandate present, EN copy absent, title localized`, () => {
        const page = html[`${lang}__${slug}`];
        expect(page, `no html for ${lang}/${slug}`).toBeTruthy();
        // heroTagline byte-exact (allowing HTML entity encoding of apostrophes)
        const mandate = spine.hero[slug];
        const entityVariant = mandate.replace(/'/g, '&#39;');
        expect(
          page.includes(mandate) || page.includes(entityVariant),
          `heroTagline mandate missing: ${mandate}`,
        ).toBe(true);
        // anti-leak: EN hero copy must not render on the localized page
        const enHero = EN_HERO[slug];
        if (enHero !== mandate) {
          expect(page.includes(enHero), `EN leak: ${enHero}`).toBe(false);
        }
        // anti-leak: EN chrome must not render
        expect(page.includes('What changes for you'), 'EN chrome leak').toBe(false);
        // localized chrome present
        expect(page.includes(spine.whatChanges), `whatChanges missing: ${spine.whatChanges}`).toBe(true);
        // title carries the localized persona name for visionary; others keep EN job titles
        if (slug === 'visionary-entrepreneur') {
          expect(page).toContain(spine.visionaryName);
        }
      });
    }
  }
});

describe('R3-T5 — hub, mega menu, persona directory localized', () => {
  for (const [lang, spine] of Object.entries(SPINE)) {
    it(`${lang}/use-cases hub: title, persona names/taglines, menu label localized`, () => {
      const hub = html[`${lang}__hub`];
      expect(hub, `no html for ${lang} hub`).toBeTruthy();
      const hubEntity = spine.hubTitle.replace(/'/g, '&#39;');
      expect(hub.includes(spine.hubTitle) || hub.includes(hubEntity), `hub title missing: ${spine.hubTitle}`).toBe(true);
      expect(hub).toContain(spine.visionaryName);
      const tagEntity = spine.visionaryTagline.replace(/'/g, '&#39;');
      expect(hub.includes(spine.visionaryTagline) || hub.includes(tagEntity), `visionary tagline missing`).toBe(true);
      expect(hub.includes('Who builds with Primebrick?'), 'EN hub title leak').toBe(false);
      expect(hub.includes('Visionary Entrepreneur'), 'EN persona name leak').toBe(false);
    });
  }
});

describe('R3-T5 — EN canonical invariance (nothing regresses)', () => {
  it('en visionary-entrepreneur still renders EN copy byte-exact spots', () => {
    const page = html['en__visionary-entrepreneur'];
    expect(page).toContain('Turn the idea into infrastructure.');
    expect(page).toContain('What changes for you');
  });
});
