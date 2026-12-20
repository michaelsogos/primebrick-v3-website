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
  capabilities: string[];
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  bottomCta: { title: string; body: string };
}

export const solutionArchitectCopy: LangCopy<SolutionArchitectPageCopy> = {
  en: {
    metaTitle: 'PrimeBrick — Use Cases: Solution Architect',
    metaDescription:
      'Primebrick for Solution Architects: layered modular architecture, deployment as a property of standard containers, compliance evidence written by machines.',
    personaBadge: 'Persona 03 / 06',
    heroTagline: 'Architecture that survives.',
    heroIntro:
      'You design systems that last. Primebrick gives you a layered, modular architecture with clear boundaries, infrastructure that is boring on purpose, and compliance evidence written by machines. No rewrites when you scale, no audit panic when the regulator calls.',
    architecture: {
      comment: '// Architecture overview — 5 layers',
      layers: [
        {
          title: 'Presentation Layer',
          body: 'SvelteKit + Shadcn-Svelte admin UI, generated from entities. Type-safe with Zod, accessible, responsive.',
        },
        {
          title: 'API Layer',
          body: 'REST + OpenAPI, generated from the schema. RBAC structural — routes declare their guard.',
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
          body: 'Standard docker containers for every component — the platform, microservices, private LLM, antivirus scanner. OpenTelemetry, health checks, compliance scanner.',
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
        title: 'Containers by construction, not cloud contracts',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Every component ships as a standard docker container — so the same codebase runs on a laptop, a VPS, or your orchestrator. Moving infrastructure is an operational detail, not a rewrite. We ship the property, never untested cloud-specific templates.',
      },
      {
        title: 'Compliance from code to auditor',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: 'ISO 27001, NIS2, OWASP mappings are written by the scanner — machine-generated, never hand-compiled. Reports include file:line evidence, and the scan date printed on the document admits its own freshness. Reproducible, verifiable, honest about age.',
      },
      {
        title: 'Multi-tenancy, said honestly',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'Organizations are first-class audited entities and the tenant resolves at login — production truth today. Physical isolation enforcement in the data layer is designed and on the roadmap, said openly. Per-tenant settings via ConfigTable.',
      },
      {
        title: 'AI-native architecture',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Private LLM container, pgvector for embeddings. The AI stack is part of the architecture, not a bolt-on: your AI features run on your infrastructure, with no data sent to third-party APIs. Design for AI from day one.',
      },
      {
        title: 'Open architecture, open source',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'MIT-licensed, public code. Every architectural decision is documented and reversible. No black-box framework, no "trust us." You can read, modify, and fork every layer. The architecture is transparent by design.',
      },
      {
        title: 'Observability built in',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'OpenTelemetry traces, structured logs, health checks — all wired into the framework. A single trace ID follows a request from the browser through the API, the domain logic, and the database. No log stitching, no timestamp correlation across servers.',
      },
      {
        title: 'No vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: "MIT license, self-hostable, runs wherever containers run. You own the architecture, the code, and the deployment. No vendor can change pricing, deprecate a feature, or cut off access. Your architecture decisions are yours, not your vendor's.",
      },
    ],
    capabilities: [
      'Layered architecture',
      'Multi-tenancy',
      'Docker containers',
      'OpenTelemetry',
      'Compliance scanner',
      'ISO 27001 / NIS2 / OWASP',
      'pgvector',
      'Private LLM',
      'ConfigTable',
      'MIT License',
      'Redis scaling',
    ],
    faqTitle: 'Solution Architect FAQ',
    faq: [
      {
        q: 'Can I customize the layer boundaries for my domain?',
        a: "Yes. The framework's layer boundaries are the default, not a constraint. You can add layers (e.g., a dedicated integration layer for external APIs), split the domain layer into bounded contexts, or merge layers for simpler projects. The decorators and generators work regardless of how you organize the code.",
      },
      {
        q: 'How does multi-tenancy work at the data layer?',
        a: "Organizations are first-class audited entities and the tenant resolves at login — that is production today. Per-tenant settings live in config_entries and render through ConfigTable. Physical isolation enforcement in the data layer is designed and on the roadmap: we say it openly because your evaluation depends on it.",
      },
      {
        q: 'How do I handle data residency requirements?',
        a: "Primebrick is self-hosted — your data lives where you decide to run it, the strongest residency guarantee there is. For multi-region operations you deploy per-region instances: residency is an operational choice you own, not a vendor promise.",
      },
      {
        q: "What's the observability story?",
        a: 'OpenTelemetry is wired into every layer. Traces, metrics, and structured logs are emitted automatically. A single trace ID follows a request from the browser through the API, domain logic, and database. You can export to any OTLP-compatible backend (Jaeger, Tempo, Datadog, Honeycomb). Health checks are exposed on a standard endpoint.',
      },
      {
        q: 'How extensible is the compliance scanner?',
        a: 'The scanner ships with ISO 27001, NIS2, and OWASP mappings. Each control maps to file:line evidence in the source, and the report is machine-generated — reproducible by rerunning the scan, never edited by hand.',
      },
    ],
    bottomCta: {
      title: 'Ready to design architecture that survives?',
      body: "Read the architecture docs or get in touch — the code is open, the evidence is public.",
    },
  },
  it: {
    metaTitle: "PrimeBrick — Casi d'Uso: Solution Architect",
    metaDescription:
      "Primebrick per il Solution Architect: architettura modulare a layer, deployment come proprietà di container standard, evidenza di compliance scritta dalle macchine.",
    personaBadge: 'Profilo 03 / 06',
    heroTagline: 'Architettura che sopravvive.',
    heroIntro:
      "Progetti sistemi fatti per durare. Primebrick ti dà un'architettura modulare a layer con confini chiari, infrastruttura deliberatamente noiosa ed evidenza di compliance scritta dalle macchine. Nessuna riscrittura quando scali, nessun panico da audit quando chiama il regolatore.",
    architecture: {
      comment: "// Panoramica dell'architettura — 5 layer",
      layers: [
        {
          title: 'Presentation Layer',
          body: 'Admin UI SvelteKit + Shadcn-Svelte, generata dalle entity. Type-safe con Zod, accessibile, responsive.',
        },
        {
          title: 'API Layer',
          body: 'REST + OpenAPI, generata dallo schema. RBAC strutturale — le route dichiarano la propria guardia.',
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
          body: 'Container docker standard per ogni componente — la piattaforma, i microservizi, l\'LLM privato, lo scanner antivirus. OpenTelemetry, health check, scanner di compliance.',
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
        title: 'Container per costruzione, non contratti cloud',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: "Ogni componente è un container docker standard — quindi lo stesso codebase gira su un laptop, un VPS o il tuo orchestratore. Spostare infrastruttura è un dettaglio operativo, non una riscrittura. Spediamo la proprietà, mai template cloud-specifici non testati.",
      },
      {
        title: "Compliance dal codice all'auditor",
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: "Le mappature ISO 27001, NIS2 e OWASP sono scritte dallo scanner — generate a macchina, mai compilate a mano. I report includono evidenze file:line, e la data di scansione stampata sul documento ammette la propria freschezza. Riproducibile, verificabile, onesto sulla propria età.",
      },
      {
        title: 'Multi-tenancy, detta onestamente',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'Le organizzazioni sono entità auditate di prima classe e il tenant si risolve al login — verità di produzione oggi. L\'enforcement fisico dell\'isolamento nel data layer è progettato e in roadmap, detto apertamente. Impostazioni per-tenant con ConfigTable.',
      },
      {
        title: 'Architettura AI-native',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: "LLM container privato, pgvector per gli embeddings. Lo stack AI è parte dell'architettura, non un'aggiunta posticcia: le tue funzionalità AI girano sulla tua infrastruttura, senza inviare dati ad API di terze parti. Progetta per l'AI fin dal giorno uno.",
      },
      {
        title: 'Architettura aperta, open source',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: "Licenza MIT, codice pubblico. Ogni decisione architetturale è documentata e reversibile. Nessun framework black-box, nessun \"fidati di noi\". Puoi leggere, modificare e fare fork di ogni layer. L'architettura è trasparente per scelta progettuale.",
      },
      {
        title: 'Osservabilità integrata',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: "Trace OpenTelemetry, log strutturati, health check — già integrati nel framework. Un singolo trace ID segue una richiesta dal browser attraverso l'API, la logica di dominio e il database. Niente più ricostruzione manuale dei log, niente correlazione di timestamp tra server.",
      },
      {
        title: 'Nessun vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: "Licenza MIT, self-hosted, gira ovunque girino i container. Possiedi l'architettura, il codice e il deployment. Nessun vendor può cambiare i prezzi, deprecare una funzionalità o tagliarti l'accesso. Le tue decisioni architetturali sono tue, non del tuo vendor.",
      },
    ],
    capabilities: [
      'Architettura a layer',
      'Multi-tenancy',
      'Container Docker',
      'OpenTelemetry',
      'Scanner di compliance',
      'ISO 27001 / NIS2 / OWASP',
      'pgvector',
      'LLM privato',
      'ConfigTable',
      'Licenza MIT',
      'Scaling con Redis',
    ],
    faqTitle: 'FAQ Solution Architect',
    faq: [
      {
        q: 'Posso personalizzare i confini dei layer per il mio dominio?',
        a: "Sì. I confini dei layer del framework sono il default, non un vincolo. Puoi aggiungere layer (per esempio un integration layer dedicato alle API esterne), dividere il domain layer in bounded context o unire layer per progetti più semplici. I decorator e i generatori funzionano indipendentemente da come organizzi il codice.",
      },
      {
        q: 'Come funziona la multi-tenancy nel data layer?',
        a: "Le organizzazioni sono entità auditate di prima classe e il tenant si risolve al login — questa è la produzione oggi. Le impostazioni per-tenant vivono in config_entries e si renderizzano con ConfigTable. L'enforcement fisico dell'isolamento nel data layer è progettato e in roadmap: lo diciamo apertamente perché la tua valutazione dipende da questo.",
      },
      {
        q: 'Come gestisco i requisiti di data residency?',
        a: 'Primebrick è self-hosted — i tuoi dati vivono dove decidi tu di farla girare, la garanzia di residency più forte che esista. Per operazioni multi-region fai deploy di istanze per regione: la residency è una scelta operativa tua, non una promessa del vendor.',
      },
      {
        q: "Come è gestita l'osservabilità?",
        a: "OpenTelemetry è integrato in ogni layer. Trace, metriche e log strutturati vengono emessi automaticamente. Un singolo trace ID segue una richiesta dal browser attraverso l'API, la logica di dominio e il database. Puoi esportare verso qualsiasi backend compatibile con OTLP (Jaeger, Tempo, Datadog, Honeycomb). Gli health check sono esposti su un endpoint standard.",
      },
      {
        q: 'Quanto è estensibile lo scanner di compliance?',
        a: "Lo scanner include mappature per ISO 27001, NIS2 e OWASP. Ogni controllo è collegato a un'evidenza file:line nel codice sorgente, e il report è generato a macchina — riproducibile rilanciando la scansione, mai editato a mano.",
      },
    ],
    bottomCta: {
      title: "Pronto a progettare un'architettura che sopravvive?",
      body: "Leggi la documentazione sull'architettura o contattaci — il codice è aperto, l'evidenza è pubblica.",
    },
  },
  de: {
    metaTitle: 'PrimeBrick — Anwendungsfälle: Solution Architect',
    metaDescription:
      'Primebrick für Solution Architects: modulare Layer-Architektur, Deployment als Eigenschaft von Standard-Containern, Compliance-Evidenz von Maschinen geschrieben.',
    personaBadge: 'Profil 03 / 06',
    heroTagline: 'Architektur, die Bestand hat.',
    heroIntro:
      'Du entwirfst Systeme, die Bestand haben. Primebrick gibt dir eine modulare Layer-Architektur mit klaren Grenzen, eine bewusst langweilige Infrastruktur und Compliance-Evidenz, die Maschinen schreiben. Keine Rewrites, wenn du skalierst, keine Audit-Panik, wenn die Aufsichtsbehörde anruft.',
    architecture: {
      comment: '// Architekturübersicht — 5 Layer',
      layers: [
        {
          title: 'Presentation Layer',
          body: 'Admin-UI mit SvelteKit + Shadcn-Svelte, aus Entities generiert. Type-safe mit Zod, barrierefrei, responsiv.',
        },
        {
          title: 'API Layer',
          body: 'REST + OpenAPI, aus dem Schema generiert. RBAC strukturell — Routes deklarieren ihre Guard.',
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
          body: 'Standard-Docker-Container für jede Komponente — die Plattform, Microservices, privates LLM, Antivirus-Scanner. OpenTelemetry, Health Checks, Compliance-Scanner.',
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
        title: 'Container per Konstruktion, nicht per Cloud-Vertrag',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Jede Komponente ist ein Standard-Docker-Container — daher läuft dieselbe Codebase auf einem Laptop, einem VPS oder deinem Orchestrator. Infrastruktur zu wechseln ist ein operatives Detail, kein Rewrite. Wir liefern die Eigenschaft, nie ungetestete cloud-spezifische Templates.',
      },
      {
        title: 'Compliance vom Code bis zum Auditor',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: 'ISO-27001-, NIS2- und OWASP-Mappings werden vom Scanner geschrieben — maschinell generiert, nie von Hand kompiliert. Die Reports enthalten file:line-Nachweise, und das auf dem Dokument gedruckte Scan-Datum gibt seine eigene Frische zu. Reproduzierbar, verifizierbar, ehrlich über das eigene Alter.',
      },
      {
        title: 'Multi-Tenancy, ehrlich gesagt',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'Organisationen sind auditierte First-Class-Entities und der Tenant wird beim Login aufgelöst — Produktionswahrheit heute. Die physische Isolations-Enforcement im Data Layer ist entworfen und in der Roadmap, offen gesagt. Tenant-spezifische Einstellungen über ConfigTable.',
      },
      {
        title: 'KI-native Architektur',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Privater LLM-Container, pgvector für Embeddings. Der KI-Stack ist Teil der Architektur, kein nachträglicher Aufsatz: deine KI-Features laufen auf deiner Infrastruktur, ohne Daten an Drittanbieter-APIs zu senden. Entwirf für KI vom ersten Tag an.',
      },
      {
        title: 'Offene Architektur, Open Source',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'MIT-lizenziert, öffentlicher Code. Jede Architekturentscheidung ist dokumentiert und reversibel. Kein Black-Box-Framework, kein „Vertrau uns“. Du kannst jeden Layer lesen, ändern und forken. Die Architektur ist von Grund auf transparent.',
      },
      {
        title: 'Observability integriert',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'OpenTelemetry-Traces, strukturierte Logs, Health Checks — alles im Framework verdrahtet. Eine einzige Trace-ID folgt einer Anfrage vom Browser durch die API, die Domain-Logik und die Datenbank. Kein manuelles Zusammensetzen von Logs, keine Timestamp-Korrelation über Server hinweg.',
      },
      {
        title: 'Kein Vendor Lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'MIT-Lizenz, self-hosted, läuft überall, wo Container laufen. Du besitzt die Architektur, den Code und das Deployment. Kein Vendor kann Preise ändern, ein Feature als deprecated markieren oder den Zugriff abschalten. Deine Architekturentscheidungen gehören dir, nicht deinem Vendor.',
      },
    ],
    capabilities: [
      'Layer-Architektur',
      'Multi-Tenancy',
      'Docker-Container',
      'OpenTelemetry',
      'Compliance-Scanner',
      'ISO 27001 / NIS2 / OWASP',
      'pgvector',
      'Privates LLM',
      'ConfigTable',
      'MIT-Lizenz',
      'Skalierung mit Redis',
    ],
    faqTitle: 'Solution Architect FAQ',
    faq: [
      {
        q: 'Kann ich die Layer-Grenzen für meine Domäne anpassen?',
        a: 'Ja. Die Layer-Grenzen des Frameworks sind der Default, keine Einschränkung. Du kannst Layer hinzufügen (z. B. einen dedizierten Integration Layer für externe APIs), den Domain Layer in Bounded Contexts aufteilen oder Layer für einfachere Projekte zusammenführen. Die Decorators und Generatoren funktionieren unabhängig davon, wie du den Code organisierst.',
      },
      {
        q: 'Wie funktioniert Multi-Tenancy im Data Layer?',
        a: 'Organisationen sind auditierte First-Class-Entities und der Tenant wird beim Login aufgelöst — das ist heute Produktion. Tenant-spezifische Einstellungen leben in config_entries und werden von ConfigTable gerendert. Die physische Isolations-Enforcement im Data Layer ist entworfen und in der Roadmap: wir sagen es offen, weil deine Bewertung davon abhängt.',
      },
      {
        q: 'Wie gehe ich mit Data-Residency-Anforderungen um?',
        a: 'Primebrick ist self-hosted — deine Daten leben dort, wo du sie betreibst, die stärkste Residency-Garantie, die es gibt. Für Multi-Region-Betrieb deployst du Instanzen pro Region: Residency ist eine operative Entscheidung in deiner Hand, kein Vendor-Versprechen.',
      },
      {
        q: 'Wie ist Observability umgesetzt?',
        a: 'OpenTelemetry ist in jeden Layer eingebunden. Traces, Metriken und strukturierte Logs werden automatisch emittiert. Eine einzige Trace-ID folgt einer Anfrage vom Browser durch API, Domain-Logik und Datenbank. Du kannst zu jedem OTLP-kompatiblen Backend exportieren (Jaeger, Tempo, Datadog, Honeycomb). Health Checks werden über einen Standard-Endpoint bereitgestellt.',
      },
      {
        q: 'Wie erweiterbar ist der Compliance-Scanner?',
        a: 'Der Scanner wird mit Mappings für ISO 27001, NIS2 und OWASP ausgeliefert. Jede Kontrolle ist einem file:line-Nachweis im Quellcode zugeordnet, und der Report ist maschinell generiert — reproduzierbar durch erneuten Scan, nie von Hand editiert.',
      },
    ],
    bottomCta: {
      title: 'Bereit, eine Architektur zu entwerfen, die Bestand hat?',
      body: 'Lies die Architektur-Docs oder nimm Kontakt auf — der Code ist offen, die Evidenz ist öffentlich.',
    },
  },
  es: {
    metaTitle: 'PrimeBrick — Casos de uso: Solution Architect',
    metaDescription:
      'Primebrick para Solution Architects: arquitectura modular por layers, deployment como propiedad de contenedores estándar, evidencia de compliance escrita por máquinas.',
    personaBadge: 'Perfil 03 / 06',
    heroTagline: 'Arquitectura que sobrevive.',
    heroIntro:
      'Diseñas sistemas que duran. Primebrick te da una arquitectura modular por layers con límites claros, una infraestructura deliberadamente aburrida y evidencia de compliance escrita por máquinas. Sin rewrites cuando escalas, sin pánico de auditoría cuando llama el regulador.',
    architecture: {
      comment: '// Panorámica de la arquitectura — 5 layers',
      layers: [
        {
          title: 'Presentation Layer',
          body: 'Admin UI con SvelteKit + Shadcn-Svelte, generada a partir de entities. Type-safe con Zod, accesible, responsive.',
        },
        {
          title: 'API Layer',
          body: 'REST + OpenAPI, generada desde el schema. RBAC estructural — las routes declaran su guardia.',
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
          body: 'Contenedores docker estándar para cada componente — la plataforma, microservicios, LLM privado, scanner antivirus. OpenTelemetry, health checks, scanner de compliance.',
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
        title: 'Contenedores por construcción, no contratos cloud',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Cada componente es un contenedor docker estándar — así que el mismo codebase corre en un laptop, un VPS o tu orquestador. Mover infraestructura es un detalle operativo, no un rewrite. Distribuimos la propiedad, nunca templates cloud-específicos no testeados.',
      },
      {
        title: 'Compliance del código al auditor',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: 'Los mapeos ISO 27001, NIS2 y OWASP los escribe el scanner — generados a máquina, nunca compilados a mano. Los informes incluyen evidencia file:line, y la fecha de escaneo impresa en el documento admite su propia frescura. Reproducible, verificable, honesto sobre su edad.',
      },
      {
        title: 'Multi-tenancy, dicha con honestidad',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'Las organizaciones son entidades auditadas de primera clase y el tenant se resuelve en el login — verdad de producción hoy. El enforcement físico del aislamiento en el data layer está diseñado y en roadmap, dicho abiertamente. Configuración por tenant con ConfigTable.',
      },
      {
        title: 'Arquitectura AI-native',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'LLM container privado, pgvector para embeddings. El stack de AI forma parte de la arquitectura, no es un añadido posterior: tus funcionalidades de AI se ejecutan en tu infraestructura, sin enviar datos a APIs de terceros. Diseña para la AI desde el día uno.',
      },
      {
        title: 'Arquitectura abierta, open source',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Licencia MIT, código público. Cada decisión arquitectónica está documentada y es reversible. Ningún framework black-box, ningún «confía en nosotros». Puedes leer, modificar y hacer un fork de cada layer. La arquitectura es transparente por diseño.',
      },
      {
        title: 'Observabilidad integrada',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Trazas de OpenTelemetry, logs estructurados, health checks — ya integrados en el framework. Un único trace ID sigue una petición desde el browser a través de la API, la lógica de dominio y la base de datos. No más reconstrucción manual de logs ni correlación de timestamps entre servidores.',
      },
      {
        title: 'Sin vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'Licencia MIT, self-hosted, corre donde corren contenedores. Tú posees la arquitectura, el código y el deployment. Ningún vendor puede cambiar los precios, deprecar una funcionalidad o cortarte el acceso. Tus decisiones de arquitectura son tuyas, no de tu vendor.',
      },
    ],
    capabilities: [
      'Arquitectura por layers',
      'Multi-tenancy',
      'Contenedores Docker',
      'OpenTelemetry',
      'Scanner de compliance',
      'ISO 27001 / NIS2 / OWASP',
      'pgvector',
      'LLM privado',
      'ConfigTable',
      'Licencia MIT',
      'Escalado con Redis',
    ],
    faqTitle: 'FAQ Solution Architect',
    faq: [
      {
        q: '¿Puedo personalizar los límites de los layers para mi dominio?',
        a: 'Sí. Los límites de layers del framework son el default, no una restricción. Puedes añadir layers (por ejemplo, un integration layer dedicado a APIs externas), dividir el domain layer en bounded contexts o fusionar layers para proyectos más simples. Los decorators y los generadores funcionan independientemente de cómo organices el código.',
      },
      {
        q: '¿Cómo funciona la multi-tenancy en el data layer?',
        a: 'Las organizaciones son entidades auditadas de primera clase y el tenant se resuelve en el login — eso es producción hoy. La configuración por tenant vive en config_entries y se renderiza con ConfigTable. El enforcement físico del aislamiento en el data layer está diseñado y en roadmap: lo decimos abiertamente porque tu evaluación depende de ello.',
      },
      {
        q: '¿Cómo gestiono los requisitos de data residency?',
        a: 'Primebrick es self-hosted — tus datos viven donde decides ejecutarlos, la garantía de residency más fuerte que existe. Para operaciones multi-region despliegas instancias por región: la residency es una decisión operativa tuya, no una promesa del vendor.',
      },
      {
        q: '¿Cómo está resuelta la observabilidad?',
        a: 'OpenTelemetry está integrado en cada layer. Trazas, métricas y logs estructurados se emiten automáticamente. Un único trace ID sigue una petición desde el browser a través de la API, la lógica de dominio y la base de datos. Puedes exportar a cualquier backend compatible con OTLP (Jaeger, Tempo, Datadog, Honeycomb). Los health checks se exponen en un endpoint estándar.',
      },
      {
        q: '¿Hasta qué punto es extensible el scanner de compliance?',
        a: 'El scanner incluye mapeos para ISO 27001, NIS2 y OWASP. Cada control está vinculado a evidencia file:line en el código fuente, y el informe se genera a máquina — reproducible relanzando el escaneo, nunca editado a mano.',
      },
    ],
    bottomCta: {
      title: '¿Listo para diseñar una arquitectura que sobrevive?',
      body: 'Lee la documentación de arquitectura o ponte en contacto — el código es abierto, la evidencia es pública.',
    },
  },
  pt: {
    metaTitle: 'PrimeBrick — Casos de uso: Solution Architect',
    metaDescription:
      'Primebrick para Solution Architects: arquitetura modular por layers, deployment como propriedade de contêineres padrão, evidência de compliance escrita por máquinas.',
    personaBadge: 'Perfil 03 / 06',
    heroTagline: 'Arquitetura que sobrevive.',
    heroIntro:
      'Desenhas sistemas feitos para durar. A Primebrick dá-te uma arquitetura modular por layers com limites claros, uma infraestrutura deliberadamente aborrecida e evidência de compliance escrita por máquinas. Sem rewrites quando escalares, sem pânico de auditoria quando o regulador ligar.',
    architecture: {
      comment: '// Visão geral da arquitetura — 5 layers',
      layers: [
        {
          title: 'Presentation Layer',
          body: 'Admin UI com SvelteKit + Shadcn-Svelte, gerada a partir de entities. Type-safe com Zod, acessível, responsiva.',
        },
        {
          title: 'API Layer',
          body: 'REST + OpenAPI, gerada a partir do schema. RBAC estrutural — as routes declaram a sua guarda.',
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
          body: 'Contêineres docker padrão para cada componente — a plataforma, microsserviços, LLM privado, scanner antivírus. OpenTelemetry, health checks, scanner de compliance.',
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
        title: 'Contêineres por construção, não contratos cloud',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Cada componente é um contêiner docker padrão — por isso o mesmo codebase corre num portátil, num VPS ou no teu orquestrador. Mover infraestrutura é um detalhe operacional, não um rewrite. Distribuímos a propriedade, nunca templates cloud-específicos não testados.',
      },
      {
        title: 'Compliance do código ao auditor',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: 'Os mapeamentos ISO 27001, NIS2 e OWASP são escritos pelo scanner — gerados a máquina, nunca compilados à mão. Os relatórios incluem evidência file:line, e a data de escaneamento impressa no documento admite a sua própria frescura. Reproduzível, verificável, honesto sobre a sua idade.',
      },
      {
        title: 'Multi-tenancy, dita com honestidade',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: 'As organizações são entidades auditadas de primeira classe e o tenant resolve-se no login — verdade de produção hoje. O enforcement físico do isolamento no data layer está desenhado e no roadmap, dito abertamente. Definições por tenant com ConfigTable.',
      },
      {
        title: 'Arquitetura AI-native',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'LLM container privado, pgvector para embeddings. O stack de AI faz parte da arquitetura, não é um acrescento posterior: as tuas funcionalidades de AI correm na tua infraestrutura, sem enviar dados a APIs de terceiros. Desenha para a AI desde o dia um.',
      },
      {
        title: 'Arquitetura aberta, open source',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Licença MIT, código público. Cada decisão arquitetónica está documentada e é reversível. Nenhum framework black-box, nenhum «confia em nós». Podes ler, modificar e fazer um fork de cada layer. A arquitetura é transparente por conceção.',
      },
      {
        title: 'Observabilidade integrada',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Traces OpenTelemetry, logs estruturados, health checks — já integrados no framework. Um único trace ID acompanha um pedido do browser através da API, da lógica de domínio e da base de dados. Chega de reconstrução manual de logs e de correlação de timestamps entre servidores.',
      },
      {
        title: 'Sem vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'Licença MIT, self-hosted, corre onde contêineres correm. És dono da arquitetura, do código e do deployment. Nenhum vendor pode mudar preços, deprecar uma funcionalidade ou cortar-te o acesso. As tuas decisões de arquitetura são tuas, não do teu vendor.',
      },
    ],
    capabilities: [
      'Arquitetura por layers',
      'Multi-tenancy',
      'Contêineres Docker',
      'OpenTelemetry',
      'Scanner de compliance',
      'ISO 27001 / NIS2 / OWASP',
      'pgvector',
      'LLM privado',
      'ConfigTable',
      'Licença MIT',
      'Escalabilidade com Redis',
    ],
    faqTitle: 'FAQ Solution Architect',
    faq: [
      {
        q: 'Posso personalizar os limites dos layers para o meu domínio?',
        a: 'Podes. Os limites de layers do framework são o default, não uma restrição. Podes adicionar layers (por exemplo, um integration layer dedicado a APIs externas), dividir o domain layer em bounded contexts ou fundir layers em projetos mais simples. Os decorators e os geradores funcionam independentemente de como organizares o código.',
      },
      {
        q: 'Como funciona a multi-tenancy no data layer?',
        a: 'As organizações são entidades auditadas de primeira classe e o tenant resolve-se no login — isso é produção hoje. As definições por tenant vivem em config_entries e renderizam pelo ConfigTable. O enforcement físico do isolamento no data layer está desenhado e no roadmap: dizemo-lo abertamente porque a tua avaliação depende disso.',
      },
      {
        q: 'Como lido com os requisitos de data residency?',
        a: 'A Primebrick é self-hosted — os teus dados vivem onde decides executá-los, a garantia de residency mais forte que existe. Para operações multi-region fazes deploy de instâncias por região: a residency é uma decisão operacional tua, não uma promessa do vendor.',
      },
      {
        q: 'Como está resolvida a observabilidade?',
        a: 'OpenTelemetry está integrado em cada layer. Traces, métricas e logs estruturados são emitidos automaticamente. Um único trace ID acompanha um pedido do browser através da API, da lógica de domínio e da base de dados. Podes exportar para qualquer backend compatível com OTLP (Jaeger, Tempo, Datadog, Honeycomb). Os health checks são expostos num endpoint padrão.',
      },
      {
        q: 'Até que ponto é extensível o scanner de compliance?',
        a: 'O scanner inclui mapeamentos para ISO 27001, NIS2 e OWASP. Cada controlo está ligado a evidência file:line no código-fonte, e o relatório é gerado a máquina — reproduzível relançando o scan, nunca editado à mão.',
      },
    ],
    bottomCta: {
      title: 'Pronto para desenhar uma arquitetura que sobrevive?',
      body: 'Lê a documentação de arquitetura ou entra em contacto — o código é aberto, a evidência é pública.',
    },
  },
  fr: {
    metaTitle: "PrimeBrick — Cas d'usage : Solution Architect",
    metaDescription:
      "Primebrick pour les Solution Architects : architecture modulaire par layers, deployment comme propriété de conteneurs standards, évidence de compliance écrite par les machines.",
    personaBadge: 'Profil 03 / 06',
    heroTagline: 'Une architecture qui survit.',
    heroIntro:
      "Tu conçois des systèmes qui durent. Primebrick te donne une architecture modulaire par layers avec des frontières claires, une infrastructure délibérément ennuyeuse et une évidence de compliance écrite par les machines. Pas de rewrite quand tu scales, pas de panique audit quand le régulateur appelle.",
    architecture: {
      comment: "// Vue d'ensemble de l'architecture — 5 layers",
      layers: [
        {
          title: 'Presentation Layer',
          body: 'Admin UI SvelteKit + Shadcn-Svelte, générée à partir des entities. Type-safe avec Zod, accessible, responsive.',
        },
        {
          title: 'API Layer',
          body: 'REST + OpenAPI, générée à partir du schema. RBAC structurel — les routes déclarent leur garde.',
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
          body: 'Conteneurs docker standards pour chaque composant — la plateforme, microservices, LLM privé, scanner antivirus. OpenTelemetry, health checks, scanner de compliance.',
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
        title: 'Conteneurs par construction, pas contrats cloud',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: "Chaque composant est un conteneur docker standard — donc le même codebase tourne sur un laptop, un VPS ou ton orchestrateur. Déplacer l'infrastructure est un détail opérationnel, pas un rewrite. Nous livrons la propriété, jamais des templates cloud-spécifiques non testés.",
      },
      {
        title: "Compliance : du code à l'auditeur",
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: "Les mappings ISO 27001, NIS2 et OWASP sont écrits par le scanner — générés à la machine, jamais compilés à la main. Les rapports incluent des preuves file:line, et la date de scan imprimée sur le document admet sa propre fraîcheur. Reproductible, vérifiable, honnête sur son âge.",
      },
      {
        title: 'Multi-tenancy, dite honnêtement',
        icon: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>',
        body: "Les organisations sont des entités auditées de première classe et le tenant se résout au login — vérité de production aujourd'hui. L'enforcement physique de l'isolation dans le data layer est conçu et en roadmap, dit ouvertement. Paramètres par tenant via ConfigTable.",
      },
      {
        title: 'Architecture AI-native',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: "LLM container privé, pgvector pour les embeddings. Le stack AI fait partie de l'architecture, pas un ajout postérieur : tes fonctionnalités AI tournent sur ton infrastructure, sans envoyer de données à des API tierces. Conçois pour l'AI dès le premier jour.",
      },
      {
        title: 'Architecture ouverte, open source',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: "Licence MIT, code public. Chaque décision architecturale est documentée et réversible. Pas de framework black-box, pas de « fais-nous confiance ». Tu peux lire, modifier et faire un fork de chaque layer. L'architecture est transparente par conception.",
      },
      {
        title: 'Observabilité intégrée',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: "Traces OpenTelemetry, logs structurés, health checks — tout est câblé dans le framework. Un seul trace ID suit une requête du browser à travers l'API, la logique métier et la base de données. Plus besoin de recoller les logs ni de corréler les timestamps entre serveurs.",
      },
      {
        title: 'Aucun vendor lock-in',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: "Licence MIT, self-hosted, tourne partout où les conteneurs tournent. Tu possèdes l'architecture, le code et le deployment. Aucun vendor ne peut changer les prix, déprécier une fonctionnalité ou te couper l'accès. Tes décisions d'architecture t'appartiennent, elles ne sont pas celles de ton vendor.",
      },
    ],
    capabilities: [
      'Architecture par layers',
      'Multi-tenancy',
      'Conteneurs Docker',
      'OpenTelemetry',
      'Scanner de compliance',
      'ISO 27001 / NIS2 / OWASP',
      'pgvector',
      'LLM privé',
      'ConfigTable',
      'Licence MIT',
      'Scaling avec Redis',
    ],
    faqTitle: 'FAQ Solution Architect',
    faq: [
      {
        q: 'Puis-je personnaliser les frontières des layers pour mon domaine ?',
        a: "Oui. Les frontières de layers du framework sont le default, pas une contrainte. Tu peux ajouter des layers (par exemple un integration layer dédié aux API externes), diviser le domain layer en bounded contexts ou fusionner des layers pour des projets plus simples. Les decorators et les générateurs fonctionnent peu importe la façon dont tu organises le code.",
      },
      {
        q: 'Comment fonctionne la multi-tenancy dans le data layer ?',
        a: "Les organisations sont des entités auditées de première classe et le tenant se résout au login — c'est la production aujourd'hui. Les paramètres par tenant vivent dans config_entries et se rendent via ConfigTable. L'enforcement physique de l'isolation dans le data layer est conçu et en roadmap : nous le disons ouvertement parce que ton évaluation en dépend.",
      },
      {
        q: 'Comment gérer les exigences de data residency ?',
        a: "Primebrick est self-hosted — tes données vivent là où tu décides de les exécuter, la garantie de residency la plus forte qui existe. Pour des opérations multi-region tu déploies des instances par région : la residency est un choix opérationnel qui t'appartient, pas une promesse de vendor.",
      },
      {
        q: "Quelle est l'approche d'observabilité ?",
        a: "OpenTelemetry est câblé dans chaque layer. Traces, métriques et logs structurés sont émis automatiquement. Un seul trace ID suit une requête du browser à travers l'API, la logique métier et la base de données. Tu peux exporter vers n'importe quel backend compatible OTLP (Jaeger, Tempo, Datadog, Honeycomb). Les health checks sont exposés sur un endpoint standard.",
      },
      {
        q: 'Dans quelle mesure le scanner de compliance est-il extensible ?',
        a: 'Le scanner est livré avec des mappings ISO 27001, NIS2 et OWASP. Chaque contrôle est relié à une preuve file:line dans le code source, et le rapport est généré à la machine — reproductible en relançant le scan, jamais édité à la main.',
      },
    ],
    bottomCta: {
      title: 'Prêt à concevoir une architecture qui survit ?',
      body: "Lis la documentation d'architecture ou contacte-nous — le code est ouvert, l'évidence est publique.",
    },
  },
};
