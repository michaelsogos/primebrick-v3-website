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
};
