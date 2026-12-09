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
          a: `Neutral platform comparisons — <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.dbvis.com/thetable/top-internal-tool-builders-and-low-code-platforms-for-sql-apps-in-2025/">DbVisualizer's internal-tools &amp; low-code pricing roundup</a>, accessed 2026-12: per-seat pricing across vendors runs $5–$65/user/mo, so a 10-seat deployment typically lands at $50–$650/mo. Mind the hidden rebase: per-seat pricing embeds the infrastructure you would otherwise pay yourself — the vendor runs it for you and folds the cost into the seat.`,
        },
        {
          q: 'What does an external auth provider really cost?',
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://guptadeepak.com/comprehensive-ciam-providers-directory-top-identity-authentication-solutions/">Independent CIAM directory — 34 identity platforms compared</a> (independent analyst, verified Sept 2026): published entry tiers start at $25–$250/mo, but production B2B deployments with MFA, SSO and real user volumes commonly reach mid-hundreds per month.`,
        },
        {
          q: 'How is the AI API cost estimated?',
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://artificialanalysis.ai/models">Artificial Analysis — independent LLM pricing comparison</a> (783 models across all major providers, accessed 2026-12): frontier-class APIs run roughly $2–$20 per million output tokens, so the $2,000/mo figure is a startup-scale usage assumption — on the order of 100M–1B tokens/month of AI-powered end-user features — not a list price. Any OpenAI-compatible provider meters the same way.`,
        },
        {
          q: 'Where do the platform-engineer salary figures come from?',
          a: `<a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/platform-engineer-salary-SRCH_KO0,17.htm">Glassdoor: Platform Engineer salaries, US</a> (median total pay $178k) · <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.glassdoor.com/Salaries/germany-platform-engineer-salary-SRCH_IL.0,7_IN96_KO8,25.htm">Germany</a> (median €75k), accessed 2026-12.`,
        },
        {
          q: 'What is actually inside the infrastructure cost?',
          a: `List prices, accessed 2026-12 — these are <strong>separate costs, both always necessary</strong>: the machine that runs your application code ($30–60/mo class for a capable VPS or container host) plus the database. Production-capable managed PostgreSQL is never cheap: <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://aws.amazon.com/rds/postgresql/pricing/">AWS RDS PostgreSQL</a> starts at $47.45/mo for a burstable 2 vCPU/4 GB instance before storage, and <a class="underline decoration-slate-600 underline-offset-2 hover:text-slate-300" target="_blank" rel="noopener" href="https://www.digitalocean.com/pricing/managed-databases">DigitalOcean managed PostgreSQL</a> runs $15/mo for a 1 GB dev-grade node but $60–122/mo once you need 4–8 GB of RAM for real workloads — high availability doubles it. Self-hosting PostgreSQL does not erase this: a machine with the CPU, RAM and disk PostgreSQL actually needs lands in the same ~$50/mo class, and it is a separate machine from the one running your code — a single small host carrying everything throttles on memory contention. Add Redis if your architecture uses it, plus storage, backups and bandwidth. The range is a startup reality check: the floor is the leanest honest setup — no redundancy, one machine for the code plus a database that can actually work — while the ceiling is a well-structured startup deployment with memory headroom, backups and room to grow, still far from enterprise high-availability. Either way — in-house monolith (IIS + MSSQL), classic hosting + MariaDB, or cloud-native managed services — this layer is the fixed cost no product can remove.`,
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
};
