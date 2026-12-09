import type { LangCopy } from '../types';

export interface SolutionArchitectPageCopy {
  metaTitle: string;
  metaDescription: string;
  personaBadge: string;
  heroTagline: string;
  heroIntro: string;
  architecture: {
    comment: string;
    layers: Array<{ title: string; body: string }>;
  };
  changes: Array<{ title: string; body: string; icon: string }>;
  deploymentMatrix: {
    title: string;
    headers: { target: string; when: string; config: string; codeChanges: string };
    rows: Array<{ target: string; when: string; config: string; codeChanges: string }>;
  };
  compliance: {
    title: string;
    comment: string;
    bodyHtml: string;
  };
  capabilities: string[];
  quote: { text: string; attribution: string };
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  bottomCta: { title: string; body: string };
}

export const solutionArchitectCopy: LangCopy<SolutionArchitectPageCopy> = {
  en: {
    metaTitle: 'PrimeBrick — Use Cases: Solution Architect',
    metaDescription:
      'Primebrick for Solution Architects: layered modular architecture, multi-cloud deployment, compliance from code to auditor.',
    personaBadge: 'Persona 03 / 06',
    heroTagline: 'Architecture that survives.',
    heroIntro:
      'You design systems that last. Primebrick gives you a layered, modular architecture with clear boundaries, multi-cloud deployment, and compliance built into the build pipeline. No rewrites when you scale, no re-platforming when you change clouds, no audit panic when the regulator calls.',
    architecture: {
      comment: '// Architecture overview — 5 layers',
      layers: [
        {
          title: 'Presentation Layer',
          body: 'SvelteKit + Shadcn-Svelte admin UI, generated from entities. Type-safe with Zod, accessible, responsive.',
        },
        {
          title: 'API Layer',
          body: 'REST + OpenAPI, auto-generated from schema. RBAC enforced on every route.',
        },
        {
          title: 'Domain Layer',
          body: 'Entities, services, business logic. Decorators for audit, caching, RBAC.',
        },
        {
          title: 'Data Layer',
          body: 'PostgreSQL + pgvector. DAL abstraction, migrations, multi-tenancy.',
        },
        {
          title: 'Infrastructure Layer',
          body: 'Docker, K8s on AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run, Alibaba Cloud ACK. OpenTelemetry, health checks, compliance scanner.',
        },
      ],
    },
    changes: [
      {
        title: 'Layered architecture with clear boundaries',
        icon: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
        body: 'Presentation, API, Domain, Data, Infrastructure — each layer has a clear contract. Dependencies point inward. You can swap any layer without rewriting the others. The architecture is documented, enforced by the framework, and visible in the code structure.',
      },
      {
        title: 'Multi-cloud, multi-region, no rewrites',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Deploy to Docker, Kubernetes, AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run, or Alibaba Cloud ACK. The same codebase runs on a laptop, a single VPS, or a multi-region Kubernetes cluster. Move clouds without rewriting application code — change the deployment config, not the architecture.',
      },
      {
        title: 'Compliance from code to auditor',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: 'ISO 27001, NIS2, OWASP mappings are generated from scan data on every build. The reports include file:line evidence — not self-assessment. Hand the PDF to the auditor, point to the source. Reproducible, verifiable, always current.',
      },
      {
        title: 'Multi-tenancy without re-platforming',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'Logical and physical tenant isolation built into the data layer. Go from single-tenant to multi-tenant by changing a config, not by rewriting your entities. Per-tenant settings via ConfigTable. Data residency per tenant for multi-region deployments.',
      },
      {
        title: 'AI-native architecture',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Private LLM container, pgvector for embeddings, agentic development GUI. The AI stack is part of the architecture, not a bolt-on. Your AI features run on your infrastructure, with no data sent to third-party APIs. Design for AI from day one.',
      },
      {
        title: 'Open architecture, open source',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'MIT-licensed, public ADRs, public code. Every architectural decision is documented and reversible. No black-box framework, no "trust us." You can read, modify, and fork every layer. The architecture is transparent by design.',
      },
      {
        title: 'Observability built in',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'OpenTelemetry traces, structured logs, health checks — all wired into the framework. A single trace ID follows a request from the browser through the API, the domain logic, and the database. No log stitching, no timestamp correlation across servers.',
      },
      {
        title: 'No vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: "MIT license, self-hostable, multi-cloud. You own the architecture, the code, and the deployment. No vendor can change pricing, deprecate a feature, or cut off access. Your architecture decisions are yours, not your vendor's.",
      },
    ],
    deploymentMatrix: {
      title: 'Deployment matrix',
      headers: { target: 'Target', when: 'When', config: 'Config', codeChanges: 'Code changes' },
      rows: [
        { target: 'Single VPS / Docker', when: 'MVP, low traffic', config: 'docker-compose.yml', codeChanges: 'None' },
        { target: 'Kubernetes', when: 'Scale, multi-instance', config: 'Helm chart / K8s manifests', codeChanges: 'None' },
        {
          target: 'Azure Container Apps',
          when: 'Serverless containers, auto-scale',
          config: 'Bicep / ARM templates',
          codeChanges: 'None',
        },
        {
          target: 'AWS ECS / EKS',
          when: 'Managed containers, scale',
          config: 'CloudFormation / Terraform',
          codeChanges: 'None',
        },
        {
          target: 'GCP Cloud Run',
          when: 'Serverless containers, pay-per-use',
          config: 'Terraform / gcloud deploy',
          codeChanges: 'None',
        },
        { target: 'Alibaba Cloud ACK', when: 'APAC regions, compliance', config: 'ROS / Terraform', codeChanges: 'None' },
        {
          target: 'Multi-region K8s',
          when: 'Enterprise, data residency',
          config: 'Terraform templates',
          codeChanges: 'None',
        },
      ],
    },
    compliance: {
      title: 'Compliance from code to auditor',
      comment: '// Compliance report — build #4827',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Annex A.5.15 — Access control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/customers/customer.entity.ts:14
            @RBAC(&lbrace; read: ['admin', 'sales'], write: ['admin'] &rbrace;)

<span class="text-violet-400">NIS2 · Art. 21(2)(d) — Access control &amp; management</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/rbac.guard.ts:8
            MFA enforced on privileged roles

<span class="text-violet-400">OWASP · A01:2021 — Broken Access Control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/sdk/permissions.check.ts:22
            Every route guarded by RBAC decorator`,
    },
    capabilities: [
      'Layered architecture',
      'Multi-tenancy',
      'Multi-cloud deploy',
      'Docker / K8s / Multi-cloud',
      'Terraform templates',
      'OpenTelemetry',
      'Compliance scanner',
      'ISO 27001 / NIS2 / OWASP',
      'pgvector',
      'Private LLM',
      'ConfigTable',
      'Public ADRs',
      'MIT License',
      'Redis scaling',
    ],
    quote: {
      text: 'We moved from a single VPS to multi-region Kubernetes without changing a line of application code. The compliance reports are a build artifact now — I forward them to the auditor without reading them.',
      attribution: '— Principal Architect, enterprise SaaS',
    },
    faqTitle: 'Solution Architect FAQ',
    faq: [
      {
        q: 'Can I customize the layer boundaries for my domain?',
        a: "Yes. The framework's layer boundaries are the default, not a constraint. You can add layers (e.g., a dedicated integration layer for external APIs), split the domain layer into bounded contexts, or merge layers for simpler projects. The decorators and generators work regardless of how you organize the code.",
      },
      {
        q: 'How does multi-tenancy work at the data layer?',
        a: "Primebrick supports both logical (shared database, tenant_id column) and physical (separate schema or database per tenant) isolation. The DAL handles tenant context automatically — you don't write tenant_id filters by hand. Per-tenant settings are stored in config_entries and rendered by ConfigTable.",
      },
      {
        q: 'How do I handle data residency requirements?',
        a: "For multi-region deployments, Primebrick supports per-tenant region pinning. Each tenant's data stays in the region you specify (e.g., EU tenants in EU regions, US tenants in US regions). The Terraform templates include multi-region configurations with data residency rules.",
      },
      {
        q: "What's the observability story?",
        a: 'OpenTelemetry is wired into every layer. Traces, metrics, and structured logs are emitted automatically. A single trace ID follows a request from the browser through the API, domain logic, and database. You can export to any OTLP-compatible backend (Jaeger, Tempo, Datadog, Honeycomb). Health checks are exposed on a standard endpoint.',
      },
      {
        q: 'How extensible is the compliance scanner?',
        a: 'The scanner ships with ISO 27001, NIS2, and OWASP mappings. You can add custom control catalogs — internal policies, industry-specific regulations, customer-specific requirements. Each control maps to file:line evidence in the source. The report format is extensible and can be customized for specific auditors.',
      },
    ],
    bottomCta: {
      title: 'Ready to design architecture that survives?',
      body: "Read the architecture docs or get in touch — we'll walk you through the layers.",
    },
  },
};
