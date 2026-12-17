// End-user contract, R3-T3 (user directive: copy agent-written, audience
// founders/CEO/CTO): the six persona pages render ITALIAN on /it/ — the
// mandated spine verbatim, common chrome localized, zero English leakage
// in marketing copy. EN rendering must stay invariant (regression net).
// Requires the dev server on http://localhost:4321 (override with BASE_URL).
import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const envBase = process.env.BASE_URL ?? '';
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

async function fetchText(path: string): Promise<string> {
  const res = await fetch(`${BASE}${path}`);
  if (!res.ok) throw new Error(`fetch ${path} failed: ${res.status}`);
  return res.text();
}

interface PersonaProbe {
  key: string;
  heroTaglineIt: string;
  metaTitleIt: string;
  faqTitleIt: string;
  enLeak: string;
  heroTaglineEn: string;
}

const PROBES: PersonaProbe[] = [
  {
    key: 'visionary-entrepreneur',
    heroTaglineIt: "Trasforma l'idea in infrastruttura.",
    metaTitleIt: "PrimeBrick — Casi d'Uso: Imprenditore Visionario",
    faqTitleIt: 'FAQ Imprenditore Visionario',
    enLeak: 'You need to validate fast and scale faster',
    heroTaglineEn: 'Turn the idea into infrastructure.',
  },
  {
    key: 'cto',
    heroTaglineIt: 'Velocità senza lock-in.',
    metaTitleIt: "PrimeBrick — Casi d'Uso: CTO",
    faqTitleIt: 'FAQ CTO',
    enLeak: 'You own speed, cost, and risk',
    heroTaglineEn: 'Speed without lock-in.',
  },
  {
    key: 'solution-architect',
    heroTaglineIt: 'Architettura che sopravvive.',
    metaTitleIt: "PrimeBrick — Casi d'Uso: Solution Architect",
    faqTitleIt: 'FAQ Solution Architect',
    enLeak: 'You design systems that last',
    heroTaglineEn: 'Architecture that survives.',
  },
  {
    key: 'tech-leader',
    heroTaglineIt: 'Convenzioni, non riunioni.',
    metaTitleIt: "PrimeBrick — Casi d'Uso: Tech Leader",
    faqTitleIt: 'FAQ Tech Leader',
    enLeak: 'You own standards, onboarding, and code quality',
    heroTaglineEn: 'Conventions, not meetings.',
  },
  {
    key: 'developer',
    heroTaglineIt: 'Rilascia codice, non cerimonie.',
    metaTitleIt: "PrimeBrick — Casi d'Uso: Developer",
    faqTitleIt: 'FAQ Developer',
    enLeak: 'You write business logic. The framework handles',
    heroTaglineEn: 'Ship code, not ceremony.',
  },
  {
    key: 'soc-team',
    heroTaglineIt: 'Evidenze, non promesse.',
    metaTitleIt: "PrimeBrick — Casi d'Uso: SOC Team",
    faqTitleIt: 'FAQ SOC Team',
    enLeak: 'You watch the system, investigate incidents',
    heroTaglineEn: 'Evidence, not promises.',
  },
];

// HTML-escape the way the rendered page does (apostrophes may be entities)
function htmlVariants(s: string): string[] {
  return [s, s.replace(/'/g, '&#x27;'), s.replace(/'/g, '&#39;'), s.replace(/'/g, '&apos;')];
}
function containsAny(html: string, s: string): boolean {
  return htmlVariants(s).some((v) => html.includes(v));
}

describe.each(PROBES)('persona $key — Italian rendering on /it/', (probe) => {
  it('renders the mandated Italian spine (hero, meta, faq title) verbatim', async () => {
    const html = await fetchText(`/it/use-cases/${probe.key}/`);
    expect(containsAny(html, probe.heroTaglineIt), `heroTagline IT missing`).toBe(true);
    expect(containsAny(html, probe.metaTitleIt), `metaTitle IT missing`).toBe(true);
    expect(containsAny(html, probe.faqTitleIt), `faqTitle IT missing`).toBe(true);
  });

  it('renders the shared chrome in Italian', async () => {
    const html = await fetchText(`/it/use-cases/${probe.key}/`);
    expect(containsAny(html, 'Cosa cambia per te'), 'whatChanges title').toBe(true);
    expect(containsAny(html, 'Le funzionalità che userai'), 'capabilities title').toBe(true);
    expect(containsAny(html, 'Contattaci'), 'contact CTA').toBe(true);
  });

  it('leaks zero English marketing copy', async () => {
    const html = await fetchText(`/it/use-cases/${probe.key}/`);
    expect(html.includes(probe.enLeak), `EN leak: "${probe.enLeak}"`).toBe(false);
    expect(html.includes(probe.heroTaglineEn), `EN tagline leak`).toBe(false);
  });

  it('keeps EN rendering invariant on /en/', async () => {
    const html = await fetchText(`/en/use-cases/${probe.key}/`);
    expect(html.includes(probe.heroTaglineEn), 'EN tagline missing').toBe(true);
    expect(html.includes(probe.enLeak), 'EN intro missing').toBe(true);
  });

  it('structural: page module carries an it entry', () => {
    const mod = join(__dirname, `../src/i18n/use-cases/pages/${probe.key}.ts`);
    expect(existsSync(mod), `module missing`).toBe(true);
    const src = readFileSync(mod, 'utf8');
    expect(/^\s+it:\s*\{/m.test(src), `no it entry in ${probe.key}.ts`).toBe(true);
  });
});
