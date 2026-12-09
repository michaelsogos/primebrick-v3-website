import type { LangCopy, PersonasCopy } from './types';

// Shared persona copy — single source consumed by both the use-cases hub
// (name + tagline + description) and the nav mega menu (name + tagline),
// so the two surfaces can never drift apart.
export const personasCopy: LangCopy<PersonasCopy> = {
  en: {
    'visionary-entrepreneur': {
      name: 'Visionary Entrepreneur',
      tagline: 'Turn ideas into infrastructure.',
      description:
        'AI-native backoffice, multi-tenant SaaS readiness, and an architecture that grows with your ambition — without license fees eating your runway.',
    },
    cto: {
      name: 'CTO',
      tagline: 'Speed without lock-in.',
      description:
        'MIT-licensed, inspectable, deployable anywhere. Ship faster, pass audits, scale from MVP to enterprise — no platform team required.',
    },
    'solution-architect': {
      name: 'Solution Architect',
      tagline: 'Architecture that survives.',
      description:
        'A layered, modular architecture that scales from a single container to multi-region enterprise without rewrites.',
    },
    'tech-leader': {
      name: 'Tech Leader',
      tagline: 'Conventions, not meetings.',
      description:
        'Onboard new developers in hours, not weeks. Standards are enforced by the framework, not by code review comments.',
    },
    developer: {
      name: 'Developer',
      tagline: 'Ship code, not ceremony.',
      description:
        'Scaffold entities, generate CRUD, ship features. The framework handles auth, RBAC, caching and audit — you write business logic.',
    },
    'soc-team': {
      name: 'SOC Team',
      tagline: 'Evidence, not promises.',
      description:
        'Tamper-evident audit logs, field-level access reviews, real-time security signals, and downloadable compliance evidence with file:line references.',
    },
  },
  it: {
    'visionary-entrepreneur': {
      name: 'Imprenditore Visionario',
      tagline: 'Trasforma le idee in infrastruttura.',
      description:
        "Backoffice AI-native, prontezza SaaS multi-tenant e un'architettura che cresce con la tua ambizione — senza licenze che bruciano il runway.",
    },
    cto: {
      name: 'CTO',
      tagline: 'Velocità senza lock-in.',
      description:
        'Licenza MIT, ispezionabile, deployabile ovunque. Rilascia più in fretta, supera gli audit, scala da MVP a enterprise — senza bisogno di un platform team.',
    },
    'solution-architect': {
      name: 'Solution Architect',
      tagline: 'Architettura che sopravvive.',
      description:
        "Un'architettura modulare a layer che scala da un singolo container al multi-region enterprise senza rewrite.",
    },
    'tech-leader': {
      name: 'Tech Leader',
      tagline: 'Convenzioni, non riunioni.',
      description:
        'Onboarding dei nuovi developer in ore, non in settimane. Gli standard li impone il framework, non i commenti in code review.',
    },
    developer: {
      name: 'Developer',
      tagline: 'Rilascia codice, non cerimonie.',
      description:
        'Scaffold delle entity, CRUD generato, feature in produzione. Auth, RBAC, caching e audit li gestisce il framework — tu scrivi la business logic.',
    },
    'soc-team': {
      name: 'SOC Team',
      tagline: 'Evidenze, non promesse.',
      description:
        'Audit log tamper-evident, access review a livello di campo, security signal in tempo reale ed evidenze di compliance scaricabili con riferimenti file:riga.',
    },
  },
};
