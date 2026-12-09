import type { LangCopy } from '../types';

export interface CtoPageCopy {
  metaTitle: string;
  metaDescription: string;
  personaBadge: string;
  heroTagline: string;
  heroIntro: string;
  executive: {
    comment: string;
    metrics: Array<{ label: string; value: string; note: string }>;
  };
  changes: Array<{ title: string; body: string; icon: string }>;
  roi: {
    title: string;
    headers: { item: string; before: string; primebrick: string };
    rows: Array<{ item: string; before: string; primebrick: string }>;
  };
  riskMatrix: {
    title: string;
    cards: Array<{ title: string; before: string; primebrick: string }>;
  };
  auditorFlow: {
    title: string;
    steps: Array<{ label: string; title: string; body: string; icon: string }>;
  };
  capabilities: string[];
  quote: { text: string; attribution: string };
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  bottomCta: { title: string; body: string };
}

export const ctoCopy: LangCopy<CtoPageCopy> = {
  en: {
    metaTitle: 'PrimeBrick — Use Cases: CTO',
    metaDescription:
      'Primebrick for CTOs: speed without lock-in. MIT-licensed, auditable, deployable anywhere. Ship faster, pass audits, scale from MVP to enterprise.',
    personaBadge: 'Persona 04 / 06',
    heroTagline: 'Speed without lock-in.',
    heroIntro:
      'You own speed, cost, and risk. Primebrick is MIT-licensed, inspectable, deployable anywhere, and ships with the security and compliance features your auditors will ask for — without a platform team to build and maintain them. You get the velocity of a startup with the posture of an enterprise.',
    executive: {
      comment: '// Executive overview',
      metrics: [
        { label: 'Time to first deploy', value: '2 days', note: 'vs. industry avg 6 weeks' },
        { label: 'License cost', value: '$0', note: 'MIT, no royalties' },
        { label: 'Compliance coverage', value: 'ISO + NIS2', note: 'auto-scanned' },
        { label: 'Vendor lock-in', value: 'Zero', note: 'self-hostable' },
      ],
    },
    changes: [
      {
        title: 'Ship faster without a platform team',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Auth, RBAC, multi-tenancy, observability and compliance scanning are already built. Your product team ships features from day one, not infrastructure. No need to hire a dedicated platform team before you can ship product.',
      },
      {
        title: 'De-risk vendor choices',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: 'MIT-licensed open source. Public code, documented decisions, and no per-seat or per-request fees. You can audit, modify, and host it yourself. If the project disappears tomorrow, you still have the code and the right to use it.',
      },
      {
        title: 'Pass audits with generated reports',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Security, accessibility and compliance posture reports are generated from real scan data, not self-assessment spreadsheets. Hand the PDF to your auditor and point to the file:line evidence. ISO 27001, NIS2, OWASP and VPAT accessibility reports all update on every build.',
      },
      {
        title: 'Scale from MVP to enterprise',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Start with a single container on a laptop. Move to multi-instance, multi-region, or on-prem without changing application code. The same codebase runs at every stage of your company\'s growth. You never face a "we outgrew our framework" rewrite.',
      },
      {
        title: 'Own your data, own your IP',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Self-host on your own infrastructure. No vendor has access to your data, your logs, or your customer information. Your IP stays yours — the MIT license explicitly allows commercial use, modification, and redistribution.',
      },
      {
        title: 'Hire for potential, not for internal framework knowledge',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'Onboarding in hours, not weeks, means you can hire for business knowledge and engineering judgment, not for "has memorized our internal framework." You expand the talent pool instead of narrowing it.',
      },
      {
        title: 'Budget predictability',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'No per-seat, no per-request, no surprise pricing. The MIT license means your cost is the infrastructure you choose to run it on, and that\'s it. As you scale from 10 users to 10,000, your license cost stays at zero.',
      },
      {
        title: 'Open source means the community fixes things',
        icon: '<path d="M17 8l4 4m0 0l-4 4m4-4H3"/>',
        body: 'Public code, public issues, public ADRs. Security vulnerabilities are found and fixed in the open, not hidden behind a vendor\'s support ticket SLA. You benefit from every team that uses Primebrick before you.',
      },
    ],
    roi: {
      title: 'ROI breakdown',
      headers: { item: 'Item', before: 'Before (DIY or proprietary)', primebrick: 'With Primebrick' },
      rows: [
        {
          item: 'Platform team (2 FTE)',
          before: `$200k–$400k / year (US)<br>€100k–€200k / year (EU)`,
          primebrick: '$0 — not needed',
        },
        {
          item: 'License fees',
          before: `$10–$100 / user / month<br>(10–100 users = $1k–$10k / mo)`,
          primebrick: '$0 — MIT license',
        },
        { item: 'Auth + RBAC build', before: '2–4 sprints', primebrick: '0 — ships with framework' },
        { item: 'Compliance prep', before: '4–8 weeks consultant', primebrick: '0 — auto-generated' },
        { item: 'Time to market', before: '8–16 weeks', primebrick: '2–5 days' },
        {
          item: 'Year-1 savings',
          before: '~$212k–$520k + 3 months delay',
          primebrick: '~$212k–$520k saved, ship in days',
        },
      ],
    },
    riskMatrix: {
      title: 'Risk matrix',
      cards: [
        {
          title: 'Vendor lock-in risk',
          before: 'Before: Proprietary SaaS can raise prices, deprecate features, or shut down.',
          primebrick: 'With Primebrick: MIT license, you own the code, self-hostable. Zero lock-in.',
        },
        {
          title: 'Compliance risk',
          before: 'Before: Self-assessment spreadsheets, consultant rounds, audit surprises.',
          primebrick: 'With Primebrick: Auto-scanned ISO 27001, NIS2, OWASP with file:line evidence.',
        },
        {
          title: 'Scaling risk',
          before: 'Before: Rewrite when you outgrow the framework or the vendor\'s plan.',
          primebrick: 'With Primebrick: Same code from laptop to K8s to multi-region. Config change, not rewrite.',
        },
        {
          title: 'Talent risk',
          before: 'Before: Hiring people who know your internal framework narrows the pool.',
          primebrick: 'With Primebrick: Documented conventions, onboarding in hours, wider talent pool.',
        },
        {
          title: 'Data sovereignty risk',
          before: 'Before: Vendor stores your data in their region, you can\'t control it.',
          primebrick: 'With Primebrick: Self-host, pin data to your region, no vendor access.',
        },
        {
          title: 'Roadmap risk',
          before: 'Before: Your roadmap depends on a vendor\'s roadmap and their priorities.',
          primebrick: 'With Primebrick: You own the roadmap. The framework is a foundation, not a dependency.',
        },
      ],
    },
    auditorFlow: {
      title: 'From code to auditor',
      steps: [
        {
          label: 'Step 1',
          title: 'Build',
          body: 'Developer commits code. CI runs lint, types, tests, and the compliance scanner.',
          icon: '<path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/>',
        },
        {
          label: 'Step 2',
          title: 'Scan',
          body: 'Scanner maps ISO 27001, NIS2, OWASP controls to file:line evidence in the source.',
          icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        },
        {
          label: 'Step 3',
          title: 'Report',
          body: 'PDF generated with control text, evidence, status, and scan timestamp. Reproducible.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
        {
          label: 'Step 4',
          title: 'Audit',
          body: 'Forward the PDF. Auditor verifies evidence at file:line. No spreadsheet round-trip.',
          icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        },
      ],
    },
    capabilities: [
      'MIT License',
      'Multi-tenancy',
      'Compliance scanner',
      'VPAT accessibility',
      'Passkeys / MFA',
      'Self-hostable',
      'Multi-cloud deploy',
      'OpenTelemetry',
      'ADRs',
      'Terraform templates',
      'Docker / K8s',
      'pgvector',
    ],
    quote: {
      text: 'We stopped budgeting for a platform team and started budgeting for product. The compliance reports alone saved us a quarter of consultant time. The MIT license means I never have to have the "what if they raise prices" conversation with my board.',
      attribution: '— CTO, Series B SaaS',
    },
    faqTitle: 'CTO FAQ',
    faq: [
      {
        q: 'How does the MIT license affect our IP?',
        a: 'The MIT license applies to the Primebrick framework itself, not to the code you write on top of it. Your product code, your entities, your business logic — that\'s your IP, under whatever license you choose. The MIT license just says you can use, modify, and distribute Primebrick freely, including in commercial products.',
      },
      {
        q: 'What if Primebrick the project disappears?',
        a: 'You still have the code. The MIT license is irrevocable — once it\'s published under MIT, it stays MIT. If the maintainers stop working on it, you can fork it, maintain it yourself, or hire someone to maintain it. The code it generated for your app still runs.',
      },
      {
        q: 'How do you handle accessibility compliance?',
        a: 'Primebrick ships with a VPAT and the admin UI is built to WCAG 2.1 AA. The compliance scanner checks for common accessibility issues in the generated components. You get the VPAT as a PDF, ready to hand to procurement or legal.',
      },
      {
        q: 'Can we get a support contract, or is it community-only?',
        a: 'The framework is community-supported via GitHub issues. Commercial support, training, and implementation help are available — contact us for details. The code itself is fully open and inspectable, so your team can debug and fix issues independently.',
      },
      {
        q: 'How does this compare to buying a proprietary admin panel SaaS?',
        a: 'Proprietary admin SaaS is faster to start but slower to customize, and it comes with per-seat pricing ($10–$100 / month / user), data residency concerns, and vendor lock-in. At 100 users that\'s $12k–$120k / year in license fees alone. Primebrick takes a day to set up instead of an hour, but after that day you own the code, you host it where you want, you pay $0 in license fees, and you can customize anything.',
      },
    ],
    bottomCta: {
      title: 'Ready to de-risk your roadmap?',
      body: 'Let\'s talk about how Primebrick fits your timeline, your budget, and your audit calendar.',
    },
  },
};
