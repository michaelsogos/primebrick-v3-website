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
};
