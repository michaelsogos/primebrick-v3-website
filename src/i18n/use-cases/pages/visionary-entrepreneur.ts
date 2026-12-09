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
    proprietaryTitle: string;
    primebrickTitle: string;
    proprietaryRows: Array<{ label: string; labelNote?: string; value: string; valueNote?: string }>;
    primebrickRows: Array<{ label: string; labelNote?: string; value: string; valueNote?: string }>;
    proprietaryTotal: { label: string; value: string };
    primebrickTotal: { label: string; value: string };
    closingNote: string;
    sourcesTitle: string;
    sources: Array<{ q: string; a: string }>;
  };
  capabilities: string[];
  quote: { text: string; attribution: string };
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  bottomCta: { title: string; body: string };
}

export const visionaryEntrepreneurCopy: LangCopy<VisionaryEntrepreneurPageCopy> = {
  en: {
    metaTitle: 'PrimeBrick — Use Cases: Visionary Entrepreneur',
    metaDescription:
      'Primebrick for Visionary Entrepreneurs: turn the idea into infrastructure. AI-native backoffice, multi-tenant SaaS, MIT license, own the stack.',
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
        { when: 'Month 2', what: 'Multi-tenant SaaS' },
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
        body: 'Built-in logical and physical tenant isolation, plus a ConfigTable that renders settings automatically for every organization. Go from single-tenant MVP to multi-tenant SaaS without rewriting your data layer.',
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
        body: "A private LLM container and pgvector mean your AI features run on your infrastructure, trained on your data, with no data leaving your servers. In a world where every competitor is calling the same OpenAI API, your AI that actually knows your customers' data is a differentiator.",
      },
      {
        title: 'Pitch with a working product, not a slide deck',
        icon: '<path d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4"/>',
        body: 'Investors see a running product, not a Figma mockup. You can demo real auth, real data, real AI features, real compliance reports — in week one. The gap between "I have an idea" and "I can show you a working product" collapses from months to days.',
      },
      {
        title: 'Pivot without re-platforming',
        icon: '<path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
        body: 'The same codebase runs from MVP to enterprise. If you pivot your product, you keep your infrastructure. If you change your target market, you keep your compliance. If you go from self-hosted to SaaS, you flip a config. The framework absorbs the pivots.',
      },
    ],
    playbook: {
      title: 'The launch playbook',
      phases: [
        {
          label: 'Phase 1 · Days 1–3',
          title: 'Scaffold and ship MVP',
          bullets: ['Scaffold the app', 'Add your first entity + CRUD', 'Ship to beta users on day 3'],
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
            'Enable logical tenant isolation',
            'Add ConfigTable per-tenant settings',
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
      proprietaryTitle: 'With a proprietary SaaS stack',
      primebrickTitle: 'With Primebrick',
      proprietaryRows: [
        { label: 'Admin panel SaaS (10 seats)', value: '$50–$650/mo' },
        { label: 'Auth provider', value: '$500/mo' },
        {
          label: 'AI API — any OpenAI-compatible provider',
          labelNote: 'end-user features & processes, usage-based',
          value: '$2,000/mo',
        },
        { label: 'Platform engineer (1 FTE)', value: '$100k–$200k/yr (US) · €50k–€100k (EU)' },
        {
          label: 'Infrastructure forecast',
          labelNote: 'container engine · PostgreSQL · Redis · private networking',
          value: '$100–$500/mo',
          valueNote: '(fixed cost — either way)',
        },
        { label: 'Time to market', value: '8–12 weeks', valueNote: '(our estimate)' },
      ],
      primebrickRows: [
        { label: 'License fee', value: '$0' },
        { label: 'Auth (OIDC, passkeys, MFA)', value: '$0 — built in' },
        { label: 'AI (private LLM container)', value: '$0 — self-hosted' },
        { label: 'Platform engineer', value: '$0 — not needed' },
        {
          label: 'Infrastructure forecast',
          labelNote: 'container engine · PostgreSQL · Redis · private networking',
          value: '$100–$500/mo',
          valueNote: '(the only fixed cost)',
        },
        { label: 'Time to market', value: '2–5 days' },
      ],
      proprietaryTotal: { label: 'Year-1 cost', value: '~$132k–$244k' },
      primebrickTotal: { label: 'Year-1 cost', value: '$1,200–$6,000/yr' },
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
      'Multi-tenant isolation',
      'ConfigTable',
      'MIT License',
      'Self-hostable',
      'Multi-cloud',
      'Passkeys / MFA',
      'Docker / K8s',
      'Terraform',
      'OpenAPI',
    ],
    quote: {
      text: 'We launched our MVP in three days. The AI features were running by week two. When we raised our seed round, investors saw a working product with real auth, real AI, and real compliance — not a slide deck. Primebrick bought us six months of runway we would have spent building infrastructure.',
      attribution: '— Founder, AI-native SaaS startup',
    },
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
        a: 'Days, not weeks. The scaffold command gives you a running backoffice with auth, RBAC, CRUD and an admin UI in minutes. Add your first entity, generate the CRUD, and you have a working product. The timeline in the trajectory diagram is what teams actually experience, not a marketing best-case scenario.',
      },
      {
        q: 'What happens when I need to scale to multiple tenants?',
        a: "You enable tenant isolation in the framework config. The data layer already supports tenant context — you don't rewrite your entities or your services. The ConfigTable component renders per-tenant settings automatically. Going from single-tenant to multi-tenant is a configuration change and a deployment, not a rewrite.",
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
      "Primebrick per l'Imprenditore Visionario: trasforma l'idea in infrastruttura. Backoffice AI-native, SaaS multi-tenant, licenza MIT, il tuo stack è tuo.",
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
        { when: 'Mese 2', what: 'Multi-tenant SaaS' },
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
        body: "Isolamento logico e fisico dei tenant integrato, più una ConfigTable che renderizza automaticamente le impostazioni per ogni organizzazione. Passa da MVP single-tenant a SaaS multi-tenant senza riscrivere il data layer.",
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
        body: "Un LLM container privato e pgvector: le tue funzionalità AI girano sulla tua infrastruttura, addestrate sui tuoi dati, senza che nulla esca dai tuoi server. In un mondo in cui ogni concorrente chiama la stessa API di OpenAI, un'AI che conosce davvero i dati dei tuoi clienti è ciò che ti differenzia.",
      },
      {
        title: 'Fai pitch con un prodotto funzionante, non con slide',
        icon: '<path d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4"/>',
        body: 'Gli investitori vedono un prodotto che gira, non un mockup Figma. Puoi mostrare auth reale, dati reali, funzionalità AI reali, report di compliance reali — già nella prima settimana. Il divario tra "ho un\'idea" e "posso mostrarti un prodotto funzionante" crolla da mesi a giorni.',
      },
      {
        title: 'Pivot senza riscrivere la piattaforma',
        icon: '<path d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>',
        body: "Lo stesso codebase va dal MVP all'enterprise. Se pivoti il prodotto, mantieni l'infrastruttura. Se cambi mercato di riferimento, mantieni la compliance. Se passi da self-hosted a SaaS, ti basta cambiare una config. Il framework assorbe i pivot.",
      },
    ],
    playbook: {
      title: 'Il playbook di lancio',
      phases: [
        {
          label: 'Fase 1 · Giorni 1–3',
          title: "Genera e rilascia l'MVP",
          bullets: ["Genera l'applicazione", 'Aggiungi la prima entity + CRUD', 'Rilascia agli utenti beta al giorno 3'],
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
            "Abilita l'isolamento logico dei tenant",
            'Aggiungi le impostazioni per-tenant con ConfigTable',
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
      proprietaryTitle: 'Con uno stack SaaS proprietario',
      primebrickTitle: 'Con Primebrick',
      proprietaryRows: [
        { label: 'Admin panel SaaS (10 utenti)', value: '$50–$650/mese' },
        { label: 'Provider di auth', value: '$500/mese' },
        {
          label: 'API AI — qualsiasi provider OpenAI-compatible',
          labelNote: "funzionalità e processi per l'utente finale, a consumo",
          value: '$2,000/mese',
        },
        { label: 'Platform engineer (1 FTE)', value: '$100k–$200k/anno (US) · €50k–€100k (EU)' },
        {
          label: 'Previsione infrastruttura',
          labelNote: 'container engine · PostgreSQL · Redis · rete privata',
          value: '$100–$500/mese',
          valueNote: '(costo fisso — in ogni caso)',
        },
        { label: 'Time to market', value: '8–12 settimane', valueNote: '(nostra stima)' },
      ],
      primebrickRows: [
        { label: 'Costo di licenza', value: '$0' },
        { label: 'Auth (OIDC, passkeys, MFA)', value: '$0 — integrata' },
        { label: 'AI (LLM container privato)', value: '$0 — self-hosted' },
        { label: 'Platform engineer', value: '$0 — non necessario' },
        {
          label: 'Previsione infrastruttura',
          labelNote: 'container engine · PostgreSQL · Redis · rete privata',
          value: '$100–$500/mese',
          valueNote: "(l'unico costo fisso)",
        },
        { label: 'Time to market', value: '2–5 giorni' },
      ],
      proprietaryTotal: { label: 'Costo del primo anno', value: '~$132k–$244k' },
      primebrickTotal: { label: 'Costo del primo anno', value: '$1,200–$6,000/anno' },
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
      'Isolamento multi-tenant',
      'ConfigTable',
      'Licenza MIT',
      'Self-hosted',
      'Multi-cloud',
      'Passkeys / MFA',
      'Docker / K8s',
      'Terraform',
      'OpenAPI',
    ],
    quote: {
      text: "Abbiamo lanciato il nostro MVP in tre giorni. Le funzionalità AI erano in esecuzione entro la seconda settimana. Quando abbiamo raccolto il seed round, gli investitori hanno visto un prodotto funzionante con auth reale, AI reale e compliance reale — non un mazzo di slide. Primebrick ci ha comprato sei mesi di runway che avremmo speso a costruire infrastruttura.",
      attribution: '— Founder, startup SaaS AI-native',
    },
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
        a: "Giorni, non settimane. Il comando di scaffold ti dà un backoffice in esecuzione con auth, RBAC, CRUD e admin UI in minuti. Aggiungi la tua prima entity, genera il CRUD e hai un prodotto funzionante. La timeline nel diagramma di traiettoria è ciò che i team sperimentano davvero, non uno scenario best-case da marketing.",
      },
      {
        q: 'Cosa succede quando devo scalare a più tenant?',
        a: "Abiliti l'isolamento dei tenant nella config del framework. Il data layer supporta già il contesto tenant — non riscrivi le tue entity né i tuoi servizi. Il componente ConfigTable renderizza automaticamente le impostazioni per-tenant. Passare da single-tenant a multi-tenant è un cambio di configurazione e un deploy, non una riscrittura.",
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
};
