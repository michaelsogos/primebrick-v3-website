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
  it: {
    metaTitle: "PrimeBrick — Casi d'Uso: CTO",
    metaDescription:
      "Primebrick per CTO: velocità senza lock-in. Licenza MIT, codice verificabile, deploy ovunque. Rilascia più in fretta, supera gli audit, scala dal MVP all'enterprise.",
    personaBadge: 'Profilo 04 / 06',
    heroTagline: 'Velocità senza lock-in.',
    heroIntro:
      "Sei tu a rispondere di velocità, costi e rischio. Primebrick ha licenza MIT, è ispezionabile, puoi fare deploy ovunque e include già le funzionalità di sicurezza e compliance che gli auditor ti chiederanno — senza bisogno di un platform team che le costruisca e le mantenga. Hai la velocità di una startup con la postura di sicurezza di un'enterprise.",
    executive: {
      comment: '// Panoramica executive',
      metrics: [
        { label: 'Tempo al primo deploy', value: '2 giorni', note: 'contro una media di settore di 6 settimane' },
        { label: 'Costo di licenza', value: '$0', note: 'MIT, zero royalty' },
        { label: 'Copertura compliance', value: 'ISO + NIS2', note: 'scansione automatica' },
        { label: 'Vendor lock-in', value: 'Zero', note: 'self-hosted' },
      ],
    },
    changes: [
      {
        title: 'Rilascia più in fretta senza un platform team',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Auth, RBAC, multi-tenancy, osservabilità e scansione di compliance sono già integrate. Il tuo product team rilascia funzionalità dal giorno uno, non infrastruttura. Non devi assumere un platform team dedicato prima di poter rilasciare il prodotto.',
      },
      {
        title: 'Riduci il rischio dei vendor',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: 'Open source con licenza MIT. Codice pubblico, decisioni documentate e nessun costo per utente o per richiesta. Puoi ispezionare, modificare e ospitarlo in autonomia. Se il progetto sparisse domani, avresti comunque il codice e il diritto di usarlo.',
      },
      {
        title: 'Supera gli audit con report generati',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: "I report su sicurezza, accessibilità e postura di compliance sono generati da dati di scansione reali, non da fogli di calcolo di autovalutazione. Consegna il PDF all'auditor e indica le evidenze file:line. I report ISO 27001, NIS2, OWASP e il VPAT di accessibilità si aggiornano a ogni build.",
      },
      {
        title: "Scala dal MVP all'enterprise",
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Parti da un singolo container su un laptop. Passa a un setup multi-istanza, multi-region o on-prem senza cambiare il codice applicativo. Lo stesso codebase gira a ogni stadio di crescita della tua azienda. Non ti troverai mai a riscrivere tutto perché "il framework non scala più".',
      },
      {
        title: 'Dati e IP restano tuoi',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Self-hosted sulla tua infrastruttura. Nessun vendor ha accesso ai tuoi dati, ai tuoi log o alle informazioni dei clienti. La tua proprietà intellettuale resta tua — la licenza MIT permette esplicitamente uso commerciale, modifica e ridistribuzione.',
      },
      {
        title: 'Assumi per il potenziale, non per la conoscenza del framework interno',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: "L'onboarding in ore, non settimane, significa poter assumere per conoscenza del business e maturità ingegneristica, non perché qualcuno ha memorizzato il nostro framework interno. Allarghi il bacino di talenti invece di restringerlo.",
      },
      {
        title: 'Prevedibilità del budget',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: "Nessun costo per utente, nessun costo per richiesta, nessuna sorpresa sui prezzi. La licenza MIT significa che il tuo costo è solo l'infrastruttura su cui scegli di farlo girare. Quando passi da 10 a 10,000 utenti, il costo di licenza resta zero.",
      },
      {
        title: "Con l'open source, la community risolve",
        icon: '<path d="M17 8l4 4m0 0l-4 4m4-4H3"/>',
        body: 'Codice pubblico, issue pubbliche, ADR pubblici. Le vulnerabilità di sicurezza vengono individuate e corrette in pubblico, non nascoste dietro lo SLA di un ticket di supporto del vendor. Raccogli i frutti del lavoro di ogni team che ha usato Primebrick prima di te.',
      },
    ],
    roi: {
      title: 'Il ROI nel dettaglio',
      headers: { item: 'Voce', before: 'Prima (fai da te o proprietario)', primebrick: 'Con Primebrick' },
      rows: [
        {
          item: 'Platform team (2 FTE)',
          before: '$200k–$400k / anno (US)<br>€100k–€200k / anno (EU)',
          primebrick: '$0 — non necessario',
        },
        {
          item: 'Costi di licenza',
          before: '$10–$100 / utente / mese<br>(10–100 utenti = $1k–$10k / mese)',
          primebrick: '$0 — licenza MIT',
        },
        { item: 'Sviluppo auth + RBAC', before: '2–4 sprint', primebrick: '0 — già nel framework' },
        { item: 'Preparazione compliance', before: '4–8 settimane di consulenza', primebrick: '0 — generata automaticamente' },
        { item: 'Time to market', before: '8–16 settimane', primebrick: '2–5 giorni' },
        {
          item: 'Risparmio del primo anno',
          before: '~$212k–$520k + 3 mesi di ritardo',
          primebrick: '~$212k–$520k risparmiati, con rilascio in pochi giorni',
        },
      ],
    },
    riskMatrix: {
      title: 'Matrice del rischio',
      cards: [
        {
          title: 'Rischio di vendor lock-in',
          before: 'Prima: un SaaS proprietario può alzare i prezzi, deprecare funzionalità o chiudere.',
          primebrick: 'Con Primebrick: licenza MIT, il codice è tuo, self-hosted. Zero lock-in.',
        },
        {
          title: 'Rischio compliance',
          before: 'Prima: fogli di calcolo di autovalutazione, giri di consulenza, sorprese in audit.',
          primebrick: 'Con Primebrick: scansione automatica di ISO 27001, NIS2 e OWASP con evidenze file:line.',
        },
        {
          title: 'Rischio di scalabilità',
          before: 'Prima: riscrivi quando superi il framework o il piano del vendor.',
          primebrick: 'Con Primebrick: stesso codice dal laptop a K8s fino al deploy multi-region. Cambio di config, non riscrittura.',
        },
        {
          title: 'Rischio talenti',
          before: 'Prima: assumere persone che conoscono il tuo framework interno restringe il bacino.',
          primebrick: 'Con Primebrick: convenzioni documentate, onboarding in ore, bacino di talenti più ampio.',
        },
        {
          title: 'Rischio sulla sovranità dei dati',
          before: 'Prima: il vendor archivia i tuoi dati nella sua region, senza controllo da parte tua.',
          primebrick: 'Con Primebrick: self-hosted, i dati restano nella tua region, nessun accesso da parte del vendor.',
        },
        {
          title: 'Rischio roadmap',
          before: 'Prima: la tua roadmap dipende dalla roadmap del vendor e dalle sue priorità.',
          primebrick: 'Con Primebrick: la roadmap è tua. Il framework è una fondazione, non una dipendenza.',
        },
      ],
    },
    auditorFlow: {
      title: "Dal codice all'auditor",
      steps: [
        {
          label: 'Passo 1',
          title: 'Build',
          body: 'Lo sviluppatore esegue il commit del codice. La CI esegue lint, controllo dei tipi, test e scanner di compliance.',
          icon: '<path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/>',
        },
        {
          label: 'Passo 2',
          title: 'Scansione',
          body: 'Lo scanner mappa i controlli ISO 27001, NIS2 e OWASP sulle evidenze file:line nel codice sorgente.',
          icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        },
        {
          label: 'Passo 3',
          title: 'Report',
          body: 'Viene generato un PDF con testo del controllo, evidenze, stato e timestamp della scansione. Riproducibile.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
        {
          label: 'Passo 4',
          title: 'Audit',
          body: "Inoltri il PDF. L'auditor verifica le evidenze al riferimento file:line. Nessun giro infinito di fogli di calcolo.",
          icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        },
      ],
    },
    capabilities: [
      'Licenza MIT',
      'Multi-tenancy',
      'Scanner di compliance',
      'Accessibilità VPAT',
      'Passkeys / MFA',
      'Self-hosted',
      'Deploy multi-cloud',
      'OpenTelemetry',
      'ADR',
      'Template Terraform',
      'Docker / K8s',
      'pgvector',
    ],
    quote: {
      text: 'Abbiamo smesso di stanziare budget per un platform team e abbiamo iniziato a stanziarlo per il prodotto. I report di compliance da soli ci hanno risparmiato un quarto del tempo dei consulenti. La licenza MIT significa che non dovrò mai spiegare al board cosa succede se alzano i prezzi.',
      attribution: '— CTO, SaaS Series B',
    },
    faqTitle: 'FAQ CTO',
    faq: [
      {
        q: 'Che effetto ha la licenza MIT sulla nostra proprietà intellettuale?',
        a: 'La licenza MIT si applica al framework Primebrick, non al codice che scrivi sopra. Il codice del tuo prodotto, le tue entity, la tua business logic: la proprietà intellettuale è tutta tua, sotto la licenza che scegli. La licenza MIT dice semplicemente che puoi usare, modificare e distribuire Primebrick liberamente, anche in prodotti commerciali.',
      },
      {
        q: 'E se il progetto Primebrick sparisse?',
        a: 'Hai comunque il codice. La licenza MIT è irrevocabile — una volta pubblicato sotto MIT, resta MIT. Se i maintainer smettessero di lavorarci, puoi farne un fork, mantenerlo in autonomia o assumere qualcuno che lo mantenga. Il codice che Primebrick ha generato per la tua app continua a funzionare.',
      },
      {
        q: "Come gestite la compliance sull'accessibilità?",
        a: "Primebrick include un VPAT e l'admin UI è costruita secondo lo standard WCAG 2.1 AA. Lo scanner di compliance rileva i problemi di accessibilità più comuni nei componenti generati. Ricevi il VPAT in PDF, pronto da consegnare a procurement o legal.",
      },
      {
        q: 'Possiamo avere un contratto di supporto o il supporto è solo community?',
        a: "Il framework è supportato dalla community tramite le issue su GitHub. Supporto commerciale, formazione e aiuto all'implementazione sono disponibili — contattaci per i dettagli. Il codice stesso è completamente aperto e ispezionabile, quindi il tuo team può diagnosticare e correggere i problemi in autonomia.",
      },
      {
        q: "Che differenza c'è rispetto all'acquisto di un admin panel SaaS proprietario?",
        a: "Un admin panel SaaS proprietario è più veloce da avviare ma più lento da personalizzare, e comporta prezzi per utente ($10–$100 / mese / utente), problemi di data residency e vendor lock-in. A 100 utenti sono $12k–$120k / anno solo di licenze. Primebrick richiede un giorno di setup invece di un'ora, ma dopo quel giorno il codice è tuo, lo ospiti dove vuoi, paghi $0 di costi di licenza e puoi personalizzare qualsiasi cosa.",
      },
    ],
    bottomCta: {
      title: 'Pronto a ridurre i rischi della tua roadmap?',
      body: 'Parliamo di come Primebrick può adattarsi alla tua timeline, al tuo budget e al tuo calendario degli audit.',
    },
  },
};
