import type { HubCopy, LangCopy } from './types';

export const hubCopy: LangCopy<HubCopy> = {
  en: {
    metaTitle: 'PrimeBrick — Use Cases',
    metaDescription:
      'Primebrick use cases by persona — Visionary Entrepreneur, CTO, Solution Architect, Tech Leader, Developer, SOC Team.',
    badge: 'Use Cases',
    heroTitle: 'Who builds with Primebrick?',
    heroSubtitle:
      "Six personas, one framework. Whether you're chasing the vision, owning the budget, designing the architecture, leading the team, writing the code, or watching the logs — Primebrick meets you where you are.",
    explore: 'Explore',
    howItWorksTitle: 'How it works',
    steps: [
      {
        title: 'Scaffold',
        body: 'Generate your app with one command. Auth, RBAC, multi-tenancy, observability and compliance scanning are already wired in.',
      },
      {
        title: 'Build',
        body: 'Define entities with decorators. The framework generates CRUD, API routes, admin UI, tests and migrations. You write business logic.',
      },
      {
        title: 'Ship',
        body: 'Deploy to Docker, Kubernetes, AWS, Azure Container Apps, GCP Cloud Run, or Alibaba Cloud ACK. The compliance scanner generates audit-ready PDFs on every build.',
      },
    ],
    ctaTitle: 'Ready to see your persona?',
    ctaBody: 'Pick the role that matches yours and dive into the details — benefits, workflows, comparisons and FAQs.',
    ctaPrimary: 'Start with Visionary Entrepreneur',
    ctaContact: 'Get in touch',
  },
  it: {
    metaTitle: "PrimeBrick — Casi d'Uso",
    metaDescription:
      "I casi d'uso di Primebrick per profilo — Imprenditore Visionario, CTO, Solution Architect, Tech Leader, Developer, SOC Team.",
    badge: "Casi d'Uso",
    heroTitle: 'Chi costruisce con Primebrick?',
    heroSubtitle:
      'Sei profili, un framework. Che tu stia inseguendo la visione, governando il budget, disegnando la tua architettura, guidando il team, scrivendo il codice o leggendo i log — Primebrick ti incontra dove sei.',
    explore: 'Esplora',
    howItWorksTitle: 'Come funziona',
    steps: [
      {
        title: 'Genera',
        body: "Genera l'applicazione con un solo comando. Auth, RBAC, multi-tenancy, osservabilità e scansione di compliance sono già integrati.",
      },
      {
        title: 'Costruisci',
        body: 'Definisci le entity con i decorator. Il framework genera CRUD, API route, admin UI, test e migrazioni. Tu scrivi la business logic.',
      },
      {
        title: 'Rilascia',
        body: 'Deploy su Docker, Kubernetes, AWS, Azure Container Apps, GCP Cloud Run o Alibaba Cloud ACK. Il compliance scanner genera PDF audit-ready a ogni build.',
      },
    ],
    ctaTitle: 'Pronto a scoprire il tuo profilo?',
    ctaBody: 'Scegli il ruolo più vicino al tuo e scendi nei dettagli — benefici, workflow, confronti e FAQ.',
    ctaPrimary: 'Inizia da Imprenditore Visionario',
    ctaContact: 'Contattaci',
  },
};
