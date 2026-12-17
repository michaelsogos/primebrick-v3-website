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
  de: {
    metaTitle: 'PrimeBrick — Anwendungsfälle: CTO',
    metaDescription:
      'Primebrick für CTOs: Geschwindigkeit ohne Lock-in. MIT-lizenziert, überprüfbar, überall deploybar. Liefere schneller aus, bestehe Audits, skaliere vom MVP zum Enterprise.',
    personaBadge: 'Profil 04 / 06',
    heroTagline: 'Geschwindigkeit ohne Lock-in.',
    heroIntro:
      'Du trägst die Verantwortung für Geschwindigkeit, Kosten und Risiko. Primebrick ist MIT-lizenziert, überprüfbar, überall deploybar und bringt die Sicherheits- und Compliance-Funktionen mit, die deine Audits verlangen werden — ohne ein Platform Team, das sie bauen und pflegen muss. Du bekommst die Geschwindigkeit eines Startups mit der Sicherheitslage eines Enterprises.',
    executive: {
      comment: '// Executive-Überblick',
      metrics: [
        { label: 'Zeit bis zum ersten Deploy', value: '2 Tage', note: 'gegenüber 6 Wochen Branchenschnitt' },
        { label: 'Lizenzkosten', value: '$0', note: 'MIT, keine Lizenzgebühren' },
        { label: 'Compliance-Abdeckung', value: 'ISO + NIS2', note: 'automatisch gescannt' },
        { label: 'Vendor-Lock-in', value: 'Null', note: 'self-hosted' },
      ],
    },
    changes: [
      {
        title: 'Liefere schneller aus, ohne ein Platform Team',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Auth, RBAC, Multi-tenancy, Observability und Compliance-Scanning sind bereits eingebaut. Dein Product Team liefert vom ersten Tag an Features statt Infrastruktur. Du musst kein dediziertes Platform Team einstellen, bevor du dein Produkt ausliefern kannst.',
      },
      {
        title: 'Reduziere das Risiko von Vendor-Entscheidungen',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: 'Open Source mit MIT-Lizenz. Öffentlicher Code, dokumentierte Entscheidungen und keine Gebühren pro Seat oder Request. Du kannst ihn auditieren, anpassen und selbst hosten. Wenn das Projekt morgen verschwindet, hast du immer noch den Code und das Recht, ihn zu nutzen.',
      },
      {
        title: 'Bestehe Audits mit generierten Reports',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Reports zu Sicherheit, Barrierefreiheit und Compliance-Posture werden aus echten Scan-Daten generiert, nicht aus Self-Assessment-Tabellen. Gib das PDF deinem Auditor und verweise auf die file:line-Nachweise. Die Reports zu ISO 27001, NIS2, OWASP und der VPAT-Report zu Barrierefreiheit werden bei jedem Build aktualisiert.',
      },
      {
        title: 'Skaliere vom MVP zum Enterprise',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Beginne mit einem einzigen Container auf einem Laptop. Wechsle zu multi-instance, multi-region oder on-prem, ohne den Anwendungscode zu ändern. Derselbe Code läuft in jeder Wachstumsphase deines Unternehmens. Du wirst nie alles neu schreiben müssen, weil „unser Framework nicht mehr skaliert“.',
      },
      {
        title: 'Deine Daten, deine IP',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Self-hosted auf deiner eigenen Infrastruktur. Kein Vendor hat Zugriff auf deine Daten, deine Logs oder deine Kundeninformationen. Deine IP gehört weiterhin dir — die MIT-Lizenz erlaubt ausdrücklich kommerzielle Nutzung, Änderung und Weitergabe.',
      },
      {
        title: 'Stelle für Potenzial ein, nicht für Kenntnisse deines internen Frameworks',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'Onboarding in Stunden statt Wochen bedeutet, dass du für Domänenwissen und technisches Urteilsvermögen einstellen kannst, nicht dafür, ob jemand „unser internes Framework auswendig kann“. Du erweiterst den Talentpool, statt ihn zu verkleinern.',
      },
      {
        title: 'Budgetplanbarkeit',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'Keine Kosten pro Seat, keine Kosten pro Request, keine Preisüberraschungen. Die MIT-Lizenz bedeutet: Deine Kosten sind die Infrastruktur, auf der du Primebrick laufen lässt — mehr nicht. Wenn du von 10 auf 10,000 Nutzer skalierst, bleiben deine Lizenzkosten bei null.',
      },
      {
        title: 'Open Source bedeutet: Die Community löst Probleme',
        icon: '<path d="M17 8l4 4m0 0l-4 4m4-4H3"/>',
        body: 'Öffentlicher Code, öffentliche Issues, öffentliche ADRs. Sicherheitslücken werden offen gefunden und behoben, nicht hinter dem Support-Ticket-SLA eines Vendors versteckt. Du profitierst von jedem Team, das Primebrick vor dir nutzt.',
      },
    ],
    roi: {
      title: 'ROI im Detail',
      headers: { item: 'Position', before: 'Vorher (DIY oder proprietär)', primebrick: 'Mit Primebrick' },
      rows: [
        {
          item: 'Platform Team (2 FTE)',
          before: '$200k–$400k / Jahr (US)<br>€100k–€200k / Jahr (EU)',
          primebrick: '$0 — nicht nötig',
        },
        {
          item: 'Lizenzgebühren',
          before: '$10–$100 / Nutzer / Monat<br>(10–100 Nutzer = $1k–$10k / Monat)',
          primebrick: '$0 — MIT-Lizenz',
        },
        { item: 'Auth + RBAC entwickeln', before: '2–4 Sprints', primebrick: '0 — im Framework enthalten' },
        { item: 'Compliance-Vorbereitung', before: '4–8 Wochen Beratung', primebrick: '0 — automatisch generiert' },
        { item: 'Time to market', before: '8–16 Wochen', primebrick: '2–5 Tage' },
        {
          item: 'Einsparungen im Jahr 1',
          before: '~$212k–$520k + 3 Monate Verzögerung',
          primebrick: '~$212k–$520k gespart, Auslieferung in wenigen Tagen',
        },
      ],
    },
    riskMatrix: {
      title: 'Risikomatrix',
      cards: [
        {
          title: 'Vendor-Lock-in-Risiko',
          before: 'Vorher: Ein proprietärer SaaS-Anbieter kann Preise erhöhen, Funktionen entfernen oder den Dienst einstellen.',
          primebrick: 'Mit Primebrick: MIT-Lizenz, der Code gehört dir, self-hosted. Zero Lock-in.',
        },
        {
          title: 'Compliance-Risiko',
          before: 'Vorher: Self-Assessment-Tabellen, Beraterrunden, Überraschungen im Audit.',
          primebrick: 'Mit Primebrick: automatisch gescannte ISO 27001-, NIS2- und OWASP-Kontrollen mit file:line-Nachweisen.',
        },
        {
          title: 'Skalierungsrisiko',
          before: 'Vorher: Rewrite, wenn du aus dem Framework oder dem Plan des Vendors herauswächst.',
          primebrick: 'Mit Primebrick: derselbe Code vom Laptop bis K8s und multi-region. Config-Änderung, kein Rewrite.',
        },
        {
          title: 'Talentrisiko',
          before: 'Vorher: Menschen einzustellen, die dein internes Framework kennen, verkleinert den Pool.',
          primebrick: 'Mit Primebrick: dokumentierte Konventionen, Onboarding in Stunden, größerer Talentpool.',
        },
        {
          title: 'Risiko der Datenhoheit',
          before: 'Vorher: Der Vendor speichert deine Daten in seiner Region, du kannst es nicht kontrollieren.',
          primebrick: 'Mit Primebrick: self-hosted, Daten fest an deine Region gebunden, kein Vendor-Zugriff.',
        },
        {
          title: 'Roadmap-Risiko',
          before: 'Vorher: Deine Roadmap hängt von der Roadmap und den Prioritäten eines Vendors ab.',
          primebrick: 'Mit Primebrick: Die Roadmap gehört dir. Das Framework ist ein Fundament, keine Abhängigkeit.',
        },
      ],
    },
    auditorFlow: {
      title: 'Vom Code zum Auditor',
      steps: [
        {
          label: 'Schritt 1',
          title: 'Build',
          body: 'Ein Developer committet Code. Die CI führt Lint, Typechecks, Tests und den Compliance-Scanner aus.',
          icon: '<path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/>',
        },
        {
          label: 'Schritt 2',
          title: 'Scan',
          body: 'Der Scanner mappt ISO 27001-, NIS2- und OWASP-Kontrollen auf file:line-Nachweise im Quellcode.',
          icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        },
        {
          label: 'Schritt 3',
          title: 'Report',
          body: 'Ein PDF mit Kontrollbeschreibung, Nachweisen, Status und Scan-Zeitstempel wird generiert. Reproduzierbar.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
        {
          label: 'Schritt 4',
          title: 'Audit',
          body: 'Leite das PDF weiter. Der Auditor verifiziert die Nachweise anhand von file:line. Kein Tabellen-Ping-Pong.',
          icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        },
      ],
    },
    capabilities: [
      'MIT-Lizenz',
      'Multi-tenancy',
      'Compliance-Scanner',
      'VPAT-Barrierefreiheit',
      'Passkeys / MFA',
      'Self-hosted',
      'Multi-Cloud-Deploy',
      'OpenTelemetry',
      'ADRs',
      'Terraform-Templates',
      'Docker / K8s',
      'pgvector',
    ],
    quote: {
      text: 'Wir haben aufgehört, Budget für ein Platform Team einzuplanen, und angefangen, Budget fürs Produkt einzuplanen. Allein die Compliance-Reports haben uns ein Viertel der Beraterzeit erspart. Die MIT-Lizenz bedeutet, dass ich meinem Board nie erklären muss, was passiert, wenn ein Vendor die Preise erhöht.',
      attribution: '— CTO, Series B SaaS',
    },
    faqTitle: 'CTO-FAQ',
    faq: [
      {
        q: 'Wie wirkt sich die MIT-Lizenz auf unsere IP aus?',
        a: 'Die MIT-Lizenz gilt für das Primebrick-Framework selbst, nicht für den Code, den du darauf schreibst. Dein Produktcode, deine Entities, deine business logic — das ist deine IP, unter der Lizenz, die du wählst. Die MIT-Lizenz sagt nur, dass du Primebrick frei nutzen, modifizieren und verteilen darfst, auch in kommerziellen Produkten.',
      },
      {
        q: 'Was passiert, wenn das Projekt Primebrick verschwindet?',
        a: 'Du hast immer noch den Code. Die MIT-Lizenz ist unwiderruflich — einmal unter MIT veröffentlicht, bleibt sie MIT. Wenn die Maintainer die Arbeit einstellen, kannst du einen Fork machen, ihn selbst pflegen oder jemanden dafür anstellen. Der Code, den Primebrick für deine App generiert hat, läuft weiter.',
      },
      {
        q: 'Wie handhabt Primebrick Compliance für Barrierefreiheit?',
        a: 'Primebrick wird mit einem VPAT ausgeliefert, und die Admin UI ist nach WCAG 2.1 AA gebaut. Der Compliance-Scanner prüft die generierten Komponenten auf häufige Probleme mit Barrierefreiheit. Du erhältst das VPAT als PDF, bereit für Procurement oder Legal.',
      },
      {
        q: 'Können wir einen Supportvertrag bekommen, oder gibt es nur Community-Support?',
        a: 'Das Framework wird von der Community über GitHub Issues unterstützt. Kommerzieller Support, Training und Implementierungshilfe sind verfügbar — kontaktiere uns für Details. Der Code selbst ist vollständig offen und überprüfbar, sodass dein Team Probleme unabhängig debuggen und beheben kann.',
      },
      {
        q: 'Wie schlägt sich das im Vergleich zum Kauf eines proprietären SaaS-Admin-Panels?',
        a: 'Ein proprietäres SaaS-Admin-Panel startet schneller, lässt sich aber langsamer anpassen und bringt Preise pro Seat ($10–$100 / Monat / Nutzer), Fragen zur Datenresidenz und Vendor-Lock-in mit. Bei 100 Nutzern sind das allein $12k–$120k / Jahr an Lizenzgebühren. Primebrick braucht einen Tag Setup statt einer Stunde, aber nach diesem Tag gehört dir der Code, du hostest ihn, wo du willst, zahlst $0 an Lizenzgebühren und kannst alles anpassen.',
      },
    ],
    bottomCta: {
      title: 'Bereit, das Risiko aus deiner Roadmap zu nehmen?',
      body: 'Lass uns darüber sprechen, wie Primebrick zu deiner Timeline, deinem Budget und deinem Audit-Kalender passt.',
    },
  },
  es: {
    metaTitle: 'PrimeBrick — Casos de uso: CTO',
    metaDescription:
      'Primebrick para CTOs: velocidad sin lock-in. Licencia MIT, código auditable, deploy en cualquier lugar. Entrega más rápido, supera auditorías, escala del MVP a enterprise.',
    personaBadge: 'Perfil 04 / 06',
    heroTagline: 'Velocidad sin lock-in.',
    heroIntro:
      'Tú eres responsable de la velocidad, el coste y el riesgo. Primebrick tiene licencia MIT, es inspeccionable, permite hacer deploy en cualquier lugar e incluye las funcionalidades de seguridad y compliance que tus auditores pedirán — sin necesidad de un platform team que las construya y las mantenga. Tienes la velocidad de una startup con la postura de seguridad enterprise.',
    executive: {
      comment: '// Resumen ejecutivo',
      metrics: [
        { label: 'Tiempo hasta el primer deploy', value: '2 días', note: 'frente a una media del sector de 6 semanas' },
        { label: 'Coste de licencia', value: '$0', note: 'MIT, sin royalties' },
        { label: 'Cobertura de compliance', value: 'ISO + NIS2', note: 'escaneo automático' },
        { label: 'Vendor lock-in', value: 'Cero', note: 'self-hosted' },
      ],
    },
    changes: [
      {
        title: 'Entrega más rápido sin un platform team',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Auth, RBAC, multi-tenancy, observabilidad y escaneo de compliance ya están integrados. Tu product team entrega funcionalidades desde el día uno, no infraestructura. No necesitas contratar un platform team dedicado antes de poder entregar producto.',
      },
      {
        title: 'Reduce el riesgo en la elección de vendors',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: 'Open source con licencia MIT. Código público, decisiones documentadas y sin costes por usuario ni por solicitud. Puedes auditarlo, modificarlo y alojarlo por tu cuenta. Si el proyecto desapareciera mañana, seguirías teniendo el código y el derecho a usarlo.',
      },
      {
        title: 'Supera auditorías con reports generados',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Los reports de seguridad, accesibilidad y postura de compliance se generan a partir de datos reales de escaneo, no de hojas de cálculo de autoevaluación. Entrega el PDF a tu auditor y señala la evidencia file:line. Los reports ISO 27001, NIS2, OWASP y el VPAT de accesibilidad se actualizan en cada build.',
      },
      {
        title: 'Escala del MVP a enterprise',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Empieza con un solo container en un portátil. Pasa a multi-instance, multi-region u on-prem sin cambiar el código de la aplicación. El mismo código funciona en cada etapa de crecimiento de tu empresa. Nunca tendrás que reescribirlo todo porque "el framework se ha quedado pequeño".',
      },
      {
        title: 'Tus datos y tu IP siguen siendo tuyos',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Self-hosted en tu propia infraestructura. Ningún vendor tiene acceso a tus datos, tus logs ni a la información de tus clientes. Tu propiedad intelectual sigue siendo tuya — la licencia MIT permite explícitamente el uso comercial, la modificación y la redistribución.',
      },
      {
        title: 'Contrata por potencial, no por conocimiento de tu framework interno',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'El onboarding en horas, no semanas, significa que puedes contratar por conocimiento del negocio y criterio de ingeniería, no porque alguien "haya memorizado nuestro framework interno". Amplías el pool de talento en lugar de reducirlo.',
      },
      {
        title: 'Previsibilidad del presupuesto',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'Sin costes por usuario, sin costes por solicitud, sin sorpresas en los precios. La licencia MIT significa que tu coste es la infraestructura en la que decides ejecutarlo, y nada más. Cuando pasas de 10 a 10,000 usuarios, el coste de licencia sigue siendo cero.',
      },
      {
        title: 'El open source significa que la comunidad resuelve',
        icon: '<path d="M17 8l4 4m0 0l-4 4m4-4H3"/>',
        body: 'Código público, issues públicas, ADRs públicos. Las vulnerabilidades de seguridad se encuentran y se corrigen abiertamente, no escondidas detrás del SLA de un ticket de soporte del vendor. Te beneficias de cada equipo que usa Primebrick antes que tú.',
      },
    ],
    roi: {
      title: 'El ROI en detalle',
      headers: { item: 'Concepto', before: 'Antes (DIY o propietario)', primebrick: 'Con Primebrick' },
      rows: [
        {
          item: 'Platform team (2 FTE)',
          before: '$200k–$400k / año (US)<br>€100k–€200k / año (EU)',
          primebrick: '$0 — no necesario',
        },
        {
          item: 'Costes de licencia',
          before: '$10–$100 / usuario / mes<br>(10–100 usuarios = $1k–$10k / mes)',
          primebrick: '$0 — licencia MIT',
        },
        { item: 'Desarrollo de auth + RBAC', before: '2–4 sprints', primebrick: '0 — incluido en el framework' },
        { item: 'Preparación de compliance', before: '4–8 semanas de consultoría', primebrick: '0 — generada automáticamente' },
        { item: 'Time to market', before: '8–16 semanas', primebrick: '2–5 días' },
        {
          item: 'Ahorros del año 1',
          before: '~$212k–$520k + 3 meses de retraso',
          primebrick: '~$212k–$520k ahorrados, entrega en pocos días',
        },
      ],
    },
    riskMatrix: {
      title: 'Matriz de riesgos',
      cards: [
        {
          title: 'Riesgo de vendor lock-in',
          before: 'Antes: un SaaS propietario puede subir precios, retirar funcionalidades o cerrar.',
          primebrick: 'Con Primebrick: licencia MIT, el código es tuyo, self-hosted. Cero lock-in.',
        },
        {
          title: 'Riesgo de compliance',
          before: 'Antes: hojas de cálculo de autoevaluación, rondas de consultoría, sorpresas en la auditoría.',
          primebrick: 'Con Primebrick: escaneo automático de ISO 27001, NIS2 y OWASP con evidencia file:line.',
        },
        {
          title: 'Riesgo de escalado',
          before: 'Antes: reescribes cuando el framework o el plan del vendor se quedan cortos.',
          primebrick: 'Con Primebrick: mismo código del portátil a K8s y multi-region. Cambio de config, no reescritura.',
        },
        {
          title: 'Riesgo de talento',
          before: 'Antes: contratar personas que conocen tu framework interno reduce el pool.',
          primebrick: 'Con Primebrick: convenciones documentadas, onboarding en horas, un pool de talento más amplio.',
        },
        {
          title: 'Riesgo de soberanía de los datos',
          before: 'Antes: el vendor almacena tus datos en su región y tú no puedes controlarlo.',
          primebrick: 'Con Primebrick: self-hosted, datos anclados a tu región, sin acceso del vendor.',
        },
        {
          title: 'Riesgo de roadmap',
          before: 'Antes: tu roadmap depende del roadmap del vendor y de sus prioridades.',
          primebrick: 'Con Primebrick: el roadmap es tuyo. El framework es una base, no una dependencia.',
        },
      ],
    },
    auditorFlow: {
      title: 'Del código al auditor',
      steps: [
        {
          label: 'Paso 1',
          title: 'Build',
          body: 'Un Developer hace commit del código. La CI ejecuta lint, comprobación de tipos, tests y el scanner de compliance.',
          icon: '<path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/>',
        },
        {
          label: 'Paso 2',
          title: 'Escaneo',
          body: 'El scanner mapea los controles ISO 27001, NIS2 y OWASP a evidencia file:line en el código fuente.',
          icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        },
        {
          label: 'Paso 3',
          title: 'Report',
          body: 'Se genera un PDF con el texto del control, evidencia, estado y timestamp del escaneo. Reproducible.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
        {
          label: 'Paso 4',
          title: 'Auditoría',
          body: 'Reenvía el PDF. El auditor verifica la evidencia en la referencia file:line. Sin idas y vueltas de hojas de cálculo.',
          icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        },
      ],
    },
    capabilities: [
      'Licencia MIT',
      'Multi-tenancy',
      'Scanner de compliance',
      'Accesibilidad VPAT',
      'Passkeys / MFA',
      'Self-hosted',
      'Deploy multi-cloud',
      'OpenTelemetry',
      'ADRs',
      'Plantillas de Terraform',
      'Docker / K8s',
      'pgvector',
    ],
    quote: {
      text: 'Dejamos de reservar presupuesto para un platform team y empezamos a reservarlo para el producto. Los reports de compliance por sí solos nos ahorraron un cuarto del tiempo de consultoría. La licencia MIT significa que nunca tendré que explicar ante mi board qué pasaría si un vendor subiera los precios.',
      attribution: '— CTO, Series B SaaS',
    },
    faqTitle: 'FAQ CTO',
    faq: [
      {
        q: '¿Cómo afecta la licencia MIT a nuestra IP?',
        a: 'La licencia MIT se aplica al framework Primebrick en sí, no al código que escribes sobre él. El código de tu producto, tus entities, tu business logic — esa IP es tuya, bajo la licencia que elijas. La licencia MIT solo dice que puedes usar, modificar y distribuir Primebrick libremente, incluso en productos comerciales.',
      },
      {
        q: '¿Qué pasa si el proyecto Primebrick desaparece?',
        a: 'Sigues teniendo el código. La licencia MIT es irrevocable — una vez publicado bajo MIT, sigue siendo MIT. Si los maintainers dejan de trabajar en él, puedes hacer un fork, mantenerlo por tu cuenta o contratar a alguien para mantenerlo. El código que Primebrick generó para tu app sigue funcionando.',
      },
      {
        q: '¿Cómo gestiona Primebrick el compliance de accesibilidad?',
        a: 'Primebrick incluye un VPAT y la admin UI está construida según WCAG 2.1 AA. El scanner de compliance detecta los problemas de accesibilidad más comunes en los componentes generados. Recibes el VPAT en PDF, listo para entregar a procurement o legal.',
      },
      {
        q: '¿Podemos conseguir un contrato de soporte o es solo community?',
        a: 'El framework tiene soporte de la community mediante issues de GitHub. Soporte comercial, formación y ayuda de implementación están disponibles — contacta con nosotros para más detalles. El código en sí es totalmente abierto e inspeccionable, así que tu equipo puede depurar y corregir problemas de forma independiente.',
      },
      {
        q: '¿En qué se diferencia de comprar un admin panel SaaS propietario?',
        a: 'Un admin panel SaaS propietario es más rápido de arrancar pero más lento de personalizar, y viene con precios por usuario ($10–$100 / mes / usuario), preocupaciones de data residency y vendor lock-in. Con 100 usuarios son $12k–$120k / año solo en licencias. Primebrick tarda un día de setup en lugar de una hora, pero después de ese día el código es tuyo, lo alojas donde quieras, pagas $0 en licencias y puedes personalizarlo todo.',
      },
    ],
    bottomCta: {
      title: '¿Listo para reducir el riesgo de tu roadmap?',
      body: 'Hablemos de cómo Primebrick encaja en tu timeline, tu presupuesto y tu calendario de auditorías.',
    },
  },
  pt: {
    metaTitle: 'PrimeBrick — Casos de Uso: CTO',
    metaDescription:
      'Primebrick para CTOs: velocidade sem lock-in. Licença MIT, código inspecionável, deploy em qualquer lugar. Entrega mais depressa, passa nas auditorias, escala do MVP para enterprise.',
    personaBadge: 'Perfil 04 / 06',
    heroTagline: 'Velocidade sem lock-in.',
    heroIntro:
      'Tu és responsável pela velocidade, pelos custos e pelo risco. Primebrick tem licença MIT, é inspecionável, permite fazer deploy em qualquer lugar e inclui as funcionalidades de segurança e compliance que os teus auditores vão pedir — sem precisares de um platform team para as construir e manter. Tens a velocidade de uma startup com a postura de segurança enterprise.',
    executive: {
      comment: '// Visão executiva',
      metrics: [
        { label: 'Tempo até ao primeiro deploy', value: '2 dias', note: 'face a uma média do setor de 6 semanas' },
        { label: 'Custo de licença', value: '$0', note: 'MIT, sem royalties' },
        { label: 'Cobertura de compliance', value: 'ISO + NIS2', note: 'scan automático' },
        { label: 'Vendor lock-in', value: 'Zero', note: 'self-hosted' },
      ],
    },
    changes: [
      {
        title: 'Entrega mais depressa sem um platform team',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: 'Auth, RBAC, multi-tenancy, observabilidade e scan de compliance já estão integrados. A tua product team entrega funcionalidades desde o primeiro dia, não infraestrutura. Não precisas de contratar um platform team dedicado antes de conseguires entregar produto.',
      },
      {
        title: 'Reduz o risco ao escolher vendors',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: 'Open source com licença MIT. Código público, decisões documentadas e sem custos por utilizador ou por pedido. Podes auditá-lo, modificá-lo e alojá-lo por conta própria. Se o projeto desaparecer amanhã, continuas a ter o código e o direito de o usar.',
      },
      {
        title: 'Passa nas auditorias com reports gerados',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: 'Os reports de segurança, acessibilidade e postura de compliance são gerados a partir de dados reais do scanner, não de folhas de cálculo de autoavaliação. Entrega o PDF ao teu auditor e aponta para a evidência file:line. Os reports ISO 27001, NIS2, OWASP e o VPAT de acessibilidade são atualizados em cada build.',
      },
      {
        title: 'Escala do MVP para enterprise',
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: 'Começa com um único container num portátil. Passa para multi-instance, multi-region ou on-prem sem alterar o código da aplicação. O mesmo código corre em todas as fases de crescimento da tua empresa. Nunca vais ter de reescrever tudo porque "o framework deixou de escalar".',
      },
      {
        title: 'Dados e propriedade intelectual continuam teus',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: 'Self-hosted na tua própria infraestrutura. Nenhum vendor tem acesso aos teus dados, aos teus logs ou à informação dos teus clientes. A tua propriedade intelectual continua tua — a licença MIT permite explicitamente uso comercial, modificação e redistribuição.',
      },
      {
        title: 'Contrata pelo potencial, não pelo conhecimento do teu framework interno',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: 'O onboarding em horas, não semanas, significa que podes contratar por conhecimento do negócio e critério de engenharia, não porque alguém "memorizou o nosso framework interno". Alargas o pool de talento em vez de o reduzires.',
      },
      {
        title: 'Previsibilidade do orçamento',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: 'Sem custos por utilizador, sem custos por pedido, sem surpresas nos preços. A licença MIT significa que o teu custo é apenas a infraestrutura onde decides executá-lo. Quando passas de 10 para 10,000 utilizadores, o custo de licença continua zero.',
      },
      {
        title: 'Open source significa que a comunidade resolve',
        icon: '<path d="M17 8l4 4m0 0l-4 4m4-4H3"/>',
        body: 'Código público, issues públicas, ADRs públicos. As vulnerabilidades de segurança são encontradas e corrigidas publicamente, não escondidas atrás do SLA de um ticket de suporte do vendor. Beneficias do trabalho de todas as equipas que usaram Primebrick antes de ti.',
      },
    ],
    roi: {
      title: 'ROI em detalhe',
      headers: { item: 'Item', before: 'Antes (DIY ou proprietário)', primebrick: 'Com Primebrick' },
      rows: [
        {
          item: 'Platform team (2 FTE)',
          before: '$200k–$400k / ano (US)<br>€100k–€200k / ano (EU)',
          primebrick: '$0 — não é necessário',
        },
        {
          item: 'Custos de licença',
          before: '$10–$100 / utilizador / mês<br>(10–100 utilizadores = $1k–$10k / mês)',
          primebrick: '$0 — licença MIT',
        },
        { item: 'Desenvolvimento de auth + RBAC', before: '2–4 sprints', primebrick: '0 — já incluído no framework' },
        { item: 'Preparação de compliance', before: '4–8 semanas de consultoria', primebrick: '0 — gerada automaticamente' },
        { item: 'Time to market', before: '8–16 semanas', primebrick: '2–5 dias' },
        {
          item: 'Poupança no ano 1',
          before: '~$212k–$520k + 3 meses de atraso',
          primebrick: '~$212k–$520k poupados, entrega em poucos dias',
        },
      ],
    },
    riskMatrix: {
      title: 'Matriz de risco',
      cards: [
        {
          title: 'Risco de vendor lock-in',
          before: 'Antes: um SaaS proprietário pode aumentar preços, descontinuar funcionalidades ou encerrar.',
          primebrick: 'Com Primebrick: licença MIT, o código é teu, self-hosted. Zero lock-in.',
        },
        {
          title: 'Risco de compliance',
          before: 'Antes: folhas de cálculo de autoavaliação, rondas de consultoria, surpresas na auditoria.',
          primebrick: 'Com Primebrick: scan automático de ISO 27001, NIS2 e OWASP com evidências file:line.',
        },
        {
          title: 'Risco de escalabilidade',
          before: 'Antes: reescreves quando o framework ou o plano do vendor deixam de acompanhar o crescimento.',
          primebrick: 'Com Primebrick: o mesmo código do portátil até K8s e multi-region. Mudança de config, não reescrita.',
        },
        {
          title: 'Risco de talento',
          before: 'Antes: contratar pessoas que conhecem o teu framework interno reduz o pool.',
          primebrick: 'Com Primebrick: convenções documentadas, onboarding em horas, um pool de talento mais amplo.',
        },
        {
          title: 'Risco de soberania dos dados',
          before: 'Antes: o vendor guarda os teus dados na região dele e tu não tens controlo.',
          primebrick: 'Com Primebrick: self-hosted, dados fixados na tua região, sem acesso do vendor.',
        },
        {
          title: 'Risco de roadmap',
          before: 'Antes: o teu roadmap depende do roadmap do vendor e das prioridades dele.',
          primebrick: 'Com Primebrick: o roadmap é teu. O framework é uma base, não uma dependência.',
        },
      ],
    },
    auditorFlow: {
      title: 'Do código ao auditor',
      steps: [
        {
          label: 'Passo 1',
          title: 'Build',
          body: 'O Developer faz commit do código. A CI executa lint, verificação de tipos, testes e o scanner de compliance.',
          icon: '<path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/>',
        },
        {
          label: 'Passo 2',
          title: 'Scan',
          body: 'O scanner mapeia os controlos ISO 27001, NIS2 e OWASP para evidências file:line no código-fonte.',
          icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        },
        {
          label: 'Passo 3',
          title: 'Report',
          body: 'É gerado um PDF com o texto do controlo, evidências, estado e timestamp do scan. Reproduzível.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
        {
          label: 'Passo 4',
          title: 'Auditoria',
          body: 'Reencaminha o PDF. O auditor verifica as evidências na referência file:line. Sem idas e voltas de folhas de cálculo.',
          icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        },
      ],
    },
    capabilities: [
      'Licença MIT',
      'Multi-tenancy',
      'Scanner de compliance',
      'Acessibilidade VPAT',
      'Passkeys / MFA',
      'Self-hosted',
      'Deploy multi-cloud',
      'OpenTelemetry',
      'ADRs',
      'Modelos Terraform',
      'Docker / K8s',
      'pgvector',
    ],
    quote: {
      text: 'Deixámos de reservar orçamento para um platform team e começámos a reservá-lo para o produto. Só os reports de compliance pouparam-nos um quarto do tempo de consultoria. A licença MIT significa que nunca terei de explicar ao board o que acontece se um vendor aumentar os preços.',
      attribution: '— CTO, Series B SaaS',
    },
    faqTitle: 'FAQ CTO',
    faq: [
      {
        q: 'Como é que a licença MIT afeta a nossa propriedade intelectual?',
        a: 'A licença MIT aplica-se ao próprio framework Primebrick, não ao código que escreves por cima dele. O código do teu produto, as tuas entities, a tua business logic — essa propriedade intelectual é tua, sob a licença que escolheres. A licença MIT apenas diz que podes usar, modificar e distribuir Primebrick livremente, incluindo em produtos comerciais.',
      },
      {
        q: 'E se o projeto Primebrick desaparecer?',
        a: 'Continuas a ter o código. A licença MIT é irrevogável — uma vez publicado sob MIT, fica MIT. Se os maintainers deixarem de trabalhar nele, podes fazer um fork, mantê-lo por conta própria ou contratar alguém para o manter. O código que Primebrick gerou para a tua app continua a funcionar.',
      },
      {
        q: 'Como é que a Primebrick trata da compliance de acessibilidade?',
        a: 'Primebrick inclui um VPAT e a admin UI é construída segundo a norma WCAG 2.1 AA. O scanner de compliance deteta os problemas de acessibilidade mais comuns nos componentes gerados. Recebes o VPAT em PDF, pronto para entregar a procurement ou legal.',
      },
      {
        q: 'Podemos ter um contrato de suporte ou o suporte vem apenas da community?',
        a: 'O framework tem suporte da community através de issues no GitHub. Suporte comercial, formação e ajuda de implementação estão disponíveis — contacta-nos para detalhes. O próprio código é totalmente aberto e inspecionável, por isso a tua equipa consegue diagnosticar e corrigir problemas de forma independente.',
      },
      {
        q: 'Qual é a diferença em relação a comprar um admin panel SaaS proprietário?',
        a: 'Um admin panel SaaS proprietário é mais rápido de arrancar mas mais lento de personalizar, e traz preços por utilizador ($10–$100 / mês / utilizador), preocupações de data residency e vendor lock-in. Com 100 utilizadores são $12k–$120k / ano só em licenças. Primebrick demora um dia de setup em vez de uma hora, mas depois desse dia o código é teu, alojas o código onde quiseres, pagas $0 em licenças e podes personalizar tudo.',
      },
    ],
    bottomCta: {
      title: 'Pronto para reduzir o risco do teu roadmap?',
      body: 'Vamos falar sobre como Primebrick se encaixa na tua timeline, no teu orçamento e no teu calendário de auditorias.',
    },
  },
  fr: {
    metaTitle: "PrimeBrick — Cas d'usage : CTO",
    metaDescription:
      "Primebrick pour les CTO : de la vitesse sans lock-in. Licence MIT, code auditable, deploy partout. Livre plus vite, réussis les audits, passe du MVP à l'enterprise.",
    personaBadge: 'Profil 04 / 06',
    heroTagline: 'De la vitesse sans lock-in.',
    heroIntro:
      "Tu es responsable de la vitesse, des coûts et du risque. Primebrick est sous licence MIT, inspectable, avec possibilité de deploy partout, et embarque les fonctionnalités de sécurité et de compliance que tes auditeurs demanderont — sans avoir besoin d'une platform team pour les construire et les maintenir. Tu as la vitesse d'une startup avec la posture de sécurité d'une enterprise.",
    executive: {
      comment: "// Vue d'ensemble pour la direction",
      metrics: [
        { label: "Temps jusqu'au premier deploy", value: '2 jours', note: 'contre une moyenne sectorielle de 6 semaines' },
        { label: 'Coût de licence', value: '$0', note: 'MIT, sans royalties' },
        { label: 'Couverture compliance', value: 'ISO + NIS2', note: 'scan automatique' },
        { label: 'Vendor lock-in', value: 'Zéro', note: 'self-hosted' },
      ],
    },
    changes: [
      {
        title: 'Livre plus vite sans platform team',
        icon: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
        body: "Auth, RBAC, multi-tenancy, observabilité et scan de compliance sont déjà intégrés. Ta product team livre des fonctionnalités dès le premier jour, pas de l'infrastructure. Tu n'as pas besoin de recruter une platform team dédiée avant de pouvoir livrer le produit.",
      },
      {
        title: 'Réduis le risque des choix de vendors',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        body: "Open source sous licence MIT. Code public, décisions documentées et aucun coût par utilisateur ou par requête. Tu peux l'auditer, le modifier et l'héberger toi-même. Si le projet disparaît demain, tu as toujours le code et le droit de l'utiliser.",
      },
      {
        title: 'Réussis les audits avec des reports générés',
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        body: "Les reports sur la sécurité, l'accessibilité et la posture de compliance sont générés à partir de données réelles issues du scanner, pas de tableurs d'auto-évaluation. Remets le PDF à ton auditeur et pointe les preuves file:line. Les reports ISO 27001, NIS2, OWASP et le VPAT d'accessibilité se mettent à jour à chaque build.",
      },
      {
        title: "Passe du MVP à l'enterprise",
        icon: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
        body: "Commence avec un seul container sur un laptop. Passe à multi-instance, multi-region ou on-prem sans changer le code applicatif. Le même code tourne à chaque étape de croissance de ton entreprise. Tu ne seras jamais confronté à une réécriture du type « notre framework ne scale plus ».",
      },
      {
        title: 'Tes données et ton IP restent à toi',
        icon: '<path d="M4 7h16M4 12h16M4 17h10"/>',
        body: "Self-hosted sur ta propre infrastructure. Aucun vendor n'a accès à tes données, à tes logs ou aux informations de tes clients. Ton IP reste à toi — la licence MIT autorise explicitement l'usage commercial, la modification et la redistribution.",
      },
      {
        title: 'Recrute pour le potentiel, pas pour la connaissance de ton framework interne',
        icon: '<path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/>',
        body: "L'onboarding en heures, pas en semaines, signifie que tu peux recruter pour la connaissance du métier et le jugement technique, pas parce que quelqu'un « a mémorisé notre framework interne ». Tu élargis le pool de talents au lieu de le réduire.",
      },
      {
        title: 'Prévisibilité du budget',
        icon: '<path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8"/>',
        body: "Aucun coût par utilisateur, aucun coût par requête, aucune surprise tarifaire. La licence MIT signifie que ton coût est l'infrastructure sur laquelle tu choisis de l'exécuter, et rien d'autre. Quand tu passes de 10 à 10,000 utilisateurs, ton coût de licence reste à zéro.",
      },
      {
        title: "L'open source signifie que la communauté corrige les problèmes",
        icon: '<path d="M17 8l4 4m0 0l-4 4m4-4H3"/>',
        body: "Code public, issues publiques, ADRs publics. Les vulnérabilités de sécurité sont trouvées et corrigées publiquement, pas cachées derrière le SLA d'un ticket de support du vendor. Tu bénéficies de chaque équipe qui utilise Primebrick avant toi.",
      },
    ],
    roi: {
      title: 'Le ROI en détail',
      headers: { item: 'Poste', before: 'Avant (DIY ou propriétaire)', primebrick: 'Avec Primebrick' },
      rows: [
        {
          item: 'Platform team (2 FTE)',
          before: '$200k–$400k / an (US)<br>€100k–€200k / an (EU)',
          primebrick: '$0 — pas nécessaire',
        },
        {
          item: 'Frais de licence',
          before: '$10–$100 / utilisateur / mois<br>(10–100 utilisateurs = $1k–$10k / mois)',
          primebrick: '$0 — licence MIT',
        },
        { item: 'Développement auth + RBAC', before: '2–4 sprints', primebrick: '0 — inclus dans le framework' },
        { item: 'Préparation compliance', before: '4–8 semaines de conseil', primebrick: '0 — générée automatiquement' },
        { item: 'Time to market', before: '8–16 semaines', primebrick: '2–5 jours' },
        {
          item: "Économies en année 1",
          before: '~$212k–$520k + 3 mois de retard',
          primebrick: '~$212k–$520k économisés, livraison en quelques jours',
        },
      ],
    },
    riskMatrix: {
      title: 'Matrice des risques',
      cards: [
        {
          title: 'Risque de vendor lock-in',
          before: 'Avant : un SaaS propriétaire peut augmenter ses prix, abandonner des fonctionnalités ou fermer.',
          primebrick: "Avec Primebrick : licence MIT, le code t'appartient, self-hosted. Zéro lock-in.",
        },
        {
          title: 'Risque de compliance',
          before: "Avant : tableurs d'auto-évaluation, cycles de consultants, surprises en audit.",
          primebrick: "Avec Primebrick : scan automatique d'ISO 27001, NIS2 et OWASP avec preuves file:line.",
        },
        {
          title: 'Risque de scalabilité',
          before: 'Avant : réécriture quand le framework ou le plan du vendor ne suit plus ta croissance.',
          primebrick: "Avec Primebrick : même code du laptop à K8s jusqu'au multi-region. Changement de config, pas une réécriture.",
        },
        {
          title: 'Risque lié aux talents',
          before: 'Avant : recruter des personnes qui connaissent ton framework interne réduit le pool.',
          primebrick: 'Avec Primebrick : conventions documentées, onboarding en heures, pool de talents plus large.',
        },
        {
          title: 'Risque de souveraineté des données',
          before: 'Avant : le vendor stocke tes données dans sa région, tu ne peux pas le contrôler.',
          primebrick: 'Avec Primebrick : self-hosted, données rattachées à ta région, aucun accès du vendor.',
        },
        {
          title: 'Risque lié à la roadmap',
          before: 'Avant : ta roadmap dépend de la roadmap du vendor et de ses priorités.',
          primebrick: "Avec Primebrick : la roadmap t'appartient. Le framework est une base, pas une dépendance.",
        },
      ],
    },
    auditorFlow: {
      title: "Du code à l'auditeur",
      steps: [
        {
          label: 'Étape 1',
          title: 'Build',
          body: 'Le Developer fait un commit. La CI exécute le lint, la vérification des types, les tests et le scanner de compliance.',
          icon: '<path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/>',
        },
        {
          label: 'Étape 2',
          title: 'Scan',
          body: 'Le scanner mappe les contrôles ISO 27001, NIS2 et OWASP vers des preuves file:line dans le code source.',
          icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
        },
        {
          label: 'Étape 3',
          title: 'Report',
          body: "Un PDF est généré avec le texte du contrôle, les preuves, le statut et l'horodatage du scan. Reproductible.",
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
        {
          label: 'Étape 4',
          title: 'Audit',
          body: "Transmets le PDF. L'auditeur vérifie les preuves à la référence file:line. Plus aucun aller-retour de tableurs.",
          icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
        },
      ],
    },
    capabilities: [
      'Licence MIT',
      'Multi-tenancy',
      'Scanner de compliance',
      'Accessibilité VPAT',
      'Passkeys / MFA',
      'Self-hosted',
      'Deploy multi-cloud',
      'OpenTelemetry',
      'ADRs',
      'Modèles Terraform',
      'Docker / K8s',
      'pgvector',
    ],
    quote: {
      text: "Nous avons arrêté de budgéter une platform team et commencé à budgéter le produit. Les reports de compliance à eux seuls nous ont fait gagner un quart des heures de conseil. La licence MIT signifie que je n'aurai jamais à expliquer à mon board ce qui se passe si un vendor augmente ses prix.",
      attribution: '— CTO, Series B SaaS',
    },
    faqTitle: 'FAQ CTO',
    faq: [
      {
        q: "Quel impact la licence MIT a-t-elle sur notre IP ?",
        a: "La licence MIT s'applique au framework Primebrick lui-même, pas au code que tu écris par-dessus celui-ci. Le code de ton produit, tes entities, ta business logic — c'est ton IP, sous la licence que tu choisis. La licence MIT dit simplement que tu peux utiliser, modifier et distribuer Primebrick librement, y compris dans des produits commerciaux.",
      },
      {
        q: 'Et si le projet Primebrick disparaît ?',
        a: "Tu as toujours le code. La licence MIT est irrévocable — une fois publié sous MIT, il reste sous MIT. Si les maintainers arrêtent de travailler dessus, tu peux le forker, le maintenir toi-même ou payer quelqu'un pour le maintenir. Le code que Primebrick a généré pour ton app continue de tourner.",
      },
      {
        q: "Comment Primebrick gère-t-il la compliance en matière d'accessibilité ?",
        a: "Primebrick est livré avec un VPAT et l'admin UI est construite selon la norme WCAG 2.1 AA. Le scanner de compliance détecte les problèmes d'accessibilité les plus courants dans les composants générés. Tu reçois le VPAT en PDF, prêt à remettre aux achats ou au service juridique.",
      },
      {
        q: 'Peut-on obtenir un contrat de support, ou est-ce uniquement community ?',
        a: 'Le framework est supporté par la community via les issues GitHub. Support commercial, formation et aide à l\'implémentation sont disponibles — contacte-nous pour les détails. Le code lui-même est entièrement ouvert et inspectable, donc ton équipe peut débugger et corriger les problèmes en autonomie.',
      },
      {
        q: "Quelle différence avec l'achat d'un admin panel SaaS propriétaire ?",
        a: "Un admin panel SaaS propriétaire démarre plus vite mais se personnalise plus lentement, et il arrive avec une tarification par utilisateur ($10–$100 / mois / utilisateur), des questions de data residency et du vendor lock-in. Avec 100 utilisateurs, cela représente $12k–$120k / an rien qu'en licences. Primebrick prend un jour de setup au lieu d'une heure, mais après ce jour le code t'appartient, tu l'héberges où tu veux, tu paies $0 de licence et tu peux tout personnaliser.",
      },
    ],
    bottomCta: {
      title: 'Prêt à réduire les risques de ta roadmap ?',
      body: "Parlons de la façon dont Primebrick s'aligne sur ta timeline, ton budget et ton calendrier d'audits.",
    },
  },
};
