import type { LangCopy } from '../types';

export interface TechLeaderPageCopy {
  metaTitle: string;
  metaDescription: string;
  personaBadge: string;
  heroTagline: string;
  heroIntro: string;
  dashboard: {
    comment: string;
    items: Array<{ label: string; value: string; note: string }>;
  };
  changes: Array<{ title: string; body: string; icon: string }>;
  onboarding: {
    title: string;
    steps: Array<{ label: string; title: string; body: string }>;
  };
  standards: {
    title: string;
    columns: { standard: string; before: string; withPrimebrick: string };
    rows: Array<{ standard: string; before: string; withPrimebrick: string }>;
  };
  migration: {
    title: string;
    phases: Array<{ label: string; title: string; body: string }>;
  };
  capabilities: string[];
  quote: { text: string; attribution: string };
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  bottomCta: { title: string; body: string };
}

export const techLeaderCopy: LangCopy<TechLeaderPageCopy> = {
  en: {
    metaTitle: 'PrimeBrick — Use Cases: Tech Leader',
    metaDescription:
      'Primebrick for Tech Leaders: conventions enforced by the framework, onboarding in hours, standards without meetings.',
    personaBadge: 'Persona 02 / 06',
    heroTagline: 'Conventions, not meetings.',
    heroIntro:
      'You own standards, onboarding, and code quality. Primebrick enforces conventions in the framework — decorators for auth, RBAC, caching and audit are the standard. New developers read one entity file and understand the whole pattern. No 50-page wiki, no "ask Bob how this works."',
    dashboard: {
      comment: '// Team standards dashboard',
      items: [
        { label: 'Onboarding time', value: '2 hours', note: 'to first PR' },
        { label: 'Standards enforced', value: '100%', note: 'by framework' },
        { label: 'Code review focus', value: 'Business logic', note: 'not boilerplate' },
        { label: 'Modules / bricks', value: '12+', note: 'self-registering' },
      ],
    },
    changes: [
      {
        title: 'Standards enforced by the framework',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Auth, RBAC, caching, audit, multi-tenancy — all handled by decorators. The framework won\'t let you forget a permission check or skip an audit log. Standards are code, not comments. You don\'t review for "did you add @RBAC?" — the compiler does that.',
      },
      {
        title: 'Onboarding in hours, not weeks',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'A new developer reads one entity file and understands auth, RBAC, caching, audit, and the API contract — all in one place. The conventions page documents the rest. First PR on day one, not week two. You spend onboarding time on business domain knowledge, not on "how our framework works."',
      },
      {
        title: 'Consistent code across the team',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Generated CRUD, consistent file structure, type-safe entities. Every developer produces code that looks the same. Code reviews focus on business logic, not on "why did you structure this differently?" The framework is the style guide.',
      },
      {
        title: 'Open source means the team can fix things',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'MIT-licensed, public code, public ADRs. When something doesn\'t work, your team reads the source and fixes it — or files a PR. No support ticket SLAs, no "we\'ll add that to the roadmap." Your team has the same access as the maintainers.',
      },
      {
        title: 'AI-assisted development follows your conventions',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'The agentic GUI reads your existing code and generates new entities, services, and routes that follow the same patterns. No "the AI wrote it differently than we do." The agent\'s output is consistent with the team\'s style because it learned from the team\'s code.',
      },
      {
        title: 'Compliance without the overhead',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        body: 'ISO 27001, NIS2, OWASP reports are generated from scan data on every build. You don\'t maintain spreadsheets, you don\'t schedule consultant rounds. The compliance posture is a build artifact, not a project. Your team focuses on features, not on audit prep.',
      },
      {
        title: 'Scale the team without scaling the meetings',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Conventions are in the code. Onboarding is self-service via the docs and the entity files. New team members are productive without a week of pair-programming. You scale from 5 to 15 developers without adding a layer of coordination meetings.',
      },
      {
        title: 'No per-seat license to budget for',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'MIT license. Add developers without adding license costs. Your budget goes to salaries and infrastructure, not to per-seat SaaS subscriptions. The framework cost stays at zero whether you have 3 developers or 30.',
      },
    ],
    onboarding: {
      title: 'Onboarding a new developer',
      steps: [
        {
          label: 'Day 1 · Hour 1',
          title: 'Read the conventions',
          body: 'Read the conventions page. Understand decorators, file structure, naming.',
        },
        {
          label: 'Day 1 · Hour 2',
          title: 'Scaffold an entity',
          body: 'Define a test entity, run generate-crud, explore the generated files.',
        },
        {
          label: 'Day 1 · Hour 4',
          title: 'Open a PR',
          body: 'Add a field to an existing entity, update tests, push, CI passes, PR opened.',
        },
        {
          label: 'Day 5',
          title: 'Ship a feature',
          body: 'Build a full feature end-to-end: entity, service, route, UI, tests, deploy.',
        },
      ],
    },
    standards: {
      title: 'Standards matrix',
      columns: { standard: 'Standard', before: 'Before (DIY)', withPrimebrick: 'With Primebrick' },
      rows: [
        {
          standard: 'Auth & RBAC',
          before: 'Hand-rolled middleware, inconsistent',
          withPrimebrick: '@RBAC decorator, enforced everywhere',
        },
        {
          standard: 'Audit logging',
          before: 'Manual, often forgotten',
          withPrimebrick: '@Auditable, tamper-evident, automatic',
        },
        {
          standard: 'Caching',
          before: 'Ad-hoc, invalidation bugs',
          withPrimebrick: '@Cached, framework-managed invalidation',
        },
        {
          standard: 'API contract',
          before: 'Hand-written docs, drifts from code',
          withPrimebrick: 'OpenAPI auto-generated from schema',
        },
        {
          standard: 'CRUD UI',
          before: 'Built per-entity, inconsistent',
          withPrimebrick: 'Generated, consistent, type-safe',
        },
      ],
    },
    migration: {
      title: 'Migrating from legacy',
      phases: [
        {
          label: 'Phase 1',
          title: 'Coexist',
          body: 'Run Primebrick alongside the legacy stack. New features in Primebrick, old features untouched.',
        },
        {
          label: 'Phase 2',
          title: 'Migrate entities',
          body: 'Move entities one by one. The agentic GUI can scaffold from existing database schemas.',
        },
        {
          label: 'Phase 3',
          title: 'Decommission',
          body: 'Once all entities are migrated, decommission the legacy stack. No big-bang rewrite.',
        },
        {
          label: 'Phase 4',
          title: 'Optimize',
          body: 'Now on Primebrick, leverage caching, multi-tenancy, and compliance scanning.',
        },
      ],
    },
    capabilities: [
      '@RBAC enforcement',
      '@Auditable',
      'Conventions docs',
      'generate-crud CLI',
      'OpenAPI auto-gen',
      'Agentic GUI',
      'Compliance scanner',
      'OpenTelemetry',
      'Public ADRs',
      'MIT License',
      'Multi-tenancy',
      'Passkeys / MFA',
    ],
    quote: {
      text: 'Code reviews got shorter. We stopped reviewing boilerplate and started reviewing business logic. The new hire opened a PR on day one — I didn\'t believe it until I saw the CI pass.',
      attribution: '— Engineering Manager, mid-size SaaS',
    },
    faqTitle: 'Tech Leader FAQ',
    faq: [
      {
        q: 'How do we enforce team-specific conventions on top of the framework?',
        a: 'The framework\'s decorators are the baseline. You can add ESLint rules, custom decorators, and CI checks for team-specific patterns. The agentic GUI also respects your custom conventions when generating code. Your team\'s standards layer on top of the framework\'s standards.',
      },
      {
        q: 'Can we migrate incrementally from an existing codebase?',
        a: 'Yes. The migration path is designed for coexistence: run Primebrick alongside your legacy stack, move entities one at a time, and decommission the old code when ready. No big-bang rewrite, no freeze on new features during migration.',
      },
      {
        q: 'How does the agentic GUI handle team conventions?',
        a: 'The agent reads your existing codebase to learn patterns before generating new code. It follows your decorator usage, file structure, and naming conventions. You approve every plan before code is written, so you can reject anything that doesn\'t match your standards.',
      },
      {
        q: 'What\'s the learning curve for developers new to the framework?',
        a: 'Developers familiar with TypeScript and decorators pick it up in hours. The conventions page and the entity files are the documentation — read one entity and you understand the pattern. No week-long training, no certification program. The framework is designed to be readable, not magical.',
      },
      {
        q: 'How do we handle framework upgrades?',
        a: 'The SDK is published to npm with semantic versioning. Breaking changes come with migration guides and codemods where possible. Since the framework is open source, you can also pin a version and upgrade on your own schedule. ADRs document every architectural decision and its rationale.',
      },
    ],
    bottomCta: {
      title: 'Ready to enforce standards without meetings?',
      body: 'Read the docs or get in touch — we\'ll show you how to onboard a developer in hours.',
    },
  },
  it: {
    metaTitle: "PrimeBrick — Casi d'Uso: Tech Leader",
    metaDescription:
      'Primebrick per Tech Leader: convenzioni applicate dal framework, onboarding in ore, standard senza riunioni.',
    personaBadge: 'Profilo 02 / 06',
    heroTagline: 'Convenzioni, non riunioni.',
    heroIntro:
      "Sei tu il garante di standard, onboarding e qualità del codice. Primebrick applica le convenzioni nel framework — i decorator per auth, RBAC, caching e audit sono lo standard. Un nuovo developer legge una sola entity e capisce l'intero pattern. Niente wiki da 50 pagine, niente «chiedi a Bob come funziona».",
    dashboard: {
      comment: '// Dashboard degli standard del team',
      items: [
        { label: 'Tempo di onboarding', value: '2 ore', note: 'alla prima PR' },
        { label: 'Standard applicati', value: '100%', note: 'dal framework' },
        { label: 'Focus delle code review', value: 'Business logic', note: 'non boilerplate' },
        { label: 'Moduli / brick', value: '12+', note: 'auto-registranti' },
      ],
    },
    changes: [
      {
        title: 'Il framework applica gli standard',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: "Auth, RBAC, caching, audit, multi-tenancy — tutti gestiti dai decorator. Il framework non ti lascia dimenticare un controllo sui permessi né saltare un audit log. Gli standard sono codice, non commenti. Durante la code review non chiedi «hai aggiunto @RBAC?» — lo fa già il compilatore.",
      },
      {
        title: 'Onboarding in ore, non settimane',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: "Un nuovo developer legge una entity e capisce auth, RBAC, caching, audit e il contratto delle API — tutto nello stesso posto. La pagina delle convenzioni documenta il resto. La prima PR arriva il giorno uno, non alla seconda settimana. Il tempo dell'onboarding lo investi nella conoscenza del dominio di business, non in «come funziona il nostro framework».",
      },
      {
        title: 'Codice coerente in tutto il team',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: "CRUD generato, struttura dei file coerente, entity type-safe. Ogni developer produce codice con lo stesso aspetto. Le code review si concentrano sulla business logic, non su «perché hai strutturato questo in modo diverso?». Il framework è la style guide.",
      },
      {
        title: "Con l'open source il team corregge tutto",
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: "Licenza MIT, codice pubblico, ADR pubblici. Quando qualcosa non funziona, il tuo team legge il sorgente e lo corregge — oppure apre una PR. Niente SLA legati ai ticket di supporto, niente «lo metteremo in roadmap». Il tuo team ha lo stesso accesso dei maintainer.",
      },
      {
        title: "Lo sviluppo assistito dall'AI segue le tue convenzioni",
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: "La GUI agentica legge il codice esistente e genera nuove entity, servizi e route che seguono gli stessi pattern. Niente «l'AI l'ha scritto in modo diverso da noi». L'output dell'agente è coerente con lo stile del team perché ha imparato dal codice del team.",
      },
      {
        title: 'Compliance senza overhead',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        body: "I report ISO 27001, NIS2 e OWASP sono generati dai dati di scansione a ogni build. Non mantieni fogli di calcolo, non pianifichi consulenze ricorrenti. La postura di compliance è un artefatto della build, non un progetto. Il tuo team si concentra sulle funzionalità, non sulla preparazione dell'audit.",
      },
      {
        title: 'Scala il team senza moltiplicare le riunioni',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: "Le convenzioni sono nel codice. L'onboarding è self-service grazie alla documentazione e alle entity. I nuovi membri del team sono produttivi senza una settimana di pair-programming. Passi da 5 a 15 developer senza moltiplicare le riunioni di coordinamento.",
      },
      {
        title: 'Nessuna licenza per utente da mettere a budget',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'Licenza MIT. Aggiungi developer senza aggiungere costi di licenza. Il tuo budget va in stipendi e infrastruttura, non in abbonamenti SaaS per utente. Il costo del framework resta zero con 3 developer come con 30.',
      },
    ],
    onboarding: {
      title: 'Onboarding di un nuovo developer',
      steps: [
        {
          label: 'Giorno 1 · Ora 1',
          title: 'Leggi le convenzioni',
          body: 'Leggi la pagina delle convenzioni. Capisci decorator, struttura dei file e naming.',
        },
        {
          label: 'Giorno 1 · Ora 2',
          title: "Genera un'entity",
          body: 'Definisci una entity di test, esegui generate-crud, esplora i file generati.',
        },
        {
          label: 'Giorno 1 · Ora 4',
          title: 'Apri una PR',
          body: 'Aggiungi un campo a una entity esistente, aggiorna i test e fai push: quando la CI passa, apri la PR.',
        },
        {
          label: 'Giorno 5',
          title: 'Rilascia una funzionalità',
          body: 'Costruisci una funzionalità completa end-to-end: entity, service, route, UI, test, deploy.',
        },
      ],
    },
    standards: {
      title: 'Matrice degli standard',
      columns: { standard: 'Standard', before: 'Prima (fai-da-te)', withPrimebrick: 'Con Primebrick' },
      rows: [
        {
          standard: 'Auth & RBAC',
          before: 'Middleware scritti a mano, incoerenti',
          withPrimebrick: 'Decorator @RBAC, applicato ovunque',
        },
        {
          standard: 'Audit logging',
          before: 'Manuale, spesso dimenticato',
          withPrimebrick: '@Auditable, tamper-evident, automatico',
        },
        {
          standard: 'Caching',
          before: 'Ad hoc, bug di invalidazione',
          withPrimebrick: '@Cached, invalidazione gestita dal framework',
        },
        {
          standard: 'Contratto delle API',
          before: 'Documentazione manuale che si disallinea dal codice',
          withPrimebrick: 'OpenAPI generato automaticamente dallo schema',
        },
        {
          standard: 'CRUD UI',
          before: 'Costruita una entity alla volta, incoerente',
          withPrimebrick: 'Generata, coerente, type-safe',
        },
      ],
    },
    migration: {
      title: 'Migrazione dal sistema legacy',
      phases: [
        {
          label: 'Fase 1',
          title: 'Fai coesistere i due stack',
          body: 'Fai girare Primebrick accanto allo stack legacy. Le nuove funzionalità in Primebrick, quelle vecchie restano intatte.',
        },
        {
          label: 'Fase 2',
          title: 'Migra le entity',
          body: 'Sposta le entity una alla volta. La GUI agentica può generare la struttura iniziale partendo dagli schemi di database esistenti.',
        },
        {
          label: 'Fase 3',
          title: 'Dismetti lo stack legacy',
          body: 'Quando tutte le entity sono migrate, dismetti lo stack legacy. Nessuna riscrittura big-bang.',
        },
        {
          label: 'Fase 4',
          title: 'Ottimizza',
          body: 'Ora che sei su Primebrick, sfrutta caching, multi-tenancy e scansione di compliance.',
        },
      ],
    },
    capabilities: [
      '@RBAC applicato',
      '@Auditable',
      'Documentazione delle convenzioni',
      'CLI generate-crud',
      'OpenAPI generato automaticamente',
      'Agentic GUI',
      'Scanner per la compliance',
      'OpenTelemetry',
      'ADR pubblici',
      'Licenza MIT',
      'Multi-tenancy',
      'Passkeys / MFA',
    ],
    quote: {
      text: "Le code review sono diventate più brevi. Abbiamo smesso di revisionare il boilerplate e abbiamo iniziato a revisionare la business logic. Il nuovo developer ha aperto una PR il giorno uno — non ci credevo finché non ho visto la CI passare.",
      attribution: '— Engineering Manager, SaaS di medie dimensioni',
    },
    faqTitle: 'FAQ Tech Leader',
    faq: [
      {
        q: 'Come aggiungiamo convenzioni specifiche del team oltre a quelle del framework?',
        a: 'I decorator del framework sono la base. Puoi aggiungere regole ESLint, decorator personalizzati e controlli CI per i pattern specifici del team. Anche la GUI agentica rispetta le tue convenzioni quando genera codice. Gli standard del team si innestano su quelli del framework.',
      },
      {
        q: 'Possiamo migrare in modo incrementale da un codebase esistente?',
        a: 'Sì. Il percorso di migrazione è progettato per la coesistenza: fai girare Primebrick accanto allo stack legacy, sposta le entity una alla volta e dismetti il vecchio codice quando sei pronto. Nessuna riscrittura big-bang, nessun blocco delle nuove funzionalità durante la migrazione.',
      },
      {
        q: 'Come gestisce la GUI agentica le convenzioni del team?',
        a: "Prima di generare nuovo codice, l'agente legge il codebase esistente per impararne i pattern. Segue l'uso dei decorator, la struttura dei file e le convenzioni di naming. Approvi ogni piano prima che venga scritto il codice, quindi puoi respingere tutto ciò che non rispetta i tuoi standard.",
      },
      {
        q: 'Qual è la curva di apprendimento per un developer che non conosce il framework?',
        a: 'Chi conosce TypeScript e i decorator lo impara in ore. La pagina delle convenzioni e le entity sono la documentazione — leggi una entity e capisci il pattern. Niente corsi di formazione da una settimana, niente programmi di certificazione. Il framework è progettato per essere leggibile, non magico.',
      },
      {
        q: 'Come gestiamo gli aggiornamenti del framework?',
        a: "L'SDK è pubblicato su npm con semantic versioning. In caso di breaking change, sono incluse guide di migrazione e codemod quando possibile. Dato che il framework è open source, puoi anche bloccare una versione e aggiornare secondo i tuoi tempi. Gli ADR documentano ogni decisione architetturale e la motivazione che la sostiene.",
      },
    ],
    bottomCta: {
      title: 'Pronto ad applicare gli standard senza riunioni?',
      body: "Leggi la documentazione o contattaci — ti mostriamo come completare l'onboarding di un developer in poche ore.",
    },
  },
};
