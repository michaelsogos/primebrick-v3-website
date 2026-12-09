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
  de: {
    metaTitle: 'PrimeBrick — Anwendungsfälle: Tech Leader',
    metaDescription:
      'Primebrick für Tech Leaders: Vom Framework durchgesetzte Konventionen, Onboarding in Stunden, Standards ohne Meetings.',
    personaBadge: 'Profil 02 / 06',
    heroTagline: 'Konventionen statt Meetings.',
    heroIntro:
      'Du bist für Standards, Onboarding und Codequalität verantwortlich. Primebrick setzt Konventionen im Framework durch — Decorators für Auth, RBAC, Caching und Audit sind der Standard. Neue Developer lesen eine einzige Entity und verstehen das ganze Pattern. Kein 50-seitiges Wiki, kein „frag Bob, wie das funktioniert“.',
    dashboard: {
      comment: '// Dashboard der Team-Standards',
      items: [
        { label: 'Onboarding-Zeit', value: '2 Stunden', note: 'bis zum ersten PR' },
        { label: 'Durchgesetzte Standards', value: '100%', note: 'vom Framework' },
        { label: 'Fokus der Code Reviews', value: 'Business Logic', note: 'kein Boilerplate' },
        { label: 'Module / Bricks', value: '12+', note: 'selbstregistrierend' },
      ],
    },
    changes: [
      {
        title: 'Das Framework setzt die Standards durch',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Auth, RBAC, Caching, Audit, Multi-tenancy — alles wird von Decorators gehandhabt. Das Framework lässt dich keinen Permission Check vergessen und kein Audit Log überspringen. Standards sind Code, keine Kommentare. Du prüfst im Review nicht „hast du @RBAC ergänzt?“ — das erledigt der Compiler.',
      },
      {
        title: 'Onboarding in Stunden, nicht Wochen',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'Ein neuer Developer liest eine Entity und versteht Auth, RBAC, Caching, Audit und den API-Vertrag — alles an einem Ort. Die Konventionsseite dokumentiert den Rest. Der erste PR kommt am ersten Tag, nicht erst in Woche zwei. Die Onboarding-Zeit investierst du in Domänenwissen, nicht in „wie unser Framework funktioniert“.',
      },
      {
        title: 'Konsistenter Code im ganzen Team',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Generiertes CRUD, konsistente Dateistruktur, type-safe Entities. Jeder Developer produziert Code, der gleich aussieht. Code Reviews konzentrieren sich auf die Business Logic, nicht auf „warum hast du das anders strukturiert?“. Das Framework ist der Style Guide.',
      },
      {
        title: 'Open Source heißt: Das Team kann Probleme selbst beheben',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'MIT-lizenziert, öffentlicher Code, öffentliche ADRs. Wenn etwas nicht funktioniert, liest dein Team den Quellcode und fixt es — oder öffnet einen PR. Keine SLAs für Support-Tickets, kein „wir nehmen das auf die Roadmap“. Dein Team hat denselben Zugang wie die Maintainer.',
      },
      {
        title: 'AI-gestützte Entwicklung folgt deinen Konventionen',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Die agentische GUI liest deinen bestehenden Code und generiert neue Entities, Services und Routes, die denselben Patterns folgen. Kein „die AI hat es anders geschrieben als wir“. Der Output des Agenten ist konsistent mit dem Stil des Teams, weil er aus dem Code des Teams gelernt hat.',
      },
      {
        title: 'Compliance ohne Overhead',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        body: 'ISO 27001-, NIS2- und OWASP-Reports werden bei jedem Build aus Scan-Daten generiert. Du pflegst keine Excel-Tabellen, du planst keine Beraterrunden. Die Compliance-Posture ist ein Build-Artefakt, kein Projekt. Dein Team konzentriert sich auf Features, nicht auf die Audit-Vorbereitung.',
      },
      {
        title: 'Skaliere das Team, nicht die Meetings',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Die Konventionen stehen im Code. Das Onboarding ist Self-Service über die Docs und die Entity-Dateien. Neue Teammitglieder sind ohne eine Woche Pair-Programming produktiv. Du skalierst von 5 auf 15 Developer, ohne eine Ebene von Koordinations-Meetings hinzuzufügen.',
      },
      {
        title: 'Keine Per-Seat-Lizenz im Budget',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'MIT-Lizenz. Füge Developer hinzu, ohne Lizenzkosten hinzuzufügen. Dein Budget fließt in Gehälter und Infrastruktur, nicht in SaaS-Abos pro Seat. Die Kosten fürs Framework bleiben bei null — egal ob du 3 oder 30 Developer hast.',
      },
    ],
    onboarding: {
      title: 'Onboarding eines neuen Developers',
      steps: [
        {
          label: 'Tag 1 · Stunde 1',
          title: 'Lies die Konventionen',
          body: 'Lies die Konventionsseite. Verstehe Decorators, Dateistruktur und Naming.',
        },
        {
          label: 'Tag 1 · Stunde 2',
          title: 'Generiere eine Entity',
          body: 'Definiere eine Test-Entity, führe generate-crud aus und erkunde die generierten Dateien.',
        },
        {
          label: 'Tag 1 · Stunde 4',
          title: 'Öffne einen PR',
          body: 'Füge einer bestehenden Entity ein Feld hinzu, aktualisiere die Tests und pushe: Wenn die CI durchläuft, öffne den PR.',
        },
        {
          label: 'Tag 5',
          title: 'Liefere ein Feature aus',
          body: 'Baue ein komplettes Feature end-to-end: Entity, Service, Route, UI, Tests, Deploy.',
        },
      ],
    },
    standards: {
      title: 'Standards-Matrix',
      columns: { standard: 'Standard', before: 'Vorher (DIY)', withPrimebrick: 'Mit Primebrick' },
      rows: [
        {
          standard: 'Auth & RBAC',
          before: 'Handgeschriebene Middleware, inkonsistent',
          withPrimebrick: '@RBAC-Decorator, überall durchgesetzt',
        },
        {
          standard: 'Audit Logging',
          before: 'Manuell, oft vergessen',
          withPrimebrick: '@Auditable, tamper-evident, automatisch',
        },
        {
          standard: 'Caching',
          before: 'Ad hoc, Invalidierungs-Bugs',
          withPrimebrick: '@Cached, Invalidierung vom Framework verwaltet',
        },
        {
          standard: 'API-Vertrag',
          before: 'Handgeschriebene Doku, driftet vom Code weg',
          withPrimebrick: 'OpenAPI automatisch aus dem Schema generiert',
        },
        {
          standard: 'CRUD UI',
          before: 'Pro Entity gebaut, inkonsistent',
          withPrimebrick: 'Generiert, konsistent, type-safe',
        },
      ],
    },
    migration: {
      title: 'Migration vom Legacy-System',
      phases: [
        {
          label: 'Phase 1',
          title: 'Lass beide Stacks koexistieren',
          body: 'Lass Primebrick neben dem Legacy-Stack laufen. Neue Features in Primebrick, alte Features unberührt.',
        },
        {
          label: 'Phase 2',
          title: 'Migriere die Entities',
          body: 'Verschiebe die Entities eine nach der anderen. Die agentische GUI kann die Ausgangsstruktur aus bestehenden Datenbank-Schemas generieren.',
        },
        {
          label: 'Phase 3',
          title: 'Nimm den Legacy-Stack außer Betrieb',
          body: 'Sobald alle Entities migriert sind, nimm den Legacy-Stack außer Betrieb. Kein Big-Bang-Rewrite.',
        },
        {
          label: 'Phase 4',
          title: 'Optimiere',
          body: 'Jetzt auf Primebrick nutzt du Caching, Multi-tenancy und Compliance-Scanning.',
        },
      ],
    },
    capabilities: [
      '@RBAC durchgesetzt',
      '@Auditable',
      'Konventions-Doku',
      'generate-crud-CLI',
      'OpenAPI automatisch generiert',
      'Agentic GUI',
      'Compliance-Scanner',
      'OpenTelemetry',
      'Öffentliche ADRs',
      'MIT-Lizenz',
      'Multi-tenancy',
      'Passkeys / MFA',
    ],
    quote: {
      text: 'Code Reviews wurden kürzer. Wir haben aufgehört, Boilerplate zu reviewen, und angefangen, Business Logic zu reviewen. Der neue Developer hat am ersten Tag einen PR geöffnet — ich habe es nicht geglaubt, bis ich gesehen habe, wie die CI durchlief.',
      attribution: '— Engineering Manager, mittelgroßes SaaS-Unternehmen',
    },
    faqTitle: 'Tech-Leader-FAQ',
    faq: [
      {
        q: 'Wie setzen wir teamspezifische Konventionen zusätzlich zu denen des Frameworks durch?',
        a: 'Die Decorators des Frameworks sind die Baseline. Du kannst ESLint-Regeln, eigene Decorators und CI-Checks für teamspezifische Patterns ergänzen. Die agentische GUI respektiert beim Generieren von Code ebenfalls deine eigenen Konventionen. Die Standards deines Teams bauen auf den Standards des Frameworks auf.',
      },
      {
        q: 'Können wir schrittweise von einem bestehenden Codebase migrieren?',
        a: 'Ja. Der Migrationspfad ist auf Koexistenz ausgelegt: Lass Primebrick neben deinem Legacy-Stack laufen, verschiebe die Entities eine nach der anderen und nimm den alten Code außer Betrieb, wenn du so weit bist. Kein Big-Bang-Rewrite, kein Feature-Freeze während der Migration.',
      },
      {
        q: 'Wie geht die agentische GUI mit den Konventionen des Teams um?',
        a: 'Bevor der Agent neuen Code generiert, liest er deinen bestehenden Codebase, um seine Patterns zu lernen. Er folgt deiner Decorator-Nutzung, deiner Dateistruktur und deinen Naming-Konventionen. Du genehmigst jeden Plan, bevor Code geschrieben wird — du kannst also alles ablehnen, was nicht deinen Standards entspricht.',
      },
      {
        q: 'Wie ist die Lernkurve für einen Developer, der das Framework nicht kennt?',
        a: 'Developer, die TypeScript und Decorators kennen, lernen es in Stunden. Die Konventionsseite und die Entity-Dateien sind die Dokumentation — lies eine Entity und du verstehst das Pattern. Keine wochenlange Schulung, kein Zertifizierungsprogramm. Das Framework ist darauf ausgelegt, lesbar zu sein, nicht magisch.',
      },
      {
        q: 'Wie gehen wir mit Framework-Upgrades um?',
        a: 'Das SDK wird auf npm mit Semantic Versioning veröffentlicht. Breaking Changes kommen mit Migrations-Guides und, wo möglich, Codemods. Da das Framework Open Source ist, kannst du auch eine Version pinnen und nach deinem eigenen Zeitplan upgraden. ADRs dokumentieren jede Architekturentscheidung und ihre Begründung.',
      },
    ],
    bottomCta: {
      title: 'Bereit, Standards ohne Meetings durchzusetzen?',
      body: 'Lies die Docs oder melde dich — wir zeigen dir, wie das Onboarding eines Developers in wenigen Stunden funktioniert.',
    },
  },
  es: {
    metaTitle: 'PrimeBrick — Casos de uso: Tech Leader',
    metaDescription:
      'Primebrick para Tech Leaders: convenciones aplicadas por el framework, onboarding en horas, estándares sin reuniones.',
    personaBadge: 'Perfil 02 / 06',
    heroTagline: 'Convenciones, no reuniones.',
    heroIntro:
      'Tú eres el garante de los estándares, el onboarding y la calidad del código. Primebrick aplica las convenciones en el framework — los decorators para auth, RBAC, caching y audit son el estándar. Un developer nuevo lee una sola entity y entiende todo el patrón. Sin wiki de 50 páginas, sin "pregúntale a Bob cómo funciona".',
    dashboard: {
      comment: '// Panel de estándares del equipo',
      items: [
        { label: 'Tiempo de onboarding', value: '2 horas', note: 'hasta la primera PR' },
        { label: 'Estándares aplicados', value: '100%', note: 'por el framework' },
        { label: 'Foco de las code reviews', value: 'Business logic', note: 'no boilerplate' },
        { label: 'Módulos / bricks', value: '12+', note: 'se registran solos' },
      ],
    },
    changes: [
      {
        title: 'El framework aplica los estándares',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Auth, RBAC, caching, audit, multi-tenancy — todo gestionado por decorators. El framework no te permite olvidar una comprobación de permisos ni saltarte un audit log. Los estándares son código, no comentarios. En la code review no preguntas "¿has añadido @RBAC?" — eso ya lo hace el compilador.',
      },
      {
        title: 'Onboarding en horas, no semanas',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'Un developer nuevo lee una entity y entiende auth, RBAC, caching, audit y el contrato de la API — todo en un mismo lugar. La página de convenciones documenta el resto. La primera PR llega el día uno, no en la semana dos. Inviertes el tiempo de onboarding en el conocimiento del dominio de negocio, no en "cómo funciona nuestro framework".',
      },
      {
        title: 'Código coherente en todo el equipo',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'CRUD generado, estructura de archivos coherente, entities type-safe. Cada developer produce código con el mismo aspecto. Las code reviews se centran en la business logic, no en "¿por qué estructuraste esto de otra forma?". El framework es la style guide.',
      },
      {
        title: 'Con el open source el equipo lo corrige todo',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'Licencia MIT, código público, ADRs públicos. Cuando algo no funciona, tu equipo lee el código fuente y lo corrige — o abre una PR. Sin SLAs de tickets de soporte, sin "lo añadiremos al roadmap". Tu equipo tiene el mismo acceso que los maintainers.',
      },
      {
        title: 'El desarrollo asistido por AI sigue tus convenciones',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'La GUI agéntica lee tu código existente y genera nuevas entities, services y routes que siguen los mismos patrones. Nada de "la AI lo escribió distinto a nosotros". El output del agente es coherente con el estilo del equipo porque aprendió del código del equipo.',
      },
      {
        title: 'Compliance sin overhead',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        body: 'Los reports ISO 27001, NIS2 y OWASP se generan a partir de los datos de escaneo en cada build. No mantienes hojas de cálculo ni programas rondas de consultores. La postura de compliance es un artefacto del build, no un proyecto. Tu equipo se centra en las funcionalidades, no en la preparación de la auditoría.',
      },
      {
        title: 'Escala el equipo sin multiplicar las reuniones',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Las convenciones están en el código. El onboarding es self-service gracias a la documentación y las entities. Los nuevos miembros del equipo son productivos sin una semana de pair-programming. Pasas de 5 a 15 developers sin añadir una capa de reuniones de coordinación.',
      },
      {
        title: 'Ninguna licencia por usuario que presupuestar',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'Licencia MIT. Añade developers sin añadir costes de licencia. Tu presupuesto va a salarios e infraestructura, no a suscripciones SaaS por usuario. El coste del framework sigue siendo cero tanto con 3 developers como con 30.',
      },
    ],
    onboarding: {
      title: 'Onboarding de un nuevo developer',
      steps: [
        {
          label: 'Día 1 · Hora 1',
          title: 'Lee las convenciones',
          body: 'Lee la página de convenciones. Entiende los decorators, la estructura de archivos y el naming.',
        },
        {
          label: 'Día 1 · Hora 2',
          title: 'Genera una entity',
          body: 'Define una entity de prueba, ejecuta generate-crud y explora los archivos generados.',
        },
        {
          label: 'Día 1 · Hora 4',
          title: 'Abre una PR',
          body: 'Añade un campo a una entity existente, actualiza los tests y haz push: cuando la CI pasa, abre la PR.',
        },
        {
          label: 'Día 5',
          title: 'Entrega una funcionalidad',
          body: 'Construye una funcionalidad completa end-to-end: entity, service, route, UI, tests, deploy.',
        },
      ],
    },
    standards: {
      title: 'Matriz de estándares',
      columns: { standard: 'Estándar', before: 'Antes (DIY)', withPrimebrick: 'Con Primebrick' },
      rows: [
        {
          standard: 'Auth & RBAC',
          before: 'Middleware hecho a mano, incoherente',
          withPrimebrick: 'Decorator @RBAC, aplicado en todas partes',
        },
        {
          standard: 'Audit logging',
          before: 'Manual, a menudo olvidado',
          withPrimebrick: '@Auditable, tamper-evident, automático',
        },
        {
          standard: 'Caching',
          before: 'Ad hoc, bugs de invalidación',
          withPrimebrick: '@Cached, invalidación gestionada por el framework',
        },
        {
          standard: 'Contrato de la API',
          before: 'Documentación manual que se desalinea del código',
          withPrimebrick: 'OpenAPI generado automáticamente desde el schema',
        },
        {
          standard: 'CRUD UI',
          before: 'Construida una entity cada vez, incoherente',
          withPrimebrick: 'Generada, coherente, type-safe',
        },
      ],
    },
    migration: {
      title: 'Migración desde el sistema legacy',
      phases: [
        {
          label: 'Fase 1',
          title: 'Haz coexistir los dos stacks',
          body: 'Ejecuta Primebrick junto al stack legacy. Las nuevas funcionalidades en Primebrick, las antiguas intactas.',
        },
        {
          label: 'Fase 2',
          title: 'Migra las entities',
          body: 'Mueve las entities una a una. La GUI agéntica puede generar la estructura inicial a partir de esquemas de bases de datos existentes.',
        },
        {
          label: 'Fase 3',
          title: 'Retira el stack legacy',
          body: 'Cuando todas las entities estén migradas, retira el stack legacy. Sin reescritura big-bang.',
        },
        {
          label: 'Fase 4',
          title: 'Optimiza',
          body: 'Ahora que estás en Primebrick, aprovecha caching, multi-tenancy y escaneo de compliance.',
        },
      ],
    },
    capabilities: [
      '@RBAC aplicado',
      '@Auditable',
      'Documentación de convenciones',
      'CLI generate-crud',
      'OpenAPI generado automáticamente',
      'Agentic GUI',
      'Scanner de compliance',
      'OpenTelemetry',
      'ADRs públicos',
      'Licencia MIT',
      'Multi-tenancy',
      'Passkeys / MFA',
    ],
    quote: {
      text: 'Las code reviews se han acortado. Dejamos de revisar boilerplate y empezamos a revisar business logic. El developer nuevo abrió una PR el primer día — no lo creí hasta que vi pasar la CI.',
      attribution: '— Engineering Manager, SaaS de tamaño medio',
    },
    faqTitle: 'FAQ Tech Leader',
    faq: [
      {
        q: '¿Cómo añadimos convenciones específicas del equipo además de las del framework?',
        a: 'Los decorators del framework son la base. Puedes añadir reglas de ESLint, decorators personalizados y checks de CI para los patrones específicos del equipo. La GUI agéntica también respeta tus convenciones al generar código. Los estándares del equipo se construyen sobre los del framework.',
      },
      {
        q: '¿Podemos migrar de forma incremental desde un codebase existente?',
        a: 'Sí. La ruta de migración está diseñada para la coexistencia: ejecuta Primebrick junto a tu stack legacy, mueve las entities de una en una y retira el código antiguo cuando estés listo. Sin reescritura big-bang, sin congelar las nuevas funcionalidades durante la migración.',
      },
      {
        q: '¿Cómo gestiona la GUI agéntica las convenciones del equipo?',
        a: 'Antes de generar código nuevo, el agente lee tu codebase existente para aprender sus patrones. Sigue tu uso de decorators, tu estructura de archivos y tus convenciones de naming. Apruebas cada plan antes de que se escriba el código, así que puedes rechazar cualquier cosa que no cumpla tus estándares.',
      },
      {
        q: '¿Cuál es la curva de aprendizaje para un developer que no conoce el framework?',
        a: 'Quien conoce TypeScript y los decorators lo aprende en horas. La página de convenciones y las entities son la documentación — lee una entity y entiendes el patrón. Sin formación de una semana ni programa de certificación. El framework está diseñado para ser legible, no mágico.',
      },
      {
        q: '¿Cómo gestionamos las actualizaciones del framework?',
        a: 'El SDK se publica en npm con semantic versioning. Los breaking changes vienen con guías de migración y codemods cuando es posible. Como el framework es open source, también puedes fijar una versión y actualizar a tu propio ritmo. Los ADRs documentan cada decisión de arquitectura y su motivación.',
      },
    ],
    bottomCta: {
      title: '¿Listo para aplicar los estándares sin reuniones?',
      body: 'Lee la documentación o contacta con nosotros — te mostramos cómo completar el onboarding de un developer en pocas horas.',
    },
  },
  pt: {
    metaTitle: 'PrimeBrick — Casos de Uso: Tech Leader',
    metaDescription:
      'Primebrick para Tech Leaders: convenções aplicadas pelo framework, onboarding em horas, padrões sem reuniões.',
    personaBadge: 'Perfil 02 / 06',
    heroTagline: 'Convenções, não reuniões.',
    heroIntro:
      'Tu és o garante dos padrões, do onboarding e da qualidade do código. Primebrick aplica as convenções no framework — os decorators para auth, RBAC, caching e audit são o padrão. Um developer novo lê uma só entity e percebe o padrão inteiro. Sem wiki de 50 páginas, sem "pergunta ao Bob como isto funciona".',
    dashboard: {
      comment: '// Painel de padrões da equipa',
      items: [
        { label: 'Tempo de onboarding', value: '2 horas', note: 'até à primeira PR' },
        { label: 'Padrões aplicados', value: '100%', note: 'pelo framework' },
        { label: 'Foco das code reviews', value: 'Business logic', note: 'sem boilerplate' },
        { label: 'Módulos / bricks', value: '12+', note: 'registam-se sozinhos' },
      ],
    },
    changes: [
      {
        title: 'O framework aplica os padrões',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Auth, RBAC, caching, audit, multi-tenancy — tudo gerido pelos decorators. O framework não te deixa esquecer uma verificação de permissões nem saltar um audit log. Os padrões são código, não comentários. Na code review não perguntas "adicionaste @RBAC?" — o compilador trata disso.',
      },
      {
        title: 'Onboarding em horas, não semanas',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'Um developer novo lê uma entity e percebe auth, RBAC, caching, audit e o contrato da API — tudo no mesmo sítio. A página de convenções documenta o resto. A primeira PR chega no primeiro dia, não na segunda semana. Investes o tempo de onboarding no conhecimento do domínio de negócio, não em "como funciona o nosso framework".',
      },
      {
        title: 'Código coerente em toda a equipa',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'CRUD gerado, estrutura de ficheiros coerente, entities type-safe. Cada developer produz código com o mesmo aspeto. As code reviews concentram-se na business logic, não em "porque estruturaste isto de maneira diferente?". O framework é o style guide.',
      },
      {
        title: 'Com o open source a equipa corrige tudo',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'Licença MIT, código público, ADRs públicos. Quando algo não funciona, a tua equipa lê o código-fonte e corrige-o — ou abre uma PR. Sem SLAs de tickets de suporte, sem "vamos adicionar isso ao roadmap". A tua equipa tem o mesmo acesso que os maintainers.',
      },
      {
        title: 'O desenvolvimento assistido por AI segue as tuas convenções',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'A GUI agénica lê o teu código existente e gera novas entities, services e routes que seguem os mesmos patterns. Nada de "a AI escreveu de maneira diferente de nós". O output do agente é coerente com o estilo da equipa porque aprendeu com o código da equipa.',
      },
      {
        title: 'Compliance sem overhead',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        body: 'Os reports ISO 27001, NIS2 e OWASP são gerados a partir dos dados de scan em cada build. Não manténs folhas de cálculo, não marcas rondas de consultores. A postura de compliance é um artefacto do build, não um projeto. A tua equipa concentra-se nas funcionalidades, não na preparação da auditoria.',
      },
      {
        title: 'Escala a equipa sem multiplicar as reuniões',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'As convenções estão no código. O onboarding é self-service graças à documentação e às entities. Os novos membros da equipa são produtivos sem uma semana de pair-programming. Passas de 5 para 15 developers sem adicionar uma camada de reuniões de coordenação.',
      },
      {
        title: 'Nenhuma licença por utilizador a entrar no orçamento',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'Licença MIT. Adiciona developers sem adicionar custos de licença. O teu orçamento vai para salários e infraestrutura, não para subscrições SaaS por utilizador. O custo do framework continua zero, quer tenhas 3 developers quer tenhas 30.',
      },
    ],
    onboarding: {
      title: 'Onboarding de um novo developer',
      steps: [
        {
          label: 'Dia 1 · Hora 1',
          title: 'Lê as convenções',
          body: 'Lê a página de convenções. Percebe os decorators, a estrutura de ficheiros e o naming.',
        },
        {
          label: 'Dia 1 · Hora 2',
          title: 'Gera uma entity',
          body: 'Define uma entity de teste, executa generate-crud e explora os ficheiros gerados.',
        },
        {
          label: 'Dia 1 · Hora 4',
          title: 'Abre uma PR',
          body: 'Adiciona um campo a uma entity existente, atualiza os testes e faz push: quando a CI passa, abre a PR.',
        },
        {
          label: 'Dia 5',
          title: 'Entrega uma funcionalidade',
          body: 'Constrói uma funcionalidade completa end-to-end: entity, service, route, UI, testes, deploy.',
        },
      ],
    },
    standards: {
      title: 'Matriz de padrões',
      columns: { standard: 'Padrão', before: 'Antes (DIY)', withPrimebrick: 'Com Primebrick' },
      rows: [
        {
          standard: 'Auth & RBAC',
          before: 'Middleware feito à mão, incoerente',
          withPrimebrick: 'Decorator @RBAC, aplicado em todo o lado',
        },
        {
          standard: 'Audit logging',
          before: 'Manual, muitas vezes esquecido',
          withPrimebrick: '@Auditable, tamper-evident, automático',
        },
        {
          standard: 'Caching',
          before: 'Ad hoc, bugs de invalidação',
          withPrimebrick: '@Cached, invalidação gerida pelo framework',
        },
        {
          standard: 'Contrato da API',
          before: 'Documentação manual que se desalinha do código',
          withPrimebrick: 'OpenAPI gerado automaticamente a partir do schema',
        },
        {
          standard: 'CRUD UI',
          before: 'Construída uma entity de cada vez, incoerente',
          withPrimebrick: 'Gerada, coerente, type-safe',
        },
      ],
    },
    migration: {
      title: 'Migração a partir do sistema legacy',
      phases: [
        {
          label: 'Fase 1',
          title: 'Faz coexistir os dois stacks',
          body: 'Corre Primebrick ao lado do stack legacy. As novas funcionalidades em Primebrick, as antigas intactas.',
        },
        {
          label: 'Fase 2',
          title: 'Migra as entities',
          body: 'Move as entities uma a uma. A GUI agénica consegue gerar a estrutura inicial a partir de esquemas de bases de dados existentes.',
        },
        {
          label: 'Fase 3',
          title: 'Descontinua o stack legacy',
          body: 'Quando todas as entities estiverem migradas, descontinua o stack legacy. Sem reescrita big-bang.',
        },
        {
          label: 'Fase 4',
          title: 'Otimiza',
          body: 'Agora que estás em Primebrick, aproveita caching, multi-tenancy e scan de compliance.',
        },
      ],
    },
    capabilities: [
      '@RBAC aplicado',
      '@Auditable',
      'Documentação de convenções',
      'CLI generate-crud',
      'OpenAPI gerado automaticamente',
      'Agentic GUI',
      'Scanner de compliance',
      'OpenTelemetry',
      'ADRs públicos',
      'Licença MIT',
      'Multi-tenancy',
      'Passkeys / MFA',
    ],
    quote: {
      text: 'As code reviews ficaram mais curtas. Deixámos de rever boilerplate e começámos a rever business logic. O developer novo abriu uma PR no primeiro dia — não acreditei até ver a CI passar.',
      attribution: '— Engineering Manager, SaaS de média dimensão',
    },
    faqTitle: 'FAQ Tech Leader',
    faq: [
      {
        q: 'Como aplicamos convenções específicas da equipa para além das do framework?',
        a: 'Os decorators do framework são a base. Podes adicionar regras de ESLint, decorators personalizados e checks de CI para os patterns específicos da equipa. A GUI agénica também respeita as tuas convenções quando gera código. Os padrões da equipa acrescentam-se aos do framework.',
      },
      {
        q: 'Podemos migrar de forma incremental a partir de um codebase existente?',
        a: 'Sim. O percurso de migração foi desenhado para a coexistência: corre Primebrick ao lado do teu stack legacy, move as entities uma de cada vez e descontinua o código antigo quando estiveres pronto. Sem reescrita big-bang, sem congelar novas funcionalidades durante a migração.',
      },
      {
        q: 'Como é que a GUI agénica lida com as convenções da equipa?',
        a: 'Antes de gerar código novo, o agente lê o teu codebase existente para aprender os patterns. Segue o teu uso de decorators, a tua estrutura de ficheiros e as tuas convenções de naming. Tu aprovas cada plano antes de o código ser escrito, por isso podes rejeitar tudo o que não cumprir os teus padrões.',
      },
      {
        q: 'Qual é a curva de aprendizagem para um developer que não conhece o framework?',
        a: 'Quem conhece TypeScript e decorators aprende-o em horas. A página de convenções e as entities são a documentação — lê uma entity e percebes o padrão. Sem formação de uma semana, sem programa de certificação. O framework foi desenhado para ser legível, não mágico.',
      },
      {
        q: 'Como gerimos as atualizações do framework?',
        a: 'O SDK é publicado no npm com semantic versioning. Os breaking changes vêm com guias de migração e codemods sempre que possível. Como o framework é open source, também podes fixar uma versão e atualizar ao teu próprio ritmo. Os ADRs documentam cada decisão de arquitetura e a respetiva motivação.',
      },
    ],
    bottomCta: {
      title: 'Pronto para aplicar os padrões sem reuniões?',
      body: 'Lê a documentação ou contacta-nos — mostramos-te como completar o onboarding de um developer em poucas horas.',
    },
  },
  fr: {
    metaTitle: "PrimeBrick — Cas d'usage : Tech Leader",
    metaDescription:
      'Primebrick pour les Tech Leaders : conventions appliquées par le framework, onboarding en quelques heures, standards sans réunions.',
    personaBadge: 'Profil 02 / 06',
    heroTagline: 'Des conventions, pas des réunions.',
    heroIntro:
      "Tu es le garant des standards, de l'onboarding et de la qualité du code. Primebrick applique les conventions dans le framework — les decorators pour l'auth, le RBAC, le caching et l'audit sont le standard. Un nouveau developer lit une seule entity et comprend tout le pattern. Pas de wiki de 50 pages, pas de « demande à Bob comment ça marche ».",
    dashboard: {
      comment: "// Tableau des standards de l'équipe",
      items: [
        { label: "Temps d'onboarding", value: '2 heures', note: "jusqu'à la première PR" },
        { label: 'Standards appliqués', value: '100%', note: 'par le framework' },
        { label: 'Focus des code reviews', value: 'Business logic', note: 'pas le boilerplate' },
        { label: 'Modules / bricks', value: '12+', note: 'auto-enregistrants' },
      ],
    },
    changes: [
      {
        title: 'Le framework applique les standards',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: "Auth, RBAC, caching, audit, multi-tenancy — tout est géré par les decorators. Le framework ne te laisse ni oublier une vérification de permission ni sauter un audit log. Les standards sont du code, pas des commentaires. En code review, tu ne demandes pas « as-tu ajouté @RBAC ? » — le compilateur s'en charge.",
      },
      {
        title: 'Onboarding en heures, pas en semaines',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: "Un nouveau developer lit une entity et comprend l'auth, le RBAC, le caching, l'audit et le contrat d'API — tout au même endroit. La page des conventions documente le reste. La première PR arrive le premier jour, pas la deuxième semaine. Tu investis le temps d'onboarding dans la connaissance du domaine métier, pas dans « comment fonctionne notre framework ».",
      },
      {
        title: "Du code cohérent dans toute l'équipe",
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: "CRUD généré, structure de fichiers cohérente, entities type-safe. Chaque developer produit du code qui a la même allure. Les code reviews se concentrent sur la business logic, pas sur « pourquoi tu as structuré ça différemment ? ». Le framework est le style guide.",
      },
      {
        title: "Avec l'open source, l'équipe répare tout",
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: "Licence MIT, code public, ADRs publics. Quand quelque chose ne fonctionne pas, ton équipe lit le code source et le corrige — ou ouvre une PR. Pas de SLA de tickets de support, pas de « on l'ajoutera à la roadmap ». Ton équipe a le même accès que les maintainers.",
      },
      {
        title: 'Le développement assisté par AI suit tes conventions',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: "La GUI agentique lit ton code existant et génère de nouvelles entities, services et routes qui suivent les mêmes patterns. Pas de « l'AI l'a écrit différemment de nous ». L'output de l'agent est cohérent avec le style de l'équipe parce qu'il a appris du code de l'équipe.",
      },
      {
        title: 'Compliance sans overhead',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        body: "Les reports ISO 27001, NIS2 et OWASP sont générés à partir des données de scan à chaque build. Tu ne maintiens pas de tableurs, tu ne planifies pas de cycles de consultants. La posture de compliance est un artefact du build, pas un projet. Ton équipe se concentre sur les fonctionnalités, pas sur la préparation de l'audit.",
      },
      {
        title: "Scale l'équipe sans multiplier les réunions",
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: "Les conventions sont dans le code. L'onboarding se fait en self-service grâce à la documentation et aux entities. Les nouveaux membres de l'équipe sont productifs sans une semaine de pair-programming. Tu passes de 5 à 15 developers sans ajouter une couche de réunions de coordination.",
      },
      {
        title: 'Pas de licence par utilisateur à budgéter',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: "Licence MIT. Ajoute des developers sans ajouter de coûts de licence. Ton budget part dans les salaires et l'infrastructure, pas dans des abonnements SaaS par utilisateur. Le coût du framework reste à zéro, que tu aies 3 ou 30 developers.",
      },
    ],
    onboarding: {
      title: "Onboarding d'un nouveau developer",
      steps: [
        {
          label: 'Jour 1 · Heure 1',
          title: 'Lis les conventions',
          body: 'Lis la page des conventions. Comprends les decorators, la structure des fichiers et le naming.',
        },
        {
          label: 'Jour 1 · Heure 2',
          title: 'Génère une entity',
          body: 'Définis une entity de test, lance generate-crud et explore les fichiers générés.',
        },
        {
          label: 'Jour 1 · Heure 4',
          title: 'Ouvre une PR',
          body: "Ajoute un champ à une entity existante, mets à jour les tests et push : quand la CI passe, ouvre la PR.",
        },
        {
          label: 'Jour 5',
          title: 'Livre une fonctionnalité',
          body: 'Construis une fonctionnalité complète end-to-end : entity, service, route, UI, tests, deploy.',
        },
      ],
    },
    standards: {
      title: 'Matrice des standards',
      columns: { standard: 'Standard', before: 'Avant (DIY)', withPrimebrick: 'Avec Primebrick' },
      rows: [
        {
          standard: 'Auth & RBAC',
          before: 'Middleware fait main, incohérent',
          withPrimebrick: 'Decorator @RBAC, appliqué partout',
        },
        {
          standard: 'Audit logging',
          before: 'Manuel, souvent oublié',
          withPrimebrick: '@Auditable, tamper-evident, automatique',
        },
        {
          standard: 'Caching',
          before: "Ad hoc, bugs d'invalidation",
          withPrimebrick: '@Cached, invalidation gérée par le framework',
        },
        {
          standard: "Contrat d'API",
          before: 'Documentation manuelle qui dérive par rapport au code',
          withPrimebrick: 'OpenAPI généré automatiquement depuis le schema',
        },
        {
          standard: 'CRUD UI',
          before: 'Construite entity par entity, incohérente',
          withPrimebrick: 'Générée, cohérente, type-safe',
        },
      ],
    },
    migration: {
      title: 'Migration depuis le système legacy',
      phases: [
        {
          label: 'Phase 1',
          title: 'Fais coexister les deux stacks',
          body: 'Fais tourner Primebrick à côté du stack legacy. Les nouvelles fonctionnalités dans Primebrick, les anciennes intactes.',
        },
        {
          label: 'Phase 2',
          title: 'Migre les entities',
          body: 'Déplace les entities une par une. La GUI agentique peut générer la structure initiale à partir de schémas de bases de données existants.',
        },
        {
          label: 'Phase 3',
          title: 'Décommissionne le stack legacy',
          body: "Une fois toutes les entities migrées, décommissionne le stack legacy. Pas de réécriture big-bang.",
        },
        {
          label: 'Phase 4',
          title: 'Optimise',
          body: "Maintenant que tu es sur Primebrick, exploite le caching, le multi-tenancy et le scan de compliance.",
        },
      ],
    },
    capabilities: [
      '@RBAC appliqué',
      '@Auditable',
      'Documentation des conventions',
      'CLI generate-crud',
      'OpenAPI généré automatiquement',
      'Agentic GUI',
      'Scanner de compliance',
      'OpenTelemetry',
      'ADRs publics',
      'Licence MIT',
      'Multi-tenancy',
      'Passkeys / MFA',
    ],
    quote: {
      text: "Les code reviews ont raccourci. On a arrêté de relire le boilerplate et on a commencé à relire la business logic. Le nouveau developer a ouvert une PR dès le premier jour — je n'y ai pas cru avant de voir la CI passer.",
      attribution: '— Engineering Manager, SaaS de taille moyenne',
    },
    faqTitle: 'FAQ Tech Leader',
    faq: [
      {
        q: "Comment applique-t-on des conventions spécifiques à l'équipe en plus de celles du framework ?",
        a: "Les decorators du framework sont la base. Tu peux ajouter des règles ESLint, des decorators personnalisés et des checks de CI pour les patterns spécifiques à ton équipe. La GUI agentique respecte aussi tes conventions quand elle génère du code. Les standards de ton équipe se greffent sur ceux du framework.",
      },
      {
        q: 'Peut-on migrer de façon incrémentale depuis un codebase existant ?',
        a: "Oui. Le chemin de migration est conçu pour la coexistence : fais tourner Primebrick à côté de ton stack legacy, déplace les entities une par une et décommissionne l'ancien code quand tu es prêt. Pas de réécriture big-bang, pas de gel des nouvelles fonctionnalités pendant la migration.",
      },
      {
        q: "Comment la GUI agentique gère-t-elle les conventions de l'équipe ?",
        a: "Avant de générer du nouveau code, l'agent lit ton codebase existant pour en apprendre les patterns. Il suit ton usage des decorators, ta structure de fichiers et tes conventions de naming. Tu approuves chaque plan avant que le code soit écrit, donc tu peux rejeter tout ce qui ne respecte pas tes standards.",
      },
      {
        q: "Quelle est la courbe d'apprentissage pour un developer qui découvre le framework ?",
        a: "Qui connaît TypeScript et les decorators l'apprend en quelques heures. La page des conventions et les entities sont la documentation — lis une entity et tu comprends le pattern. Pas de formation d'une semaine, pas de programme de certification. Le framework est conçu pour être lisible, pas magique.",
      },
      {
        q: 'Comment gère-t-on les mises à jour du framework ?',
        a: "Le SDK est publié sur npm en semantic versioning. Les breaking changes arrivent avec des guides de migration et des codemods quand c'est possible. Comme le framework est open source, tu peux aussi bloquer une version et mettre à jour à ton propre rythme. Les ADRs documentent chaque décision d'architecture et sa motivation.",
      },
    ],
    bottomCta: {
      title: 'Prêt à appliquer les standards sans réunions ?',
      body: "Lis la documentation ou contacte-nous — on te montre comment réaliser l'onboarding d'un nouveau developer en quelques heures.",
    },
  },
};
