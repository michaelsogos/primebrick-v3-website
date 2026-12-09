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
};
