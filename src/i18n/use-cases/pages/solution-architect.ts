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
  it: {
    metaTitle: "PrimeBrick — Casi d'Uso: Solution Architect",
    metaDescription:
      "Primebrick per il Solution Architect: architettura modulare a layer, deployment multi-cloud, compliance dal codice all'auditor.",
    personaBadge: 'Profilo 03 / 06',
    heroTagline: 'Architettura che sopravvive.',
    heroIntro:
      "Progetti sistemi fatti per durare. Primebrick ti dà un'architettura modulare a layer con confini chiari, deployment multi-cloud e compliance integrata nella pipeline di build. Nessuna riscrittura quando scali, nessun re-platforming quando cambi cloud, nessun panico da audit quando chiama il regolatore.",
    architecture: {
      comment: "// Panoramica dell'architettura — 5 layer",
      layers: [
        {
          title: 'Presentation Layer',
          body: 'Admin UI SvelteKit + Shadcn-Svelte, generata dalle entity. Type-safe con Zod, accessibile, responsive.',
        },
        {
          title: 'API Layer',
          body: 'REST + OpenAPI, generata automaticamente dallo schema. RBAC applicato su ogni route.',
        },
        {
          title: 'Domain Layer',
          body: 'Entity, servizi, business logic. Decorator per audit, caching e RBAC.',
        },
        {
          title: 'Data Layer',
          body: 'PostgreSQL + pgvector. Astrazione DAL, migrazioni, multi-tenancy.',
        },
        {
          title: 'Infrastructure Layer',
          body: 'Docker, K8s su AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run, Alibaba Cloud ACK. OpenTelemetry, health check, scanner di compliance.',
        },
      ],
    },
    changes: [
      {
        title: 'Architettura a layer con confini chiari',
        icon: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
        body: "Presentation, API, Domain, Data, Infrastructure — ogni layer ha un contratto chiaro. Le dipendenze puntano verso l'interno. Puoi sostituire qualsiasi layer senza riscrivere gli altri. L'architettura è documentata, imposta dal framework e visibile nella struttura del codice.",
      },
      {
        title: 'Multi-cloud, multi-region, nessuna riscrittura',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: "Fai deploy su Docker, Kubernetes, AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run o Alibaba Cloud ACK. Lo stesso codebase gira su un laptop, un singolo VPS o un cluster Kubernetes multi-region. Cambia cloud senza riscrivere codice applicativo — modifichi la configurazione di deployment, non l'architettura.",
      },
      {
        title: "Compliance dal codice all'auditor",
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: "Le mappature ISO 27001, NIS2 e OWASP sono generate dai dati di scansione a ogni build. I report includono evidenze file:line — non autovalutazioni. Consegna il PDF all'auditor e indica direttamente il codice sorgente. Riproducibile, verificabile, sempre aggiornato.",
      },
      {
        title: 'Multi-tenancy senza re-platforming',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'Isolamento logico e fisico dei tenant integrato nel data layer. Passa da single-tenant a multi-tenant cambiando una config, non riscrivendo le tue entity. Impostazioni per-tenant con ConfigTable. Data residency per tenant nei deployment multi-region.',
      },
      {
        title: 'Architettura AI-native',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: "LLM container privato, pgvector per gli embeddings, GUI di sviluppo agentico. Lo stack AI è parte dell'architettura, non un'aggiunta posticcia. Le tue funzionalità AI girano sulla tua infrastruttura, senza inviare dati ad API di terze parti. Progetta per l'AI fin dal giorno uno.",
      },
      {
        title: 'Architettura aperta, open source',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: "Licenza MIT, ADR pubblici, codice pubblico. Ogni decisione architetturale è documentata e reversibile. Nessun framework black-box, nessun \"fidati di noi\". Puoi leggere, modificare e fare fork di ogni layer. L'architettura è trasparente per scelta progettuale.",
      },
      {
        title: 'Osservabilità integrata',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: "Trace OpenTelemetry, log strutturati, health check — già integrati nel framework. Un singolo trace ID segue una richiesta dal browser attraverso l'API, la logica di dominio e il database. Niente più ricostruzione manuale dei log, niente correlazione di timestamp tra server.",
      },
      {
        title: 'Nessun vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: "Licenza MIT, self-hosted, multi-cloud. Possiedi l'architettura, il codice e il deployment. Nessun vendor può cambiare i prezzi, deprecare una funzionalità o tagliarti l'accesso. Le tue decisioni architetturali sono tue, non del tuo vendor.",
      },
    ],
    deploymentMatrix: {
      title: 'Matrice di deployment',
      headers: { target: 'Target', when: 'Quando', config: 'Config', codeChanges: 'Modifiche al codice' },
      rows: [
        { target: 'VPS singolo / Docker', when: 'MVP, traffico basso', config: 'docker-compose.yml', codeChanges: 'Nessuna' },
        { target: 'Kubernetes', when: 'Scalabilità, multi-instance', config: 'Chart Helm / manifest K8s', codeChanges: 'Nessuna' },
        {
          target: 'Azure Container Apps',
          when: 'Container serverless, autoscaling',
          config: 'Template Bicep / ARM',
          codeChanges: 'Nessuna',
        },
        {
          target: 'AWS ECS / EKS',
          when: 'Container gestiti, scalabilità',
          config: 'CloudFormation / Terraform',
          codeChanges: 'Nessuna',
        },
        {
          target: 'GCP Cloud Run',
          when: 'Container serverless, pay-per-use',
          config: 'Terraform / gcloud deploy',
          codeChanges: 'Nessuna',
        },
        { target: 'Alibaba Cloud ACK', when: 'Regioni APAC, compliance', config: 'ROS / Terraform', codeChanges: 'Nessuna' },
        {
          target: 'K8s multi-region',
          when: 'Enterprise, data residency',
          config: 'Template Terraform',
          codeChanges: 'Nessuna',
        },
      ],
    },
    compliance: {
      title: "Compliance dal codice all'auditor",
      comment: '// Report di compliance — build #4827',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Allegato A.5.15 — Controllo degli accessi</span>
  Stato:   <span class="text-emerald-400">PASS</span>
  Evidenza: src/modules/customers/customer.entity.ts:14
            @RBAC(&lbrace; read: ['admin', 'sales'], write: ['admin'] &rbrace;)

<span class="text-violet-400">NIS2 · Art. 21(2)(d) — Controllo &amp; gestione degli accessi</span>
  Stato:   <span class="text-emerald-400">PASS</span>
  Evidenza: src/modules/auth/rbac.guard.ts:8
            MFA obbligatoria sui ruoli privilegiati

<span class="text-violet-400">OWASP · A01:2021 — Controllo degli accessi compromesso</span>
  Stato:   <span class="text-emerald-400">PASS</span>
  Evidenza: src/sdk/permissions.check.ts:22
            Ogni route protetta dal decorator RBAC`,
    },
    capabilities: [
      'Architettura a layer',
      'Multi-tenancy',
      'Deploy multi-cloud',
      'Docker / K8s / Multi-cloud',
      'Template Terraform',
      'OpenTelemetry',
      'Scanner di compliance',
      'ISO 27001 / NIS2 / OWASP',
      'pgvector',
      'LLM privato',
      'ConfigTable',
      'ADR pubblici',
      'Licenza MIT',
      'Scaling con Redis',
    ],
    quote: {
      text: "Siamo passati da un singolo VPS a Kubernetes multi-region senza cambiare una riga di codice applicativo. Ora i report di compliance sono un artefatto di build — li giro all'auditor senza nemmeno leggerli.",
      attribution: '— Principal Architect, SaaS enterprise',
    },
    faqTitle: 'FAQ Solution Architect',
    faq: [
      {
        q: 'Posso personalizzare i confini dei layer per il mio dominio?',
        a: "Sì. I confini dei layer del framework sono il default, non un vincolo. Puoi aggiungere layer (per esempio un integration layer dedicato alle API esterne), dividere il domain layer in bounded context o unire layer per progetti più semplici. I decorator e i generatori funzionano indipendentemente da come organizzi il codice.",
      },
      {
        q: 'Come funziona la multi-tenancy nel data layer?',
        a: "Primebrick supporta sia l'isolamento logico (database condiviso, colonna tenant_id) sia quello fisico (schema o database separato per tenant). Il DAL gestisce automaticamente il contesto tenant — non scrivi a mano i filtri su tenant_id. Le impostazioni per-tenant sono salvate in config_entries e renderizzate da ConfigTable.",
      },
      {
        q: 'Come gestisco i requisiti di data residency?',
        a: 'Nei deployment multi-region, Primebrick supporta il region pinning per tenant. I dati di ogni tenant restano nella regione che specifichi (per esempio tenant europei in regioni europee, tenant statunitensi in regioni statunitensi). I template Terraform includono configurazioni multi-region con regole di data residency.',
      },
      {
        q: "Come è gestita l'osservabilità?",
        a: "OpenTelemetry è integrato in ogni layer. Trace, metriche e log strutturati vengono emessi automaticamente. Un singolo trace ID segue una richiesta dal browser attraverso l'API, la logica di dominio e il database. Puoi esportare verso qualsiasi backend compatibile con OTLP (Jaeger, Tempo, Datadog, Honeycomb). Gli health check sono esposti su un endpoint standard.",
      },
      {
        q: 'Quanto è estensibile lo scanner di compliance?',
        a: "Lo scanner include mappature per ISO 27001, NIS2 e OWASP. Puoi aggiungere cataloghi di controlli personalizzati — policy interne, normative di settore, requisiti specifici dei clienti. Ogni controllo è collegato a un'evidenza file:line nel codice sorgente. Il formato del report è estensibile e può essere personalizzato per auditor specifici.",
      },
    ],
    bottomCta: {
      title: "Pronto a progettare un'architettura che sopravvive?",
      body: "Leggi la documentazione sull'architettura o contattaci — ti guidiamo attraverso i layer.",
    },
  },
  de: {
    metaTitle: 'PrimeBrick — Anwendungsfälle: Solution Architect',
    metaDescription:
      'Primebrick für Solution Architects: modulare Layer-Architektur, Multi-Cloud-Deployment, Compliance vom Code bis zum Auditor.',
    personaBadge: 'Profil 03 / 06',
    heroTagline: 'Architektur, die Bestand hat.',
    heroIntro:
      'Du entwirfst Systeme, die Bestand haben. Primebrick gibt dir eine modulare Layer-Architektur mit klaren Grenzen, Multi-Cloud-Deployment und Compliance direkt in der Build-Pipeline. Keine Rewrites, wenn du skalierst, kein Re-Platforming, wenn du die Cloud wechselst, keine Audit-Panik, wenn die Aufsichtsbehörde anruft.',
    architecture: {
      comment: '// Architekturübersicht — 5 Layer',
      layers: [
        {
          title: 'Presentation Layer',
          body: 'Admin-UI mit SvelteKit + Shadcn-Svelte, aus Entities generiert. Type-safe mit Zod, barrierefrei, responsiv.',
        },
        {
          title: 'API Layer',
          body: 'REST + OpenAPI, automatisch aus dem Schema generiert. RBAC auf jeder Route durchgesetzt.',
        },
        {
          title: 'Domain Layer',
          body: 'Entities, Services, Business Logic. Decorators für Audit, Caching und RBAC.',
        },
        {
          title: 'Data Layer',
          body: 'PostgreSQL + pgvector. DAL-Abstraktion, Migrationen, Multi-Tenancy.',
        },
        {
          title: 'Infrastructure Layer',
          body: 'Docker, K8s auf AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run, Alibaba Cloud ACK. OpenTelemetry, Health Checks, Compliance-Scanner.',
        },
      ],
    },
    changes: [
      {
        title: 'Layer-Architektur mit klaren Grenzen',
        icon: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
        body: 'Presentation, API, Domain, Data, Infrastructure — jeder Layer hat einen klaren Vertrag. Abhängigkeiten zeigen nach innen. Du kannst jeden Layer austauschen, ohne die anderen neu zu schreiben. Die Architektur ist dokumentiert, wird vom Framework erzwungen und ist in der Codestruktur sichtbar.',
      },
      {
        title: 'Multi-Cloud, Multi-Region, keine Rewrites',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Deploye auf Docker, Kubernetes, AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run oder Alibaba Cloud ACK. Dieselbe Codebase läuft auf einem Laptop, einem einzelnen VPS oder einem Multi-Region-Kubernetes-Cluster. Wechsle die Cloud, ohne Anwendungscode neu zu schreiben — du änderst die Deployment-Konfiguration, nicht die Architektur.',
      },
      {
        title: 'Compliance vom Code bis zum Auditor',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: 'ISO-27001-, NIS2- und OWASP-Mappings werden bei jedem Build aus Scandaten generiert. Die Reports enthalten file:line-Nachweise — keine Selbsteinschätzung. Gib das PDF an den Auditor weiter und verweise auf den Quellcode. Reproduzierbar, verifizierbar, immer aktuell.',
      },
      {
        title: 'Multi-Tenancy ohne Re-Platforming',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'Logische und physische Tenant-Isolation sind im Data Layer eingebaut. Wechsle von Single-Tenant zu Multi-Tenant, indem du eine Config änderst, nicht indem du deine Entities neu schreibst. Tenant-spezifische Einstellungen über ConfigTable. Data Residency pro Tenant für Multi-Region-Deployments.',
      },
      {
        title: 'AI-native Architektur',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Privater LLM-Container, pgvector für Embeddings, GUI für agentische Entwicklung. Der AI-Stack ist Teil der Architektur, kein nachträglicher Aufsatz. Deine AI-Features laufen auf deiner Infrastruktur, ohne Daten an Drittanbieter-APIs zu senden. Entwirf für AI vom ersten Tag an.',
      },
      {
        title: 'Offene Architektur, Open Source',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'MIT-lizenziert, öffentliche ADRs, öffentlicher Code. Jede Architekturentscheidung ist dokumentiert und reversibel. Kein Black-Box-Framework, kein „Vertrau uns“. Du kannst jeden Layer lesen, ändern und forken. Die Architektur ist von Grund auf transparent.',
      },
      {
        title: 'Observability integriert',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'OpenTelemetry-Traces, strukturierte Logs, Health Checks — alles im Framework verdrahtet. Eine einzige Trace-ID folgt einer Anfrage vom Browser durch die API, die Domain-Logik und die Datenbank. Kein manuelles Zusammensetzen von Logs, keine Timestamp-Korrelation über Server hinweg.',
      },
      {
        title: 'Kein Vendor Lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'MIT-Lizenz, self-hosted, Multi-Cloud. Du besitzt die Architektur, den Code und das Deployment. Kein Vendor kann Preise ändern, ein Feature als deprecated markieren oder den Zugriff abschalten. Deine Architekturentscheidungen gehören dir, nicht deinem Vendor.',
      },
    ],
    deploymentMatrix: {
      title: 'Deployment-Matrix',
      headers: { target: 'Target', when: 'Wann', config: 'Config', codeChanges: 'Codeänderungen' },
      rows: [
        { target: 'Einzelner VPS / Docker', when: 'MVP, wenig Traffic', config: 'docker-compose.yml', codeChanges: 'Keine' },
        { target: 'Kubernetes', when: 'Skalierung, Multi-Instance', config: 'Helm-Chart / K8s-Manifeste', codeChanges: 'Keine' },
        {
          target: 'Azure Container Apps',
          when: 'Serverless Container, Autoscaling',
          config: 'Bicep-/ARM-Templates',
          codeChanges: 'Keine',
        },
        {
          target: 'AWS ECS / EKS',
          when: 'Managed Container, Skalierung',
          config: 'CloudFormation / Terraform',
          codeChanges: 'Keine',
        },
        {
          target: 'GCP Cloud Run',
          when: 'Serverless Container, Pay-per-use',
          config: 'Terraform / gcloud deploy',
          codeChanges: 'Keine',
        },
        { target: 'Alibaba Cloud ACK', when: 'APAC-Regionen, Compliance', config: 'ROS / Terraform', codeChanges: 'Keine' },
        {
          target: 'Multi-Region K8s',
          when: 'Enterprise, Data Residency',
          config: 'Terraform-Templates',
          codeChanges: 'Keine',
        },
      ],
    },
    compliance: {
      title: 'Compliance vom Code bis zum Auditor',
      comment: '// Compliance-Report — Build #4827',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Anhang A.5.15 — Zugriffskontrolle</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Nachweis: src/modules/customers/customer.entity.ts:14
            @RBAC(&lbrace; read: ['admin', 'sales'], write: ['admin'] &rbrace;)

<span class="text-violet-400">NIS2 · Art. 21(2)(d) — Zugriffskontrolle &amp; Zugriffsmanagement</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Nachweis: src/modules/auth/rbac.guard.ts:8
            MFA für privilegierte Rollen erzwungen

<span class="text-violet-400">OWASP · A01:2021 — Mangelhafte Zugriffskontrolle</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Nachweis: src/sdk/permissions.check.ts:22
            Jede Route durch RBAC-Decorator abgesichert`,
    },
    capabilities: [
      'Layer-Architektur',
      'Multi-Tenancy',
      'Multi-Cloud-Deploy',
      'Docker / K8s / Multi-Cloud',
      'Terraform-Templates',
      'OpenTelemetry',
      'Compliance-Scanner',
      'ISO 27001 / NIS2 / OWASP',
      'pgvector',
      'Privates LLM',
      'ConfigTable',
      'Öffentliche ADRs',
      'MIT-Lizenz',
      'Skalierung mit Redis',
    ],
    quote: {
      text: 'Wir sind von einem einzelnen VPS zu Multi-Region-Kubernetes gewechselt, ohne eine Zeile Anwendungscode zu ändern. Die Compliance-Reports sind jetzt ein Build-Artefakt — ich leite sie an den Auditor weiter, ohne sie zu lesen.',
      attribution: '— Principal Architect, Enterprise SaaS',
    },
    faqTitle: 'Solution Architect FAQ',
    faq: [
      {
        q: 'Kann ich die Layer-Grenzen für meine Domäne anpassen?',
        a: 'Ja. Die Layer-Grenzen des Frameworks sind der Default, keine Einschränkung. Du kannst Layer hinzufügen (z. B. einen dedizierten Integration Layer für externe APIs), den Domain Layer in Bounded Contexts aufteilen oder Layer für einfachere Projekte zusammenführen. Die Decorators und Generatoren funktionieren unabhängig davon, wie du den Code organisierst.',
      },
      {
        q: 'Wie funktioniert Multi-Tenancy im Data Layer?',
        a: 'Primebrick unterstützt sowohl logische (gemeinsame Datenbank, tenant_id-Spalte) als auch physische Isolation (separates Schema oder separate Datenbank pro Tenant). Der DAL verwaltet den Tenant-Kontext automatisch — du schreibst tenant_id-Filter nicht von Hand. Tenant-spezifische Einstellungen werden in config_entries gespeichert und von ConfigTable gerendert.',
      },
      {
        q: 'Wie gehe ich mit Data-Residency-Anforderungen um?',
        a: 'Bei Multi-Region-Deployments unterstützt Primebrick Region-Pinning pro Tenant. Die Daten jedes Tenants bleiben in der Region, die du festlegst (z. B. EU-Tenants in EU-Regionen, US-Tenants in US-Regionen). Die Terraform-Templates enthalten Multi-Region-Konfigurationen mit Data-Residency-Regeln.',
      },
      {
        q: 'Wie ist Observability umgesetzt?',
        a: 'OpenTelemetry ist in jeden Layer eingebunden. Traces, Metriken und strukturierte Logs werden automatisch emittiert. Eine einzige Trace-ID folgt einer Anfrage vom Browser durch API, Domain-Logik und Datenbank. Du kannst zu jedem OTLP-kompatiblen Backend exportieren (Jaeger, Tempo, Datadog, Honeycomb). Health Checks werden über einen Standard-Endpoint bereitgestellt.',
      },
      {
        q: 'Wie erweiterbar ist der Compliance-Scanner?',
        a: 'Der Scanner wird mit Mappings für ISO 27001, NIS2 und OWASP ausgeliefert. Du kannst eigene Kontrollkataloge hinzufügen — interne Policies, branchenspezifische Vorschriften, kundenspezifische Anforderungen. Jede Kontrolle ist einem file:line-Nachweis im Quellcode zugeordnet. Das Report-Format ist erweiterbar und kann für spezifische Auditoren angepasst werden.',
      },
    ],
    bottomCta: {
      title: 'Bereit, eine Architektur zu entwerfen, die Bestand hat?',
      body: 'Lies die Architektur-Docs oder nimm Kontakt auf — wir führen dich durch die Layer.',
    },
  },
  es: {
    metaTitle: 'PrimeBrick — Casos de uso: Solution Architect',
    metaDescription:
      'Primebrick para Solution Architects: arquitectura modular por layers, deployment multi-cloud y compliance del código al auditor.',
    personaBadge: 'Perfil 03 / 06',
    heroTagline: 'Arquitectura que sobrevive.',
    heroIntro:
      'Diseñas sistemas que duran. Primebrick te da una arquitectura modular por layers con límites claros, deployment multi-cloud y compliance integrado en la pipeline de build. Sin rewrites cuando escalas, sin re-platforming cuando cambias de cloud, sin pánico de auditoría cuando llama el regulador.',
    architecture: {
      comment: '// Panorámica de la arquitectura — 5 layers',
      layers: [
        {
          title: 'Presentation Layer',
          body: 'Admin UI con SvelteKit + Shadcn-Svelte, generada a partir de entities. Type-safe con Zod, accesible, responsive.',
        },
        {
          title: 'API Layer',
          body: 'REST + OpenAPI, generada automáticamente desde el schema. RBAC aplicado en cada route.',
        },
        {
          title: 'Domain Layer',
          body: 'Entities, services y business logic. Decorators para auditoría, caching y RBAC.',
        },
        {
          title: 'Data Layer',
          body: 'PostgreSQL + pgvector. Abstracción DAL, migraciones, multi-tenancy.',
        },
        {
          title: 'Infrastructure Layer',
          body: 'Docker, K8s en AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run, Alibaba Cloud ACK. OpenTelemetry, health checks, scanner de compliance.',
        },
      ],
    },
    changes: [
      {
        title: 'Arquitectura por layers con límites claros',
        icon: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
        body: 'Presentation, API, Domain, Data, Infrastructure — cada layer tiene un contrato claro. Las dependencias apuntan hacia dentro. Puedes sustituir cualquier layer sin reescribir los demás. La arquitectura está documentada, el framework la impone y es visible en la estructura del código.',
      },
      {
        title: 'Multi-cloud, multi-region, sin rewrites',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Haz deploy en Docker, Kubernetes, AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run o Alibaba Cloud ACK. El mismo codebase funciona en un laptop, un único VPS o un cluster Kubernetes multi-region. Cambia de cloud sin reescribir código de aplicación — modificas la configuración de deployment, no la arquitectura.',
      },
      {
        title: 'Compliance del código al auditor',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: 'Los mapeos de ISO 27001, NIS2 y OWASP se generan a partir de los datos de escaneo en cada build. Los informes incluyen evidencia file:line — no autoevaluaciones. Entrega el PDF al auditor y señala directamente el código fuente. Reproducible, verificable, siempre actualizado.',
      },
      {
        title: 'Multi-tenancy sin re-platforming',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'Aislamiento lógico y físico de tenants integrado en el data layer. Pasa de single-tenant a multi-tenant cambiando una config, no reescribiendo tus entities. Configuración por tenant con ConfigTable. Data residency por tenant en deployments multi-region.',
      },
      {
        title: 'Arquitectura AI-native',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'LLM container privado, pgvector para embeddings, GUI de desarrollo agéntico. El stack de AI forma parte de la arquitectura, no es un añadido posterior. Tus funcionalidades de AI se ejecutan en tu infraestructura, sin enviar datos a APIs de terceros. Diseña para la AI desde el día uno.',
      },
      {
        title: 'Arquitectura abierta, open source',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Licencia MIT, ADRs públicos, código público. Cada decisión arquitectónica está documentada y es reversible. Ningún framework black-box, ningún «confía en nosotros». Puedes leer, modificar y hacer un fork de cada layer. La arquitectura es transparente por diseño.',
      },
      {
        title: 'Observabilidad integrada',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Trazas de OpenTelemetry, logs estructurados, health checks — ya integrados en el framework. Un único trace ID sigue una petición desde el browser a través de la API, la lógica de dominio y la base de datos. No más reconstrucción manual de logs ni correlación de timestamps entre servidores.',
      },
      {
        title: 'Sin vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'Licencia MIT, self-hosted, multi-cloud. Tú posees la arquitectura, el código y el deployment. Ningún vendor puede cambiar los precios, deprecar una funcionalidad o cortarte el acceso. Tus decisiones de arquitectura son tuyas, no de tu vendor.',
      },
    ],
    deploymentMatrix: {
      title: 'Matriz de deployment',
      headers: { target: 'Target', when: 'Cuándo', config: 'Config', codeChanges: 'Cambios de código' },
      rows: [
        { target: 'VPS único / Docker', when: 'MVP, poco tráfico', config: 'docker-compose.yml', codeChanges: 'Ninguno' },
        { target: 'Kubernetes', when: 'Escalabilidad, multi-instance', config: 'Chart Helm / manifests K8s', codeChanges: 'Ninguno' },
        {
          target: 'Azure Container Apps',
          when: 'Contenedores serverless, autoscaling',
          config: 'Templates Bicep / ARM',
          codeChanges: 'Ninguno',
        },
        {
          target: 'AWS ECS / EKS',
          when: 'Contenedores gestionados, escalabilidad',
          config: 'CloudFormation / Terraform',
          codeChanges: 'Ninguno',
        },
        {
          target: 'GCP Cloud Run',
          when: 'Contenedores serverless, pay-per-use',
          config: 'Terraform / gcloud deploy',
          codeChanges: 'Ninguno',
        },
        { target: 'Alibaba Cloud ACK', when: 'Regiones APAC, compliance', config: 'ROS / Terraform', codeChanges: 'Ninguno' },
        {
          target: 'K8s multi-region',
          when: 'Enterprise, data residency',
          config: 'Templates Terraform',
          codeChanges: 'Ninguno',
        },
      ],
    },
    compliance: {
      title: 'Compliance del código al auditor',
      comment: '// Informe de compliance — build #4827',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Anexo A.5.15 — Control de acceso</span>
  Estado:   <span class="text-emerald-400">PASS</span>
  Evidencia: src/modules/customers/customer.entity.ts:14
            @RBAC(&lbrace; read: ['admin', 'sales'], write: ['admin'] &rbrace;)

<span class="text-violet-400">NIS2 · Art. 21(2)(d) — Control &amp; gestión de accesos</span>
  Estado:   <span class="text-emerald-400">PASS</span>
  Evidencia: src/modules/auth/rbac.guard.ts:8
            MFA obligatoria en roles privilegiados

<span class="text-violet-400">OWASP · A01:2021 — Pérdida de control de acceso</span>
  Estado:   <span class="text-emerald-400">PASS</span>
  Evidencia: src/sdk/permissions.check.ts:22
            Cada route protegida por el decorator RBAC`,
    },
    capabilities: [
      'Arquitectura por layers',
      'Multi-tenancy',
      'Deploy multi-cloud',
      'Docker / K8s / Multi-cloud',
      'Templates Terraform',
      'OpenTelemetry',
      'Scanner de compliance',
      'ISO 27001 / NIS2 / OWASP',
      'pgvector',
      'LLM privado',
      'ConfigTable',
      'ADRs públicos',
      'Licencia MIT',
      'Escalado con Redis',
    ],
    quote: {
      text: 'Pasamos de un único VPS a Kubernetes multi-region sin cambiar una línea de código de aplicación. Ahora los informes de compliance son un artefacto de build — se los reenvío al auditor sin leerlos.',
      attribution: '— Principal Architect, enterprise SaaS',
    },
    faqTitle: 'FAQ Solution Architect',
    faq: [
      {
        q: '¿Puedo personalizar los límites de los layers para mi dominio?',
        a: 'Sí. Los límites de layers del framework son el default, no una restricción. Puedes añadir layers (por ejemplo, un integration layer dedicado a APIs externas), dividir el domain layer en bounded contexts o fusionar layers para proyectos más simples. Los decorators y los generadores funcionan independientemente de cómo organices el código.',
      },
      {
        q: '¿Cómo funciona la multi-tenancy en el data layer?',
        a: 'Primebrick soporta tanto el aislamiento lógico (base de datos compartida, columna tenant_id) como el físico (schema o base de datos separada por tenant). El DAL gestiona automáticamente el contexto de tenant — no escribes a mano filtros de tenant_id. La configuración por tenant se guarda en config_entries y se renderiza con ConfigTable.',
      },
      {
        q: '¿Cómo gestiono los requisitos de data residency?',
        a: 'En deployments multi-region, Primebrick soporta region pinning por tenant. Los datos de cada tenant permanecen en la región que especifiques (por ejemplo, tenants europeos en regiones europeas, tenants estadounidenses en regiones estadounidenses). Los templates Terraform incluyen configuraciones multi-region con reglas de data residency.',
      },
      {
        q: '¿Cómo está resuelta la observabilidad?',
        a: 'OpenTelemetry está integrado en cada layer. Trazas, métricas y logs estructurados se emiten automáticamente. Un único trace ID sigue una petición desde el browser a través de la API, la lógica de dominio y la base de datos. Puedes exportar a cualquier backend compatible con OTLP (Jaeger, Tempo, Datadog, Honeycomb). Los health checks se exponen en un endpoint estándar.',
      },
      {
        q: '¿Hasta qué punto es extensible el scanner de compliance?',
        a: 'El scanner incluye mapeos para ISO 27001, NIS2 y OWASP. Puedes añadir catálogos de controles personalizados — policies internas, normativas sectoriales, requisitos específicos de clientes. Cada control está vinculado a evidencia file:line en el código fuente. El formato del informe es extensible y puede personalizarse para auditores específicos.',
      },
    ],
    bottomCta: {
      title: '¿Listo para diseñar una arquitectura que sobrevive?',
      body: 'Lee la documentación de arquitectura o ponte en contacto — te guiamos por los layers.',
    },
  },
  pt: {
    metaTitle: 'PrimeBrick — Casos de uso: Solution Architect',
    metaDescription:
      'Primebrick para Solution Architects: arquitetura modular por layers, deployment multi-cloud e compliance do código ao auditor.',
    personaBadge: 'Perfil 03 / 06',
    heroTagline: 'Arquitetura que sobrevive.',
    heroIntro:
      'Desenhas sistemas feitos para durar. A Primebrick dá-te uma arquitetura modular por layers com limites claros, deployment multi-cloud e compliance integrado na pipeline de build. Sem rewrites quando escalares, sem re-platforming quando mudares de cloud, sem pânico de auditoria quando o regulador ligar.',
    architecture: {
      comment: '// Visão geral da arquitetura — 5 layers',
      layers: [
        {
          title: 'Presentation Layer',
          body: 'Admin UI com SvelteKit + Shadcn-Svelte, gerada a partir de entities. Type-safe com Zod, acessível, responsiva.',
        },
        {
          title: 'API Layer',
          body: 'REST + OpenAPI, gerada automaticamente a partir do schema. RBAC aplicado em cada route.',
        },
        {
          title: 'Domain Layer',
          body: 'Entities, services e business logic. Decorators para auditoria, caching e RBAC.',
        },
        {
          title: 'Data Layer',
          body: 'PostgreSQL + pgvector. Abstração DAL, migrações, multi-tenancy.',
        },
        {
          title: 'Infrastructure Layer',
          body: 'Docker, K8s na AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run, Alibaba Cloud ACK. OpenTelemetry, health checks, scanner de compliance.',
        },
      ],
    },
    changes: [
      {
        title: 'Arquitetura por layers com limites claros',
        icon: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
        body: 'Presentation, API, Domain, Data, Infrastructure — cada layer tem um contrato claro. As dependências apontam para dentro. Podes substituir qualquer layer sem reescrever os outros. A arquitetura está documentada, é imposta pelo framework e é visível na estrutura do código.',
      },
      {
        title: 'Multi-cloud, multi-region, sem rewrites',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Faz deploy em Docker, Kubernetes, AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run ou Alibaba Cloud ACK. O mesmo codebase corre num portátil, num único VPS ou num cluster Kubernetes multi-region. Muda de cloud sem reescrever código da aplicação — alteras a configuração de deployment, não a arquitetura.',
      },
      {
        title: 'Compliance do código ao auditor',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: 'Os mapeamentos ISO 27001, NIS2 e OWASP são gerados a partir dos dados de scan em cada build. Os relatórios incluem evidência file:line — não autoavaliações. Entrega o PDF ao auditor e aponta diretamente para o código-fonte. Reproduzível, verificável, sempre atualizado.',
      },
      {
        title: 'Multi-tenancy sem re-platforming',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'Isolamento lógico e físico de tenants integrado no data layer. Passa de single-tenant para multi-tenant alterando uma config, não reescrevendo as tuas entities. Definições por tenant com ConfigTable. Data residency por tenant em deployments multi-region.',
      },
      {
        title: 'Arquitetura AI-native',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'LLM container privado, pgvector para embeddings, GUI de desenvolvimento agénico. O stack de AI faz parte da arquitetura, não é um acrescento posterior. As tuas funcionalidades de AI correm na tua infraestrutura, sem enviar dados a APIs de terceiros. Desenha para a AI desde o dia um.',
      },
      {
        title: 'Arquitetura aberta, open source',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Licença MIT, ADRs públicos, código público. Cada decisão arquitetónica está documentada e é reversível. Nenhum framework black-box, nenhum «confia em nós». Podes ler, modificar e fazer um fork de cada layer. A arquitetura é transparente por conceção.',
      },
      {
        title: 'Observabilidade integrada',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Traces OpenTelemetry, logs estruturados, health checks — já integrados no framework. Um único trace ID acompanha um pedido do browser através da API, da lógica de domínio e da base de dados. Chega de reconstrução manual de logs e de correlação de timestamps entre servidores.',
      },
      {
        title: 'Sem vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'Licença MIT, self-hosted, multi-cloud. És dono da arquitetura, do código e do deployment. Nenhum vendor pode mudar preços, deprecar uma funcionalidade ou cortar-te o acesso. As tuas decisões de arquitetura são tuas, não do teu vendor.',
      },
    ],
    deploymentMatrix: {
      title: 'Matriz de deployment',
      headers: { target: 'Target', when: 'Quando', config: 'Config', codeChanges: 'Alterações ao código' },
      rows: [
        { target: 'VPS único / Docker', when: 'MVP, tráfego reduzido', config: 'docker-compose.yml', codeChanges: 'Nenhuma' },
        { target: 'Kubernetes', when: 'Escalabilidade, multi-instance', config: 'Chart Helm / manifests K8s', codeChanges: 'Nenhuma' },
        {
          target: 'Azure Container Apps',
          when: 'Containers serverless, autoscaling',
          config: 'Templates Bicep / ARM',
          codeChanges: 'Nenhuma',
        },
        {
          target: 'AWS ECS / EKS',
          when: 'Containers geridos, escalabilidade',
          config: 'CloudFormation / Terraform',
          codeChanges: 'Nenhuma',
        },
        {
          target: 'GCP Cloud Run',
          when: 'Containers serverless, pay-per-use',
          config: 'Terraform / gcloud deploy',
          codeChanges: 'Nenhuma',
        },
        { target: 'Alibaba Cloud ACK', when: 'Regiões APAC, compliance', config: 'ROS / Terraform', codeChanges: 'Nenhuma' },
        {
          target: 'K8s multi-region',
          when: 'Enterprise, data residency',
          config: 'Templates Terraform',
          codeChanges: 'Nenhuma',
        },
      ],
    },
    compliance: {
      title: 'Compliance do código ao auditor',
      comment: '// Relatório de compliance — build #4827',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Anexo A.5.15 — Controlo de acesso</span>
  Estado:   <span class="text-emerald-400">PASS</span>
  Evidência: src/modules/customers/customer.entity.ts:14
            @RBAC(&lbrace; read: ['admin', 'sales'], write: ['admin'] &rbrace;)

<span class="text-violet-400">NIS2 · Art. 21(2)(d) — Controlo &amp; gestão de acessos</span>
  Estado:   <span class="text-emerald-400">PASS</span>
  Evidência: src/modules/auth/rbac.guard.ts:8
            MFA obrigatória em roles privilegiados

<span class="text-violet-400">OWASP · A01:2021 — Controlo de acesso comprometido</span>
  Estado:   <span class="text-emerald-400">PASS</span>
  Evidência: src/sdk/permissions.check.ts:22
            Cada route protegida pelo decorator RBAC`,
    },
    capabilities: [
      'Arquitetura por layers',
      'Multi-tenancy',
      'Deploy multi-cloud',
      'Docker / K8s / Multi-cloud',
      'Templates Terraform',
      'OpenTelemetry',
      'Scanner de compliance',
      'ISO 27001 / NIS2 / OWASP',
      'pgvector',
      'LLM privado',
      'ConfigTable',
      'ADRs públicos',
      'Licença MIT',
      'Escalabilidade com Redis',
    ],
    quote: {
      text: 'Passámos de um único VPS para Kubernetes multi-region sem mudar uma linha de código da aplicação. Agora os relatórios de compliance são um artefacto de build — reencaminho-os para o auditor sem os ler.',
      attribution: '— Principal Architect, enterprise SaaS',
    },
    faqTitle: 'FAQ Solution Architect',
    faq: [
      {
        q: 'Posso personalizar os limites dos layers para o meu domínio?',
        a: 'Podes. Os limites de layers do framework são o default, não uma restrição. Podes adicionar layers (por exemplo, um integration layer dedicado a APIs externas), dividir o domain layer em bounded contexts ou fundir layers em projetos mais simples. Os decorators e os geradores funcionam independentemente de como organizares o código.',
      },
      {
        q: 'Como funciona a multi-tenancy no data layer?',
        a: 'A Primebrick suporta isolamento lógico (base de dados partilhada, coluna tenant_id) e físico (schema ou base de dados separada por tenant). O DAL gere automaticamente o contexto de tenant — não escreves filtros de tenant_id à mão. As definições por tenant são guardadas em config_entries e renderizadas pelo ConfigTable.',
      },
      {
        q: 'Como lido com os requisitos de data residency?',
        a: 'Em deployments multi-region, a Primebrick suporta region pinning por tenant. Os dados de cada tenant ficam na região que especificares (por exemplo, tenants europeus em regiões europeias, tenants dos EUA em regiões dos EUA). Os templates Terraform incluem configurações multi-region com regras de data residency.',
      },
      {
        q: 'Como está resolvida a observabilidade?',
        a: 'OpenTelemetry está integrado em cada layer. Traces, métricas e logs estruturados são emitidos automaticamente. Um único trace ID acompanha um pedido do browser através da API, da lógica de domínio e da base de dados. Podes exportar para qualquer backend compatível com OTLP (Jaeger, Tempo, Datadog, Honeycomb). Os health checks são expostos num endpoint padrão.',
      },
      {
        q: 'Até que ponto é extensível o scanner de compliance?',
        a: 'O scanner inclui mapeamentos para ISO 27001, NIS2 e OWASP. Podes adicionar catálogos de controlos personalizados — policies internas, regulamentação específica do setor, requisitos específicos de clientes. Cada controlo está ligado a evidência file:line no código-fonte. O formato do relatório é extensível e pode ser personalizado para auditores específicos.',
      },
    ],
    bottomCta: {
      title: 'Pronto para desenhar uma arquitetura que sobrevive?',
      body: 'Lê a documentação de arquitetura ou entra em contacto — guiamos-te pelos layers.',
    },
  },
  fr: {
    metaTitle: "PrimeBrick — Cas d'usage : Solution Architect",
    metaDescription:
      "Primebrick pour les Solution Architects : architecture modulaire par layers, deployment multi-cloud et une compliance qui va du code à l'auditeur.",
    personaBadge: 'Profil 03 / 06',
    heroTagline: 'Une architecture qui survit.',
    heroIntro:
      "Tu conçois des systèmes qui durent. Primebrick te donne une architecture modulaire par layers avec des frontières claires, du deployment multi-cloud et une compliance intégrée à la pipeline de build. Pas de rewrite quand tu scales, pas de re-platforming quand tu changes de cloud, pas de panique audit quand le régulateur appelle.",
    architecture: {
      comment: "// Vue d'ensemble de l'architecture — 5 layers",
      layers: [
        {
          title: 'Presentation Layer',
          body: 'Admin UI SvelteKit + Shadcn-Svelte, générée à partir des entities. Type-safe avec Zod, accessible, responsive.',
        },
        {
          title: 'API Layer',
          body: 'REST + OpenAPI, générée automatiquement à partir du schema. RBAC appliqué sur chaque route.',
        },
        {
          title: 'Domain Layer',
          body: "Entities, services, business logic. Decorators pour l'audit, le caching et RBAC.",
        },
        {
          title: 'Data Layer',
          body: 'PostgreSQL + pgvector. Abstraction DAL, migrations, multi-tenancy.',
        },
        {
          title: 'Infrastructure Layer',
          body: 'Docker, K8s sur AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run, Alibaba Cloud ACK. OpenTelemetry, health checks, scanner de compliance.',
        },
      ],
    },
    changes: [
      {
        title: 'Architecture par layers avec des frontières claires',
        icon: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
        body: "Presentation, API, Domain, Data, Infrastructure — chaque layer a un contrat clair. Les dépendances pointent vers l'intérieur. Tu peux remplacer n'importe quel layer sans réécrire les autres. L'architecture est documentée, imposée par le framework et visible dans la structure du code.",
      },
      {
        title: 'Multi-cloud, multi-region, sans rewrite',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: "Fais un deploy sur Docker, Kubernetes, AWS (ECS/EKS), Azure Container Apps, GCP Cloud Run ou Alibaba Cloud ACK. Le même codebase tourne sur un laptop, un VPS unique ou un cluster Kubernetes multi-region. Change de cloud sans réécrire le code applicatif — tu modifies la configuration de deployment, pas l'architecture.",
      },
      {
        title: "Compliance : du code à l'auditeur",
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: "Les mappings ISO 27001, NIS2 et OWASP sont générés à partir des données de scan à chaque build. Les rapports incluent des preuves file:line — pas d'auto-évaluation. Remets le PDF à l'auditeur et pointe directement le code source. Reproductible, vérifiable, toujours à jour.",
      },
      {
        title: 'Multi-tenancy sans re-platforming',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'Isolation logique et physique des tenants intégrée dans le data layer. Passe de single-tenant à multi-tenant en modifiant une config, pas en réécrivant tes entities. Paramètres par tenant via ConfigTable. Data residency par tenant pour les deployments multi-region.',
      },
      {
        title: 'Architecture AI-native',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: "LLM container privé, pgvector pour les embeddings, GUI de développement agentique. Le stack AI fait partie de l'architecture, pas un ajout postérieur. Tes fonctionnalités AI tournent sur ton infrastructure, sans envoyer de données à des API tierces. Conçois pour l'AI dès le premier jour.",
      },
      {
        title: 'Architecture ouverte, open source',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: "Licence MIT, ADRs publics, code public. Chaque décision architecturale est documentée et réversible. Pas de framework black-box, pas de « fais-nous confiance ». Tu peux lire, modifier et faire un fork de chaque layer. L'architecture est transparente par conception.",
      },
      {
        title: 'Observabilité intégrée',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: "Traces OpenTelemetry, logs structurés, health checks — tout est câblé dans le framework. Un seul trace ID suit une requête du browser à travers l'API, la logique métier et la base de données. Plus besoin de recoller les logs ni de corréler les timestamps entre serveurs.",
      },
      {
        title: 'Aucun vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: "Licence MIT, self-hosted, multi-cloud. Tu possèdes l'architecture, le code et le deployment. Aucun vendor ne peut changer les prix, déprécier une fonctionnalité ou te couper l'accès. Tes décisions d'architecture t'appartiennent, elles ne sont pas celles de ton vendor.",
      },
    ],
    deploymentMatrix: {
      title: 'Matrice de deployment',
      headers: { target: 'Target', when: 'Quand', config: 'Config', codeChanges: 'Modifications de code' },
      rows: [
        { target: 'VPS unique / Docker', when: 'MVP, faible trafic', config: 'docker-compose.yml', codeChanges: 'Aucune' },
        { target: 'Kubernetes', when: 'Scalabilité, multi-instance', config: 'Chart Helm / manifests K8s', codeChanges: 'Aucune' },
        {
          target: 'Azure Container Apps',
          when: 'Containers serverless, autoscaling',
          config: 'Templates Bicep / ARM',
          codeChanges: 'Aucune',
        },
        {
          target: 'AWS ECS / EKS',
          when: 'Containers managés, scalabilité',
          config: 'CloudFormation / Terraform',
          codeChanges: 'Aucune',
        },
        {
          target: 'GCP Cloud Run',
          when: 'Containers serverless, pay-per-use',
          config: 'Terraform / gcloud deploy',
          codeChanges: 'Aucune',
        },
        { target: 'Alibaba Cloud ACK', when: 'Régions APAC, compliance', config: 'ROS / Terraform', codeChanges: 'Aucune' },
        {
          target: 'K8s multi-region',
          when: 'Enterprise, data residency',
          config: 'Templates Terraform',
          codeChanges: 'Aucune',
        },
      ],
    },
    compliance: {
      title: "Compliance : du code à l'auditeur",
      comment: '// Rapport de compliance — build #4827',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Annexe A.5.15 — Contrôle d'accès</span>
  Statut:   <span class="text-emerald-400">PASS</span>
  Preuve:   src/modules/customers/customer.entity.ts:14
            @RBAC(&lbrace; read: ['admin', 'sales'], write: ['admin'] &rbrace;)

<span class="text-violet-400">NIS2 · Art. 21(2)(d) — Contrôle &amp; gestion des accès</span>
  Statut:   <span class="text-emerald-400">PASS</span>
  Preuve:   src/modules/auth/rbac.guard.ts:8
            MFA imposée sur les rôles privilégiés

<span class="text-violet-400">OWASP · A01:2021 — Contrôles d'accès défaillants</span>
  Statut:   <span class="text-emerald-400">PASS</span>
  Preuve:   src/sdk/permissions.check.ts:22
            Chaque route protégée par le decorator RBAC`,
    },
    capabilities: [
      'Architecture par layers',
      'Multi-tenancy',
      'Deploy multi-cloud',
      'Docker / K8s / Multi-cloud',
      'Templates Terraform',
      'OpenTelemetry',
      'Scanner de compliance',
      'ISO 27001 / NIS2 / OWASP',
      'pgvector',
      'LLM privé',
      'ConfigTable',
      'ADRs publics',
      'Licence MIT',
      'Scaling avec Redis',
    ],
    quote: {
      text: "Nous sommes passés d'un VPS unique à Kubernetes multi-region sans changer une ligne de code applicatif. Les rapports de compliance sont maintenant un artefact de build — je les transmets à l'auditeur sans même les lire.",
      attribution: '— Principal Architect, enterprise SaaS',
    },
    faqTitle: 'FAQ Solution Architect',
    faq: [
      {
        q: 'Puis-je personnaliser les frontières des layers pour mon domaine ?',
        a: "Oui. Les frontières de layers du framework sont le default, pas une contrainte. Tu peux ajouter des layers (par exemple un integration layer dédié aux API externes), diviser le domain layer en bounded contexts ou fusionner des layers pour des projets plus simples. Les decorators et les générateurs fonctionnent peu importe la façon dont tu organises le code.",
      },
      {
        q: 'Comment fonctionne la multi-tenancy dans le data layer ?',
        a: "Primebrick prend en charge l'isolation logique (base de données partagée, colonne tenant_id) et physique (schema ou base de données séparée par tenant). Le DAL gère automatiquement le contexte tenant — tu n'écris pas les filtres tenant_id à la main. Les paramètres par tenant sont stockés dans config_entries et rendus par ConfigTable.",
      },
      {
        q: 'Comment gérer les exigences de data residency ?',
        a: 'Pour les deployments multi-region, Primebrick prend en charge le region pinning par tenant. Les données de chaque tenant restent dans la région que tu spécifies (par exemple, tenants européens dans des régions européennes, tenants américains dans des régions américaines). Les templates Terraform incluent des configurations multi-region avec des règles de data residency.',
      },
      {
        q: "Quelle est l'approche d'observabilité ?",
        a: "OpenTelemetry est câblé dans chaque layer. Traces, métriques et logs structurés sont émis automatiquement. Un seul trace ID suit une requête du browser à travers l'API, la logique métier et la base de données. Tu peux exporter vers n'importe quel backend compatible OTLP (Jaeger, Tempo, Datadog, Honeycomb). Les health checks sont exposés sur un endpoint standard.",
      },
      {
        q: 'Dans quelle mesure le scanner de compliance est-il extensible ?',
        a: 'Le scanner est livré avec des mappings ISO 27001, NIS2 et OWASP. Tu peux ajouter des catalogues de contrôles personnalisés — policies internes, réglementations sectorielles, exigences spécifiques des clients. Chaque contrôle est relié à une preuve file:line dans le code source. Le format du rapport est extensible et peut être personnalisé pour des auditeurs spécifiques.',
      },
    ],
    bottomCta: {
      title: 'Prêt à concevoir une architecture qui survit ?',
      body: "Lis la documentation d'architecture ou contacte-nous — nous te guidons à travers les layers.",
    },
  },
};
