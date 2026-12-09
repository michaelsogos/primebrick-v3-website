import type { LangCopy } from '../types';

export interface DeveloperPageCopy {
  metaTitle: string;
  metaDescription: string;
  personaBadge: string;
  heroTagline: string;
  heroIntro: string;
  codeSample: {
    windowTitle: string;
    generateComment: string;
    commandComment: string;
  };
  changes: Array<{ title: string; body: string; icon: string }>;
  dayInLife: {
    title: string;
    steps: Array<{ time: string; title: string; body: string }>;
  };
  comparison: {
    title: string;
    beforeLabel: string;
    withPrimebrickLabel: string;
    rows: Array<{ before: string; withPrimebrick: string }>;
  };
  capabilities: string[];
  quote: { text: string; attribution: string };
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  bottomCta: { title: string; body: string };
}

export const developerCopy: LangCopy<DeveloperPageCopy> = {
  en: {
    metaTitle: 'PrimeBrick — Use Cases: Developer',
    metaDescription:
      'Primebrick for Developers: ship code, not ceremony. Scaffold entities, generate CRUD, write business logic — the framework handles the rest.',
    personaBadge: 'Persona 01 / 06',
    heroTagline: 'Ship code, not ceremony.',
    heroIntro:
      'You write business logic. The framework handles auth, RBAC, caching, audit logs, multi-tenancy, and the admin UI. Scaffold an entity, generate CRUD, ship a feature — all before lunch. The boring infrastructure is already done; your job is the interesting part.',
    codeSample: {
      windowTitle: 'customer.entity.ts — Primebrick SDK',
      generateComment: '// One command generates CRUD, API routes, admin UI, tests, migrations:',
      commandComment: '// $ pnpm primebrick generate-crud Customer',
    },
    changes: [
      {
        title: 'Scaffold in minutes, not sprints',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
        body: 'Define an entity with decorators. Run one command. Get CRUD, API routes, admin UI, tests and migrations — all generated, all type-safe, all passing CI. No boilerplate, no copy-paste from the last project, no "I\'ll fix the tests later."',
      },
      {
        title: 'Auth, RBAC and audit are built in',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: `OIDC, passkeys, MFA, role-based access control, and tamper-evident audit logs ship with the framework. Annotate a field with <code class="rounded bg-slate-800 px-1 text-sky-300">@RBAC</code> and access is enforced everywhere — API, UI, exports. No hand-rolled auth middleware, no "did we remember to check permissions?"`,
      },
      {
        title: 'Type-safe end to end',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Entities, API routes, DTOs, and the admin UI are all generated from the same schema. Change a field type and the compiler tells you everywhere that breaks — before your users do. No runtime surprises, no "it worked in dev but prod has different data."',
      },
      {
        title: 'Open source, inspectable, forkable',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'MIT-licensed. Read the source, understand the magic, fix it if you need to. No black-box framework, no "trust us, it works." If a decorator doesn\'t do what you expect, you can read the code that implements it — and change it.',
      },
      {
        title: 'AI-assisted development',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Describe a feature in natural language. The agentic GUI writes the entity, the service, the route, the tests — all following your project\'s conventions. You approve the plan, the agent writes the code, CI runs, you ship. It\'s pair programming with an AI that actually knows your codebase.',
      },
      {
        title: 'No per-seat license, no vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>',
        body: 'MIT license. Use it, fork it, modify it, ship a commercial product with it. No per-seat fees, no per-request fees, no "contact sales for enterprise pricing." Your build is your build.',
      },
      {
        title: 'Deploy anywhere',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Docker, Kubernetes, AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run, Alibaba Cloud ACK, or a single VPS. The same codebase runs everywhere. No vendor-specific adapters, no lock-in. Move when you want, stay where you want.',
      },
      {
        title: 'Onboarding in hours, not weeks',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'Conventions are enforced by the framework, not by a 50-page wiki. A new developer reads the entity, sees the decorators, and understands the access rules, the audit trail, and the caching strategy — all in one file. No archaeology, no "ask Bob, he wrote that in 2019."',
      },
    ],
    dayInLife: {
      title: 'A day in the life',
      steps: [
        {
          time: '09:00',
          title: 'Scaffold',
          body: 'Define a Customer entity with decorators. Run generate-crud. 14 files created.',
        },
        {
          time: '10:30',
          title: 'Customize',
          body: 'Add a custom validation rule and a computed field. Type-safe, compiler-checked.',
        },
        {
          time: '11:00',
          title: 'Test',
          body: '12 scaffolded tests pass. Add 3 edge-case tests for the validation rule. All green.',
        },
        {
          time: '11:30',
          title: 'Ship',
          body: 'Push to CI. Compliance scanner runs. PR merged before lunch.',
        },
      ],
    },
    comparison: {
      title: 'Before vs. with Primebrick',
      beforeLabel: 'Before (DIY)',
      withPrimebrickLabel: 'With Primebrick',
      rows: [
        {
          before: 'Write auth middleware, RBAC checks, audit logger',
          withPrimebrick: 'Annotate with @RBAC, @Auditable — done',
        },
        {
          before: 'Build CRUD UI by hand for every entity',
          withPrimebrick: 'Generated from schema, type-safe, consistent',
        },
        {
          before: 'Write migrations, seed data, test fixtures',
          withPrimebrick: 'Generated, versioned, reproducible',
        },
        {
          before: 'Hope the cache invalidation is correct',
          withPrimebrick: '@Cached decorator, framework-managed invalidation',
        },
      ],
    },
    capabilities: [
      '@Entity decorators',
      'generate-crud CLI',
      '@RBAC',
      '@Auditable',
      '@Cached',
      'Type-safe SDK',
      'OpenAPI auto-gen',
      'Agentic GUI',
      'Passkeys / MFA',
      'Docker / K8s',
      'MIT License',
      'OpenTelemetry',
    ],
    quote: {
      text: 'I stopped writing boilerplate and started writing features. The first time I ran generate-crud and got 14 passing files, I thought it was a mistake. It wasn\'t.',
      attribution: '— Senior developer, SaaS startup',
    },
    faqTitle: 'Developer FAQ',
    faq: [
      {
        q: 'Is the generated code readable and editable?',
        a: 'Yes. The generated code follows the same conventions as hand-written code in the project. You can read it, modify it, and delete what you don\'t need. The generator is a starting point, not a black box. If you regenerate after changing the schema, the tool respects your customizations in protected regions.',
      },
      {
        q: 'Can I use my own auth provider?',
        a: 'Yes. The built-in auth uses OIDC and supports passkeys/MFA. If you have an existing Identity Provider (Keycloak, Auth0, Azure AD), you can configure it as the OIDC issuer. The @RBAC decorator works regardless of where the roles come from.',
      },
      {
        q: 'What databases are supported?',
        a: 'PostgreSQL is the primary target, with pgvector support for AI features. The DAL layer is abstracted, so other databases can be supported — but Postgres gives you the full feature set including JSONB, full-text search, and vector embeddings.',
      },
      {
        q: 'How does the agentic GUI know my project\'s conventions?',
        a: 'The agent reads your existing entities, services, and routes to learn the patterns. It also reads the framework\'s convention rules. When it generates code, it follows the same decorator patterns, file structure, and naming conventions as the rest of your project. You approve the plan before it writes anything.',
      },
      {
        q: 'Can I contribute to the framework?',
        a: 'Yes — it\'s MIT-licensed open source. PRs are welcome. The repo has contributing guidelines, ADRs for architectural decisions, and public issue tracking. You can also fork it and maintain your own version if you prefer.',
      },
    ],
    bottomCta: {
      title: 'Ready to ship code, not ceremony?',
      body: 'Read the docs or get in touch — we\'ll show you how to scaffold your first entity in minutes.',
    },
  },
  it: {
    metaTitle: "PrimeBrick — Casi d'Uso: Developer",
    metaDescription:
      'Primebrick per Developer: rilascia codice, non cerimonie. Definisci entity, genera CRUD, scrivi business logic — il framework gestisce il resto.',
    personaBadge: 'Profilo 01 / 06',
    heroTagline: 'Rilascia codice, non cerimonie.',
    heroIntro:
      "La business logic la scrivi tu. Auth, RBAC, caching, audit log, multi-tenancy e admin UI li gestisce il framework. Definisci un'entity, genera il CRUD, rilascia una feature — tutto prima di pranzo. L'infrastruttura noiosa è già pronta; a te resta la parte interessante.",
    codeSample: {
      windowTitle: 'customer.entity.ts — SDK Primebrick',
      generateComment: '// Un comando genera CRUD, rotte API, admin UI, test e migrazioni:',
      commandComment: '// $ pnpm primebrick generate-crud Customer',
    },
    changes: [
      {
        title: 'Scaffold in minuti, non in sprint',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
        body: "Definisci un'entity con i decorator. Lancia un comando. Ti ritrovi CRUD, rotte API, admin UI, test e migrazioni — tutto generato, tutto type-safe, tutto con la CI verde. Niente boilerplate, niente copia-incolla dal progetto precedente, niente \"i test li sistemo dopo\".",
      },
      {
        title: 'Auth, RBAC e audit integrati',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: `OIDC, passkeys, MFA, controllo degli accessi basato sui ruoli e audit log tamper-evident sono inclusi nel framework. Annota un campo con <code class="rounded bg-slate-800 px-1 text-sky-300">@RBAC</code> e l'accesso viene applicato ovunque — API, UI, export. Niente middleware di auth scritto a mano, niente "ci siamo ricordati di controllare i permessi?"`,
      },
      {
        title: 'Type-safe in tutto lo stack',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: `Le entity, le rotte API, i DTO e l'admin UI nascono dallo stesso schema. Cambi il tipo di un campo e il compilatore ti dice esattamente dove si rompe — prima che lo scoprano i tuoi utenti. Niente sorprese a runtime, niente "in dev funzionava, ma in produzione i dati sono diversi".`,
      },
      {
        title: 'Open source, ispezionabile, forkabile',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'Licenza MIT. Leggi il codice, capisci come funziona davvero, correggilo se serve. Niente framework black-box, niente "fidati, funziona". Se un decorator non fa quello che ti aspetti, puoi leggere il codice che lo implementa — e cambiarlo.',
      },
      {
        title: "Sviluppo assistito dall'AI",
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: "Descrivi una feature in linguaggio naturale. La GUI agentica scrive entity, service, route e test — seguendo le convenzioni del tuo progetto. Tu approvi il piano, l'agente scrive il codice, la CI gira, tu rilasci. È come fare pair programming con un'AI che conosce davvero il tuo codebase.",
      },
      {
        title: 'Niente licenze per utente, niente lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>',
        body: 'Licenza MIT: usi il framework, crei un fork, lo modifichi e rilasci un prodotto commerciale costruito sopra. Niente costi per utente, niente costi per richiesta, niente "contatta il team commerciale per il pricing enterprise". La tua build è tua.',
      },
      {
        title: 'Deploy ovunque',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Docker, Kubernetes, AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run, Alibaba Cloud ACK o un singolo VPS. Lo stesso codebase gira ovunque. Niente adattatori specifici per un vendor, niente lock-in. Ti sposti quando vuoi, resti dove vuoi.',
      },
      {
        title: 'Onboarding in ore, non settimane',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: "Le convenzioni sono applicate dal framework, non da una wiki da 50 pagine. Un nuovo developer legge l'entity, vede i decorator e capisce regole di accesso, audit trail e strategia di caching — tutto in un solo file. Niente archeologia, niente \"chiedi a Bob, l'ha scritto lui nel 2019\".",
      },
    ],
    dayInLife: {
      title: 'Una giornata tipo',
      steps: [
        {
          time: '09:00',
          title: 'Scaffold',
          body: "Definisci un'entity Customer con i decorator. Esegui generate-crud. 14 file creati.",
        },
        {
          time: '10:30',
          title: 'Personalizza',
          body: 'Aggiungi una regola di validazione personalizzata e un campo calcolato. Type-safe, verificato dal compilatore.',
        },
        {
          time: '11:00',
          title: 'Test',
          body: '12 test generati passano. Aggiungi 3 test sui casi limite per la regola di validazione. Tutto verde.',
        },
        {
          time: '11:30',
          title: 'Rilascia',
          body: 'Fai push. La CI parte e lo scanner di compliance gira. PR mergiata prima di pranzo.',
        },
      ],
    },
    comparison: {
      title: 'Prima e con Primebrick',
      beforeLabel: 'Prima (fai da te)',
      withPrimebrickLabel: 'Con Primebrick',
      rows: [
        {
          before: 'Scrivi middleware di auth, controlli RBAC, logger di audit',
          withPrimebrick: 'Annota con @RBAC, @Auditable — fatto',
        },
        {
          before: "Costruisci a mano l'interfaccia CRUD per ogni entity",
          withPrimebrick: 'Generata dallo schema, type-safe, consistente',
        },
        {
          before: 'Scrivi migrazioni, dati seed, fixture di test',
          withPrimebrick: 'Tutto generato, versionato, riproducibile',
        },
        {
          before: "Spera che l'invalidazione della cache sia corretta",
          withPrimebrick: 'Decorator @Cached, invalidazione gestita dal framework',
        },
      ],
    },
    capabilities: [
      'decorator @Entity',
      'CLI generate-crud',
      '@RBAC',
      '@Auditable',
      '@Cached',
      'SDK type-safe',
      'OpenAPI generata automaticamente',
      'Agentic GUI',
      'Passkeys / MFA',
      'Docker / K8s',
      'Licenza MIT',
      'OpenTelemetry',
    ],
    quote: {
      text: 'Ho smesso di scrivere boilerplate e ho iniziato a scrivere feature. La prima volta che ho eseguito generate-crud e ho visto comparire 14 file con i test verdi, ho pensato a un errore. Non lo era.',
      attribution: '— Senior Developer, startup SaaS',
    },
    faqTitle: 'FAQ Developer',
    faq: [
      {
        q: 'Il codice generato è leggibile e modificabile?',
        a: 'Sì. Il codice generato segue le stesse convenzioni del codice scritto a mano nel progetto. Puoi leggerlo, modificarlo ed eliminare ciò che non ti serve. Il generatore è un punto di partenza, non una black box. Se rigeneri dopo aver cambiato lo schema, lo strumento rispetta le tue personalizzazioni nelle regioni protette.',
      },
      {
        q: 'Posso usare il mio provider di auth?',
        a: "Sì. L'auth integrata usa OIDC e supporta passkeys/MFA. Se hai già un Identity Provider (Keycloak, Auth0, Azure AD), puoi configurarlo come issuer OIDC. Il decorator @RBAC funziona indipendentemente da dove arrivano i ruoli.",
      },
      {
        q: 'Quali database sono supportati?',
        a: 'PostgreSQL è il database di riferimento, con supporto pgvector per le funzionalità AI. Il DAL è astratto, quindi si possono supportare altri database — ma è Postgres a darti tutte le funzionalità, inclusi JSONB, full-text search e vector embeddings.',
      },
      {
        q: "Come fa l'Agentic GUI a conoscere le convenzioni del mio progetto?",
        a: "L'agente legge le entity, i service e le route esistenti per imparare i pattern. Legge anche le regole di convenzione del framework. Quando genera codice, segue gli stessi pattern nei decorator, la stessa struttura dei file e le stesse convenzioni di naming del resto del progetto. Tu approvi il piano prima che scriva qualsiasi cosa.",
      },
      {
        q: 'Posso contribuire al framework?',
        a: 'Sì — è open source con licenza MIT. Le PR sono benvenute. Il repository ha linee guida per contribuire, ADR per le decisioni architetturali e un sistema pubblico di issue tracking. Se preferisci, puoi anche fare un fork e mantenere la tua versione.',
      },
    ],
    bottomCta: {
      title: 'Pronto a rilasciare codice, non cerimonie?',
      body: 'Leggi la documentazione o contattaci — ti mostriamo come generare la tua prima entity in pochi minuti.',
    },
  },
  de: {
    metaTitle: 'PrimeBrick — Anwendungsfälle: Developer',
    metaDescription:
      'Primebrick für Developer: Liefere Code aus, nicht Zeremonien. Definiere Entities, generiere CRUD, schreibe Business Logic — das Framework erledigt den Rest.',
    personaBadge: 'Profil 01 / 06',
    heroTagline: 'Liefere Code aus, nicht Zeremonien.',
    heroIntro:
      'Die Business Logic schreibst du. Das Framework übernimmt Auth, RBAC, Caching, Audit-Logs, Multi-tenancy und die Admin UI. Scaffold eine Entity, generiere CRUD, liefere ein Feature aus — alles vor dem Mittagessen. Die langweilige Infrastruktur ist schon fertig; dein Job ist der interessante Teil.',
    codeSample: {
      windowTitle: 'customer.entity.ts — Primebrick SDK',
      generateComment: '// Ein Befehl generiert CRUD, API-Routen, Admin UI, Tests und Migrationen:',
      commandComment: '// $ pnpm primebrick generate-crud Customer',
    },
    changes: [
      {
        title: 'Scaffold in Minuten, nicht in Sprints',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
        body: 'Definiere eine Entity mit Decorators. Führe einen Befehl aus. Du bekommst CRUD, API-Routen, Admin UI, Tests und Migrationen — alles generiert, alles type-safe, alles CI-grün. Kein Boilerplate, kein Copy-Paste aus dem letzten Projekt, kein „ich fixe die Tests später“.',
      },
      {
        title: 'Auth, RBAC und Audit sind eingebaut',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: `OIDC, Passkeys, MFA, rollenbasierte Zugriffskontrolle und tamper-evidente Audit-Logs kommen mit dem Framework. Annotiere ein Feld mit <code class="rounded bg-slate-800 px-1 text-sky-300">@RBAC</code> und der Zugriff wird überall durchgesetzt — API, UI, Exporte. Keine handgeschriebene Auth-Middleware, kein „haben wir daran gedacht, die Berechtigungen zu prüfen?“`,
      },
      {
        title: 'Type-safe durch den ganzen Stack',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Entities, API-Routen, DTOs und die Admin UI werden alle aus demselben Schema generiert. Änderst du den Typ eines Felds, sagt dir der Compiler überall, wo es bricht — bevor es deine Nutzer tun. Keine Runtime-Überraschungen, kein „in dev hat es funktioniert, aber prod hat andere Daten“.',
      },
      {
        title: 'Open Source, einsehbar, forkbar',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'MIT-lizenziert. Lies den Source Code, verstehe die Magie und fixe ihn, wenn es nötig ist. Kein Black-box-Framework, kein „vertrau uns, es funktioniert“. Wenn ein Decorator nicht das tut, was du erwartest, kannst du den Code lesen, der ihn implementiert — und ihn ändern.',
      },
      {
        title: 'AI-gestützte Entwicklung',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Beschreibe ein Feature in natürlicher Sprache. Die agentische GUI schreibt Entity, Service, Route und Tests — und folgt dabei den Konventionen deines Projekts. Du genehmigst den Plan, der Agent schreibt den Code, die CI läuft, du lieferst aus. Es ist Pair-Programming mit einer AI, die deine Codebase wirklich kennt.',
      },
      {
        title: 'Keine Lizenz pro Seat, kein Vendor-Lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>',
        body: 'MIT-Lizenz: Nutze das Framework, forke es, passe es an und liefere ein kommerzielles Produkt damit aus. Keine Gebühren pro Seat, keine Gebühren pro Request, kein „kontaktiere Sales für Enterprise-Preise“. Dein Build ist dein Build.',
      },
      {
        title: 'Deploy überall',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Docker, Kubernetes, AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run, Alibaba Cloud ACK oder ein einzelner VPS. Dieselbe Codebase läuft überall. Keine vendor-spezifischen Adapter, kein Lock-in. Ziehe um, wann du willst; bleibe, wo du willst.',
      },
      {
        title: 'Onboarding in Stunden, nicht in Wochen',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'Konventionen werden vom Framework durchgesetzt, nicht von einem 50-seitigen Wiki. Ein neuer Developer liest die Entity, sieht die Decorators und versteht die Zugriffsregeln, den Audit-Trail und die Caching-Strategie — alles in einer Datei. Keine Archäologie, kein „frag Bob, der hat das 2019 geschrieben“.',
      },
    ],
    dayInLife: {
      title: 'Ein typischer Tag',
      steps: [
        {
          time: '09:00',
          title: 'Scaffold',
          body: 'Definiere eine Customer-Entity mit Decorators. Führe generate-crud aus. 14 Dateien erstellt.',
        },
        {
          time: '10:30',
          title: 'Anpassen',
          body: 'Füge eine eigene Validierungsregel und ein berechnetes Feld hinzu. Type-safe, vom Compiler geprüft.',
        },
        {
          time: '11:00',
          title: 'Test',
          body: '12 generierte Tests laufen durch. Füge 3 Edge-Case-Tests für die Validierungsregel hinzu. Alles grün.',
        },
        {
          time: '11:30',
          title: 'Liefere aus',
          body: 'Pushe deinen Branch. Die CI startet, der Compliance-Scanner läuft. PR vor dem Mittagessen gemergt.',
        },
      ],
    },
    comparison: {
      title: 'Vorher vs. mit Primebrick',
      beforeLabel: 'Vorher (DIY)',
      withPrimebrickLabel: 'Mit Primebrick',
      rows: [
        {
          before: 'Schreibe Auth-Middleware, RBAC-Checks, Audit-Logger',
          withPrimebrick: 'Annotiere mit @RBAC, @Auditable — erledigt',
        },
        {
          before: 'Baue die CRUD-UI für jede Entity von Hand',
          withPrimebrick: 'Aus dem Schema generiert, type-safe, konsistent',
        },
        {
          before: 'Schreibe Migrationen, Seed-Daten, Test-Fixtures',
          withPrimebrick: 'Generiert, versioniert, reproduzierbar',
        },
        {
          before: 'Hoffe, dass die Cache-Invalidierung korrekt ist',
          withPrimebrick: '@Cached-Decorator, Invalidierung vom Framework verwaltet',
        },
      ],
    },
    capabilities: [
      '@Entity-Decorators',
      'generate-crud-CLI',
      '@RBAC',
      '@Auditable',
      '@Cached',
      'Type-safe SDK',
      'OpenAPI automatisch generiert',
      'Agentic GUI',
      'Passkeys / MFA',
      'Docker / K8s',
      'MIT-Lizenz',
      'OpenTelemetry',
    ],
    quote: {
      text: 'Ich habe aufgehört, Boilerplate zu schreiben, und angefangen, Features zu schreiben. Als ich generate-crud zum ersten Mal ausgeführt und 14 Dateien mit grünen Tests bekommen habe, dachte ich, das sei ein Fehler. War es nicht.',
      attribution: '— Senior Developer, SaaS-Startup',
    },
    faqTitle: 'Developer-FAQ',
    faq: [
      {
        q: 'Ist der generierte Code lesbar und editierbar?',
        a: 'Ja. Der generierte Code folgt denselben Konventionen wie handgeschriebener Code im Projekt. Du kannst ihn lesen, ändern und die Teile löschen, die du nicht brauchst. Der Generator ist ein Ausgangspunkt, keine Black Box. Wenn du nach einer Schema-Änderung neu generierst, respektiert das Tool deine Anpassungen in geschützten Bereichen.',
      },
      {
        q: 'Kann ich meinen eigenen Auth-Provider verwenden?',
        a: 'Ja. Die eingebaute Auth verwendet OIDC und unterstützt Passkeys/MFA. Wenn du bereits einen Identity Provider hast (Keycloak, Auth0, Azure AD), kannst du ihn als OIDC-Issuer konfigurieren. Der @RBAC-Decorator funktioniert unabhängig davon, woher die Rollen kommen.',
      },
      {
        q: 'Welche Datenbanken werden unterstützt?',
        a: 'PostgreSQL ist die Referenz-Datenbank, mit pgvector-Support für AI-Features. Der DAL ist abstrahiert, sodass andere Datenbanken unterstützt werden können — aber Postgres gibt dir den vollen Funktionsumfang, einschließlich JSONB, Full-Text Search und Vector Embeddings.',
      },
      {
        q: 'Woher kennt die agentische GUI die Konventionen meines Projekts?',
        a: 'Der Agent liest deine bestehenden Entities, Services und Routes, um die Patterns zu lernen. Er liest auch die Konventionsregeln des Frameworks. Wenn er Code generiert, folgt er denselben Decorator-Patterns, derselben Dateistruktur und denselben Naming-Konventionen wie der Rest deines Projekts. Du genehmigst den Plan, bevor er irgendetwas schreibt.',
      },
      {
        q: 'Kann ich zum Framework beitragen?',
        a: 'Ja — das Framework ist Open Source und MIT-lizenziert. PRs sind willkommen. Das Repo hat Contributing Guidelines, ADRs für Architekturentscheidungen und öffentliches Issue Tracking. Du kannst es auch forken und deine eigene Version pflegen, wenn du das bevorzugst.',
      },
    ],
    bottomCta: {
      title: 'Bereit, Code statt Zeremonien auszuliefern?',
      body: 'Lies die Docs oder kontaktiere uns — wir zeigen dir, wie du deine erste Entity in wenigen Minuten scaffoldst.',
    },
  },
  es: {
    metaTitle: 'PrimeBrick — Casos de uso: Developer',
    metaDescription:
      'Primebrick para developers: entrega código, no ceremonia. Define entities, genera CRUD, escribe business logic — el framework se encarga del resto.',
    personaBadge: 'Perfil 01 / 06',
    heroTagline: 'Entrega código, no ceremonia.',
    heroIntro:
      'Tú escribes la business logic. El framework se encarga de auth, RBAC, caching, audit logs, multi-tenancy y la admin UI. Define una entity, genera CRUD, entrega una feature — todo antes de comer. La infraestructura aburrida ya está hecha; tu trabajo es la parte interesante.',
    codeSample: {
      windowTitle: 'customer.entity.ts — SDK de Primebrick',
      generateComment: '// Un comando genera CRUD, rutas API, admin UI, tests y migraciones:',
      commandComment: '// $ pnpm primebrick generate-crud Customer',
    },
    changes: [
      {
        title: 'Scaffold en minutos, no en sprints',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
        body: 'Define una entity con decorators. Ejecuta un comando. Obtienes CRUD, rutas API, admin UI, tests y migraciones — todo generado, todo type-safe, todo con la CI en verde. Sin boilerplate, sin copiar y pegar del proyecto anterior, sin "ya arreglaré los tests después".',
      },
      {
        title: 'Auth, RBAC y audit integrados',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: `OIDC, passkeys, MFA, control de acceso basado en roles y audit logs tamper-evident vienen con el framework. Anota un campo con <code class="rounded bg-slate-800 px-1 text-sky-300">@RBAC</code> y el acceso se aplica en todas partes — API, UI, exports. Nada de middleware de auth hecho a mano, nada de "¿nos acordamos de comprobar los permisos?".`,
      },
      {
        title: 'Type-safe en todo el stack',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Las entities, las rutas API, los DTO y la admin UI se generan desde el mismo schema. Cambia el tipo de un campo y el compilador te dice exactamente dónde se rompe — antes de que lo descubran tus usuarios. Sin sorpresas en runtime, sin "en dev funcionaba, pero prod tiene datos diferentes".',
      },
      {
        title: 'Open source, inspeccionable, forkeable',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'Licencia MIT. Lee el código fuente, entiende la magia y corrígelo si lo necesitas. Nada de framework black-box, nada de "confía en nosotros, funciona". Si un decorator no hace lo que esperas, puedes leer el código que lo implementa — y cambiarlo.',
      },
      {
        title: 'Desarrollo asistido por AI',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Describe una feature en lenguaje natural. La GUI agéntica escribe la entity, el service, la route y los tests — siguiendo las convenciones de tu proyecto. Tú apruebas el plan, el agente escribe el código, la CI se ejecuta y tú entregas. Es pair programming con una AI que de verdad conoce tu codebase.',
      },
      {
        title: 'Sin licencias por usuario, sin vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>',
        body: 'Licencia MIT. Úsalo, hazle un fork, modifícalo y entrega un producto comercial construido sobre él. Sin costes por usuario, sin costes por solicitud, sin "contacta con ventas para el pricing enterprise". Tu build es tu build.',
      },
      {
        title: 'Deploy en cualquier lugar',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Docker, Kubernetes, AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run, Alibaba Cloud ACK o un único VPS. El mismo codebase funciona en todas partes. Sin adaptadores específicos del vendor, sin lock-in. Migra cuando quieras, quédate donde quieras.',
      },
      {
        title: 'Onboarding en horas, no en semanas',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'Las convenciones las aplica el framework, no una wiki de 50 páginas. Un developer nuevo lee la entity, ve los decorators y entiende las reglas de acceso, el audit trail y la estrategia de caching — todo en un solo archivo. Sin arqueología, sin "pregunta a Bob, que lo escribió en 2019".',
      },
    ],
    dayInLife: {
      title: 'Un día típico',
      steps: [
        {
          time: '09:00',
          title: 'Scaffold',
          body: 'Define una entity Customer con decorators. Ejecuta generate-crud. 14 archivos creados.',
        },
        {
          time: '10:30',
          title: 'Personaliza',
          body: 'Añade una regla de validación personalizada y un campo calculado. Type-safe, verificado por el compilador.',
        },
        {
          time: '11:00',
          title: 'Test',
          body: '12 tests generados pasan. Añade 3 tests de casos límite para la regla de validación. Todo en verde.',
        },
        {
          time: '11:30',
          title: 'Entrega',
          body: 'Haz push. La CI arranca y el scanner de compliance se ejecuta. PR mergeada antes de comer.',
        },
      ],
    },
    comparison: {
      title: 'Antes vs. con Primebrick',
      beforeLabel: 'Antes (DIY)',
      withPrimebrickLabel: 'Con Primebrick',
      rows: [
        {
          before: 'Escribe middleware de auth, checks RBAC, logger de audit',
          withPrimebrick: 'Anota con @RBAC, @Auditable — hecho',
        },
        {
          before: 'Construye a mano la UI CRUD para cada entity',
          withPrimebrick: 'Generada desde el schema, type-safe, consistente',
        },
        {
          before: 'Escribe migraciones, datos seed y fixtures de test',
          withPrimebrick: 'Todo generado, versionado y reproducible',
        },
        {
          before: 'Espera que la invalidación de cache sea correcta',
          withPrimebrick: 'Decorator @Cached, invalidación gestionada por el framework',
        },
      ],
    },
    capabilities: [
      'decorators @Entity',
      'CLI generate-crud',
      '@RBAC',
      '@Auditable',
      '@Cached',
      'SDK type-safe',
      'OpenAPI generado automáticamente',
      'Agentic GUI',
      'Passkeys / MFA',
      'Docker / K8s',
      'Licencia MIT',
      'OpenTelemetry',
    ],
    quote: {
      text: 'Dejé de escribir boilerplate y empecé a escribir features. La primera vez que ejecuté generate-crud y obtuve 14 archivos con los tests en verde, pensé que era un error. No lo era.',
      attribution: '— Senior Developer, startup SaaS',
    },
    faqTitle: 'FAQ Developer',
    faq: [
      {
        q: '¿El código generado es legible y editable?',
        a: 'Sí. El código generado sigue las mismas convenciones que el código escrito a mano en el proyecto. Puedes leerlo, modificarlo y eliminar lo que no necesites. El generador es un punto de partida, no una black box. Si regeneras después de cambiar el schema, la herramienta respeta tus personalizaciones en las regiones protegidas.',
      },
      {
        q: '¿Puedo usar mi propio provider de auth?',
        a: 'Sí. La auth integrada usa OIDC y soporta passkeys/MFA. Si ya tienes un Identity Provider (Keycloak, Auth0, Azure AD), puedes configurarlo como issuer OIDC. El decorator @RBAC funciona independientemente de dónde vengan los roles.',
      },
      {
        q: '¿Qué bases de datos son compatibles?',
        a: 'PostgreSQL es la base de datos de referencia, con soporte pgvector para funcionalidades AI. La capa DAL está abstraída, así que se pueden soportar otras bases de datos — pero Postgres te da el conjunto completo de funcionalidades, incluidos JSONB, full-text search y vector embeddings.',
      },
      {
        q: '¿Cómo sabe la GUI agéntica cuáles son las convenciones de mi proyecto?',
        a: 'El agente lee tus entities, services y routes existentes para aprender los patterns. También lee las reglas de convención del framework. Cuando genera código, sigue los mismos patterns de decorators, la misma estructura de archivos y las mismas convenciones de naming que el resto de tu proyecto. Tú apruebas el plan antes de que escriba nada.',
      },
      {
        q: '¿Puedo contribuir al framework?',
        a: 'Sí — es open source con licencia MIT. Las PR son bienvenidas. El repo tiene guías de contribución, ADR para las decisiones de arquitectura e issue tracking público. Si lo prefieres, también puedes hacer un fork y mantener tu propia versión.',
      },
    ],
    bottomCta: {
      title: '¿Listo para entregar código, no ceremonia?',
      body: 'Lee la documentación o contacta con nosotros — te mostramos cómo hacer scaffold de tu primera entity en minutos.',
    },
  },
  pt: {
    metaTitle: 'PrimeBrick — Casos de Uso: Developer',
    metaDescription:
      'Primebrick para developers: entrega código, não cerimónia. Define entities, gera CRUD, escreve business logic — o framework trata do resto.',
    personaBadge: 'Perfil 01 / 06',
    heroTagline: 'Entrega código, não cerimónia.',
    heroIntro:
      'Tu escreves a business logic. O framework trata de auth, RBAC, caching, audit logs, multi-tenancy e da admin UI. Define uma entity, gera CRUD, entrega uma feature — tudo antes do almoço. A infraestrutura aborrecida já está feita; o teu trabalho é a parte interessante.',
    codeSample: {
      windowTitle: 'customer.entity.ts — SDK da Primebrick',
      generateComment: '// Um comando gera CRUD, rotas API, admin UI, testes e migrações:',
      commandComment: '// $ pnpm primebrick generate-crud Customer',
    },
    changes: [
      {
        title: 'Scaffold em minutos, não em sprints',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
        body: 'Define uma entity com decorators. Executa um comando. Obténs CRUD, rotas API, admin UI, testes e migrações — tudo gerado, tudo type-safe, tudo com a CI verde. Sem boilerplate, sem copiar e colar do projeto anterior, sem "depois corrijo os testes".',
      },
      {
        title: 'Auth, RBAC e audit integrados',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: `OIDC, passkeys, MFA, controlo de acesso baseado em roles e audit logs tamper-evident vêm com o framework. Anota um campo com <code class="rounded bg-slate-800 px-1 text-sky-300">@RBAC</code> e o acesso é aplicado em todo o lado — API, UI, exports. Nada de middleware de auth escrito à mão, nada de "lembrámo-nos de verificar as permissões?"`,
      },
      {
        title: 'Type-safe em todo o stack',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'As entities, as rotas API, os DTO e a admin UI nascem todos do mesmo schema. Mudas o tipo de um campo e o compilador diz-te exatamente onde quebra — antes de os teus utilizadores descobrirem. Sem surpresas em runtime, sem "em dev funcionava, mas prod tem dados diferentes".',
      },
      {
        title: 'Open source, inspecionável, forkável',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'Licença MIT. Lê o código-fonte, percebe a magia e corrige-o se precisares. Nada de framework black-box, nada de "confia em nós, funciona". Se um decorator não fizer o que esperas, podes ler o código que o implementa — e mudá-lo.',
      },
      {
        title: 'Desenvolvimento assistido por AI',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Descreve uma feature em linguagem natural. A GUI agénica escreve a entity, o service, a route e os testes — seguindo as convenções do teu projeto. Tu aprovas o plano, o agente escreve o código, a CI corre e tu entregas. É pair programming com uma AI que conhece mesmo o teu codebase.',
      },
      {
        title: 'Sem licenças por utilizador, sem vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>',
        body: 'Licença MIT. Usa o framework, faz um fork dele, modifica-o e entrega um produto comercial construído sobre ele. Sem custos por utilizador, sem custos por pedido, sem "contacta a equipa comercial para o pricing enterprise". O teu build é teu.',
      },
      {
        title: 'Deploy em qualquer lugar',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Docker, Kubernetes, AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run, Alibaba Cloud ACK ou um único VPS. O mesmo codebase corre em todo o lado. Sem adaptadores específicos do vendor, sem lock-in. Migra quando quiseres, fica onde quiseres.',
      },
      {
        title: 'Onboarding em horas, não em semanas',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'As convenções são aplicadas pelo framework, não por uma wiki de 50 páginas. Um developer novo lê a entity, vê os decorators e percebe as regras de acesso, o audit trail e a estratégia de caching — tudo num único ficheiro. Sem arqueologia, sem "pergunta ao Bob, foi ele que escreveu isso em 2019".',
      },
    ],
    dayInLife: {
      title: 'Um dia típico',
      steps: [
        {
          time: '09:00',
          title: 'Scaffold',
          body: 'Define uma entity Customer com decorators. Executa generate-crud. 14 ficheiros criados.',
        },
        {
          time: '10:30',
          title: 'Personaliza',
          body: 'Adiciona uma regra de validação personalizada e um campo calculado. Type-safe, verificado pelo compilador.',
        },
        {
          time: '11:00',
          title: 'Test',
          body: '12 testes gerados passam. Adiciona 3 testes de casos limite para a regra de validação. Tudo verde.',
        },
        {
          time: '11:30',
          title: 'Entrega',
          body: 'Faz push. A CI arranca e o scanner de compliance corre. PR mergeada antes do almoço.',
        },
      ],
    },
    comparison: {
      title: 'Antes vs. com Primebrick',
      beforeLabel: 'Antes (DIY)',
      withPrimebrickLabel: 'Com Primebrick',
      rows: [
        {
          before: 'Escreve middleware de auth, checks RBAC, logger de audit',
          withPrimebrick: 'Anota com @RBAC, @Auditable — feito',
        },
        {
          before: 'Constrói à mão a UI CRUD para cada entity',
          withPrimebrick: 'Gerada a partir do schema, type-safe, consistente',
        },
        {
          before: 'Escreve migrações, dados seed e fixtures de teste',
          withPrimebrick: 'Tudo gerado, versionado e reproduzível',
        },
        {
          before: 'Espera que a invalidação da cache esteja correta',
          withPrimebrick: 'Decorator @Cached, invalidação gerida pelo framework',
        },
      ],
    },
    capabilities: [
      'decorator @Entity',
      'CLI generate-crud',
      '@RBAC',
      '@Auditable',
      '@Cached',
      'SDK type-safe',
      'OpenAPI gerado automaticamente',
      'Agentic GUI',
      'Passkeys / MFA',
      'Docker / K8s',
      'Licença MIT',
      'OpenTelemetry',
    ],
    quote: {
      text: 'Deixei de escrever boilerplate e comecei a escrever features. Da primeira vez que executei generate-crud e vi aparecer 14 ficheiros com os testes verdes, pensei que era um erro. Não era.',
      attribution: '— Senior Developer, startup SaaS',
    },
    faqTitle: 'FAQ Developer',
    faq: [
      {
        q: 'O código gerado é legível e editável?',
        a: 'Sim. O código gerado segue as mesmas convenções do código escrito à mão no projeto. Podes lê-lo, modificá-lo e eliminar aquilo de que não precisas. O gerador é um ponto de partida, não uma black box. Se voltares a gerar depois de mudares o schema, a ferramenta respeita as tuas personalizações nas regiões protegidas.',
      },
      {
        q: 'Posso usar o meu próprio provider de auth?',
        a: 'Sim. A auth integrada usa OIDC e suporta passkeys/MFA. Se já tens um Identity Provider (Keycloak, Auth0, Azure AD), podes configurá-lo como issuer OIDC. O decorator @RBAC funciona independentemente de onde vêm os roles.',
      },
      {
        q: 'Que bases de dados são suportadas?',
        a: 'PostgreSQL é a base de dados de referência, com suporte pgvector para funcionalidades AI. A camada DAL está abstraída, por isso, outras bases de dados podem ser suportadas — mas é o Postgres que te dá o conjunto completo de funcionalidades, incluindo JSONB, full-text search e vector embeddings.',
      },
      {
        q: 'Como é que a GUI agénica conhece as convenções do meu projeto?',
        a: 'O agente lê as tuas entities, services e routes existentes para aprender os patterns. Também lê as regras de convenção do framework. Quando gera código, segue os mesmos patterns de decorators, a mesma estrutura de ficheiros e as mesmas convenções de naming do resto do teu projeto. Tu aprovas o plano antes de ele escrever o que quer que seja.',
      },
      {
        q: 'Posso contribuir para o framework?',
        a: 'Sim — é open source com licença MIT. As PR são bem-vindas. O repositório tem guias de contribuição, ADR para decisões de arquitetura e issue tracking público. Se preferires, também podes fazer um fork e manter a tua própria versão.',
      },
    ],
    bottomCta: {
      title: 'Pronto para entregar código, não cerimónia?',
      body: 'Lê a documentação ou contacta-nos — mostramos-te como fazer scaffold da tua primeira entity em minutos.',
    },
  },
  fr: {
    metaTitle: "PrimeBrick — Cas d'usage : Developer",
    metaDescription:
      'Primebrick pour les developers : livre du code, pas de la cérémonie. Définis des entities, génère le CRUD, écris la business logic — le framework gère le reste.',
    personaBadge: 'Profil 01 / 06',
    heroTagline: 'Livre du code, pas de la cérémonie.',
    heroIntro:
      "Tu écris la business logic. Le framework gère auth, RBAC, caching, audit logs, multi-tenancy et l'admin UI. Définis une entity, génère le CRUD, livre une feature — tout avant le déjeuner. L'infrastructure ennuyeuse est déjà faite ; ton travail, c'est la partie intéressante.",
    codeSample: {
      windowTitle: 'customer.entity.ts — SDK Primebrick',
      generateComment: '// Une commande génère CRUD, routes API, admin UI, tests et migrations :',
      commandComment: '// $ pnpm primebrick generate-crud Customer',
    },
    changes: [
      {
        title: 'Scaffold en minutes, pas en sprints',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
        body: 'Définis une entity avec des decorators. Lance une commande. Tu obtiens CRUD, routes API, admin UI, tests et migrations — tout est généré, type-safe et avec la CI au vert. Pas de boilerplate, pas de copier-coller depuis le projet précédent, pas de « je corrigerai les tests plus tard ».',
      },
      {
        title: 'Auth, RBAC et audit intégrés',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: `OIDC, passkeys, MFA, contrôle d'accès basé sur les rôles et audit logs tamper-evident sont inclus dans le framework. Annote un champ avec <code class="rounded bg-slate-800 px-1 text-sky-300">@RBAC</code> et l'accès est appliqué partout — API, UI, exports. Pas de middleware d'auth écrit à la main, pas de « est-ce qu'on a pensé à vérifier les permissions ? »`,
      },
      {
        title: 'Type-safe dans tout le stack',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: "Les entities, les routes API, les DTO et l'admin UI sont tous générés depuis le même schema. Change le type d'un champ et le compilateur te dit exactement où ça casse — avant que tes utilisateurs ne le découvrent. Pas de surprises au runtime, pas de « ça marchait en dev, mais la prod a des données différentes ».",
      },
      {
        title: 'Open source, inspectable, forkable',
        icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        body: 'Licence MIT. Lis le code source, comprends la magie et corrige-le si nécessaire. Pas de framework black-box, pas de « fais-nous confiance, ça marche ». Si un decorator ne fait pas ce que tu attends, tu peux lire le code qui l\'implémente — et le changer.',
      },
      {
        title: 'Développement assisté par AI',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: "Décris une feature en langage naturel. La GUI agentique écrit l'entity, le service, la route et les tests — en suivant les conventions de ton projet. Tu approuves le plan, l'agent écrit le code, la CI tourne, tu livres. C'est du pair programming avec une AI qui connaît vraiment ton codebase.",
      },
      {
        title: 'Pas de licence par utilisateur, pas de vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"/>',
        body: "Licence MIT. Utilise le framework, fais un fork, modifie-le et livre un produit commercial construit dessus. Aucun coût par utilisateur, aucun coût par requête, pas de « contacte l'équipe commerciale pour le pricing enterprise ». Ton build est ton build.",
      },
      {
        title: 'Deploy partout',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Docker, Kubernetes, AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run, Alibaba Cloud ACK ou un seul VPS. Le même codebase tourne partout. Aucun adaptateur spécifique au vendor, aucun lock-in. Migre quand tu veux, reste où tu veux.',
      },
      {
        title: 'Onboarding en heures, pas en semaines',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: "Les conventions sont appliquées par le framework, pas par un wiki de 50 pages. Un nouveau developer lit l'entity, voit les decorators et comprend les règles d'accès, l'audit trail et la stratégie de caching — tout dans un seul fichier. Pas d'archéologie, pas de « demande à Bob, il a écrit ça en 2019 ».",
      },
    ],
    dayInLife: {
      title: 'Une journée type',
      steps: [
        {
          time: '09:00',
          title: 'Scaffold',
          body: 'Définis une entity Customer avec des decorators. Exécute generate-crud. 14 fichiers créés.',
        },
        {
          time: '10:30',
          title: 'Personnalise',
          body: 'Ajoute une règle de validation personnalisée et un champ calculé. Type-safe, vérifié par le compilateur.',
        },
        {
          time: '11:00',
          title: 'Test',
          body: '12 tests générés passent. Ajoute 3 tests de cas limites pour la règle de validation. Tout est vert.',
        },
        {
          time: '11:30',
          title: 'Livre',
          body: 'Fais un push. La CI démarre et le scanner de compliance tourne. PR mergée avant le déjeuner.',
        },
      ],
    },
    comparison: {
      title: 'Avant vs. avec Primebrick',
      beforeLabel: 'Avant (DIY)',
      withPrimebrickLabel: 'Avec Primebrick',
      rows: [
        {
          before: "Écris le middleware d'auth, les checks RBAC, le logger d'audit",
          withPrimebrick: 'Annote avec @RBAC, @Auditable — terminé',
        },
        {
          before: "Construis l'UI CRUD à la main pour chaque entity",
          withPrimebrick: 'Générée depuis le schema, type-safe, cohérente',
        },
        {
          before: 'Écris les migrations, les données seed et les fixtures de test',
          withPrimebrick: 'Tout est généré, versionné et reproductible',
        },
        {
          before: "Prie pour que l'invalidation du cache soit correcte",
          withPrimebrick: 'Decorator @Cached, invalidation gérée par le framework',
        },
      ],
    },
    capabilities: [
      'decorators @Entity',
      'CLI generate-crud',
      '@RBAC',
      '@Auditable',
      '@Cached',
      'SDK type-safe',
      'OpenAPI généré automatiquement',
      'Agentic GUI',
      'Passkeys / MFA',
      'Docker / K8s',
      'Licence MIT',
      'OpenTelemetry',
    ],
    quote: {
      text: "J'ai arrêté d'écrire du boilerplate et j'ai commencé à écrire des features. La première fois que j'ai exécuté generate-crud et que j'ai vu apparaître 14 fichiers avec les tests au vert, j'ai cru que c'était une erreur. Ce n'en était pas une.",
      attribution: '— Senior Developer, startup SaaS',
    },
    faqTitle: 'FAQ Developer',
    faq: [
      {
        q: 'Le code généré est-il lisible et modifiable ?',
        a: "Oui. Le code généré suit les mêmes conventions que le code écrit à la main dans le projet. Tu peux le lire, le modifier et supprimer ce dont tu n'as pas besoin. Le générateur est un point de départ, pas une black box. Si tu régénères après avoir changé le schema, l'outil respecte tes personnalisations dans les régions protégées.",
      },
      {
        q: "Puis-je utiliser mon propre provider d'auth ?",
        a: "Oui. L'auth intégrée utilise OIDC et prend en charge passkeys/MFA. Si tu as déjà un Identity Provider (Keycloak, Auth0, Azure AD), tu peux le configurer comme issuer OIDC. Le decorator @RBAC fonctionne peu importe d'où viennent les rôles.",
      },
      {
        q: 'Quelles bases de données sont prises en charge ?',
        a: "PostgreSQL est la base de données de référence, avec le support pgvector pour les fonctionnalités AI. La couche DAL est abstraite, donc d'autres bases de données peuvent être prises en charge — mais Postgres te donne l'ensemble complet des fonctionnalités, y compris JSONB, full-text search et vector embeddings.",
      },
      {
        q: 'Comment la GUI agentique connaît-elle les conventions de mon projet ?',
        a: "L'agent lit tes entities, services et routes existants pour apprendre les patterns. Il lit aussi les règles de convention du framework. Quand il génère du code, il suit les mêmes patterns de decorators, la même structure de fichiers et les mêmes conventions de naming que le reste de ton projet. Tu approuves le plan avant qu'il n'écrive quoi que ce soit.",
      },
      {
        q: 'Puis-je contribuer au framework ?',
        a: "Oui — c'est de l'open source sous licence MIT. Les PR sont les bienvenues. Le repo a des guidelines de contribution, des ADR pour les décisions d'architecture et un issue tracking public. Si tu préfères, tu peux aussi faire un fork et maintenir ta propre version.",
      },
    ],
    bottomCta: {
      title: 'Prêt à livrer du code, pas de la cérémonie ?',
      body: 'Lis la documentation ou contacte-nous — nous te montrons comment scaffolder ta première entity en quelques minutes.',
    },
  },
};
