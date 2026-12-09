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
  de: {
    'visionary-entrepreneur': {
      name: 'Visionärer Gründer',
      tagline: 'Verwandle Ideen in Infrastruktur.',
      description:
        'AI-natives Backoffice, multi-tenant SaaS ab dem ersten Tag und eine Architektur, die mit deinem Anspruch wächst — ohne Lizenzgebühren, die deinen Runway auffressen.',
    },
    cto: {
      name: 'CTO',
      tagline: 'Geschwindigkeit ohne Lock-in.',
      description:
        'MIT-lizenziert, überprüfbar, überall deploybar. Liefere schneller aus, bestehe Audits, skaliere vom MVP zum Enterprise — ganz ohne Platform Team.',
    },
    'solution-architect': {
      name: 'Solution Architect',
      tagline: 'Architektur, die Bestand hat.',
      description:
        'Eine modulare Layer-Architektur, die von einem einzigen Container bis zur multi-region Enterprise-Umgebung skaliert — ohne Rewrite.',
    },
    'tech-leader': {
      name: 'Tech Leader',
      tagline: 'Konventionen statt Meetings.',
      description:
        'Neue Developer sind in Stunden statt Wochen startklar. Standards erzwingt das Framework, nicht Kommentare im Code Review.',
    },
    developer: {
      name: 'Developer',
      tagline: 'Liefere Code aus, nicht Zeremonien.',
      description:
        'Scaffold Entities, generiere CRUD, liefere Features aus. Auth, RBAC, Caching und Audit übernimmt das Framework — du schreibst die Business Logic.',
    },
    'soc-team': {
      name: 'SOC Team',
      tagline: 'Nachweise, keine Versprechen.',
      description:
        'Tamper-evidente Audit-Logs, Access Reviews auf Feldebene, Security-Signale in Echtzeit und herunterladbare Compliance-Nachweise mit file:line-Referenzen.',
    },
  },
  es: {
    'visionary-entrepreneur': {
      name: 'Emprendedor Visionario',
      tagline: 'Convierte ideas en infraestructura.',
      description:
        'Backoffice AI-native, SaaS multi-tenant desde el primer día y una arquitectura que crece con tu ambición — sin licencias que consuman tu runway.',
    },
    cto: {
      name: 'CTO',
      tagline: 'Velocidad sin lock-in.',
      description:
        'Licencia MIT, inspeccionable, deploy en cualquier lugar. Entrega más rápido, supera auditorías, escala del MVP a enterprise — sin necesidad de un platform team.',
    },
    'solution-architect': {
      name: 'Solution Architect',
      tagline: 'Arquitectura que sobrevive.',
      description:
        'Una arquitectura modular por layers que escala de un solo container a un entorno enterprise multi-region sin rewrites.',
    },
    'tech-leader': {
      name: 'Tech Leader',
      tagline: 'Convenciones, no reuniones.',
      description:
        'Onboarding de nuevos developers en horas, no en semanas. Los estándares los impone el framework, no los comentarios en la code review.',
    },
    developer: {
      name: 'Developer',
      tagline: 'Entrega código, no ceremonia.',
      description:
        'Define entities, genera CRUD y entrega features. El framework se encarga de auth, RBAC, caching y audit — tú escribes la business logic.',
    },
    'soc-team': {
      name: 'SOC Team',
      tagline: 'Evidencia, no promesas.',
      description:
        'Audit logs tamper-evident, revisiones de acceso a nivel de campo, señales de seguridad en tiempo real y evidencia de compliance descargable con referencias file:line.',
    },
  },
  pt: {
    'visionary-entrepreneur': {
      name: 'Empreendedor Visionário',
      tagline: 'Transforma ideias em infraestrutura.',
      description:
        'Backoffice AI-native, SaaS multi-tenant desde o primeiro dia e uma arquitetura que cresce com a tua ambição — sem licenças a consumir o teu runway.',
    },
    cto: {
      name: 'CTO',
      tagline: 'Velocidade sem lock-in.',
      description:
        'Licença MIT, inspecionável, deploy em qualquer lugar. Entrega mais depressa, passa nas auditorias, escala do MVP para enterprise — sem precisares de um platform team.',
    },
    'solution-architect': {
      name: 'Solution Architect',
      tagline: 'Arquitetura que sobrevive.',
      description:
        'Uma arquitetura modular por layers que escala de um único container para um ambiente enterprise multi-region sem rewrites.',
    },
    'tech-leader': {
      name: 'Tech Leader',
      tagline: 'Convenções, não reuniões.',
      description:
        'Onboarding de novos developers em horas, não em semanas. Os padrões são impostos pelo framework, não por comentários na code review.',
    },
    developer: {
      name: 'Developer',
      tagline: 'Entrega código, não cerimónia.',
      description:
        'Define entities, gera CRUD e entrega features. O framework trata de auth, RBAC, caching e audit — tu escreves a business logic.',
    },
    'soc-team': {
      name: 'SOC Team',
      tagline: 'Evidência, não promessas.',
      description:
        'Audit logs tamper-evident, revisões de acesso a nível de campo, sinais de segurança em tempo real e evidência de compliance descarregável com referências file:line.',
    },
  },
  fr: {
    'visionary-entrepreneur': {
      name: 'Entrepreneur Visionnaire',
      tagline: 'Transforme tes idées en infrastructure.',
      description:
        'Backoffice AI-native, SaaS multi-tenant dès le premier jour et une architecture qui grandit avec ton ambition — sans frais de licence qui rongent ton runway.',
    },
    cto: {
      name: 'CTO',
      tagline: 'De la vitesse sans lock-in.',
      description:
        "Licence MIT, code inspectable, possibilité de deploy partout. Livre plus vite, réussis les audits, passe du MVP à l'enterprise — sans platform team.",
    },
    'solution-architect': {
      name: 'Solution Architect',
      tagline: 'Une architecture qui survit.',
      description:
        "Une architecture modulaire par layers qui passe d'un seul container à un environnement enterprise multi-region sans rewrite.",
    },
    'tech-leader': {
      name: 'Tech Leader',
      tagline: 'Des conventions, pas des réunions.',
      description:
        'Onboarding des nouveaux developers en heures, pas en semaines. Les standards sont imposés par le framework, pas par les commentaires de la code review.',
    },
    developer: {
      name: 'Developer',
      tagline: 'Livre du code, pas de la cérémonie.',
      description:
        'Définis des entities, génère le CRUD, livre des features. Le framework gère auth, RBAC, caching et audit — tu écris la business logic.',
    },
    'soc-team': {
      name: 'SOC Team',
      tagline: 'Des preuves, pas des promesses.',
      description:
        "Audit logs tamper-evident, revues d'accès au niveau des champs, signaux de sécurité en temps réel et preuves de compliance téléchargeables avec des références file:line.",
    },
  },
};
