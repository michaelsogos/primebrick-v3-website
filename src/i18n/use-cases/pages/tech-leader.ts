import type { LangCopy } from '../types';

export interface TechLeaderPageCopy {
  metaTitle: string;
  metaDescription: string;
  personaBadge: string;
  heroTagline: string;
  heroIntro: string;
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
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  bottomCta: { title: string; body: string };
}

export const techLeaderCopy: LangCopy<TechLeaderPageCopy> = {
  en: {
    metaTitle: 'PrimeBrick — Use Cases: Tech Leader',
    metaDescription:
      'Primebrick for Tech Leaders: conventions enforced by the framework structure, honest onboarding, standards without meetings.',
    personaBadge: 'Persona 02 / 06',
    heroTagline: 'Conventions, not meetings.',
    heroIntro:
      'You own standards, onboarding, and code quality. Primebrick enforces conventions in the framework — the standard is structural — permissions enforced inside the routers, the audit delta inside the write path, caching in a decorator. New developers read one entity file and understand the whole pattern. No 50-page wiki, no "ask Bob how this works."',
    changes: [
      {
        title: 'Standards enforced by the framework',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Auth, RBAC, caching, audit, multi-tenancy — wired into the framework itself. The framework won\'t let you forget a permission check or skip an audit log. Standards are code, not comments. You don\'t review for "did you check the permissions?" — the router already did.',
      },
      {
        title: 'Onboarding without archaeology',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'A new developer reads one entity file and understands auth, RBAC, caching, audit, and the API contract — all in one place. The conventions page documents the rest. The first PR comes when the pattern clicks — and there is only one pattern to learn. You spend onboarding time on business domain knowledge, not on "how our framework works."',
      },
      {
        title: 'Consistent code across the team',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Generated API surface, consistent file structure, type-safe entities. Every developer produces code that looks the same. Code reviews focus on business logic, not on "why did you structure this differently?" The framework is the style guide.',
      },
      {
        title: 'Open source means the team can fix things',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'MIT-licensed, public code, public history. When something doesn\'t work, your team reads the source and fixes it — or files a PR. No support ticket SLAs, no "we\'ll add that to the roadmap." Your team has the same access as the maintainers.',
      },
      {
        title: 'AI-assisted development, designed for your conventions',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'The agentic GUI is in development — and its design constraint is already fixed: generated code must follow the same patterns as the code your team already writes. No "the AI wrote it differently than we do." When it ships, the output will be consistent with your team\'s style because it is designed to learn from the code your team writes.',
      },
      {
        title: 'Compliance without the overhead',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        body: 'ISO 27001, NIS2, OWASP reports are generated from scan data. You don\'t maintain spreadsheets, you don\'t schedule consultant rounds. The compliance posture is a build artifact, not a project. Your team focuses on features, not on audit prep.',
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
          label: 'Step 1',
          title: 'Read the conventions',
          body: 'Read the conventions page. Understand decorators, file structure, naming.',
        },
        {
          label: 'Step 2',
          title: 'Scaffold an entity',
          body: 'Define a test entity following the conventions, and explore what the machinery generates from it.',
        },
        {
          label: 'Step 3',
          title: 'Open a PR',
          body: 'Add a field to an existing entity, update tests, push, CI passes, PR opened.',
        },
        {
          label: 'Step 4',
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
          withPrimebrick: 'Enforced inside the routers, on both transports',
        },
        {
          standard: 'Audit logging',
          before: 'Manual, often forgotten',
          withPrimebrick: '@AuditTrail — automatic, inside the write path',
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
          standard: 'CRUD API',
          before: 'Hand-written per entity, inconsistent',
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
          body: 'Move entities one by one. Each entity is declared as code — schema, contract, audit — so the port is mechanical, not archaeological.',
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
      'RBAC enforcement',
      '@AuditTrail',
      'Conventions docs',
      'OpenAPI auto-gen',
      'Compliance scanner',
      'OpenTelemetry',
      'MIT License',
      'Multi-tenancy',
      'MFA step-up',
    ],
    faqTitle: 'Tech Leader FAQ',
    faq: [
      {
        q: 'How do we enforce team-specific conventions on top of the framework?',
        a: 'The framework\'s decorators are the baseline. You can add ESLint rules, custom decorators, and CI checks for team-specific patterns. Your team\'s standards layer on top of the framework\'s standards.',
      },
      {
        q: 'Can we migrate incrementally from an existing codebase?',
        a: 'Yes. The migration path is designed for coexistence: run Primebrick alongside your legacy stack, move entities one at a time, and decommission the old code when ready. No big-bang rewrite, no freeze on new features during migration.',
      },
      {
        q: 'How will the agentic GUI handle team conventions?',
        a: 'The agentic GUI is in development — and its design constraint is already fixed: read the existing codebase first, follow its patterns. Decorator usage, file structure, naming conventions. The interaction model is approve-first: you approve every plan before code is written, so anything that doesn\'t match your standards never lands.',
      },
      {
        q: 'What\'s the learning curve for developers new to the framework?',
        a: 'Developers familiar with TypeScript and decorators pick it up fast: there is one pattern, not fifty. The conventions page and the entity files are the documentation — read one entity and you understand the pattern. No week-long training, no certification program. The framework is designed to be readable, not magical.',
      },
      {
        q: 'How do we handle framework upgrades?',
        a: 'The SDK is published to npm with semantic versioning. Since the framework is open source, you can also pin a version and upgrade on your own schedule.',
      },
    ],
    bottomCta: {
      title: 'Ready to enforce standards without meetings?',
      body: 'Read the docs or get in touch — and judge the pattern by reading one real entity.',
    },
  },
  it: {
    metaTitle: "PrimeBrick — Casi d'Uso: Tech Leader",
    metaDescription:
      'Primebrick per Tech Leader: convenzioni applicate dalla struttura del framework, onboarding onesto, standard senza riunioni.',
    personaBadge: 'Profilo 02 / 06',
    heroTagline: 'Convenzioni, non riunioni.',
    heroIntro:
      "Sei tu il garante di standard, onboarding e qualità del codice. Primebrick applica le convenzioni nel framework — lo standard è strutturale — permessi enforced dentro i router, il delta di audit dentro il write path, caching in un decorator. Un nuovo developer legge una sola entity e capisce l'intero pattern. Niente wiki da 50 pagine, niente «chiedi a Bob come funziona».",
    changes: [
      {
        title: 'Il framework applica gli standard',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: "Auth, RBAC, caching, audit, multi-tenancy — cablate nel framework stesso. Il framework non ti lascia dimenticare un controllo sui permessi né saltare un audit log. Gli standard sono codice, non commenti. Durante la code review non chiedi «hai controllato i permessi?» — lo ha già fatto il router.",
      },
      {
        title: 'Onboarding senza archeologia',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: "Un nuovo developer legge una entity e capisce auth, RBAC, caching, audit e il contratto delle API — tutto nello stesso posto. La pagina delle convenzioni documenta il resto. La prima PR arriva quando il pattern fa clic — e c\'è un solo pattern da imparare. Il tempo dell'onboarding lo investi nella conoscenza del dominio di business, non in «come funziona il nostro framework».",
      },
      {
        title: 'Codice coerente in tutto il team',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: "API generata dalle entity, struttura dei file coerente, entity type-safe. Ogni developer produce codice con lo stesso aspetto. Le code review si concentrano sulla business logic, non su «perché hai strutturato questo in modo diverso?». Il framework è la style guide.",
      },
      {
        title: "Con l'open source il team corregge tutto",
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: "Licenza MIT, codice pubblico, storia pubblica. Quando qualcosa non funziona, il tuo team legge il sorgente e lo corregge — oppure apre una PR. Niente SLA legati ai ticket di supporto, niente «lo metteremo in roadmap». Il tuo team ha lo stesso accesso dei maintainer.",
      },
      {
        title: "Lo sviluppo assistito dall'AI, progettato per le tue convenzioni",
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: "La GUI agentica è in sviluppo — e il suo vincolo di design è già fissato: il codice generato deve seguire gli stessi pattern del codice che il tuo team scrive oggi. Niente «l'AI l'ha scritto diverso da noi». Quando arriverà, l'output sarà coerente con lo stile del team perché è progettato per imparare dal codice del team.",
      },
      {
        title: 'Compliance senza overhead',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        body: "I report ISO 27001, NIS2 e OWASP sono generati dai dati di scansione. Non mantieni fogli di calcolo, non pianifichi consulenze ricorrenti. La postura di compliance è un artefatto della build, non un progetto. Il tuo team si concentra sulle funzionalità, non sulla preparazione dell'audit.",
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
          label: 'Passo 1',
          title: 'Leggi le convenzioni',
          body: 'Leggi la pagina delle convenzioni. Capisci decorator, struttura dei file e naming.',
        },
        {
          label: 'Passo 2',
          title: "Genera un'entity",
          body: 'Definisci una entity di test seguendo le convenzioni, ed esplora ciò che la macchina genera da essa.',
        },
        {
          label: 'Passo 3',
          title: 'Apri una PR',
          body: 'Aggiungi un campo a una entity esistente, aggiorna i test e fai push: quando la CI passa, apri la PR.',
        },
        {
          label: 'Passo 4',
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
          withPrimebrick: 'Enforced dentro i router, su entrambi i transport',
        },
        {
          standard: 'Audit logging',
          before: 'Manuale, spesso dimenticato',
          withPrimebrick: '@AuditTrail — automatico, dentro il write path',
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
          standard: 'CRUD API',
          before: 'Scritta a mano entity per entity, incoerente',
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
          body: 'Sposta le entity una alla volta. Ogni entity è dichiarata come codice — schema, contratto, audit — quindi il porting è meccanico, non archeologico.',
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
      'RBAC applicato',
      '@AuditTrail',
      'Documentazione delle convenzioni',
      'OpenAPI generato automaticamente',
      'Scanner per la compliance',
      'OpenTelemetry',
      'Licenza MIT',
      'Multi-tenancy',
      'MFA step-up',
    ],
    faqTitle: 'FAQ Tech Leader',
    faq: [
      {
        q: 'Come aggiungiamo convenzioni specifiche del team oltre a quelle del framework?',
        a: 'I decorator del framework sono la base. Puoi aggiungere regole ESLint, decorator personalizzati e controlli CI per i pattern specifici del team. Gli standard del team si innestano su quelli del framework.',
      },
      {
        q: 'Possiamo migrare in modo incrementale da un codebase esistente?',
        a: 'Sì. Il percorso di migrazione è progettato per la coesistenza: fai girare Primebrick accanto allo stack legacy, sposta le entity una alla volta e dismetti il vecchio codice quando sei pronto. Nessuna riscrittura big-bang, nessun blocco delle nuove funzionalità durante la migrazione.',
      },
      {
        q: 'Come gestirà la GUI agentica le convenzioni del team?',
        a: "La GUI agentica è in sviluppo — e il suo vincolo di design è già fissato: leggere prima il codebase esistente, seguirne i pattern. Uso dei decorator, struttura dei file, convenzioni di naming. Il modello di interazione è approve-first: approvi ogni piano prima che venga scritto codice, quindi ciò che non rispetta i tuoi standard non atterra mai.",
      },
      {
        q: 'Qual è la curva di apprendimento per un developer che non conosce il framework?',
        a: 'Chi conosce TypeScript e i decorator lo impara in fretta: c\'è un solo pattern, non cinquanta. La pagina delle convenzioni e le entity sono la documentazione — leggi una entity e capisci il pattern. Niente corsi di formazione da una settimana, niente programmi di certificazione. Il framework è progettato per essere leggibile, non magico.',
      },
      {
        q: 'Come gestiamo gli aggiornamenti del framework?',
        a: "L'SDK è pubblicato su npm con semantic versioning. Dato che il framework è open source, puoi anche bloccare una versione e aggiornare secondo i tuoi tempi.",
      },
    ],
    bottomCta: {
      title: 'Pronto ad applicare gli standard senza riunioni?',
      body: "Leggi la documentazione o contattaci — e giudica il pattern leggendo una entity reale.",
    },
  },
  de: {
    metaTitle: 'PrimeBrick — Anwendungsfälle: Tech Leader',
    metaDescription:
      'Primebrick für Tech Leaders: Von der Framework-Struktur durchgesetzte Konventionen, ehrliches Onboarding, Standards ohne Meetings.',
    personaBadge: 'Profil 02 / 06',
    heroTagline: 'Konventionen statt Meetings.',
    heroIntro:
      'Du bist für Standards, Onboarding und Codequalität verantwortlich. Primebrick setzt Konventionen im Framework durch — der Standard ist strukturell — Berechtigungen in den Routern erzwungen, das Audit-Delta im Write-Path, Caching in einem Decorator. Neue Developer lesen eine einzige Entity und verstehen das ganze Pattern. Kein 50-seitiges Wiki, kein „frag Bob, wie das funktioniert“.',
    changes: [
      {
        title: 'Das Framework setzt die Standards durch',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Auth, RBAC, Caching, Audit, Multi-tenancy — im Framework selbst verdrahtet. Das Framework lässt dich keinen Permission Check vergessen und kein Audit Log überspringen. Standards sind Code, keine Kommentare. Du prüfst im Review nicht „hast du die Berechtigungen geprüft?“ — das hat der Router bereits erledigt.',
      },
      {
        title: 'Onboarding ohne Archäologie',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'Ein neuer Developer liest eine Entity und versteht Auth, RBAC, Caching, Audit und den API-Vertrag — alles an einem Ort. Die Konventionsseite dokumentiert den Rest. Der erste PR kommt, wenn das Pattern sitzt — und es gibt nur ein Pattern zu lernen. Die Onboarding-Zeit investierst du in Domänenwissen, nicht in „wie unser Framework funktioniert“.',
      },
      {
        title: 'Konsistenter Code im ganzen Team',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Generierte API-Oberfläche, konsistente Dateistruktur, type-safe Entities. Jeder Developer produziert Code, der gleich aussieht. Code Reviews konzentrieren sich auf die Business Logic, nicht auf „warum hast du das anders strukturiert?“. Das Framework ist der Style Guide.',
      },
      {
        title: 'Open Source heißt: Das Team kann Probleme selbst beheben',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'MIT-lizenziert, öffentlicher Code, öffentliche Historie. Wenn etwas nicht funktioniert, liest dein Team den Quellcode und fixt es — oder öffnet einen PR. Keine SLAs für Support-Tickets, kein „wir nehmen das auf die Roadmap“. Dein Team hat denselben Zugang wie die Maintainer.',
      },
      {
        title: 'KI-gestützte Entwicklung, designt für deine Konventionen',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Die agentische GUI ist in Entwicklung — und ihre Design-Bedingung steht bereits fest: generierter Code muss denselben Patterns folgen wie der Code, den dein Team heute schreibt. Kein „die KI hat es anders geschrieben als wir“. Wenn sie kommt, wird der Output konsistent mit dem Stil des Teams sein, weil er darauf ausgelegt ist, aus dem Code des Teams zu lernen.',
      },
      {
        title: 'Compliance ohne Overhead',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        body: 'ISO 27001-, NIS2- und OWASP-Reports werden aus Scan-Daten generiert. Du pflegst keine Excel-Tabellen, du planst keine Beraterrunden. Die Compliance-Posture ist ein Build-Artefakt, kein Projekt. Dein Team konzentriert sich auf Features, nicht auf die Audit-Vorbereitung.',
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
          label: 'Schritt 1',
          title: 'Lies die Konventionen',
          body: 'Lies die Konventionsseite. Verstehe Decorators, Dateistruktur und Naming.',
        },
        {
          label: 'Schritt 2',
          title: 'Generiere eine Entity',
          body: 'Definiere eine Test-Entity nach den Konventionen und erkunde, was die Maschinerie daraus generiert.',
        },
        {
          label: 'Schritt 3',
          title: 'Öffne einen PR',
          body: 'Füge einer bestehenden Entity ein Feld hinzu, aktualisiere die Tests und pushe: Wenn die CI durchläuft, öffne den PR.',
        },
        {
          label: 'Schritt 4',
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
          withPrimebrick: 'In den Routern erzwungen, auf beiden Transports',
        },
        {
          standard: 'Audit Logging',
          before: 'Manuell, oft vergessen',
          withPrimebrick: '@AuditTrail — automatisch, im Write-Path',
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
          standard: 'CRUD API',
          before: 'Pro Entity handgeschrieben, inkonsistent',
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
          body: 'Verschiebe die Entities eine nach der anderen. Jede Entity ist als Code deklariert — Schema, Vertrag, Audit — der Port ist also mechanisch, nicht archäologisch.',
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
      'RBAC durchgesetzt',
      '@AuditTrail',
      'Konventions-Doku',
      'OpenAPI automatisch generiert',
      'Compliance-Scanner',
      'OpenTelemetry',
      'MIT-Lizenz',
      'Multi-tenancy',
      'MFA-Step-up',
    ],
    faqTitle: 'Tech-Leader-FAQ',
    faq: [
      {
        q: 'Wie setzen wir teamspezifische Konventionen zusätzlich zu denen des Frameworks durch?',
        a: 'Die Decorators des Frameworks sind die Baseline. Du kannst ESLint-Regeln, eigene Decorators und CI-Checks für teamspezifische Patterns ergänzen. Die Standards deines Teams bauen auf den Standards des Frameworks auf.',
      },
      {
        q: 'Können wir schrittweise von einem bestehenden Codebase migrieren?',
        a: 'Ja. Der Migrationspfad ist auf Koexistenz ausgelegt: Lass Primebrick neben deinem Legacy-Stack laufen, verschiebe die Entities eine nach der anderen und nimm den alten Code außer Betrieb, wenn du so weit bist. Kein Big-Bang-Rewrite, kein Feature-Freeze während der Migration.',
      },
      {
        q: 'Wie wird die agentische GUI mit den Konventionen des Teams umgehen?',
        a: 'Die agentische GUI ist in Entwicklung — und ihre Design-Bedingung steht bereits fest: erst den bestehenden Codebase lesen, seinen Patterns folgen. Decorator-Nutzung, Dateistruktur, Naming-Konventionen. Das Interaktionsmodell ist approve-first: du genehmigst jeden Plan, bevor Code geschrieben wird — was nicht deinen Standards entspricht, landet also nie.',
      },
      {
        q: 'Wie ist die Lernkurve für einen Developer, der das Framework nicht kennt?',
        a: 'Developer, die TypeScript und Decorators kennen, lernen es schnell: es gibt ein Pattern, nicht fünfzig. Die Konventionsseite und die Entity-Dateien sind die Dokumentation — lies eine Entity und du verstehst das Pattern. Keine wochenlange Schulung, kein Zertifizierungsprogramm. Das Framework ist darauf ausgelegt, lesbar zu sein, nicht magisch.',
      },
      {
        q: 'Wie gehen wir mit Framework-Upgrades um?',
        a: 'Das SDK wird auf npm mit Semantic Versioning veröffentlicht. Da das Framework Open Source ist, kannst du auch eine Version pinnen und nach deinem eigenen Zeitplan upgraden.',
      },
    ],
    bottomCta: {
      title: 'Bereit, Standards ohne Meetings durchzusetzen?',
      body: 'Lies die Docs oder melde dich — und beurteile das Pattern, indem du eine echte Entity liest.',
    },
  },
  es: {
    metaTitle: 'PrimeBrick — Casos de uso: Tech Leader',
    metaDescription:
      'Primebrick para Tech Leaders: convenciones aplicadas por la estructura del framework, onboarding honesto, estándares sin reuniones.',
    personaBadge: 'Perfil 02 / 06',
    heroTagline: 'Convenciones, no reuniones.',
    heroIntro:
      'Tú eres el garante de los estándares, el onboarding y la calidad del código. Primebrick aplica las convenciones en el framework — el estándar es estructural — permisos forzados dentro de los routers, el delta de auditoría dentro del write path, caché en un decorador. Un developer nuevo lee una sola entity y entiende todo el patrón. Sin wiki de 50 páginas, sin "pregúntale a Bob cómo funciona".',
    changes: [
      {
        title: 'El framework aplica los estándares',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Auth, RBAC, caching, audit, multi-tenancy — todo cableado en el propio framework. El framework no te permite olvidar una comprobación de permisos ni saltarte un audit log. Los estándares son código, no comentarios. En la code review no preguntas "¿has comprobado los permisos?" — eso ya lo hizo el router.',
      },
      {
        title: 'Onboarding sin arqueología',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'Un developer nuevo lee una entity y entiende auth, RBAC, caching, audit y el contrato de la API — todo en un mismo lugar. La página de convenciones documenta el resto. La primera PR llega cuando el patrón encaja — y solo hay un patrón que aprender. Inviertes el tiempo de onboarding en el conocimiento del dominio de negocio, no en "cómo funciona nuestro framework".',
      },
      {
        title: 'Código coherente en todo el equipo',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'API generada desde las entities, estructura de archivos coherente, entities type-safe. Cada developer produce código con el mismo aspecto. Las code reviews se centran en la business logic, no en "¿por qué estructuraste esto de otra forma?". El framework es la style guide.',
      },
      {
        title: 'Con el open source el equipo lo corrige todo',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'Licencia MIT, código público, historia pública. Cuando algo no funciona, tu equipo lee el código fuente y lo corrige — o abre una PR. Sin SLAs de tickets de soporte, sin "lo añadiremos al roadmap". Tu equipo tiene el mismo acceso que los maintainers.',
      },
      {
        title: 'El desarrollo asistido por AI, diseñado para tus convenciones',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'La GUI agéntica está en desarrollo — y su condición de diseño ya está fijada: el código generado debe seguir los mismos patrones que el código que tu equipo escribe hoy. Nada de "la AI lo escribió distinto a nosotros". Cuando llegue, el output será coherente con el estilo del equipo porque está diseñado para aprender del código del equipo.',
      },
      {
        title: 'Compliance sin overhead',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        body: 'Los reports ISO 27001, NIS2 y OWASP se generan a partir de los datos de escaneo. No mantienes hojas de cálculo ni programas rondas de consultores. La postura de compliance es un artefacto del build, no un proyecto. Tu equipo se centra en las funcionalidades, no en la preparación de la auditoría.',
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
          label: 'Paso 1',
          title: 'Lee las convenciones',
          body: 'Lee la página de convenciones. Entiende los decorators, la estructura de archivos y el naming.',
        },
        {
          label: 'Paso 2',
          title: 'Genera una entity',
          body: 'Define una entity de prueba siguiendo las convenciones y explora lo que la maquinaria genera a partir de ella.',
        },
        {
          label: 'Paso 3',
          title: 'Abre una PR',
          body: 'Añade un campo a una entity existente, actualiza los tests y haz push: cuando la CI pasa, abre la PR.',
        },
        {
          label: 'Paso 4',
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
          withPrimebrick: 'Forzado dentro de los routers, en ambos transports',
        },
        {
          standard: 'Audit logging',
          before: 'Manual, a menudo olvidado',
          withPrimebrick: '@AuditTrail — automático, dentro del write path',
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
          standard: 'CRUD API',
          before: 'Escrita a mano entity por entity, incoherente',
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
          body: 'Mueve las entities una a una. Cada entity se declara como código — schema, contrato, auditoría — así que el port es mecánico, no arqueológico.',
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
      'RBAC aplicado',
      '@AuditTrail',
      'Documentación de convenciones',
      'OpenAPI generado automáticamente',
      'Scanner de compliance',
      'OpenTelemetry',
      'Licencia MIT',
      'Multi-tenancy',
      'MFA step-up',
    ],
    faqTitle: 'FAQ Tech Leader',
    faq: [
      {
        q: '¿Cómo añadimos convenciones específicas del equipo además de las del framework?',
        a: 'Los decorators del framework son la base. Puedes añadir reglas de ESLint, decorators personalizados y checks de CI para los patrones específicos del equipo. Los estándares del equipo se construyen sobre los del framework.',
      },
      {
        q: '¿Podemos migrar de forma incremental desde un codebase existente?',
        a: 'Sí. La ruta de migración está diseñada para la coexistencia: ejecuta Primebrick junto a tu stack legacy, mueve las entities de una en una y retira el código antiguo cuando estés listo. Sin reescritura big-bang, sin congelar las nuevas funcionalidades durante la migración.',
      },
      {
        q: '¿Cómo gestionará la GUI agéntica las convenciones del equipo?',
        a: 'La GUI agéntica está en desarrollo — y su condición de diseño ya está fijada: leer primero el codebase existente, seguir sus patrones. Uso de decorators, estructura de archivos, convenciones de naming. El modelo de interacción es approve-first: apruebas cada plan antes de que se escriba código, así que lo que no cumple tus estándares nunca aterriza.',
      },
      {
        q: '¿Cuál es la curva de aprendizaje para un developer que no conoce el framework?',
        a: 'Quien conoce TypeScript y los decorators lo aprende rápido: hay un solo patrón, no cincuenta. La página de convenciones y las entities son la documentación — lee una entity y entiendes el patrón. Sin formación de una semana ni programa de certificación. El framework está diseñado para ser legible, no mágico.',
      },
      {
        q: '¿Cómo gestionamos las actualizaciones del framework?',
        a: 'El SDK se publica en npm con semantic versioning. Como el framework es open source, también puedes fijar una versión y actualizar a tu propio ritmo.',
      },
    ],
    bottomCta: {
      title: '¿Listo para aplicar los estándares sin reuniones?',
      body: 'Lee la documentación o contacta con nosotros — y juzga el patrón leyendo una entity real.',
    },
  },
  pt: {
    metaTitle: 'PrimeBrick — Casos de Uso: Tech Leader',
    metaDescription:
      'Primebrick para Tech Leaders: convenções aplicadas pela estrutura do framework, onboarding honesto, padrões sem reuniões.',
    personaBadge: 'Perfil 02 / 06',
    heroTagline: 'Convenções, não reuniões.',
    heroIntro:
      'Tu és o garante dos padrões, do onboarding e da qualidade do código. Primebrick aplica as convenções no framework — o padrão é estrutural — permissões forçadas dentro dos routers, o delta de auditoria dentro do write path, cache num decorador. Um developer novo lê uma só entity e percebe o padrão inteiro. Sem wiki de 50 páginas, sem "pergunta ao Bob como isto funciona".',
    changes: [
      {
        title: 'O framework aplica os padrões',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Auth, RBAC, caching, audit, multi-tenancy — tudo cablado no próprio framework. O framework não te deixa esquecer uma verificação de permissões nem saltar um audit log. Os padrões são código, não comentários. Na code review não perguntas "verificaste as permissões?" — o router já tratou disso.',
      },
      {
        title: 'Onboarding sem arqueologia',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'Um developer novo lê uma entity e percebe auth, RBAC, caching, audit e o contrato da API — tudo no mesmo sítio. A página de convenções documenta o resto. A primeira PR chega quando o padrão faz clique — e há um só padrão a aprender. Investes o tempo de onboarding no conhecimento do domínio de negócio, não em "como funciona o nosso framework".',
      },
      {
        title: 'Código coerente em toda a equipa',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'API gerada a partir das entities, estrutura de ficheiros coerente, entities type-safe. Cada developer produz código com o mesmo aspeto. As code reviews concentram-se na business logic, não em "porque estruturaste isto de maneira diferente?". O framework é o style guide.',
      },
      {
        title: 'Com o open source a equipa corrige tudo',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'Licença MIT, código público, histórico público. Quando algo não funciona, a tua equipa lê o código-fonte e corrige-o — ou abre uma PR. Sem SLAs de tickets de suporte, sem "vamos adicionar isso ao roadmap". A tua equipa tem o mesmo acesso que os maintainers.',
      },
      {
        title: 'O desenvolvimento assistido por AI, desenhado para as tuas convenções',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'A GUI agénica está em desenvolvimento — e a sua condição de design já está fixada: o código gerado tem de seguir os mesmos patterns do código que a tua equipa escreve hoje. Nada de "a AI escreveu de maneira diferente de nós". Quando chegar, o output será coerente com o estilo da equipa porque foi desenhado para aprender com o código da equipa.',
      },
      {
        title: 'Compliance sem overhead',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        body: 'Os reports ISO 27001, NIS2 e OWASP são gerados a partir dos dados de scan. Não manténs folhas de cálculo, não marcas rondas de consultores. A postura de compliance é um artefacto do build, não um projeto. A tua equipa concentra-se nas funcionalidades, não na preparação da auditoria.',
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
          label: 'Passo 1',
          title: 'Lê as convenções',
          body: 'Lê a página de convenções. Percebe os decorators, a estrutura de ficheiros e o naming.',
        },
        {
          label: 'Passo 2',
          title: 'Gera uma entity',
          body: 'Define uma entity de teste seguindo as convenções e explora o que a maquinaria gera a partir dela.',
        },
        {
          label: 'Passo 3',
          title: 'Abre uma PR',
          body: 'Adiciona um campo a uma entity existente, atualiza os testes e faz push: quando a CI passa, abre a PR.',
        },
        {
          label: 'Passo 4',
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
          withPrimebrick: 'Forçado dentro dos routers, em ambos os transports',
        },
        {
          standard: 'Audit logging',
          before: 'Manual, muitas vezes esquecido',
          withPrimebrick: '@AuditTrail — automático, dentro do write path',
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
          standard: 'CRUD API',
          before: 'Escrita à mão entity por entity, incoerente',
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
          body: 'Move as entities uma a uma. Cada entity é declarada como código — schema, contrato, auditoria — por isso o port é mecânico, não arqueológico.',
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
      'RBAC aplicado',
      '@AuditTrail',
      'Documentação de convenções',
      'OpenAPI gerado automaticamente',
      'Scanner de compliance',
      'OpenTelemetry',
      'Licença MIT',
      'Multi-tenancy',
      'MFA step-up',
    ],
    faqTitle: 'FAQ Tech Leader',
    faq: [
      {
        q: 'Como aplicamos convenções específicas da equipa para além das do framework?',
        a: 'Os decorators do framework são a base. Podes adicionar regras de ESLint, decorators personalizados e checks de CI para os patterns específicos da equipa. Os padrões da equipa acrescentam-se aos do framework.',
      },
      {
        q: 'Podemos migrar de forma incremental a partir de um codebase existente?',
        a: 'Sim. O percurso de migração foi desenhado para a coexistência: corre Primebrick ao lado do teu stack legacy, move as entities uma de cada vez e descontinua o código antigo quando estiveres pronto. Sem reescrita big-bang, sem congelar novas funcionalidades durante a migração.',
      },
      {
        q: 'Como é que a GUI agénica lidará com as convenções da equipa?',
        a: 'A GUI agénica está em desenvolvimento — e a sua condição de design já está fixada: ler primeiro o codebase existente, seguir os seus patterns. Uso de decorators, estrutura de ficheiros, convenções de naming. O modelo de interação é approve-first: aprovas cada plano antes de o código ser escrito, por isso o que não cumprir os teus padrões nunca aterra.',
      },
      {
        q: 'Qual é a curva de aprendizagem para um developer que não conhece o framework?',
        a: 'Quem conhece TypeScript e decorators aprende-o rápido: há um só padrão, não cinquenta. A página de convenções e as entities são a documentação — lê uma entity e percebes o padrão. Sem formação de uma semana, sem programa de certificação. O framework foi desenhado para ser legível, não mágico.',
      },
      {
        q: 'Como gerimos as atualizações do framework?',
        a: 'O SDK é publicado no npm com semantic versioning. Como o framework é open source, também podes fixar uma versão e atualizar ao teu próprio ritmo.',
      },
    ],
    bottomCta: {
      title: 'Pronto para aplicar os padrões sem reuniões?',
      body: 'Lê a documentação ou contacta-nos — e julga o padrão lendo uma entity real.',
    },
  },
  fr: {
    metaTitle: "PrimeBrick — Cas d'usage : Tech Leader",
    metaDescription:
      'Primebrick pour les Tech Leaders : conventions appliquées par la structure du framework, onboarding honnête, standards sans réunions.',
    personaBadge: 'Profil 02 / 06',
    heroTagline: 'Des conventions, pas des réunions.',
    heroIntro:
      "Tu es le garant des standards, de l'onboarding et de la qualité du code. Primebrick applique les conventions dans le framework — le standard est structurel — permissions forcées dans les routeurs, le delta d'audit dans le write path, cache dans un decorator. Un nouveau developer lit une seule entity et comprend tout le pattern. Pas de wiki de 50 pages, pas de « demande à Bob comment ça marche ».",
    changes: [
      {
        title: 'Le framework applique les standards',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: "Auth, RBAC, caching, audit, multi-tenancy — tout est câblé dans le framework lui-même. Le framework ne te laisse ni oublier une vérification de permission ni sauter un audit log. Les standards sont du code, pas des commentaires. En code review, tu ne demandes pas « as-tu vérifié les permissions ? » — le routeur s'en est déjà chargé.",
      },
      {
        title: 'Onboarding sans archéologie',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: "Un nouveau developer lit une entity et comprend l'auth, le RBAC, le caching, l'audit et le contrat d'API — tout au même endroit. La page des conventions documente le reste. La première PR arrive quand le pattern fait clic — et il n'y a qu'un seul pattern à apprendre. Tu investis le temps d'onboarding dans la connaissance du domaine métier, pas dans « comment fonctionne notre framework ».",
      },
      {
        title: "Du code cohérent dans toute l'équipe",
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: "API générée depuis les entities, structure de fichiers cohérente, entities type-safe. Chaque developer produit du code qui a la même allure. Les code reviews se concentrent sur la business logic, pas sur « pourquoi tu as structuré ça différemment ? ». Le framework est le style guide.",
      },
      {
        title: "Avec l'open source, l'équipe répare tout",
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: "Licence MIT, code public, historique public. Quand quelque chose ne fonctionne pas, ton équipe lit le code source et le corrige — ou ouvre une PR. Pas de SLA de tickets de support, pas de « on l'ajoutera à la roadmap ». Ton équipe a le même accès que les maintainers.",
      },
      {
        title: 'Le développement assisté par AI, conçu pour tes conventions',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: "La GUI agentique est en développement — et sa contrainte de design est déjà fixée : le code généré doit suivre les mêmes patterns que le code que ton équipe écrit aujourd'hui. Pas de « l'AI l'a écrit différemment de nous ». Quand elle arrivera, l'output sera cohérent avec le style de l'équipe parce qu'il est conçu pour apprendre du code de l'équipe.",
      },
      {
        title: 'Compliance sans overhead',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        body: "Les reports ISO 27001, NIS2 et OWASP sont générés à partir des données de scan. Tu ne maintiens pas de tableurs, tu ne planifies pas de cycles de consultants. La posture de compliance est un artefact du build, pas un projet. Ton équipe se concentre sur les fonctionnalités, pas sur la préparation de l'audit.",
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
          label: 'Étape 1',
          title: 'Lis les conventions',
          body: 'Lis la page des conventions. Comprends les decorators, la structure des fichiers et le naming.',
        },
        {
          label: 'Étape 2',
          title: 'Génère une entity',
          body: 'Définis une entity de test en suivant les conventions et explore ce que la machinerie génère à partir d\'elle.',
        },
        {
          label: 'Étape 3',
          title: 'Ouvre une PR',
          body: "Ajoute un champ à une entity existante, mets à jour les tests et push : quand la CI passe, ouvre la PR.",
        },
        {
          label: 'Étape 4',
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
          withPrimebrick: 'Forcé dans les routeurs, sur les deux transports',
        },
        {
          standard: 'Audit logging',
          before: 'Manuel, souvent oublié',
          withPrimebrick: '@AuditTrail — automatique, dans le write path',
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
          standard: 'CRUD API',
          before: 'Écrite à la main entity par entity, incohérente',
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
          body: 'Déplace les entities une par une. Chaque entity est déclarée comme code — schéma, contrat, audit — donc le port est mécanique, pas archéologique.',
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
      'RBAC appliqué',
      '@AuditTrail',
      'Documentation des conventions',
      'OpenAPI généré automatiquement',
      'Scanner de compliance',
      'OpenTelemetry',
      'Licence MIT',
      'Multi-tenancy',
      'MFA step-up',
    ],
    faqTitle: 'FAQ Tech Leader',
    faq: [
      {
        q: "Comment applique-t-on des conventions spécifiques à l'équipe en plus de celles du framework ?",
        a: "Les decorators du framework sont la base. Tu peux ajouter des règles ESLint, des decorators personnalisés et des checks de CI pour les patterns spécifiques à ton équipe. Les standards de ton équipe se greffent sur ceux du framework.",
      },
      {
        q: 'Peut-on migrer de façon incrémentale depuis un codebase existant ?',
        a: "Oui. Le chemin de migration est conçu pour la coexistence : fais tourner Primebrick à côté de ton stack legacy, déplace les entities une par une et décommissionne l'ancien code quand tu es prêt. Pas de réécriture big-bang, pas de gel des nouvelles fonctionnalités pendant la migration.",
      },
      {
        q: "Comment la GUI agentique gérera-t-elle les conventions de l'équipe ?",
        a: "La GUI agentique est en développement — et sa contrainte de design est déjà fixée : lire d'abord le codebase existant, en suivre les patterns. Usage des decorators, structure des fichiers, conventions de naming. Le modèle d'interaction est approve-first : tu approuves chaque plan avant que le code soit écrit — ce qui ne respecte pas tes standards n'atterrit donc jamais.",
      },
      {
        q: "Quelle est la courbe d'apprentissage pour un developer qui découvre le framework ?",
        a: "Qui connaît TypeScript et les decorators l'apprend vite : il y a un seul pattern, pas cinquante. La page des conventions et les entities sont la documentation — lis une entity et tu comprends le pattern. Pas de formation d'une semaine, pas de programme de certification. Le framework est conçu pour être lisible, pas magique.",
      },
      {
        q: 'Comment gère-t-on les mises à jour du framework ?',
        a: "Le SDK est publié sur npm en semantic versioning. Comme le framework est open source, tu peux aussi bloquer une version et mettre à jour à ton propre rythme.",
      },
    ],
    bottomCta: {
      title: 'Prêt à appliquer les standards sans réunions ?',
      body: "Lis la documentation ou contacte-nous — et juge le pattern en lisant une entity réelle.",
    },
  },
};
