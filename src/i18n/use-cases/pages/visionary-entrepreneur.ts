import type { LangCopy } from '../types';

export interface VisionaryEntrepreneurPageCopy {
  metaTitle: string;
  metaDescription: string;
  personaBadge: string;
  heroTagline: string;
  heroIntro: string;
  trajectory: {
    comment: string;
    licenseNote: string;
    steps: Array<{ when: string; what: string }>;
  };
  changes: Array<{ title: string; body: string; icon: string }>;
  playbook: {
    title: string;
    phases: Array<{ label: string; title: string; bullets: string[] }>;
  };
  funding: {
    title: string;
    itemHeader: string;
    proprietaryTitle: string;
    primebrickTitle: string;
    rows: Array<{
      label: string;
      labelNote?: string;
      proprietary: { value: string; valueNote?: string };
      primebrick: { value: string; valueNote?: string };
    }>;
    total: { label: string; proprietaryValue: string; primebrickValue: string };
    closingNote: string;
    sourcesTitle: string;
    sources: Array<{ q: string; a: string }>;
  };
  capabilities: string[];
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  bottomCta: { title: string; body: string };
}

export const visionaryEntrepreneurCopy: LangCopy<VisionaryEntrepreneurPageCopy> = {
  en: {
    metaTitle: 'PrimeBrick — Use Cases: Visionary Entrepreneur',
    metaDescription:
      'Primebrick for Visionary Entrepreneurs: turn the idea into infrastructure. AI-native backoffice, multi-tenant SaaS readiness, MIT license, own the stack.',
    personaBadge: 'Persona 05 / 06',
    heroTagline: 'Turn the idea into infrastructure.',
    heroIntro:
      'You need to validate fast and scale faster. Primebrick turns your backoffice from a cost center into a competitive edge: private AI, multi-tenant SaaS readiness, and an architecture that grows with your ambition — without license fees eating your runway.',
    trajectory: {
      comment: '// From idea to scale — Primebrick trajectory',
      licenseNote: 'License cost at every step: $0 (MIT)',
      steps: [
        { when: 'Day 1', what: 'Idea' },
        { when: 'Day 3', what: 'MVP' },
        { when: 'Week 2', what: 'AI features' },
        { when: 'Month 2', what: 'Multi-tenant roadmap' },
        { when: 'Scale', what: 'Enterprise' },
      ],
    },
    changes: [
      {
        title: 'Launch an AI-native backoffice in days',
        icon: '<circle cx="12" cy="12" r="3"/><path d="M12 1v6m0 6v6m11-7h-6m-6 0H1"/>',
        body: 'Private LLM container, vector search and agentic development mean your product can be AI-first from day one — without sending customer data to third-party APIs. Your AI features are a competitive moat, not a privacy liability.',
      },
      {
        title: 'Own the stack end to end',
        icon: '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5"/>',
        body: 'Open source, self-hostable and multi-cloud. Your IP, your data, and your infrastructure decisions stay under your control. No vendor can change pricing, deprecate a feature, or cut off access. Your runway is yours.',
      },
      {
        title: 'Scale to multi-tenant SaaS',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'The tenant key is already resolved at every sign-in and rides every internal request — the identity layer was designed for tenancy from the start. Automatic isolation in the data layer is engineered roadmap, not a feature today — and the road is short precisely because the plumbing already exists.',
      },
      {
        title: 'Fund product, not license fees',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'MIT license: use, modify, redistribute and embed in commercial products with no royalties and no surprise pricing. Every dollar you raise goes into product, not into per-seat SaaS subscriptions that scale with your headcount.',
      },
      {
        title: 'Validate with real users, not with infrastructure',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'The backoffice ships on day one. Auth, RBAC, CRUD, admin UI — all running before lunch. You spend your first week talking to users and iterating on the product, not configuring Kubernetes and writing Dockerfiles.',
      },
      {
        title: 'Your AI is a moat, not a liability',
        icon: '<path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>',
        body: "A private LLM container and pgvector mean your AI features run on your infrastructure, grounded in your data, with no data leaving your servers. In a world where every competitor is calling the same OpenAI API, your AI that actually knows your customers' data is a differentiator.",
      },
      {
        title: 'Pitch with a working product, not a slide deck',
        icon: '<path d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4"/>',
        body: 'Investors see a running product, not a Figma mockup. You can demo real auth, real data, real AI features, real compliance reports — in week one. The gap between "I have an idea" and "I can show you a working product" collapses from months to days.',
      },
      {
        title: 'Pivot without re-platforming',
        icon: '<path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
        body: 'The same codebase runs from MVP to enterprise. If you pivot your product, you keep your infrastructure. If you change your target market, you keep your compliance. The framework absorbs the pivots.',
      },
    ],
    playbook: {
      title: 'The launch playbook',
      phases: [
        {
          label: 'Phase 1 · Days 1–3',
          title: 'Boot and ship the MVP',
          bullets: ['Boot the platform — clone, compose, migrate', 'Add your first entity + CRUD', 'Ship to beta users on day 3'],
        },
        {
          label: 'Phase 2 · Weeks 1–4',
          title: 'Add AI and polish',
          bullets: ['Spin up the private LLM container', 'Add pgvector-powered search', 'Open to public signups'],
        },
        {
          label: 'Phase 3 · Months 2–4',
          title: 'Go multi-tenant',
          bullets: [
            'Tenant enforcement ships on the platform roadmap',
            'The tenant key already rides every request',
            'Onboard your first enterprise customer',
          ],
        },
        {
          label: 'Phase 4 · Months 6+',
          title: 'Multi-region and beyond',
          bullets: ['Terraform multi-region deploy', 'Data residency per tenant', 'Same codebase, new config'],
        },
      ],
    },
    funding: {
      title: 'The funding math',
      itemHeader: 'Item',
      proprietaryTitle: 'With a proprietary SaaS stack',
      primebrickTitle: 'With Primebrick',
      rows: [
        {
          label: 'Admin panel SaaS (10 seats)',
          proprietary: { value: '$50–$650/mo' },
          primebrick: { value: '$0', valueNote: 'MIT license' },
        },
        {
          label: 'Auth',
          proprietary: { value: '$500/mo' },
          primebrick: { value: '$0 — built in', valueNote: 'OIDC, passkeys, MFA' },
        },
        {
          label: 'AI API — any OpenAI-compatible provider',
          labelNote: 'end-user features & processes, usage-based',
          proprietary: { value: '$2,000/mo' },
          primebrick: { value: '$0 — self-hosted', valueNote: 'private LLM container' },
        },
        {
          label: 'Platform engineer (1 FTE)',
          proprietary: { value: '$100k–$200k/yr (US) · €50k–€100k (EU)' },
          primebrick: { value: '$0 — not needed' },
        },
        {
          label: 'Infrastructure forecast',
          labelNote: 'container engine · PostgreSQL · Redis · private networking',
          proprietary: { value: '$100–$500/mo', valueNote: '(fixed cost — either way)' },
          primebrick: { value: '$100–$500/mo', valueNote: '(the only fixed cost)' },
        },
        {
          label: 'Time to market',
          proprietary: { value: '8–12 weeks', valueNote: '(our estimate)' },
          primebrick: { value: '2–5 days', valueNote: '(our estimate)' },
        },
      ],
      total: { label: 'Year-1 cost', proprietaryValue: '~$132k–$244k', primebrickValue: '$1,200–$6,000/yr' },
      closingNote:
        "With Primebrick your only cost is infrastructure — the servers you choose to run on. No software licenses, no per-seat fees, no platform engineer. That's ~$132k–$244k of runway redirected from SaaS bills to hiring your first product engineer.",
      sourcesTitle: 'Sources & methodology',
      sources: [
        {
          q: 'Where do the admin-panel SaaS cost figures come from?',
          a: `<p>Neutral platform comparisons — <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.dbvis.com/thetable/top-internal-tool-builders-and-low-code-platforms-for-sql-apps-in-2025/">DbVisualizer's internal-tools &amp; low-code pricing roundup</a>, accessed 2026-12:</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">The range</strong> — per-seat pricing across vendors runs $5–$65/user/mo, so a 10-seat deployment typically lands at $50–$650/mo.</li><li><strong class="text-slate-200">The hidden rebase</strong> — per-seat pricing embeds the infrastructure you would otherwise pay yourself: the vendor runs it for you and folds the cost into the seat.</li></ul>`,
        },
        {
          q: 'What does an external auth provider really cost?',
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://guptadeepak.com/comprehensive-ciam-providers-directory-top-identity-authentication-solutions/">Independent CIAM directory — 34 identity platforms compared</a> (independent analyst, verified Sept 2026): published entry tiers start at $25–$250/mo, but production B2B deployments with MFA, SSO and real user volumes commonly reach mid-hundreds per month.`,
        },
        {
          q: 'How is the AI API cost estimated?',
          a: `<p><a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://artificialanalysis.ai/models">Artificial Analysis — independent LLM pricing comparison</a> (783 models across all major providers, accessed 2026-12):</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">The rate</strong> — frontier-class APIs run roughly $2–$20 per million output tokens.</li><li><strong class="text-slate-200">The assumption</strong> — the $2,000/mo figure is a startup-scale usage assumption, on the order of 100M–1B tokens/month of AI-powered end-user features — not a list price. Any OpenAI-compatible provider meters the same way.</li></ul>`,
        },
        {
          q: 'Where do the platform-engineer salary figures come from?',
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/platform-engineer-salary-SRCH_KO0,17.htm">Glassdoor: Platform Engineer salaries, US</a> (median total pay $178k) · <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/germany-platform-engineer-salary-SRCH_IL.0,7_IN96_KO8,25.htm">Germany</a> (median €75k), accessed 2026-12.`,
        },
        {
          q: 'What is actually inside the infrastructure cost?',
          a: `<p>List prices, accessed 2026-12 — these are <strong>separate costs, both always necessary</strong>:</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">The machine</strong> — runs your application code: $30–60/mo class for a capable VPS or container host.</li><li><strong class="text-slate-200">The database</strong> — production-capable managed PostgreSQL is never cheap: <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://aws.amazon.com/rds/postgresql/pricing/">AWS RDS PostgreSQL</a> starts at $47.45/mo for a burstable 2 vCPU/4 GB instance before storage, and <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.digitalocean.com/pricing/managed-databases">DigitalOcean managed PostgreSQL</a> runs $15/mo for a 1 GB dev-grade node but $60–122/mo once you need 4–8 GB of RAM for real workloads — high availability doubles it.</li><li><strong class="text-slate-200">Self-hosting does not erase it</strong> — a machine with the CPU, RAM and disk PostgreSQL actually needs lands in the same ~$50/mo class, and it is a separate machine from the one running your code: a single small host carrying everything throttles on memory contention.</li><li><strong class="text-slate-200">The extras</strong> — Redis if your architecture uses it, plus storage, backups and bandwidth.</li></ul><p class="mt-3">The range is a startup reality check: the floor is the leanest honest setup — no redundancy, one machine for the code plus a database that can actually work — while the ceiling is a well-structured startup deployment with memory headroom, backups and room to grow, still far from enterprise high-availability. Either way — in-house monolith (IIS + MSSQL), classic hosting + MariaDB, or cloud-native managed services — this layer is the fixed cost no product can remove.</p>`,
        },
      ],
    },
    capabilities: [
      'Private LLM container',
      'pgvector',
      'Agentic GUI',
      'Multi-tenant roadmap',
      'ConfigTable',
      'MIT License',
      'Self-hostable',
      'Multi-cloud',
      'Passkeys / MFA',
      'Docker / K8s',
      'Terraform',
      'OpenAPI',
    ],
    faqTitle: 'Visionary Entrepreneur FAQ',
    faq: [
      {
        q: 'Can I really build a commercial product on an MIT-licensed framework?',
        a: "Yes. The MIT license explicitly allows commercial use, modification, and redistribution. You can build a product on Primebrick, sell it, and keep 100% of the revenue. Your product code is your IP. Primebrick is the foundation, like React or Express — you don't pay royalties to use it in a commercial product.",
      },
      {
        q: "What if I need AI features but don't want to send data to OpenAI?",
        a: "That's exactly what the private LLM container is for. It runs a model on your own infrastructure, so your data never leaves your servers. You get AI features — semantic search, summarization, chat — without the privacy concerns, the API costs, or the dependency on a third-party API's uptime and pricing.",
      },
      {
        q: 'How fast can I really go from idea to working backoffice?',
        a: 'Days, not weeks. The honest sequence: clone the repositories, docker compose up for the database, identity and services, one setup script, the migrations — hours the first time, documented and scripted. Then the acceleration: you write your first entity, and the table, the CRUD API and the admin pages derive without you writing them — that part is minutes.',
      },
      {
        q: 'What happens when I need to scale to multiple tenants?',
        a: "Today, the tenant key is already resolved at every sign-in and rides every internal request to every service — the identity layer was designed for tenancy from the start. What does not exist yet is enforcement in the data layer: the automatic filtering that isolates one organization's records from another's. That is planned roadmap, tracked in a dedicated architecture plan. When it ships, your product adopts it as an upgrade — and until then, this page will not call it a feature.",
      },
      {
        q: 'Do I need to hire a platform team to run this?',
        a: 'No. Primebrick is designed to be run by product engineers, not by a dedicated platform team. The Docker Compose dev environment, the Terraform production templates, and the CI pipelines are all included. You can start on a single VPS and move to Kubernetes when you need to — and the move is a config change, not a re-platform.',
      },
    ],
    bottomCta: {
      title: 'Ready to build your edge?',
      body: "Let's talk about how Primebrick can power your vision from day one — and keep it powered as you scale.",
    },
  },
  it: {
    metaTitle: "PrimeBrick — Casi d'Uso: Imprenditore Visionario",
    metaDescription:
      "Primebrick per l'Imprenditore Visionario: trasforma l'idea in infrastruttura. Backoffice AI-native, readiness SaaS multi-tenant, licenza MIT, il tuo stack è tuo.",
    personaBadge: 'Profilo 05 / 06',
    heroTagline: "Trasforma l'idea in infrastruttura.",
    heroIntro:
      "Devi validare in fretta e scalare ancora più in fretta. Primebrick trasforma il tuo backoffice da centro di costo a vantaggio competitivo: AI privata, multi-tenancy pronta per il SaaS e un'architettura che cresce con la tua ambizione — senza costi di licenza che erodono il runway.",
    trajectory: {
      comment: "// Dall'idea allo scale — la traiettoria Primebrick",
      licenseNote: 'Costo di licenza a ogni step: $0 (MIT)',
      steps: [
        { when: 'Giorno 1', what: 'Idea' },
        { when: 'Giorno 3', what: 'MVP' },
        { when: 'Settimana 2', what: 'Funzionalità AI' },
        { when: 'Mese 2', what: 'Multi-tenant roadmap' },
        { when: 'Scale', what: 'Enterprise' },
      ],
    },
    changes: [
      {
        title: 'Lancia un backoffice AI-native in giorni',
        icon: '<circle cx="12" cy="12" r="3"/><path d="M12 1v6m0 6v6m11-7h-6m-6 0H1"/>',
        body: "LLM container privato, vector search e sviluppo agentico: il tuo prodotto può essere AI-first fin dal giorno uno — senza inviare i dati dei clienti ad API di terze parti. Le tue funzionalità AI sono un moat competitivo, non una passività per la privacy.",
      },
      {
        title: 'Lo stack è tuo, end to end',
        icon: '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5"/>',
        body: "Open source, self-hostable e multi-cloud. La tua proprietà intellettuale, i tuoi dati e le tue decisioni infrastrutturali restano sotto il tuo controllo. Nessun vendor può cambiare i prezzi, deprecare una funzionalità o tagliarti l'accesso. Il tuo runway è tuo.",
      },
      {
        title: 'Scala verso il SaaS multi-tenant',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: "La chiave tenant è già risolta a ogni accesso e viaggia in ogni richiesta interna — il layer di identità è progettato per la tenancy fin dall'inizio. L'isolamento automatico nel data layer è roadmap ingegnerizzata, non una feature oggi — e la strada è corta proprio perché il plumbing esiste già.",
      },
      {
        title: 'Investi nel prodotto, non nelle licenze',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: "Licenza MIT: usa, modifica, ridistribuisci e incorpora in prodotti commerciali senza royalty e senza sorprese sui prezzi. Ogni dollaro che raccogli va nel prodotto, non in abbonamenti SaaS per utente che crescono con il tuo organico.",
      },
      {
        title: "Valida con utenti veri, non con l'infrastruttura",
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: "Il backoffice è pronto dal giorno uno. Auth, RBAC, CRUD, admin UI — tutto in esecuzione prima di pranzo. La prima settimana la passi a parlare con gli utenti e a iterare sul prodotto, non a configurare Kubernetes e scrivere Dockerfile.",
      },
      {
        title: 'La tua AI è un moat, non una passività',
        icon: '<path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>',
        body: "Un LLM container privato e pgvector: le tue funzionalità AI girano sulla tua infrastruttura, ancorate ai tuoi dati, senza che nulla esca dai tuoi server. In un mondo in cui ogni concorrente chiama la stessa API di OpenAI, un'AI che conosce davvero i dati dei tuoi clienti è ciò che ti differenzia.",
      },
      {
        title: 'Fai pitch con un prodotto funzionante, non con slide',
        icon: '<path d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4"/>',
        body: 'Gli investitori vedono un prodotto che gira, non un mockup Figma. Puoi mostrare auth reale, dati reali, funzionalità AI reali, report di compliance reali — già nella prima settimana. Il divario tra "ho un\'idea" e "posso mostrarti un prodotto funzionante" crolla da mesi a giorni.',
      },
      {
        title: 'Pivot senza riscrivere la piattaforma',
        icon: '<path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
        body: "Lo stesso codebase va dal MVP all'enterprise. Se pivoti il prodotto, mantieni l'infrastruttura. Se cambi mercato di riferimento, mantieni la compliance. Il framework assorbe i pivot.",
      },
    ],
    playbook: {
      title: 'Il playbook di lancio',
      phases: [
        {
          label: 'Fase 1 · Giorni 1–3',
          title: "Avvia e rilascia l'MVP",
          bullets: ['Avvia la piattaforma — clone, compose, migrazioni', 'Aggiungi la prima entity + CRUD', 'Rilascia agli utenti beta al giorno 3'],
        },
        {
          label: 'Fase 2 · Settimane 1–4',
          title: "Aggiungi l'AI e rifinisci",
          bullets: ['Avvia il LLM container privato', 'Aggiungi la ricerca basata su pgvector', 'Apri alle registrazioni pubbliche'],
        },
        {
          label: 'Fase 3 · Mesi 2–4',
          title: 'Passa al multi-tenant',
          bullets: [
            'Il tenant enforcement esce con la roadmap di piattaforma',
            'La chiave tenant già viaggia in ogni richiesta',
            'Fai onboarding del primo cliente enterprise',
          ],
        },
        {
          label: 'Fase 4 · Mesi 6+',
          title: 'Multi-region e oltre',
          bullets: ['Deploy multi-region con Terraform', 'Data residency per tenant', 'Stesso codebase, nuova config'],
        },
      ],
    },
    funding: {
      title: 'La matematica del funding',
      itemHeader: 'Voce',
      proprietaryTitle: 'Con uno stack SaaS proprietario',
      primebrickTitle: 'Con Primebrick',
      rows: [
        {
          label: 'Admin panel SaaS (10 utenti)',
          proprietary: { value: '$50–$650/mese' },
          primebrick: { value: '$0', valueNote: 'Licenza MIT' },
        },
        {
          label: 'Auth',
          proprietary: { value: '$500/mese' },
          primebrick: { value: '$0 — integrata', valueNote: 'OIDC, passkeys, MFA' },
        },
        {
          label: 'API AI — qualsiasi provider OpenAI-compatible',
          labelNote: "funzionalità e processi per l'utente finale, a consumo",
          proprietary: { value: '$2,000/mese' },
          primebrick: { value: '$0 — self-hosted', valueNote: 'LLM container privato' },
        },
        {
          label: 'Platform engineer (1 FTE)',
          proprietary: { value: '$100k–$200k/anno (US) · €50k–€100k (EU)' },
          primebrick: { value: '$0 — non necessario' },
        },
        {
          label: 'Previsione infrastruttura',
          labelNote: 'container engine · PostgreSQL · Redis · rete privata',
          proprietary: { value: '$100–$500/mese', valueNote: '(costo fisso — in ogni caso)' },
          primebrick: { value: '$100–$500/mese', valueNote: "(l'unico costo fisso)" },
        },
        {
          label: 'Time to market',
          proprietary: { value: '8–12 settimane', valueNote: '(nostra stima)' },
          primebrick: { value: '2–5 giorni', valueNote: '(nostra stima)' },
        },
      ],
      total: { label: 'Costo del primo anno', proprietaryValue: '~$132k–$244k', primebrickValue: '$1,200–$6,000/anno' },
      closingNote:
        "Con Primebrick il tuo unico costo è l'infrastruttura — i server su cui scegli di girare. Nessuna licenza software, nessun costo per utente, nessun platform engineer. Sono ~$132k–$244k di runway reindirizzati dalle bollette SaaS all'assunzione del tuo primo product engineer.",
      sourcesTitle: 'Fonti e metodologia',
      sources: [
        {
          q: 'Da dove vengono i costi degli admin-panel SaaS?',
          a: `<p>Comparazioni neutrali tra piattaforme — <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.dbvis.com/thetable/top-internal-tool-builders-and-low-code-platforms-for-sql-apps-in-2025/">la rassegna prezzi internal-tools &amp; low-code di DbVisualizer</a>, consultata a 2026-12:</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">Il range</strong> — il pricing per utente tra i vendor va da $5 a $65/utente/mese, quindi un deployment da 10 utenti tipicamente finisce a $50–$650/mese.</li><li><strong class="text-slate-200">Il ribaltamento nascosto</strong> — il prezzo per utente incorpora l'infrastruttura che altrimenti pagheresti tu: il vendor la gestisce per te e ne ribalta il costo nel prezzo a utente.</li></ul>`,
        },
        {
          q: 'Quanto costa davvero un provider di auth esterno?',
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://guptadeepak.com/comprehensive-ciam-providers-directory-top-identity-authentication-solutions/">Directory CIAM indipendente — 34 piattaforme di identità a confronto</a> (analista indipendente, verificato a settembre 2026): i tier entry-level pubblicati partono da $25–$250/mese, ma deployment B2B in produzione con MFA, SSO e volumi utente reali arrivano comunemente a diverse centinaia di dollari al mese.`,
        },
        {
          q: "Come è stimato il costo dell'API AI?",
          a: `<p><a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://artificialanalysis.ai/models">Artificial Analysis — comparazione indipendente dei prezzi LLM</a> (783 modelli di tutti i principali provider, consultato a 2026-12):</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">La tariffa</strong> — le API di classe frontier costano circa $2–$20 per milione di token in output.</li><li><strong class="text-slate-200">L'assunzione</strong> — la cifra di $2,000/mese è un'assunzione di utilizzo in scala startup, nell'ordine di 100M–1B token/mese di funzionalità AI per l'utente finale — non un prezzo di listino. Qualsiasi provider OpenAI-compatible misura allo stesso modo.</li></ul>`,
        },
        {
          q: 'Da dove vengono gli stipendi da platform engineer?',
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/platform-engineer-salary-SRCH_KO0,17.htm">Glassdoor: stipendi Platform Engineer, US</a> (retribuzione totale mediana $178k) · <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/germany-platform-engineer-salary-SRCH_IL.0,7_IN96_KO8,25.htm">Germania</a> (mediana €75k), consultati a 2026-12.`,
        },
        {
          q: "Cosa c'è davvero dentro il costo infrastrutturale?",
          a: `<p>Prezzi di listino, consultati a 2026-12 — questi sono <strong>costi separati, entrambi sempre necessari</strong>:</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">La macchina</strong> — esegue il codice della tua applicazione: classe $30–60/mese per un VPS o container host capace.</li><li><strong class="text-slate-200">Il database</strong> — il PostgreSQL managed production-ready non è mai economico: <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://aws.amazon.com/rds/postgresql/pricing/">AWS RDS PostgreSQL</a> parte da $47,45/mese per un'istanza burstable 2 vCPU/4 GB prima dello storage, e <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.digitalocean.com/pricing/managed-databases">il PostgreSQL managed di DigitalOcean</a> costa $15/mese per un nodo da 1 GB di fascia dev ma $60–122/mese quando servono 4–8 GB di RAM per carichi reali — l'alta disponibilità raddoppia.</li><li><strong class="text-slate-200">Il self-hosting non lo cancella</strong> — una macchina con CPU, RAM e disco adeguati a PostgreSQL ricade nella stessa classe ~$50/mese, ed è una macchina separata da quella che esegue il tuo codice: un singolo host piccolo che porta tutto va in throttling per contesa di memoria.</li><li><strong class="text-slate-200">Gli extra</strong> — Redis se la tua architettura lo usa, più storage, backup e banda.</li></ul><p class="mt-3">Il range è un reality check da startup: il piano di base è il setup onesto più snello — nessuna ridondanza, una macchina per il codice più un database che può lavorare davvero — mentre il tetto è un deployment startup ben strutturato con margine di memoria, backup e spazio per crescere, ancora lontano dall'alta disponibilità enterprise. In ogni caso — monolite in casa (IIS + MSSQL), hosting classico + MariaDB o servizi managed cloud-native — questo layer è il costo fisso che nessun prodotto può eliminare.</p>`,
        },
      ],
    },
    capabilities: [
      'LLM container privato',
      'pgvector',
      'Agentic GUI',
      'Roadmap multi-tenant',
      'ConfigTable',
      'Licenza MIT',
      'Self-hosted',
      'Multi-cloud',
      'Passkeys / MFA',
      'Docker / K8s',
      'Terraform',
      'OpenAPI',
    ],
    faqTitle: 'FAQ Imprenditore Visionario',
    faq: [
      {
        q: 'Posso davvero costruire un prodotto commerciale su un framework con licenza MIT?',
        a: "Sì. La licenza MIT permette esplicitamente uso commerciale, modifica e ridistribuzione. Puoi costruire un prodotto su Primebrick, venderlo e tenere il 100% dei ricavi. Il codice del tuo prodotto è proprietà intellettuale tua. Primebrick è la fondazione, come React o Express — non paghi royalty per usarlo in un prodotto commerciale.",
      },
      {
        q: 'E se mi servono funzionalità AI ma non voglio mandare dati a OpenAI?',
        a: "È esattamente a questo che serve il LLM container privato. Esegue un modello sulla tua infrastruttura, quindi i tuoi dati non lasciano mai i tuoi server. Hai funzionalità AI — ricerca semantica, riassunti, chat — senza i problemi di privacy, i costi delle API o la dipendenza da uptime e prezzi di un'API di terze parti.",
      },
      {
        q: "Quanto velocemente posso davvero passare dall'idea a un backoffice funzionante?",
        a: "Giorni, non settimane. La sequenza onesta: cloni i repository, docker compose up per database, identità e servizi, uno script di setup, le migrazioni — ore la prima volta, documentata e scriptata. Poi l'accelerazione: scrivi la tua prima entity e la tabella, le API CRUD e le pagine admin derivano senza che tu le scriva — quella parte sono minuti.",
      },
      {
        q: 'Cosa succede quando devo scalare a più tenant?',
        a: "Oggi la chiave tenant è già risolta a ogni accesso e viaggia in ogni richiesta interna verso ogni servizio — il layer di identità è progettato per la tenancy fin dall'inizio. Quello che non esiste ancora è l'enforcement nel data layer: il filtraggio automatico che isola i record di un'organizzazione da quelli di un'altra. È roadmap pianificata, tracciata in un piano architetturale dedicato. Quando esce, il tuo prodotto la adotta come aggiornamento — e fino ad allora questa pagina non la chiamerà una feature.",
      },
      {
        q: 'Devo assumere un platform team per gestire tutto questo?',
        a: "No. Primebrick è progettato per essere gestito da product engineer, non da un platform team dedicato. L'ambiente di sviluppo Docker Compose, i template Terraform per la produzione e le pipeline CI sono tutti inclusi. Puoi partire su un singolo VPS e passare a Kubernetes quando serve — e il passaggio è un cambio di config, non un re-platform.",
      },
    ],
    bottomCta: {
      title: 'Pronto a costruire il tuo vantaggio competitivo?',
      body: "Parliamo di come Primebrick può alimentare la tua visione dal giorno uno — e continuare ad alimentarla mentre scali.",
    },
  },
  de: {
    metaTitle: 'PrimeBrick — Anwendungsfälle: Visionärer Gründer',
    metaDescription:
      'Primebrick für Visionäre Gründer: Verwandle die Idee in Infrastruktur. AI-natives Backoffice, Multi-Tenant-SaaS-Readiness, MIT-Lizenz, volle Kontrolle über den Stack.',
    personaBadge: 'Profil 05 / 06',
    heroTagline: 'Verwandle die Idee in Infrastruktur.',
    heroIntro:
      'Du musst schnell validieren und noch schneller skalieren. Primebrick verwandelt dein Backoffice von einer Kostenstelle in einen Wettbewerbsvorteil: private AI, Multi-Tenant-SaaS-Readiness und eine Architektur, die mit deinem Anspruch wächst — ohne Lizenzgebühren, die deinen Runway auffressen.',
    trajectory: {
      comment: '// Von der Idee zur Skalierung — die Primebrick-Trajektorie',
      licenseNote: 'Lizenzkosten bei jedem Schritt: $0 (MIT)',
      steps: [
        { when: 'Tag 1', what: 'Idee' },
        { when: 'Tag 3', what: 'MVP' },
        { when: 'Woche 2', what: 'AI-Features' },
        { when: 'Monat 2', what: 'Multi-tenant roadmap' },
        { when: 'Scale', what: 'Enterprise' },
      ],
    },
    changes: [
      {
        title: 'Starte ein AI-natives Backoffice in Tagen',
        icon: '<circle cx="12" cy="12" r="3"/><path d="M12 1v6m0 6v6m11-7h-6m-6 0H1"/>',
        body: 'Ein privater LLM-Container, vector search und agentische Entwicklung bedeuten: Dein Produkt kann ab dem ersten Tag AI-first sein — ohne Kundendaten an APIs von Drittanbietern zu senden. Deine AI-Features sind ein Moat gegenüber Wettbewerbern, kein Datenschutzrisiko.',
      },
      {
        title: 'Der Stack gehört dir, end to end',
        icon: '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5"/>',
        body: 'Open Source, self-hosted und multi-cloud. Deine IP, deine Daten und deine Infrastrukturentscheidungen bleiben unter deiner Kontrolle. Kein Vendor kann Preise ändern, ein Feature abschaffen oder den Zugang abschalten. Dein Runway gehört dir.',
      },
      {
        title: 'Skaliere zu einem multi-tenant SaaS',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'Der Tenant-Schlüssel wird bereits bei jedem Sign-in aufgelöst und reist in jeder internen Anfrage mit — der Identity-Layer wurde von Anfang an für Tenancy entworfen. Die automatische Isolation im Data Layer ist geplante Roadmap, heute kein Feature — und der Weg ist kurz, gerade weil das Plumbing bereits existiert.',
      },
      {
        title: 'Investiere ins Produkt, nicht in Lizenzgebühren',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'MIT-Lizenz: nutzen, anpassen, weitergeben und in kommerzielle Produkte einbetten — ohne Royalties und ohne Preisüberraschungen. Jeder Dollar, den du einsammelst, fließt ins Produkt, nicht in SaaS-Abos pro Nutzer, die mit deiner Teamgröße wachsen.',
      },
      {
        title: 'Validiere mit echten Nutzern, nicht mit Infrastruktur',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Das Backoffice ist ab dem ersten Tag einsatzbereit. Auth, RBAC, CRUD, Admin UI — alles läuft vor dem Mittagessen. Du verbringst deine erste Woche damit, mit Nutzern zu sprechen und am Produkt zu iterieren, statt Kubernetes zu konfigurieren und Dockerfiles zu schreiben.',
      },
      {
        title: 'Deine AI ist ein Moat, kein Risiko',
        icon: '<path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>',
        body: 'Ein privater LLM-Container und pgvector bedeuten: Deine AI-Features laufen auf deiner Infrastruktur und sind in deinen Daten verankert, ohne dass Daten deine Server verlassen. In einer Welt, in der jeder Wettbewerber dieselbe OpenAI-API aufruft, ist eine AI, die die Daten deiner Kunden wirklich kennt, ein Differenzierungsmerkmal.',
      },
      {
        title: 'Pitche mit einem funktionierenden Produkt, nicht mit Slides',
        icon: '<path d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4"/>',
        body: 'Investoren sehen ein laufendes Produkt, kein Figma-Mockup. Du kannst echte Auth, echte Daten, echte AI-Features und echte Compliance-Reports demonstrieren — schon in Woche eins. Die Lücke zwischen „Ich habe eine Idee“ und „Ich kann dir ein funktionierendes Produkt zeigen“ schrumpft von Monaten auf Tage.',
      },
      {
        title: 'Pivot ohne Re-Platforming',
        icon: '<path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
        body: 'Dieselbe Codebase trägt dich vom MVP bis in den Enterprise-Maßstab. Wenn du mit dem Produkt pivotest, behältst du deine Infrastruktur. Wenn du deinen Zielmarkt änderst, behältst du deine Compliance. Das Framework absorbiert die Pivots.',
      },
    ],
    playbook: {
      title: 'Das Launch-Playbook',
      phases: [
        {
          label: 'Phase 1 · Tage 1–3',
          title: 'Starte und liefere das MVP aus',
          bullets: ['Starte die Plattform — clone, compose, Migrationen', 'Füge deine erste Entity + CRUD hinzu', 'Liefere am Tag 3 an Beta-Nutzer aus'],
        },
        {
          label: 'Phase 2 · Wochen 1–4',
          title: 'Füge AI hinzu und verfeinere',
          bullets: ['Starte den privaten LLM-Container', 'Füge pgvector-gestützte Suche hinzu', 'Öffne die öffentliche Registrierung'],
        },
        {
          label: 'Phase 3 · Monate 2–4',
          title: 'Wechsle zu multi-tenant',
          bullets: [
            'Die Tenant-Durchsetzung kommt mit der Plattform-Roadmap',
            'Der Tenant-Schlüssel reist bereits in jeder Anfrage mit',
            'Onboarde deinen ersten Enterprise-Kunden',
          ],
        },
        {
          label: 'Phase 4 · Monate 6+',
          title: 'Multi-region und darüber hinaus',
          bullets: ['Multi-region deploy mit Terraform', 'Data residency pro Tenant', 'Gleiche Codebase, neue Config'],
        },
      ],
    },
    funding: {
      title: 'Die Funding-Rechnung',
      itemHeader: 'Position',
      proprietaryTitle: 'Mit einem proprietären SaaS-Stack',
      primebrickTitle: 'Mit Primebrick',
      rows: [
        {
          label: 'Admin-Panel-SaaS (10 Nutzer)',
          proprietary: { value: '$50–$650/Monat' },
          primebrick: { value: '$0', valueNote: 'MIT-Lizenz' },
        },
        {
          label: 'Auth',
          proprietary: { value: '$500/Monat' },
          primebrick: { value: '$0 — integriert', valueNote: 'OIDC, passkeys, MFA' },
        },
        {
          label: 'AI-API — jeder OpenAI-compatible Provider',
          labelNote: 'Endnutzer-Features und Prozesse, nutzungsbasiert',
          proprietary: { value: '$2,000/Monat' },
          primebrick: { value: '$0 — self-hosted', valueNote: 'privater LLM-Container' },
        },
        {
          label: 'Platform Engineer (1 FTE)',
          proprietary: { value: '$100k–$200k/Jahr (US) · €50k–€100k (EU)' },
          primebrick: { value: '$0 — nicht benötigt' },
        },
        {
          label: 'Infrastruktur-Prognose',
          labelNote: 'container engine · PostgreSQL · Redis · privates Networking',
          proprietary: { value: '$100–$500/Monat', valueNote: '(Fixkosten — in jedem Fall)' },
          primebrick: { value: '$100–$500/Monat', valueNote: '(die einzigen Fixkosten)' },
        },
        {
          label: 'Time to market',
          proprietary: { value: '8–12 Wochen', valueNote: '(unsere Schätzung)' },
          primebrick: { value: '2–5 Tage', valueNote: '(unsere Schätzung)' },
        },
      ],
      total: { label: 'Kosten im ersten Jahr', proprietaryValue: '~$132k–$244k', primebrickValue: '$1,200–$6,000/Jahr' },
      closingNote:
        'Mit Primebrick sind deine einzigen Kosten die Infrastruktur — die Server, auf denen du dein Produkt laufen lässt. Keine Softwarelizenzen, keine Gebühren pro Nutzer, kein Platform Engineer. Das sind ~$132k–$244k an Runway, die du von SaaS-Rechnungen in die Einstellung deines ersten Product Engineers umlenkst.',
      sourcesTitle: 'Quellen & Methodik',
      sources: [
        {
          q: 'Woher kommen die Kostenangaben für Admin-Panel-SaaS?',
          a: `<p>Neutrale Plattformvergleiche — <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.dbvis.com/thetable/top-internal-tool-builders-and-low-code-platforms-for-sql-apps-in-2025/">die internal-tools &amp; low-code Preisübersicht von DbVisualizer</a>, abgerufen 2026-12:</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">Die Spanne</strong> — die Preise pro Nutzer liegen je nach Vendor bei $5–$65/Nutzer/Monat, sodass ein Deployment mit 10 Nutzern typischerweise bei $50–$650/Monat landet.</li><li><strong class="text-slate-200">Die versteckte Umlage</strong> — der Preis pro Nutzer enthält die Infrastruktur, die du sonst selbst bezahlen würdest: Der Vendor betreibt sie für dich und legt die Kosten auf den Nutzer um.</li></ul>`,
        },
        {
          q: 'Was kostet ein externer Auth-Provider wirklich?',
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://guptadeepak.com/comprehensive-ciam-providers-directory-top-identity-authentication-solutions/">Unabhängiges CIAM-Verzeichnis — 34 Identitätsplattformen im Vergleich</a> (unabhängiger Analyst, verifiziert September 2026): veröffentlichte Einstiegstiers beginnen bei $25–$250/Monat, aber produktive B2B-Deployments mit MFA, SSO und realen Nutzervolumen erreichen üblicherweise mehrere hundert Dollar pro Monat.`,
        },
        {
          q: 'Wie werden die Kosten der AI-API geschätzt?',
          a: `<p><a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://artificialanalysis.ai/models">Artificial Analysis — unabhängiger LLM-Preisvergleich</a> (783 Modelle bei allen großen Providern, abgerufen 2026-12):</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">Der Satz</strong> — APIs der Frontier-Klasse kosten ungefähr $2–$20 pro Million Output-Tokens.</li><li><strong class="text-slate-200">Die Annahme</strong> — die Zahl von $2,000/Monat ist eine Annahme für Nutzung im Startup-Maßstab, in der Größenordnung von 100M–1B Tokens/Monat für AI-gestützte Endnutzer-Features — kein Listenpreis. Jeder OpenAI-compatible Provider rechnet auf dieselbe Weise ab.</li></ul>`,
        },
        {
          q: 'Woher kommen die Gehaltszahlen für Platform Engineers?',
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/platform-engineer-salary-SRCH_KO0,17.htm">Glassdoor: Gehälter für Platform Engineer, US</a> (Gesamtvergütung im Median: $178k) · <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/germany-platform-engineer-salary-SRCH_IL.0,7_IN96_KO8,25.htm">Deutschland</a> (Median €75k), abgerufen 2026-12.`,
        },
        {
          q: 'Was steckt wirklich in den Infrastrukturkosten?',
          a: `<p>Listenpreise, abgerufen 2026-12 — das sind <strong>separate Kosten, beide immer notwendig</strong>:</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">Die Maschine</strong> — führt deinen Anwendungscode aus: $30–60/Monat-Klasse für einen leistungsfähigen VPS oder Container-Host.</li><li><strong class="text-slate-200">Die Datenbank</strong> — Managed PostgreSQL in Produktionsqualität ist nie günstig: <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://aws.amazon.com/rds/postgresql/pricing/">AWS RDS PostgreSQL</a> beginnt bei $47.45/Monat für eine burstable 2-vCPU/4-GB-Instanz, noch ohne Storage,, und <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.digitalocean.com/pricing/managed-databases">DigitalOcean managed PostgreSQL</a> kostet $15/Monat für einen 1-GB-Dev-Node, aber $60–122/Monat, sobald du 4–8 GB RAM für echte Workloads brauchst — Hochverfügbarkeit verdoppelt den Preis.</li><li><strong class="text-slate-200">Self-hosting macht den Posten nicht weg</strong> — eine Maschine mit CPU, RAM und Storage in dem Umfang, den PostgreSQL wirklich braucht, liegt in derselben ~$50/Monat-Klasse, und sie ist von der Maschine getrennt, die deinen Code ausführt: Ein einziger kleiner Host, der alles trägt, wird durch Speicherkonkurrenz gedrosselt.</li><li><strong class="text-slate-200">Die Extras</strong> — Redis, wenn deine Architektur es nutzt, plus Storage, Backups und Bandbreite.</li></ul><p class="mt-3">Die Spanne ist ein Reality Check für Startups: Das untere Ende ist das schlankste ehrliche Setup — keine Redundanz, eine Maschine für den Code plus eine Datenbank, die wirklich arbeiten kann — während das obere Ende ein gut strukturiertes Startup-Deployment mit Speicherreserve, Backups und Raum zum Wachsen ist, immer noch weit entfernt von Enterprise-Hochverfügbarkeit. In jedem Fall — In-House-Monolith (IIS + MSSQL), klassisches Hosting + MariaDB oder cloud-native Managed Services — ist diese Schicht der Fixkostenposten, den kein Produkt entfernen kann.</p>`,
        },
      ],
    },
    capabilities: [
      'Privater LLM-Container',
      'pgvector',
      'Agentic GUI',
      'Multi-Tenant-Roadmap',
      'ConfigTable',
      'MIT-Lizenz',
      'Self-hosted',
      'Multi-cloud',
      'Passkeys / MFA',
      'Docker / K8s',
      'Terraform',
      'OpenAPI',
    ],
    faqTitle: 'FAQ Visionärer Gründer',
    faq: [
      {
        q: 'Kann ich wirklich ein kommerzielles Produkt auf einem Framework mit MIT-Lizenz bauen?',
        a: 'Ja. Die MIT-Lizenz erlaubt ausdrücklich kommerzielle Nutzung, Anpassung und Weitergabe. Du kannst ein Produkt auf Primebrick bauen, es verkaufen und 100% des Umsatzes behalten. Der Code deines Produkts ist deine IP. Primebrick ist die Grundlage, wie React oder Express — du zahlst keine Royalties für die Nutzung in einem kommerziellen Produkt.',
      },
      {
        q: 'Was, wenn ich AI-Features brauche, aber keine Daten an OpenAI senden will?',
        a: 'Genau dafür ist der private LLM-Container da. Er führt ein Modell auf deiner eigenen Infrastruktur aus, sodass deine Daten deine Server nie verlassen. Du bekommst AI-Features — semantische Suche, Zusammenfassungen, Chat — ohne Datenschutzprobleme, API-Kosten oder Abhängigkeit von Uptime und Preisen einer Drittanbieter-API.',
      },
      {
        q: 'Wie schnell komme ich wirklich von der Idee zu einem funktionierenden Backoffice?',
        a: 'Tage, nicht Wochen. Die ehrliche Sequenz: Repositories klonen, docker compose up für Datenbank, Identität und Services, ein Setup-Skript, die Migrationen — Stunden beim ersten Mal, dokumentiert und skriptgestützt. Dann die Beschleunigung: du schreibst deine erste Entity, und die Tabelle, die CRUD-API und die Admin-Seiten leiten sich ab, ohne dass du sie schreibst — dieser Teil sind Minuten.',
      },
      {
        q: 'Was passiert, wenn ich auf mehrere Tenants skalieren muss?',
        a: 'Heute wird der Tenant-Schlüssel bereits bei jedem Sign-in aufgelöst und reist in jeder internen Anfrage zu jedem Service mit — der Identity-Layer wurde von Anfang an für Tenancy entworfen. Was noch nicht existiert, ist die Durchsetzung im Data Layer: die automatische Filterung, die die Datensätze einer Organisation von denen einer anderen isoliert. Das ist geplante Roadmap, verfolgt in einem eigenen Architekturplan. Wenn sie ausgeliefert wird, übernimmt dein Produkt sie als Upgrade — und bis dahin wird diese Seite sie nicht ein Feature nennen.',
      },
      {
        q: 'Muss ich ein Platform Team einstellen, um das zu betreiben?',
        a: 'Nein. Primebrick ist so gebaut, dass es von Product Engineers betrieben werden kann, nicht von einem dedizierten Platform Team. Die Docker-Compose-Entwicklungsumgebung, die Terraform-Templates für die Produktion und die CI-Pipelines sind alle enthalten. Du kannst auf einem einzelnen VPS starten und zu Kubernetes wechseln, wenn du es brauchst — und der Wechsel ist eine Config-Änderung, kein Re-Platforming.',
      },
    ],
    bottomCta: {
      title: 'Bereit, deinen Wettbewerbsvorteil zu bauen?',
      body: 'Lass uns darüber sprechen, wie Primebrick deine Vision ab dem ersten Tag tragen kann — und sie weiter trägt, während du skalierst.',
    },
  },
  es: {
    metaTitle: 'PrimeBrick — Casos de uso: Emprendedor Visionario',
    metaDescription:
      'Primebrick para Emprendedores Visionarios: convierte la idea en infraestructura. Backoffice AI-native, readiness SaaS multi-tenant, licencia MIT, control total del stack.',
    personaBadge: 'Perfil 05 / 06',
    heroTagline: 'Convierte la idea en infraestructura.',
    heroIntro:
      'Tienes que validar rápido y escalar aún más rápido. Primebrick convierte tu backoffice de centro de costes en ventaja competitiva: AI privada, readiness SaaS multi-tenant y una arquitectura que crece con tu ambición — sin licencias que consuman tu runway.',
    trajectory: {
      comment: '// De la idea a la escala — la trayectoria Primebrick',
      licenseNote: 'Coste de licencia en cada paso: $0 (MIT)',
      steps: [
        { when: 'Día 1', what: 'Idea' },
        { when: 'Día 3', what: 'MVP' },
        { when: 'Semana 2', what: 'Funcionalidades AI' },
        { when: 'Mes 2', what: 'Multi-tenant roadmap' },
        { when: 'Scale', what: 'Enterprise' },
      ],
    },
    changes: [
      {
        title: 'Lanza un backoffice AI-native en días',
        icon: '<circle cx="12" cy="12" r="3"/><path d="M12 1v6m0 6v6m11-7h-6m-6 0H1"/>',
        body: 'Un LLM container privado, vector search y desarrollo agéntico permiten que tu producto sea AI-first desde el primer día — sin enviar datos de clientes a APIs de terceros. Tus funcionalidades AI son un moat competitivo, no un riesgo de privacidad.',
      },
      {
        title: 'El stack es tuyo, end to end',
        icon: '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5"/>',
        body: 'Open source, self-hosted y multi-cloud. Tu IP, tus datos y tus decisiones de infraestructura permanecen bajo tu control. Ningún vendor puede cambiar precios, deprecar una funcionalidad o cortarte el acceso. Tu runway es tuyo.',
      },
      {
        title: 'Escala hacia un SaaS multi-tenant',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'La clave tenant ya se resuelve en cada acceso y viaja en cada petición interna — la capa de identidad fue diseñada para la tenancy desde el principio. El aislamiento automático en la capa de datos es roadmap planificada, no una feature hoy — y el camino es corto precisamente porque el plumbing ya existe.',
      },
      {
        title: 'Invierte en producto, no en licencias',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'Licencia MIT: usa, modifica, redistribuye e incorpora en productos comerciales sin royalties ni sorpresas de precio. Cada dólar que levantas va al producto, no a suscripciones SaaS por usuario cuyo coste escala con tu plantilla.',
      },
      {
        title: 'Valida con usuarios reales, no con infraestructura',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'El backoffice está disponible desde el primer día. Auth, RBAC, CRUD, admin UI — todo funcionando antes de comer. Pasas tu primera semana hablando con usuarios e iterando el producto, no configurando Kubernetes y escribiendo Dockerfiles.',
      },
      {
        title: 'Tu AI es un moat, no un riesgo',
        icon: '<path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>',
        body: 'Un LLM container privado y pgvector significan que tus funcionalidades AI se ejecutan en tu infraestructura, ancladas en tus datos, sin que nada salga de tus servidores. En un mundo donde cada competidor llama a la misma API de OpenAI, una AI que realmente conoce los datos de tus clientes es un factor de diferenciación.',
      },
      {
        title: 'Haz tu pitch con un producto funcionando, no con slides',
        icon: '<path d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4"/>',
        body: 'Los inversores ven un producto funcionando, no un mockup de Figma. Puedes demostrar auth real, datos reales, funcionalidades AI reales y informes de compliance reales — en la primera semana. La distancia entre «tengo una idea» y «puedo mostrarte un producto funcionando» se reduce de meses a días.',
      },
      {
        title: 'Pivota sin rehacer la plataforma',
        icon: '<path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
        body: 'El mismo codebase va del MVP al enterprise. Si pivotas tu producto, conservas tu infraestructura. Si cambias tu mercado objetivo, conservas tu compliance. El framework absorbe los pivots.',
      },
    ],
    playbook: {
      title: 'El playbook de lanzamiento',
      phases: [
        {
          label: 'Fase 1 · Días 1–3',
          title: 'Arranca y entrega el MVP',
          bullets: ['Arranca la plataforma — clone, compose, migraciones', 'Añade tu primera entity + CRUD', 'Entrega a usuarios beta el día 3'],
        },
        {
          label: 'Fase 2 · Semanas 1–4',
          title: 'Añade AI y refina',
          bullets: ['Arranca el LLM container privado', 'Añade búsqueda basada en pgvector', 'Abre el registro público de usuarios'],
        },
        {
          label: 'Fase 3 · Meses 2–4',
          title: 'Pasa a multi-tenant',
          bullets: [
            'El enforcement tenant sale con la roadmap de plataforma',
            'La clave tenant ya viaja en cada petición',
            'Haz el onboarding de tu primer cliente enterprise',
          ],
        },
        {
          label: 'Fase 4 · Meses 6+',
          title: 'Multi-region y más allá',
          bullets: ['Deploy multi-region con Terraform', 'Data residency por tenant', 'Mismo codebase, nueva config'],
        },
      ],
    },
    funding: {
      title: 'Las cuentas del funding',
      itemHeader: 'Concepto',
      proprietaryTitle: 'Con un stack SaaS propietario',
      primebrickTitle: 'Con Primebrick',
      rows: [
        {
          label: 'Admin panel SaaS (10 usuarios)',
          proprietary: { value: '$50–$650/mes' },
          primebrick: { value: '$0', valueNote: 'Licencia MIT' },
        },
        {
          label: 'Auth',
          proprietary: { value: '$500/mes' },
          primebrick: { value: '$0 — integrada', valueNote: 'OIDC, passkeys, MFA' },
        },
        {
          label: 'API de AI — cualquier proveedor OpenAI-compatible',
          labelNote: 'funcionalidades y procesos para el usuario final, según el uso',
          proprietary: { value: '$2,000/mes' },
          primebrick: { value: '$0 — self-hosted', valueNote: 'LLM container privado' },
        },
        {
          label: 'Platform engineer (1 FTE)',
          proprietary: { value: '$100k–$200k/año (US) · €50k–€100k (EU)' },
          primebrick: { value: '$0 — no necesario' },
        },
        {
          label: 'Previsión de infraestructura',
          labelNote: 'container engine · PostgreSQL · Redis · red privada',
          proprietary: { value: '$100–$500/mes', valueNote: '(coste fijo — en cualquier caso)' },
          primebrick: { value: '$100–$500/mes', valueNote: '(el único coste fijo)' },
        },
        {
          label: 'Time to market',
          proprietary: { value: '8–12 semanas', valueNote: '(nuestra estimación)' },
          primebrick: { value: '2–5 días', valueNote: '(nuestra estimación)' },
        },
      ],
      total: { label: 'Coste del primer año', proprietaryValue: '~$132k–$244k', primebrickValue: '$1,200–$6,000/año' },
      closingNote:
        'Con Primebrick tu único coste es la infraestructura — los servidores en los que decidas ejecutar tu producto. Sin licencias de software, sin costes por usuario, sin platform engineer. Son ~$132k–$244k de runway redirigidos de facturas SaaS a contratar a tu primer product engineer.',
      sourcesTitle: 'Fuentes y metodología',
      sources: [
        {
          q: '¿De dónde vienen las cifras de coste de los admin-panel SaaS?',
          a: `<p>Comparaciones neutrales de plataformas — <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.dbvis.com/thetable/top-internal-tool-builders-and-low-code-platforms-for-sql-apps-in-2025/">el resumen de precios internal-tools &amp; low-code de DbVisualizer</a>, consultado en 2026-12:</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">El intervalo</strong> — el pricing por usuario entre vendors va de $5 a $65/usuario/mes, así que un deployment de 10 usuarios suele quedar en $50–$650/mes.</li><li><strong class="text-slate-200">El traspaso oculto</strong> — el precio por usuario incorpora la infraestructura que, de otro modo, pagarías tú: el vendor la opera por ti y traslada el coste al usuario.</li></ul>`,
        },
        {
          q: '¿Cuánto cuesta realmente un proveedor de auth externo?',
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://guptadeepak.com/comprehensive-ciam-providers-directory-top-identity-authentication-solutions/">Directorio CIAM independiente — 34 plataformas de identidad comparadas</a> (analista independiente, verificado en septiembre de 2026): los tiers de entrada publicados empiezan en $25–$250/mes, pero los deployments B2B en producción con MFA, SSO y volúmenes reales de usuarios suelen llegar a varios cientos de dólares al mes.`,
        },
        {
          q: '¿Cómo se estima el coste de la API de AI?',
          a: `<p><a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://artificialanalysis.ai/models">Artificial Analysis — comparación independiente de precios LLM</a> (783 modelos de todos los principales proveedores, consultado en 2026-12):</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">La tarifa</strong> — las API de clase frontier cuestan aproximadamente $2–$20 por millón de tokens de output.</li><li><strong class="text-slate-200">La hipótesis</strong> — la cifra de $2,000/mes es una hipótesis de uso a escala startup, del orden de 100M–1B tokens/mes de funcionalidades AI para el usuario final — no un precio de lista. Cualquier proveedor OpenAI-compatible mide de la misma forma.</li></ul>`,
        },
        {
          q: '¿De dónde vienen las cifras salariales de platform engineer?',
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/platform-engineer-salary-SRCH_KO0,17.htm">Glassdoor: salarios de Platform Engineer, US</a> (retribución total mediana: $178k) · <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/germany-platform-engineer-salary-SRCH_IL.0,7_IN96_KO8,25.htm">Alemania</a> (mediana: €75k), consultados en 2026-12.`,
        },
        {
          q: '¿Qué hay realmente dentro del coste de infraestructura?',
          a: `<p>Precios de lista, consultados en 2026-12 — estos son <strong>costes separados, ambos siempre necesarios</strong>:</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">La máquina</strong> — ejecuta el código de tu aplicación: clase $30–60/mes para un VPS o container host capaz.</li><li><strong class="text-slate-200">La base de datos</strong> — un PostgreSQL managed production-ready nunca es barato: <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://aws.amazon.com/rds/postgresql/pricing/">AWS RDS PostgreSQL</a> empieza en $47.45/mes por una instancia burstable 2 vCPU/4 GB antes del storage, y <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.digitalocean.com/pricing/managed-databases">DigitalOcean managed PostgreSQL</a> cuesta $15/mes por un nodo dev de 1 GB, pero $60–122/mes cuando necesitas 4–8 GB de RAM para workloads reales — la alta disponibilidad lo duplica.</li><li><strong class="text-slate-200">El self-hosting no lo elimina</strong> — una máquina con la CPU, la RAM y el disco que PostgreSQL realmente necesita se sitúa en la misma clase de ~$50/mes, y es una máquina separada de la que ejecuta tu código: un único host pequeño que lo soporta todo sufre throttling por contención de memoria.</li><li><strong class="text-slate-200">Los extras</strong> — Redis si tu arquitectura lo usa, más storage, backups y ancho de banda.</li></ul><p class="mt-3">El intervalo es un reality check para startups: el mínimo es el setup honesto más ligero — sin redundancia, una máquina para el código más una base de datos que realmente puede trabajar — mientras que el máximo es un deployment de startup bien estructurado con margen de memoria, backups y espacio para crecer, todavía lejos de la alta disponibilidad enterprise. En cualquier caso — monolito in-house (IIS + MSSQL), hosting clásico + MariaDB o servicios gestionados cloud-native — esta capa es el coste fijo que ningún producto puede eliminar.</p>`,
        },
      ],
    },
    capabilities: [
      'LLM container privado',
      'pgvector',
      'Agentic GUI',
      'Roadmap multi-tenant',
      'ConfigTable',
      'Licencia MIT',
      'Self-hosted',
      'Multi-cloud',
      'Passkeys / MFA',
      'Docker / K8s',
      'Terraform',
      'OpenAPI',
    ],
    faqTitle: 'FAQ Emprendedor Visionario',
    faq: [
      {
        q: '¿Realmente puedo construir un producto comercial sobre un framework con licencia MIT?',
        a: 'Sí. La licencia MIT permite explícitamente el uso comercial, la modificación y la redistribución. Puedes construir un producto sobre Primebrick, venderlo y quedarte con el 100% de los ingresos. El código de tu producto es tu IP. Primebrick es la base, como React o Express — no pagas royalties por usarlo en un producto comercial.',
      },
      {
        q: '¿Y si necesito funcionalidades AI pero no quiero enviar datos a OpenAI?',
        a: 'Exactamente para eso está el LLM container privado. Ejecuta un modelo en tu propia infraestructura, así que tus datos nunca salen de tus servidores. Tienes funcionalidades AI — búsqueda semántica, resúmenes, chat — sin los problemas de privacidad, los costes de API ni la dependencia del uptime y los precios de una API de terceros.',
      },
      {
        q: '¿Con qué rapidez puedo pasar realmente de la idea a un backoffice funcionando?',
        a: 'Días, no semanas. La secuencia honesta: clonas los repositorios, docker compose up para la base de datos, la identidad y los servicios, un script de setup, las migraciones — horas la primera vez, documentada y scriptada. Luego la aceleración: escribes tu primera entity, y la tabla, la API CRUD y las páginas de administración derivan sin que las escribas — esa parte son minutos.',
      },
      {
        q: '¿Qué pasa cuando necesito escalar a varios tenants?',
        a: 'Hoy, la clave tenant ya se resuelve en cada acceso y viaja en cada petición interna hacia cada servicio — la capa de identidad fue diseñada para la tenancy desde el principio. Lo que aún no existe es el enforcement en la capa de datos: el filtrado automático que aísla los registros de una organización de los de otra. Eso es roadmap planificada, seguida en un plan de arquitectura dedicado. Cuando salga, tu producto lo adopta como actualización — y hasta entonces, esta página no lo llamará una feature.',
      },
      {
        q: '¿Necesito contratar a un platform team para operar esto?',
        a: 'No. Primebrick está diseñado para ser operado por product engineers, no por un platform team dedicado. El entorno de desarrollo Docker Compose, los templates Terraform para producción y las pipelines CI están incluidos. Puedes empezar en un único VPS y pasar a Kubernetes cuando lo necesites — y ese cambio es una cuestión de config, no un re-platform.',
      },
    ],
    bottomCta: {
      title: '¿Listo para construir tu ventaja competitiva?',
      body: 'Hablemos de cómo Primebrick puede impulsar tu visión desde el primer día — y seguir impulsándola mientras escalas.',
    },
  },
  pt: {
    metaTitle: 'PrimeBrick — Casos de uso: Empreendedor Visionário',
    metaDescription:
      'Primebrick para Empreendedores Visionários: transforma a ideia em infraestrutura. Backoffice AI-native, readiness SaaS multi-tenant, licença MIT, controlo total do stack.',
    personaBadge: 'Perfil 05 / 06',
    heroTagline: 'Transforma a ideia em infraestrutura.',
    heroIntro:
      'Tens de validar depressa e escalar ainda mais depressa. A Primebrick transforma o teu backoffice de centro de custos em vantagem competitiva: AI privada, readiness SaaS multi-tenant e uma arquitetura que cresce com a tua ambição — sem licenças a consumir o teu runway.',
    trajectory: {
      comment: '// Da ideia à escala — a trajetória Primebrick',
      licenseNote: 'Custo de licença em cada passo: $0 (MIT)',
      steps: [
        { when: 'Dia 1', what: 'Ideia' },
        { when: 'Dia 3', what: 'MVP' },
        { when: 'Semana 2', what: 'Funcionalidades AI' },
        { when: 'Mês 2', what: 'Multi-tenant roadmap' },
        { when: 'Scale', what: 'Enterprise' },
      ],
    },
    changes: [
      {
        title: 'Lança um backoffice AI-native em dias',
        icon: '<circle cx="12" cy="12" r="3"/><path d="M12 1v6m0 6v6m11-7h-6m-6 0H1"/>',
        body: 'Um LLM container privado, vector search e desenvolvimento agénico permitem que o teu produto seja AI-first desde o primeiro dia — sem enviar dados de clientes para APIs de terceiros. As tuas funcionalidades AI são um moat competitivo, não um risco de privacidade.',
      },
      {
        title: 'O stack é teu, end to end',
        icon: '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5"/>',
        body: 'Open source, self-hosted e multi-cloud. A tua propriedade intelectual, os teus dados e as tuas decisões de infraestrutura ficam sob o teu controlo. Nenhum vendor pode mudar preços, descontinuar uma funcionalidade ou cortar-te o acesso. O teu runway é teu.',
      },
      {
        title: 'Escala para um SaaS multi-tenant',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'A chave tenant já é resolvida a cada acesso e viaja em cada pedido interno — a camada de identidade foi desenhada para tenancy desde o início. O isolamento automático na camada de dados é roadmap planejada, não uma feature hoy — e o caminho é curto precisamente porque o plumbing já existe.',
      },
      {
        title: 'Investe no produto, não em licenças',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'Licença MIT: usa, modifica, redistribui e incorpora em produtos comerciais sem royalties nem surpresas de preço. Cada dólar que levantas vai para o produto, não para subscrições SaaS por utilizador cujo custo cresce com a tua equipa.',
      },
      {
        title: 'Valida com utilizadores reais, não com infraestrutura',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'O backoffice está pronto no primeiro dia. Auth, RBAC, CRUD, admin UI — tudo a correr antes do almoço. Passas a primeira semana a falar com utilizadores e a iterar no produto, não a configurar Kubernetes e a escrever Dockerfiles.',
      },
      {
        title: 'A tua AI é um moat, não um risco',
        icon: '<path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>',
        body: 'Um LLM container privado e pgvector significam que as tuas funcionalidades AI correm na tua infraestrutura, ancoradas nos teus dados, sem que nada saia dos teus servidores. Num mundo em que cada concorrente chama a mesma API da OpenAI, uma AI que conhece realmente os dados dos teus clientes é um fator de diferenciação.',
      },
      {
        title: 'Faz o teu pitch com um produto a funcionar, não com slides',
        icon: '<path d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4"/>',
        body: 'Os investidores veem um produto a funcionar, não um mockup de Figma. Podes demonstrar auth real, dados reais, funcionalidades AI reais e relatórios de compliance reais — na primeira semana. A distância entre «tenho uma ideia» e «posso mostrar-te um produto a funcionar» reduz-se de meses para dias.',
      },
      {
        title: 'Pivota sem refazer a plataforma',
        icon: '<path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
        body: 'O mesmo codebase vai do MVP ao enterprise. Se pivotares o produto, manténs a infraestrutura. Se mudares o mercado-alvo, manténs o compliance. O framework absorve os pivots.',
      },
    ],
    playbook: {
      title: 'O playbook de lançamento',
      phases: [
        {
          label: 'Fase 1 · Dias 1–3',
          title: 'Arranca e entrega o MVP',
          bullets: ['Arranca a plataforma — clone, compose, migrações', 'Adiciona a tua primeira entity + CRUD', 'Entrega a utilizadores beta no dia 3'],
        },
        {
          label: 'Fase 2 · Semanas 1–4',
          title: 'Adiciona AI e refina',
          bullets: ['Arranca o LLM container privado', 'Adiciona pesquisa baseada em pgvector', 'Abre o registo público de utilizadores'],
        },
        {
          label: 'Fase 3 · Meses 2–4',
          title: 'Passa para multi-tenant',
          bullets: [
            'O enforcement tenant sai com a roadmap de plataforma',
            'A chave tenant já viaja em cada pedido',
            'Faz o onboarding do teu primeiro cliente enterprise',
          ],
        },
        {
          label: 'Fase 4 · Meses 6+',
          title: 'Multi-region e além',
          bullets: ['Deploy multi-region com Terraform', 'Data residency por tenant', 'Mesmo codebase, nova config'],
        },
      ],
    },
    funding: {
      title: 'As contas do funding',
      itemHeader: 'Item',
      proprietaryTitle: 'Com um stack SaaS proprietário',
      primebrickTitle: 'Com a Primebrick',
      rows: [
        {
          label: 'Admin panel SaaS (10 utilizadores)',
          proprietary: { value: '$50–$650/mês' },
          primebrick: { value: '$0', valueNote: 'Licença MIT' },
        },
        {
          label: 'Auth',
          proprietary: { value: '$500/mês' },
          primebrick: { value: '$0 — integrada', valueNote: 'OIDC, passkeys, MFA' },
        },
        {
          label: 'API de AI — qualquer fornecedor OpenAI-compatible',
          labelNote: 'funcionalidades e processos para o utilizador final, com base no uso',
          proprietary: { value: '$2,000/mês' },
          primebrick: { value: '$0 — self-hosted', valueNote: 'LLM container privado' },
        },
        {
          label: 'Platform engineer (1 FTE)',
          proprietary: { value: '$100k–$200k/ano (US) · €50k–€100k (EU)' },
          primebrick: { value: '$0 — não é necessário' },
        },
        {
          label: 'Previsão de infraestrutura',
          labelNote: 'container engine · PostgreSQL · Redis · rede privada',
          proprietary: { value: '$100–$500/mês', valueNote: '(custo fixo — em qualquer caso)' },
          primebrick: { value: '$100–$500/mês', valueNote: '(o único custo fixo)' },
        },
        {
          label: 'Time to market',
          proprietary: { value: '8–12 semanas', valueNote: '(a nossa estimativa)' },
          primebrick: { value: '2–5 dias', valueNote: '(a nossa estimativa)' },
        },
      ],
      total: { label: 'Custo do primeiro ano', proprietaryValue: '~$132k–$244k', primebrickValue: '$1,200–$6,000/ano' },
      closingNote:
        'Com a Primebrick, o teu único custo é a infraestrutura — os servidores onde escolhes correr o produto. Sem licenças de software, sem custos por utilizador, sem platform engineer. São ~$132k–$244k de runway que passam das faturas SaaS para a contratação do teu primeiro product engineer.',
      sourcesTitle: 'Fontes e metodologia',
      sources: [
        {
          q: 'De onde vêm os valores de custo dos admin-panel SaaS?',
          a: `<p>Comparações neutrais de plataformas — <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.dbvis.com/thetable/top-internal-tool-builders-and-low-code-platforms-for-sql-apps-in-2025/">o levantamento de preços internal-tools &amp; low-code da DbVisualizer</a>, consultado em 2026-12:</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">O intervalo</strong> — o pricing por utilizador entre vendors vai de $5 a $65/utilizador/mês, por isso um deployment de 10 utilizadores fica normalmente em $50–$650/mês.</li><li><strong class="text-slate-200">A transferência oculta</strong> — o preço por utilizador incorpora a infraestrutura que, de outra forma, pagarias tu: o vendor gere essa infraestrutura por ti e transfere o custo para o utilizador.</li></ul>`,
        },
        {
          q: 'Quanto custa realmente um fornecedor externo de auth?',
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://guptadeepak.com/comprehensive-ciam-providers-directory-top-identity-authentication-solutions/">Diretório CIAM independente — 34 plataformas de identidade comparadas</a> (analista independente, verificado em setembro de 2026): os tiers de entrada publicados começam em $25–$250/mês, mas deployments B2B em produção com MFA, SSO e volumes reais de utilizadores chegam frequentemente a várias centenas de dólares por mês.`,
        },
        {
          q: 'Como é estimado o custo da API de AI?',
          a: `<p><a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://artificialanalysis.ai/models">Artificial Analysis — comparação independente de preços LLM</a> (783 modelos de todos os principais fornecedores, consultado em 2026-12):</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">A tarifa</strong> — as API de classe frontier custam aproximadamente $2–$20 por milhão de tokens de output.</li><li><strong class="text-slate-200">O pressuposto</strong> — o valor de $2,000/mês é um pressuposto de utilização em escala de startup, da ordem de 100M–1B tokens/mês de funcionalidades AI para o utilizador final — não um preço de tabela. Qualquer fornecedor OpenAI-compatible mede da mesma forma.</li></ul>`,
        },
        {
          q: 'De onde vêm os valores salariais de platform engineer?',
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/platform-engineer-salary-SRCH_KO0,17.htm">Glassdoor: salários de Platform Engineer, US</a> (remuneração total mediana: $178k) · <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/germany-platform-engineer-salary-SRCH_IL.0,7_IN96_KO8,25.htm">Alemanha</a> (mediana: €75k), consultados em 2026-12.`,
        },
        {
          q: 'O que está realmente dentro do custo de infraestrutura?',
          a: `<p>Preços de tabela, consultados em 2026-12 — estes são <strong>custos separados, ambos sempre necessários</strong>:</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">A máquina</strong> — executa o código da tua aplicação: classe $30–60/mês para um VPS ou container host capaz.</li><li><strong class="text-slate-200">A base de dados</strong> — um PostgreSQL managed production-ready nunca é barato: <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://aws.amazon.com/rds/postgresql/pricing/">AWS RDS PostgreSQL</a> começa em $47.45/mês por uma instância burstable 2 vCPU/4 GB antes do storage, e <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.digitalocean.com/pricing/managed-databases">DigitalOcean managed PostgreSQL</a> custa $15/mês por um nó dev de 1 GB, mas $60–122/mês quando precisas de 4–8 GB de RAM para workloads reais — a alta disponibilidade duplica-o.</li><li><strong class="text-slate-200">O self-hosting não o elimina</strong> — uma máquina com a CPU, a RAM e o disco de que o PostgreSQL realmente precisa fica na mesma classe de ~$50/mês, e é uma máquina separada da que executa o teu código: um único host pequeno que suporta tudo sofre throttling por contenção de memória.</li><li><strong class="text-slate-200">Os extras</strong> — Redis se a tua arquitetura o usa, mais storage, backups e largura de banda.</li></ul><p class="mt-3">O intervalo é um reality check para startups: o piso é o setup honesto mais leve — sem redundância, uma máquina para o código mais uma base de dados que realmente consegue trabalhar — enquanto o teto é um deployment de startup bem estruturado com margem de memória, backups e espaço para crescer, ainda longe da alta disponibilidade enterprise. Em qualquer caso — monólito interno (IIS + MSSQL), alojamento clássico + MariaDB ou serviços geridos cloud-native — esta camada é o custo fixo que nenhum produto pode remover.</p>`,
        },
      ],
    },
    capabilities: [
      'LLM container privado',
      'pgvector',
      'Agentic GUI',
      'Roadmap multi-tenant',
      'ConfigTable',
      'Licença MIT',
      'Self-hosted',
      'Multi-cloud',
      'Passkeys / MFA',
      'Docker / K8s',
      'Terraform',
      'OpenAPI',
    ],
    faqTitle: 'FAQ Empreendedor Visionário',
    faq: [
      {
        q: 'Posso mesmo construir um produto comercial sobre um framework com licença MIT?',
        a: 'Sim. A licença MIT permite explicitamente uso comercial, modificação e redistribuição. Podes construir um produto sobre a Primebrick, vendê-lo e ficar com 100% da receita. O código do teu produto é a tua propriedade intelectual. A Primebrick é a fundação, como React ou Express — não pagas royalties por a usares num produto comercial.',
      },
      {
        q: 'E se eu precisar de funcionalidades AI, mas não quiser enviar dados para a OpenAI?',
        a: 'É exatamente para isso que serve o LLM container privado. Executa um modelo na tua própria infraestrutura, por isso os teus dados nunca saem dos teus servidores. Tens funcionalidades AI — pesquisa semântica, resumos, chat — sem os problemas de privacidade, os custos de API ou a dependência do uptime e dos preços de uma API de terceiros.',
      },
      {
        q: 'Com que rapidez posso realmente passar da ideia a um backoffice a funcionar?',
        a: 'Dias, não semanas. A sequência honesta: clonas os repositórios, docker compose up para a base de dados, a identidade e os serviços, um script de setup, as migrações — horas na primeira vez, documentada e scriptada. Depois a aceleração: escreves a tua primeira entity, e a tabela, a API CRUD e as páginas de administração derivam sem que as escrevas — essa parte são minutos.',
      },
      {
        q: 'O que acontece quando preciso de escalar para vários tenants?',
        a: 'Hoje, a chave tenant já é resolvida a cada acesso e viaja em cada pedido interno para cada serviço — a camada de identidade foi desenhada para tenancy desde o início. O que ainda não existe é o enforcement na camada de dados: a filtragem automática que isola os registos de uma organização dos de outra. Isso é roadmap planejada, acompanhada num plano de arquitetura dedicado. Quando sair, o teu produto adota-o como atualização — e até lá, esta página não lhe chamará uma feature.',
      },
      {
        q: 'Preciso de contratar uma platform team para operar isto?',
        a: 'Não. A Primebrick foi desenhada para ser operada por product engineers, não por uma platform team dedicada. O ambiente de desenvolvimento Docker Compose, os templates Terraform para produção e as pipelines CI estão todos incluídos. Podes começar num único VPS e passar para Kubernetes quando precisares — e a mudança é uma alteração de config, não um re-platform.',
      },
    ],
    bottomCta: {
      title: 'Pronto para construir a tua vantagem competitiva?',
      body: 'Vamos falar sobre como a Primebrick pode impulsionar a tua visão desde o primeiro dia — e continuar a impulsioná-la enquanto escalas.',
    },
  },
  fr: {
    metaTitle: "PrimeBrick — Cas d'usage : Entrepreneur Visionnaire",
    metaDescription:
      "Primebrick pour les Entrepreneurs Visionnaires : transforme l'idée en infrastructure. Backoffice AI-native, readiness SaaS multi-tenant, licence MIT, contrôle total du stack.",
    personaBadge: 'Profil 05 / 06',
    heroTagline: "Transforme l'idée en infrastructure.",
    heroIntro:
      "Tu dois valider vite et scaler encore plus vite. Primebrick transforme ton backoffice de centre de coûts en avantage compétitif : AI privée, readiness SaaS multi-tenant et une architecture qui grandit avec ton ambition — sans frais de licence qui rongent ton runway.",
    trajectory: {
      comment: "// De l'idée à l'échelle — la trajectoire Primebrick",
      licenseNote: 'Coût de licence à chaque étape : $0 (MIT)',
      steps: [
        { when: 'Jour 1', what: 'Idée' },
        { when: 'Jour 3', what: 'MVP' },
        { when: 'Semaine 2', what: 'Fonctionnalités AI' },
        { when: 'Mois 2', what: 'Multi-tenant roadmap' },
        { when: 'Scale', what: 'Enterprise' },
      ],
    },
    changes: [
      {
        title: 'Lance un backoffice AI-native en quelques jours',
        icon: '<circle cx="12" cy="12" r="3"/><path d="M12 1v6m0 6v6m11-7h-6m-6 0H1"/>',
        body: "Un LLM container privé, la vector search et le développement agentique permettent à ton produit d'être AI-first dès le premier jour — sans envoyer les données de tes clients à des API tierces. Tes fonctionnalités AI sont un moat face à la concurrence, pas un risque de confidentialité.",
      },
      {
        title: 'Le stack est à toi, end to end',
        icon: '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5"/>',
        body: "Open source, self-hosted et multi-cloud. Ta propriété intellectuelle, tes données et tes décisions d'infrastructure restent sous ton contrôle. Aucun vendor ne peut changer les prix, déprécier une fonctionnalité ou te couper l'accès. Ton runway t'appartient.",
      },
      {
        title: 'Scale vers un SaaS multi-tenant',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: "La clé tenant est déjà résolue à chaque connexion et voyage dans chaque requête interne — la couche d'identité a été conçue pour la tenancy dès le début. L'isolation automatique dans la couche de données est une roadmap planifiée, pas une feature aujourd'hui — et le chemin est court précisément parce que le plumbing existe déjà.",
      },
      {
        title: 'Investis dans le produit, pas dans les licences',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: "Licence MIT : utilise, modifie, redistribue et embarque Primebrick dans des produits commerciaux sans royalties ni surprise de prix. Chaque dollar que tu lèves va dans le produit, pas dans des abonnements SaaS par utilisateur dont le coût grossit avec ton équipe.",
      },
      {
        title: "Valide avec de vrais utilisateurs, pas avec de l'infrastructure",
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: "Le backoffice est livré dès le premier jour. Auth, RBAC, CRUD, admin UI — tout tourne avant le déjeuner. Tu passes ta première semaine à parler avec des utilisateurs et à itérer sur le produit, pas à configurer Kubernetes ni à écrire des Dockerfiles.",
      },
      {
        title: "Ton AI est un moat, pas un risque",
        icon: '<path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/>',
        body: "Un LLM container privé et pgvector signifient que tes fonctionnalités AI tournent sur ton infrastructure, ancrées dans tes données, sans qu'aucune donnée ne quitte tes serveurs. Dans un monde où chaque concurrent appelle la même API OpenAI, une AI qui connaît vraiment les données de tes clients est un facteur de différenciation.",
      },
      {
        title: 'Fais ton pitch avec un produit qui fonctionne, pas avec des slides',
        icon: '<path d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4"/>',
        body: "Les investisseurs voient un produit qui tourne, pas un mockup Figma. Tu peux démontrer une auth réelle, des données réelles, des fonctionnalités AI réelles et des rapports de compliance réels — dès la première semaine. L'écart entre « j'ai une idée » et « je peux te montrer un produit qui fonctionne » passe de mois à jours.",
      },
      {
        title: 'Pivote sans re-platforming',
        icon: '<path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
        body: "Le même codebase va du MVP au niveau enterprise. Si ton produit pivote, tu gardes ton infrastructure. Si tu changes de marché cible, tu gardes ta compliance. Le framework absorbe les pivots.",
      },
    ],
    playbook: {
      title: 'Le playbook de lancement',
      phases: [
        {
          label: 'Phase 1 · Jours 1–3',
          title: "Démarre et livre le MVP",
          bullets: ['Démarre la plateforme — clone, compose, migrations', 'Ajoute ta première entity + CRUD', 'Livre aux utilisateurs bêta le jour 3'],
        },
        {
          label: 'Phase 2 · Semaines 1–4',
          title: "Ajoute l'AI et peaufine",
          bullets: ['Démarre le LLM container privé', 'Ajoute la recherche propulsée par pgvector', 'Ouvre les inscriptions publiques'],
        },
        {
          label: 'Phase 3 · Mois 2–4',
          title: 'Passe au multi-tenant',
          bullets: [
            "L'enforcement tenant sort avec la roadmap plateforme",
            'La clé tenant voyage déjà dans chaque requête',
            "Fais l'onboarding de ton premier client enterprise",
          ],
        },
        {
          label: 'Phase 4 · Mois 6+',
          title: 'Multi-region et au-delà',
          bullets: ['Deploy multi-region avec Terraform', 'Data residency par tenant', 'Même codebase, nouvelle config'],
        },
      ],
    },
    funding: {
      title: 'Les comptes du funding',
      itemHeader: 'Poste',
      proprietaryTitle: 'Avec un stack SaaS propriétaire',
      primebrickTitle: 'Avec Primebrick',
      rows: [
        {
          label: 'Admin panel SaaS (10 utilisateurs)',
          proprietary: { value: '$50–$650/mois' },
          primebrick: { value: '$0', valueNote: 'Licence MIT' },
        },
        {
          label: 'Auth',
          proprietary: { value: '$500/mois' },
          primebrick: { value: '$0 — intégrée', valueNote: 'OIDC, passkeys, MFA' },
        },
        {
          label: 'API AI — tout fournisseur OpenAI-compatible',
          labelNote: "fonctionnalités et processus pour l'utilisateur final, selon l'usage",
          proprietary: { value: '$2,000/mois' },
          primebrick: { value: '$0 — self-hosted', valueNote: 'LLM container privé' },
        },
        {
          label: 'Platform engineer (1 FTE)',
          proprietary: { value: '$100k–$200k/an (US) · €50k–€100k (EU)' },
          primebrick: { value: '$0 — non nécessaire' },
        },
        {
          label: "Prévision d'infrastructure",
          labelNote: 'container engine · PostgreSQL · Redis · réseau privé',
          proprietary: { value: '$100–$500/mois', valueNote: '(coût fixe — dans tous les cas)' },
          primebrick: { value: '$100–$500/mois', valueNote: '(le seul coût fixe)' },
        },
        {
          label: 'Time to market',
          proprietary: { value: '8–12 semaines', valueNote: '(notre estimation)' },
          primebrick: { value: '2–5 jours', valueNote: '(notre estimation)' },
        },
      ],
      total: { label: 'Coût de la première année', proprietaryValue: '~$132k–$244k', primebrickValue: '$1,200–$6,000/an' },
      closingNote:
        "Avec Primebrick, ton seul coût est l'infrastructure — les serveurs sur lesquels tu choisis de faire tourner ton produit. Aucune licence logicielle, aucun coût par utilisateur, aucun platform engineer. C'est ~$132k–$244k de runway redirigé des factures SaaS vers l'embauche de ton premier product engineer.",
      sourcesTitle: 'Sources et méthodologie',
      sources: [
        {
          q: "D'où viennent les chiffres de coût des admin-panel SaaS ?",
          a: `<p>Comparaisons neutres de plateformes — <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.dbvis.com/thetable/top-internal-tool-builders-and-low-code-platforms-for-sql-apps-in-2025/">le panorama des prix internal-tools &amp; low-code de DbVisualizer</a>, consulté en 2026-12 :</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">La fourchette</strong> — le pricing par utilisateur varie selon les vendors de $5 à $65/utilisateur/mois, donc un deployment de 10 utilisateurs atterrit généralement à $50–$650/mois.</li><li><strong class="text-slate-200">Le report caché</strong> — le prix par utilisateur inclut l'infrastructure que tu paierais sinon toi-même : le vendor l'exploite pour toi et répercute le coût dans le prix de l'utilisateur.</li></ul>`,
        },
        {
          q: "Combien coûte vraiment un fournisseur d'auth externe ?",
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://guptadeepak.com/comprehensive-ciam-providers-directory-top-identity-authentication-solutions/">Annuaire CIAM indépendant — 34 plateformes d'identité comparées</a> (analyste indépendant, vérifié en septembre 2026) : les tiers d'entrée publiés commencent à $25–$250/mois, mais les deployments B2B en production avec MFA, SSO et des volumes réels d'utilisateurs atteignent couramment plusieurs centaines de dollars par mois.`,
        },
        {
          q: "Comment le coût de l'API AI est-il estimé ?",
          a: `<p><a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://artificialanalysis.ai/models">Artificial Analysis — comparaison indépendante des prix LLM</a> (783 modèles chez tous les grands fournisseurs, consulté en 2026-12) :</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">Le taux</strong> — les API de classe frontier coûtent environ $2–$20 par million de tokens en sortie.</li><li><strong class="text-slate-200">L'hypothèse</strong> — le chiffre de $2,000/mois est une hypothèse d'usage à l'échelle d'une startup, de l'ordre de 100M–1B tokens/mois de fonctionnalités AI pour l'utilisateur final — pas un prix catalogue. Tout fournisseur OpenAI-compatible mesure de la même façon.</li></ul>`,
        },
        {
          q: "D'où viennent les chiffres de salaire de platform engineer ?",
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/platform-engineer-salary-SRCH_KO0,17.htm">Glassdoor : salaires de Platform Engineer, US</a> (rémunération totale médiane: $178k) · <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/germany-platform-engineer-salary-SRCH_IL.0,7_IN96_KO8,25.htm">Allemagne</a> (médiane: €75k), consultés en 2026-12.`,
        },
        {
          q: "Que contient vraiment le coût d'infrastructure ?",
          a: `<p>Prix catalogue, consultés en 2026-12 — ce sont <strong>des coûts séparés, tous deux toujours nécessaires</strong> :</p><ul class="mt-2 list-disc space-y-1.5 pl-5"><li><strong class="text-slate-200">La machine</strong> — exécute le code de ton application : classe $30–60/mois pour un VPS ou un container host capable.</li><li><strong class="text-slate-200">La base de données</strong> — un PostgreSQL managed production-ready n'est jamais bon marché : <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://aws.amazon.com/rds/postgresql/pricing/">AWS RDS PostgreSQL</a> commence à $47.45/mois pour une instance burstable 2 vCPU/4 GB hors stockage, et <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.digitalocean.com/pricing/managed-databases">DigitalOcean managed PostgreSQL</a> coûte $15/mois pour un nœud dev de 1 GB, mais $60–122/mois dès qu'il faut 4–8 GB de RAM pour de vrais workloads — la haute disponibilité double la facture.</li><li><strong class="text-slate-200">Le self-hosting ne l'efface pas</strong> — une machine avec le CPU, la RAM et le disque dont PostgreSQL a réellement besoin se situe dans la même classe de ~$50/mois, et c'est une machine séparée de celle qui exécute ton code : un seul petit host qui héberge tout subit du throttling à cause de la contention mémoire.</li><li><strong class="text-slate-200">Les extras</strong> — Redis si ton architecture l'utilise, plus le stockage, les backups et la bande passante.</li></ul><p class="mt-3">La fourchette est un reality check de startup : le plancher est le setup honnête le plus lean — pas de redondance, une machine pour le code plus une base de données qui peut vraiment travailler — tandis que le plafond est un deployment de startup bien structuré avec de la marge mémoire, des backups et de la place pour grandir, encore loin de la haute disponibilité enterprise. Dans tous les cas — monolithe interne (IIS + MSSQL), hébergement classique + MariaDB ou services managés cloud-native — cette couche est le coût fixe qu'aucun produit ne peut supprimer.</p>`,
        },
      ],
    },
    capabilities: [
      'LLM container privé',
      'pgvector',
      'Agentic GUI',
      'Roadmap multi-tenant',
      'ConfigTable',
      'Licence MIT',
      'Self-hosted',
      'Multi-cloud',
      'Passkeys / MFA',
      'Docker / K8s',
      'Terraform',
      'OpenAPI',
    ],
    faqTitle: 'FAQ Entrepreneur Visionnaire',
    faq: [
      {
        q: 'Est-ce que je peux vraiment construire un produit commercial sur un framework sous licence MIT ?',
        a: "Oui. La licence MIT autorise explicitement l'usage commercial, la modification et la redistribution. Tu peux construire un produit sur Primebrick, le vendre et garder 100% des revenus. Le code de ton produit est ta propriété intellectuelle. Primebrick est la fondation, comme React ou Express — tu ne paies pas de royalties pour l'utiliser dans un produit commercial.",
      },
      {
        q: "Et si j'ai besoin de fonctionnalités AI mais que je ne veux pas envoyer de données à OpenAI ?",
        a: "C'est exactement à cela que sert le LLM container privé. Il exécute un modèle sur ta propre infrastructure, donc tes données ne quittent jamais tes serveurs. Tu as des fonctionnalités AI — recherche sémantique, résumés, chat — sans les problèmes de confidentialité, les coûts d'API ou la dépendance à l'uptime et aux prix d'une API tierce.",
      },
      {
        q: "À quelle vitesse puis-je vraiment passer de l'idée à un backoffice qui fonctionne ?",
        a: "En jours, pas en semaines. La séquence honnête : tu clones les dépôts, docker compose up pour la base de données, l'identité et les services, un script de setup, les migrations — des heures la première fois, documentée et scriptée. Puis l'accélération : tu écris ta première entity, et la table, l'API CRUD et les pages d'administration en dérivent sans que tu les écrives — cette partie-là se compte en minutes.",
      },
      {
        q: 'Que se passe-t-il quand je dois scaler vers plusieurs tenants ?',
        a: "Aujourd'hui, la clé tenant est déjà résolue à chaque connexion et voyage dans chaque requête interne vers chaque service — la couche d'identité a été conçue pour la tenancy dès le début. Ce qui n'existe pas encore, c'est l'enforcement dans la couche de données : le filtrage automatique qui isole les enregistrements d'une organisation de ceux d'une autre. C'est une roadmap planifiée, suivie dans un plan d'architecture dédié. Quand elle sort, ton produit l'adopte comme une mise à jour — et d'ici là, cette page ne l'appellera pas une feature.",
      },
      {
        q: 'Est-ce que je dois embaucher une platform team pour faire tourner tout ça ?',
        a: "Non. Primebrick est conçu pour être opéré par des product engineers, pas par une platform team dédiée. L'environnement de développement Docker Compose, les templates Terraform pour la production et les pipelines CI sont inclus. Tu peux commencer sur un seul VPS et passer à Kubernetes quand tu en as besoin — et ce passage est un changement de config, pas un re-platform.",
      },
    ],
    bottomCta: {
      title: 'Prêt à construire ton avantage compétitif ?',
      body: 'Parlons de la façon dont Primebrick peut propulser ta vision dès le premier jour — et continuer à la propulser pendant que tu scales.',
    },
  },
};
