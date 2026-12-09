import type { LangCopy } from '../types';

export interface SocTeamPageCopy {
  metaTitle: string;
  metaDescription: string;
  personaBadge: string;
  heroTagline: string;
  heroIntro: string;
  mock: {
    windowTitle: string;
    liveBadge: string;
    logTitle: string;
    logRowsHtml: string[];
    signalsTitle: string;
    signalsRows: Array<{ label: string; status: string; tone: 'emerald' | 'amber' }>;
    complianceTitle: string;
    complianceMeta: string;
    complianceEvidence: string;
  };
  changes: Array<{ title: string; body: string; icon: string }>;
  workflow: {
    title: string;
    steps: Array<{ label: string; title: string; body: string; icon: string }>;
  };
  complianceSample: {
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

export const socTeamCopy: LangCopy<SocTeamPageCopy> = {
  en: {
    metaTitle: 'PrimeBrick — Use Cases: SOC Team',
    metaDescription:
      'Primebrick for SOC Teams: evidence, not promises. Tamper-evident audit logs, field-level access reviews, real-time security signals, downloadable compliance evidence.',
    personaBadge: 'Persona 06 / 06',
    heroTagline: 'Evidence, not promises.',
    heroIntro:
      'You watch the system, investigate incidents, and answer to auditors. Primebrick gives you a tamper-evident audit trail, field-level access reviews, real-time security signals, and downloadable compliance evidence with file:line references — not marketing claims.',
    mock: {
      windowTitle: 'Audit Log · Live Security Signals',
      liveBadge: 'live',
      logTitle: 'TAMPER-EVIDENT AUDIT LOG',
      logRowsHtml: [
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:32:11</span><span class="text-emerald-400">UPDATE</span><span class="text-slate-300">customers[42].creditLimit</span></div>
                  <div class="pl-24 text-slate-500">actor: admin@acme · before: 5000 → after: 25000 · trace: a1b2c3</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:28:03</span><span class="text-sky-400">RBAC</span><span class="text-slate-300">role[editor] permissions removed</span></div>
                  <div class="pl-24 text-slate-500">actor: sec-officer@acme · fields: 3 revoked · trace: d4e5f6</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:15:47</span><span class="text-amber-400">MFA</span><span class="text-slate-300">step-up auth · password change</span></div>
                  <div class="pl-24 text-slate-500">actor: cto@acme · fresh MFA verified · trace: g7h8i9</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 13:58:22</span><span class="text-rose-400">ALERT</span><span class="text-slate-300">failed login ×5 · IP blocked</span></div>
                  <div class="pl-24 text-slate-500">source: 203.0.113.42 · auto-blocked · trace: j0k1l2</div>`,
      ],
      signalsTitle: 'SECURITY SIGNALS',
      signalsRows: [
        { label: 'OpenTelemetry traces', status: 'live', tone: 'emerald' },
        { label: 'Structured logs', status: 'streaming', tone: 'emerald' },
        { label: 'Health checks', status: 'healthy', tone: 'emerald' },
        { label: 'Anomaly alerts', status: '2 watching', tone: 'amber' },
      ],
      complianceTitle: 'COMPLIANCE REPORT',
      complianceMeta: 'ISO 27001 · NIS2 · OWASP',
      complianceEvidence: '17 controls · file:line evidence',
    },
    changes: [
      {
        title: 'Tamper-evident audit logs',
        body: `Every entity change is logged with actor, timestamp, before/after values, trace ID and session ID. Audit fields are enforced by the framework's <code class="rounded bg-slate-800 px-1 text-rose-300">@Auditable</code> decorator, not by a developer's memory. The log is append-only and hash-chained, so tampering is detectable.`,
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      },
      {
        title: 'Field-level access reviews',
        body: `RBAC and schema-level permissions are discoverable and reviewable. See exactly who can read and write which field, and remove access with confidence, not guesswork. The RBAC map is generated from the <code class="rounded bg-slate-800 px-1 text-rose-300">@RBAC</code> decorators in the code — not maintained in a separate spreadsheet that drifts from reality.`,
        icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
      },
      {
        title: 'Real-time security signals',
        body: 'OpenTelemetry traces, structured logs and health checks give the SOC team live visibility into what the system is doing. Correlate a user action across frontend, backend, microservices and database in one trace — no log stitching, no timestamp correlation.',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      },
      {
        title: 'Downloadable compliance evidence',
        body: 'ISO 27001, NIS2 and OWASP mappings ship with file:line references as PDF reports — ready for auditors. Generated from real scan data on every build, not from a self-assessment spreadsheet someone updated last quarter. The report is reproducible: same code, same report.',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      },
      {
        title: 'Step-up authentication for sensitive operations',
        body: 'MFA and passkeys are built in, and privileged actions can require step-up authentication — a fresh MFA challenge before the operation is allowed. Password changes, RBAC modifications, credit limit increases: all gated by a fresh factor, not just the session cookie.',
        icon: '<path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-6 6m0 0v4m0-4H9m6 0a6 6 0 006-6V7a6 6 0 00-6-6H9a6 6 0 00-6 6v2"/>',
      },
      {
        title: 'Anomaly detection and alerting',
        body: 'Failed logins, unusual access patterns, privilege escalations and geographic anomalies are detected and flagged automatically. Repeated failures trigger an auto-block. The SOC team sees alerts in real time, with the full trace context attached.',
        icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      },
      {
        title: 'Incident response with full context',
        body: 'A single trace ID follows an incident from the browser alert through the API, the database query, and the audit log entry. No log stitching across servers, no timestamp correlation across time zones. You open the trace, you see the whole story, you write the postmortem.',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
      },
      {
        title: 'Access reviews without a spreadsheet',
        body: `The RBAC map is generated from the code, so it's always current. When the auditor asks "who can change the credit limit field?", you open the RBAC review panel and show them. No spreadsheet to maintain, no "I'll update it next week," no drift.`,
        icon: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
      },
    ],
    workflow: {
      title: 'Incident response workflow',
      steps: [
        {
          label: 'Step 1',
          title: 'Detect',
          body: 'Anomaly alert fires. Auto-block kicks in for repeated failures.',
          icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
        },
        {
          label: 'Step 2',
          title: 'Trace',
          body: 'Open the trace ID from the alert. See browser → API → DB in one view.',
          icon: '<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
        },
        {
          label: 'Step 3',
          title: 'Investigate',
          body: 'Cross-reference the audit log entry with the same trace ID. Full context.',
          icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"/>',
        },
        {
          label: 'Step 4',
          title: 'Remediate',
          body: 'Revoke access, rotate keys, block IP. All actions are themselves audited.',
          icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        },
        {
          label: 'Step 5',
          title: 'Report',
          body: 'Export the trace, the audit entries and the compliance status as a single PDF.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
      ],
    },
    complianceSample: {
      title: 'Compliance report sample',
      comment: '// Compliance report — build #4827 — 2026-08-19T09:42:11Z',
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
      'Tamper-evident audit',
      'RBAC reviews',
      'Step-up auth',
      'OpenTelemetry',
      'Structured logs',
      'ISO 27001 reports',
      'NIS2 mapping',
      'OWASP scanner',
      'Passkeys / MFA',
      'Anomaly detection',
      'Auto-block',
      'Trace IDs',
      'PDF reports',
    ],
    quote: {
      text: 'We used to spend two weeks before every audit updating spreadsheets that were already out of date. Now we download a PDF from the last build and forward it. The first time I handed the auditor a file:line report, they asked me if it was real.',
      attribution: '— SOC lead, regulated fintech',
    },
    faqTitle: 'SOC Team FAQ',
    faq: [
      {
        q: 'How tamper-evident are the audit logs really?',
        a: 'Each audit entry includes a hash of the previous entry, forming a chain. Changing an old entry breaks the chain and is immediately detectable. The log is append-only — no UPDATE or DELETE is allowed on the audit table, enforced at the database level. You can verify the chain integrity at any time with a built-in command.',
      },
      {
        q: 'Can we export the audit log to our SIEM?',
        a: 'Yes. The audit log is a standard Postgres table, and entries are also emitted as structured JSON logs that any SIEM (Splunk, Elastic, Datadog, Loki) can ingest. The trace IDs in the audit entries match the trace IDs in OpenTelemetry, so you can correlate audit events with distributed traces.',
      },
      {
        q: 'What compliance frameworks are supported out of the box?',
        a: 'ISO 27001 (Annex A controls), NIS2 (Article 21(2) measures), OWASP Top 10 and OWASP ASVS Level 2 ship with the scanner. GDPR data subject rights are supported via the audit log. The control catalog is extensible — you can add your own internal policies.',
      },
      {
        q: 'How does step-up authentication work for sensitive operations?',
        a: 'You mark an operation as "sensitive" in the entity or route definition. When a user attempts it, the framework checks whether they have completed an MFA challenge within a configurable window. If not, it issues a step-up challenge — a passkey or TOTP prompt — before allowing the operation. The challenge and the operation are both logged in the audit trail.',
      },
      {
        q: 'Can we customize the anomaly detection rules?',
        a: 'Yes. The default rules cover failed login bursts, geographic anomalies, privilege escalations and unusual access patterns. You can add custom rules based on your business logic. Rules are defined in code, versioned, and visible in the compliance report.',
      },
    ],
    bottomCta: {
      title: 'Want the evidence package?',
      body: "See the audit, compliance and observability docs in detail. Or book a session — we'll run the scanner on a sample app live.",
    },
  },
  it: {
    metaTitle: "PrimeBrick — Casi d'Uso: SOC Team",
    metaDescription:
      'Primebrick per i SOC Team: evidenze, non promesse. Audit log tamper-evident, review degli accessi a livello di campo, segnali di sicurezza in tempo reale, evidenze di compliance scaricabili.',
    personaBadge: 'Profilo 06 / 06',
    heroTagline: 'Evidenze, non promesse.',
    heroIntro:
      'Sorvegli il sistema, indaghi sugli incidenti e rispondi agli auditor. Primebrick ti dà un audit trail tamper-evident, review degli accessi a livello di campo, segnali di sicurezza in tempo reale ed evidenze di compliance scaricabili con riferimenti file:line — non claim di marketing.',
    mock: {
      windowTitle: 'Audit Log · Segnali di sicurezza live',
      liveBadge: 'live',
      logTitle: 'AUDIT LOG TAMPER-EVIDENT',
      logRowsHtml: [
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:32:11</span><span class="text-emerald-400">UPDATE</span><span class="text-slate-300">customers[42].creditLimit</span></div>
                  <div class="pl-24 text-slate-500">actor: admin@acme · before: 5000 → after: 25000 · trace: a1b2c3</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:28:03</span><span class="text-sky-400">RBAC</span><span class="text-slate-300">role[editor] permissions removed</span></div>
                  <div class="pl-24 text-slate-500">actor: sec-officer@acme · fields: 3 revoked · trace: d4e5f6</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:15:47</span><span class="text-amber-400">MFA</span><span class="text-slate-300">step-up auth · password change</span></div>
                  <div class="pl-24 text-slate-500">actor: cto@acme · fresh MFA verified · trace: g7h8i9</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 13:58:22</span><span class="text-rose-400">ALERT</span><span class="text-slate-300">failed login ×5 · IP blocked</span></div>
                  <div class="pl-24 text-slate-500">source: 203.0.113.42 · auto-blocked · trace: j0k1l2</div>`,
      ],
      signalsTitle: 'SEGNALI DI SICUREZZA',
      signalsRows: [
        { label: 'OpenTelemetry traces', status: 'live', tone: 'emerald' },
        { label: 'Structured logs', status: 'streaming', tone: 'emerald' },
        { label: 'Health checks', status: 'healthy', tone: 'emerald' },
        { label: 'Anomaly alerts', status: '2 watching', tone: 'amber' },
      ],
      complianceTitle: 'REPORT DI COMPLIANCE',
      complianceMeta: 'ISO 27001 · NIS2 · OWASP',
      complianceEvidence: '17 controlli · evidenza file:line',
    },
    changes: [
      {
        title: 'Audit log tamper-evident',
        body: `Ogni modifica alle entity è loggata con attore, timestamp, valori before/after, trace ID e session ID. I campi di audit sono imposti dal decorator <code class="rounded bg-slate-800 px-1 text-rose-300">@Auditable</code> del framework, non dalla memoria di uno sviluppatore. Il log è append-only e hash-chained, quindi ogni manomissione è rilevabile.`,
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      },
      {
        title: 'Review degli accessi a livello di campo',
        body: `Le permission RBAC e a livello di schema sono rilevabili e revisionabili. Vedi esattamente chi può leggere e scrivere quale campo, e rimuovi l'accesso con certezza, non per tentativi. La mappa RBAC è generata dai decorator <code class="rounded bg-slate-800 px-1 text-rose-300">@RBAC</code> nel codice — non mantenuta in un foglio di calcolo separato che diverge dalla realtà.`,
        icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
      },
      {
        title: 'Segnali di sicurezza in tempo reale',
        body: "Trace OpenTelemetry, log strutturati e health check danno al SOC team visibilità live su ciò che il sistema sta facendo. Correla l'azione di un utente attraverso frontend, backend, microservizi e database in una sola trace — niente cucitura di log, niente correlazione di timestamp.",
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      },
      {
        title: 'Evidenze di compliance scaricabili',
        body: "I mapping ISO 27001, NIS2 e OWASP arrivano con riferimenti file:line in report PDF — pronti per gli auditor. Generati da dati di scansione reali a ogni build, non da un foglio di autovalutazione aggiornato il trimestre scorso. Il report è riproducibile: stesso codice, stesso report.",
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      },
      {
        title: 'Step-up authentication per le operazioni sensibili',
        body: "MFA e passkey sono integrate, e le azioni privilegiate possono richiedere step-up authentication — una nuova sfida MFA prima che l'operazione sia consentita. Cambi password, modifiche RBAC, aumenti di credit limit: tutti protetti da un fattore fresco, non solo dal cookie di sessione.",
        icon: '<path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-6 6m0 0v4m0-4H9m6 0a6 6 0 006-6V7a6 6 0 00-6-6H9a6 6 0 00-6 6v2"/>',
      },
      {
        title: 'Rilevamento anomalie e alerting',
        body: "Login falliti, pattern di accesso insoliti, escalation di privilegi e anomalie geografiche sono rilevati e segnalati automaticamente. I fallimenti ripetuti scatenano un auto-blocco. Il SOC team vede gli alert in tempo reale, con il contesto completo della trace allegato.",
        icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      },
      {
        title: 'Incident response con contesto completo',
        body: "Un singolo trace ID segue un incidente dall'alert del browser attraverso l'API, la query sul database e la voce di audit log. Niente cucitura di log tra server, niente correlazione di timestamp tra fusi orari. Apri la trace, vedi tutta la storia, scrivi il postmortem.",
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
      },
      {
        title: 'Access review senza fogli di calcolo',
        body: `La mappa RBAC è generata dal codice, quindi è sempre aggiornata. Quando l'auditor chiede "chi può modificare il campo credit limit?", apri il pannello di review RBAC e glielo mostri. Nessun foglio da mantenere, nessun "lo aggiorno la prossima settimana", nessuna divergenza.`,
        icon: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
      },
    ],
    workflow: {
      title: 'Workflow di incident response',
      steps: [
        {
          label: 'Step 1',
          title: 'Rileva',
          body: "L'alert di anomalia scatta. L'auto-blocco interviene sui fallimenti ripetuti.",
          icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
        },
        {
          label: 'Step 2',
          title: 'Traccia',
          body: "Apri il trace ID dall'alert. Vedi browser → API → DB in una vista sola.",
          icon: '<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
        },
        {
          label: 'Step 3',
          title: 'Indaga',
          body: 'Incrocia la voce di audit log con lo stesso trace ID. Contesto completo.',
          icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"/>',
        },
        {
          label: 'Step 4',
          title: 'Rimedia',
          body: "Revoca l'accesso, ruota le chiavi, blocca l'IP. Tutte le azioni sono a loro volta registrate nell'audit log.",
          icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        },
        {
          label: 'Step 5',
          title: 'Documenta',
          body: 'Esporta la trace, le voci di audit e lo stato di compliance in un singolo PDF.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
      ],
    },
    complianceSample: {
      title: 'Esempio di report di compliance',
      comment: '// Compliance report — build #4827 — 2026-08-19T09:42:11Z',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Annex A.5.15 — Controllo degli accessi</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/customers/customer.entity.ts:14
            @RBAC(&lbrace; read: ['admin', 'sales'], write: ['admin'] &rbrace;)

<span class="text-violet-400">NIS2 · Art. 21(2)(d) — Controllo &amp; gestione degli accessi</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/rbac.guard.ts:8
            MFA enforced on privileged roles

<span class="text-violet-400">OWASP · A01:2021 — Controllo degli accessi compromesso</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/sdk/permissions.check.ts:22
            Every route guarded by RBAC decorator`,
    },
    capabilities: [
      'Audit tamper-evident',
      'Review RBAC',
      'Step-up auth',
      'OpenTelemetry',
      'Log strutturati',
      'Report ISO 27001',
      'Mapping NIS2',
      'OWASP scanner',
      'Passkeys / MFA',
      'Rilevamento anomalie',
      'Auto-block',
      'Trace IDs',
      'Report PDF',
    ],
    quote: {
      text: "Prima di ogni audit passavamo due settimane ad aggiornare fogli di calcolo già obsoleti. Ora scarichiamo un PDF dall'ultima build e lo giriamo. La prima volta che ho consegnato all'auditor un report con riferimenti file:line, mi ha chiesto se era vero.",
      attribution: '— SOC lead, fintech regolamentata',
    },
    faqTitle: 'FAQ SOC Team',
    faq: [
      {
        q: 'Quanto sono davvero tamper-evident gli audit log?',
        a: "Ogni voce di audit include l'hash della voce precedente, formando una catena. Modificare una voce vecchia rompe la catena ed è immediatamente rilevabile. Il log è append-only — nessun UPDATE o DELETE è consentito sulla tabella di audit, imposto a livello di database. Puoi verificare l'integrità della catena in qualsiasi momento con un comando integrato.",
      },
      {
        q: "Possiamo esportare l'audit log nel nostro SIEM?",
        a: "Sì. L'audit log è una tabella Postgres standard, e le voci sono emesse anche come log JSON strutturati che qualsiasi SIEM (Splunk, Elastic, Datadog, Loki) può ingerire. I trace ID nelle voci di audit corrispondono ai trace ID di OpenTelemetry, quindi puoi correlare gli eventi di audit con le trace distribuite.",
      },
      {
        q: 'Quali framework di compliance sono supportati out of the box?',
        a: "ISO 27001 (controlli Annex A), NIS2 (misure Articolo 21(2)), OWASP Top 10 e OWASP ASVS Livello 2 arrivano con lo scanner. I diritti degli interessati GDPR sono supportati tramite l'audit log. Il catalogo dei controlli è estensibile — puoi aggiungere le tue policy interne.",
      },
      {
        q: 'Come funziona la step-up authentication per le operazioni sensibili?',
        a: `Marchi un'operazione come "sensibile" nella definizione della entity o della route. Quando un utente la tenta, il framework verifica se ha completato una sfida MFA entro una finestra configurabile. Se no, emette una sfida step-up — un prompt passkey o TOTP — prima di consentire l'operazione. La sfida e l'operazione sono entrambe registrate nell'audit trail.`,
      },
      {
        q: 'Possiamo personalizzare le regole di rilevamento anomalie?',
        a: "Sì. Le regole predefinite coprono raffiche di login falliti, anomalie geografiche, escalation di privilegi e pattern di accesso insoliti. Puoi aggiungere regole custom basate sulla tua business logic. Le regole sono definite in codice, versionate e visibili nel report di compliance.",
      },
    ],
    bottomCta: {
      title: 'Vuoi il pacchetto di evidenze?',
      body: "Leggi nei dettagli la documentazione su audit, compliance e osservabilità. Oppure prenota una sessione — eseguiamo lo scanner live su un'app di esempio.",
    },
  },
  de: {
    metaTitle: 'PrimeBrick — Anwendungsfälle: SOC Team',
    metaDescription:
      'Primebrick für SOC Teams: Nachweise, keine Versprechen. Tamper-evidente Audit-Logs, Access Reviews auf Feldebene, Security-Signale in Echtzeit, herunterladbare Compliance-Nachweise.',
    personaBadge: 'Persona 06 / 06',
    heroTagline: 'Nachweise, keine Versprechen.',
    heroIntro:
      'Du überwachst das System, untersuchst Vorfälle und stehst den Auditoren Rede und Antwort. Primebrick gibt dir einen tamper-evidenten Audit-Trail, Access Reviews auf Feldebene, Security-Signale in Echtzeit und herunterladbare Compliance-Nachweise mit file:line-Referenzen — keine Marketing-Claims.',
    mock: {
      windowTitle: 'Audit-Log · Security-Signale live',
      liveBadge: 'live',
      logTitle: 'TAMPER-EVIDENT AUDIT-LOG',
      logRowsHtml: [
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:32:11</span><span class="text-emerald-400">UPDATE</span><span class="text-slate-300">customers[42].creditLimit</span></div>
                  <div class="pl-24 text-slate-500">actor: admin@acme · before: 5000 → after: 25000 · trace: a1b2c3</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:28:03</span><span class="text-sky-400">RBAC</span><span class="text-slate-300">role[editor] permissions removed</span></div>
                  <div class="pl-24 text-slate-500">actor: sec-officer@acme · fields: 3 revoked · trace: d4e5f6</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:15:47</span><span class="text-amber-400">MFA</span><span class="text-slate-300">step-up auth · password change</span></div>
                  <div class="pl-24 text-slate-500">actor: cto@acme · fresh MFA verified · trace: g7h8i9</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 13:58:22</span><span class="text-rose-400">ALERT</span><span class="text-slate-300">failed login ×5 · IP blocked</span></div>
                  <div class="pl-24 text-slate-500">source: 203.0.113.42 · auto-blocked · trace: j0k1l2</div>`,
      ],
      signalsTitle: 'SECURITY-SIGNALE',
      signalsRows: [
        { label: 'OpenTelemetry traces', status: 'live', tone: 'emerald' },
        { label: 'Structured logs', status: 'streaming', tone: 'emerald' },
        { label: 'Health checks', status: 'healthy', tone: 'emerald' },
        { label: 'Anomaly alerts', status: '2 watching', tone: 'amber' },
      ],
      complianceTitle: 'COMPLIANCE-REPORT',
      complianceMeta: 'ISO 27001 · NIS2 · OWASP',
      complianceEvidence: '17 Kontrollen · file:line-Nachweise',
    },
    changes: [
      {
        title: 'Tamper-evidente Audit-Logs',
        body: `Jede Entity-Änderung wird mit Actor, Timestamp, Before/After-Werten, Trace-ID und Session-ID geloggt. Die Audit-Felder erzwingt der <code class="rounded bg-slate-800 px-1 text-rose-300">@Auditable</code>-Decorator des Frameworks, nicht das Gedächtnis eines Entwicklers. Das Log ist append-only und hash-verkettet, sodass Manipulationen erkennbar sind.`,
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      },
      {
        title: 'Access Reviews auf Feldebene',
        body: `RBAC- und Schema-Permissions lassen sich aufspüren und reviewen. Du siehst exakt, wer welches Feld lesen und schreiben darf, und entziehst den Zugriff mit Bestimmtheit, nicht auf gut Glück. Die RBAC-Map wird aus den <code class="rounded bg-slate-800 px-1 text-rose-300">@RBAC</code>-Decorators im Code generiert — nicht in einem separaten Spreadsheet gepflegt, das der Realität hinterherhinkt.`,
        icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
      },
      {
        title: 'Security-Signale in Echtzeit',
        body: 'OpenTelemetry-Traces, strukturierte Logs und Health Checks geben dem SOC Team in Echtzeit Einblick in das, was das System gerade tut. Korreliere eine User-Aktion quer über Frontend, Backend, Microservices und Datenbank in einer einzigen Trace — kein Zusammenflicken von Logs, keine Timestamp-Korrelation.',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      },
      {
        title: 'Compliance-Nachweise zum Download',
        body: 'Die Mappings für ISO 27001, NIS2 und OWASP kommen als PDF-Reports mit file:line-Referenzen — audit-ready. Generiert aus echten Scan-Daten bei jedem Build, nicht aus einem Selbstbewertungs-Spreadsheet, das irgendwer letztes Quartal aktualisiert hat. Der Report ist reproduzierbar: gleicher Code, gleicher Report.',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      },
      {
        title: 'Step-up Authentication für sensible Operationen',
        body: 'MFA und Passkeys sind eingebaut, und privilegierte Aktionen können Step-up Authentication verlangen — eine frische MFA-Challenge, bevor die Operation erlaubt wird. Passwortänderungen, RBAC-Änderungen, Credit-Limit-Erhöhungen: alle durch einen frischen Faktor abgesichert, nicht nur durch das Session-Cookie.',
        icon: '<path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-6 6m0 0v4m0-4H9m6 0a6 6 0 006-6V7a6 6 0 00-6-6H9a6 6 0 00-6 6v2"/>',
      },
      {
        title: 'Anomalieerkennung und Alerting',
        body: 'Fehlgeschlagene Logins, ungewöhnliche Zugriffsmuster, Privilege Escalations und geografische Anomalien werden automatisch erkannt und gemeldet. Wiederholte Fehlschläge lösen einen Auto-Block aus. Das SOC Team sieht die Alerts in Echtzeit, mit dem vollständigen Trace-Kontext gleich dabei.',
        icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      },
      {
        title: 'Incident Response mit vollem Kontext',
        body: 'Eine einzige Trace-ID verfolgt einen Incident vom Browser-Alert über die API und die Datenbank-Query bis zum Audit-Log-Eintrag. Kein Zusammenflicken von Logs über Server hinweg, keine Timestamp-Korrelation über Zeitzonen hinweg. Du öffnest die Trace, siehst die ganze Geschichte, schreibst das Postmortem.',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
      },
      {
        title: 'Access Reviews ohne Spreadsheet',
        body: `Die RBAC-Map wird aus dem Code generiert und ist deshalb immer aktuell. Wenn der Auditor fragt "Wer kann das Credit-Limit-Feld ändern?", öffnest du das RBAC-Review-Panel und zeigst es ihm. Kein Spreadsheet zu pflegen, kein "Ich aktualisiere das nächste Woche", keine Abweichung.`,
        icon: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
      },
    ],
    workflow: {
      title: 'Incident-Response-Workflow',
      steps: [
        {
          label: 'Step 1',
          title: 'Erkennen',
          body: 'Der Anomalie-Alert feuert. Der Auto-Block greift bei wiederholten Fehlschlägen.',
          icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
        },
        {
          label: 'Step 2',
          title: 'Tracen',
          body: 'Öffne die Trace-ID aus dem Alert. Sieh Browser → API → DB in einer einzigen Ansicht.',
          icon: '<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
        },
        {
          label: 'Step 3',
          title: 'Untersuchen',
          body: 'Verknüpfe den Audit-Log-Eintrag mit derselben Trace-ID. Voller Kontext.',
          icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"/>',
        },
        {
          label: 'Step 4',
          title: 'Beheben',
          body: 'Entziehe den Zugriff, rotiere die Schlüssel, blocke die IP. Alle Aktionen landen selbst wieder im Audit-Log.',
          icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        },
        {
          label: 'Step 5',
          title: 'Dokumentieren',
          body: 'Exportiere die Trace, die Audit-Einträge und den Compliance-Status als ein einziges PDF.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
      ],
    },
    complianceSample: {
      title: 'Beispiel eines Compliance-Reports',
      comment: '// Compliance report — build #4827 — 2026-08-19T09:42:11Z',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Annex A.5.15 — Zugriffskontrolle</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/customers/customer.entity.ts:14
            @RBAC(&lbrace; read: ['admin', 'sales'], write: ['admin'] &rbrace;)

<span class="text-violet-400">NIS2 · Art. 21(2)(d) — Kontrolle &amp; Verwaltung des Zugriffs</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/rbac.guard.ts:8
            MFA enforced on privileged roles

<span class="text-violet-400">OWASP · A01:2021 — Fehlerhafte Zugriffskontrolle</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/sdk/permissions.check.ts:22
            Every route guarded by RBAC decorator`,
    },
    capabilities: [
      'Tamper-evidentes Audit',
      'RBAC-Reviews',
      'Step-up auth',
      'OpenTelemetry',
      'Strukturierte Logs',
      'ISO-27001-Reports',
      'NIS2-Mapping',
      'OWASP scanner',
      'Passkeys / MFA',
      'Anomalieerkennung',
      'Auto-block',
      'Trace IDs',
      'PDF-Reports',
    ],
    quote: {
      text: 'Früher haben wir vor jedem Audit zwei Wochen damit verbracht, Spreadsheets zu aktualisieren, die längst veraltet waren. Jetzt laden wir ein PDF aus dem letzten Build herunter und leiten es weiter. Als ich dem Auditor zum ersten Mal einen file:line-Report in die Hand gedrückt habe, kam die Frage, ob das echt ist.',
      attribution: '— SOC lead, reguliertes Fintech',
    },
    faqTitle: 'SOC-Team-FAQ',
    faq: [
      {
        q: 'Wie tamper-evident sind die Audit-Logs wirklich?',
        a: 'Jeder Audit-Eintrag enthält den Hash des vorherigen Eintrags — zusammen bilden sie eine Kette. Wer einen alten Eintrag verändert, bricht die Kette, und das ist sofort erkennbar. Das Log ist append-only: Auf der Audit-Tabelle ist weder UPDATE noch DELETE erlaubt, erzwungen auf Datenbankebene. Du kannst die Integrität der Kette jederzeit mit einem eingebauten Befehl prüfen.',
      },
      {
        q: 'Können wir das Audit-Log in unser SIEM exportieren?',
        a: 'Ja. Das Audit-Log ist eine Standard-Postgres-Tabelle, und die Einträge werden zusätzlich als strukturierte JSON-Logs ausgegeben, die jedes SIEM (Splunk, Elastic, Datadog, Loki) ingestieren kann. Die Trace-IDs in den Audit-Einträgen entsprechen den Trace-IDs in OpenTelemetry — du kannst also Audit-Events mit verteilten Traces korrelieren.',
      },
      {
        q: 'Welche Compliance-Frameworks werden out of the box unterstützt?',
        a: 'ISO 27001 (Annex-A-Kontrollen), NIS2 (Maßnahmen nach Artikel 21(2)), OWASP Top 10 und OWASP ASVS Level 2 werden mit dem Scanner ausgeliefert. Die Rechte betroffener Personen nach GDPR werden über das Audit-Log unterstützt. Der Kontrollkatalog ist erweiterbar — du kannst deine eigenen internen Policies ergänzen.',
      },
      {
        q: 'Wie funktioniert Step-up Authentication bei sensiblen Operationen?',
        a: 'Du markierst eine Operation in der Entity- oder Route-Definition als "sensibel". Wenn ein User sie ausführen will, prüft das Framework, ob er innerhalb eines konfigurierbaren Zeitfensters eine MFA-Challenge abgeschlossen hat. Falls nicht, stellt es eine Step-up-Challenge — einen Passkey- oder TOTP-Prompt — bevor die Operation erlaubt wird. Challenge und Operation landen beide im Audit-Trail.',
      },
      {
        q: 'Können wir die Regeln zur Anomalieerkennung anpassen?',
        a: 'Ja. Die Standardregeln decken Häufungen fehlgeschlagener Logins, geografische Anomalien, Privilege Escalations und ungewöhnliche Zugriffsmuster ab. Du kannst Custom Rules auf Basis deiner Business Logic ergänzen. Die Regeln werden in Code definiert, versioniert und sind im Compliance-Report sichtbar.',
      },
    ],
    bottomCta: {
      title: 'Willst du das Nachweispaket?',
      body: 'Sieh dir die Doku zu Audit, Compliance und Observability im Detail an. Oder buche eine Session — wir lassen den Scanner live auf einer Beispiel-App laufen.',
    },
  },
  es: {
    metaTitle: 'PrimeBrick — Casos de uso: SOC Team',
    metaDescription:
      'Primebrick para SOC Teams: evidencia, no promesas. Audit logs tamper-evident, revisiones de acceso a nivel de campo, señales de seguridad en tiempo real, evidencia de compliance descargable.',
    personaBadge: 'Persona 06 / 06',
    heroTagline: 'Evidencia, no promesas.',
    heroIntro:
      'Vigilas el sistema, investigas incidentes y respondes ante los auditores. Primebrick te da un audit trail tamper-evident, revisiones de acceso a nivel de campo, señales de seguridad en tiempo real y evidencia de compliance descargable con referencias file:line — no claims de marketing.',
    mock: {
      windowTitle: 'Audit Log · Señales de seguridad en vivo',
      liveBadge: 'live',
      logTitle: 'AUDIT LOG TAMPER-EVIDENT',
      logRowsHtml: [
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:32:11</span><span class="text-emerald-400">UPDATE</span><span class="text-slate-300">customers[42].creditLimit</span></div>
                  <div class="pl-24 text-slate-500">actor: admin@acme · before: 5000 → after: 25000 · trace: a1b2c3</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:28:03</span><span class="text-sky-400">RBAC</span><span class="text-slate-300">role[editor] permissions removed</span></div>
                  <div class="pl-24 text-slate-500">actor: sec-officer@acme · fields: 3 revoked · trace: d4e5f6</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:15:47</span><span class="text-amber-400">MFA</span><span class="text-slate-300">step-up auth · password change</span></div>
                  <div class="pl-24 text-slate-500">actor: cto@acme · fresh MFA verified · trace: g7h8i9</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 13:58:22</span><span class="text-rose-400">ALERT</span><span class="text-slate-300">failed login ×5 · IP blocked</span></div>
                  <div class="pl-24 text-slate-500">source: 203.0.113.42 · auto-blocked · trace: j0k1l2</div>`,
      ],
      signalsTitle: 'SEÑALES DE SEGURIDAD',
      signalsRows: [
        { label: 'OpenTelemetry traces', status: 'live', tone: 'emerald' },
        { label: 'Structured logs', status: 'streaming', tone: 'emerald' },
        { label: 'Health checks', status: 'healthy', tone: 'emerald' },
        { label: 'Anomaly alerts', status: '2 watching', tone: 'amber' },
      ],
      complianceTitle: 'INFORME DE COMPLIANCE',
      complianceMeta: 'ISO 27001 · NIS2 · OWASP',
      complianceEvidence: '17 controles · evidencia file:line',
    },
    changes: [
      {
        title: 'Audit logs tamper-evident',
        body: `Cada cambio en una entity queda logueado con actor, timestamp, valores before/after, trace ID y session ID. Los campos de audit los impone el decorator <code class="rounded bg-slate-800 px-1 text-rose-300">@Auditable</code> del framework, no la memoria de un desarrollador. El log es append-only y hash-chained, así que cualquier manipulación es detectable.`,
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      },
      {
        title: 'Revisiones de acceso a nivel de campo',
        body: `Los permisos RBAC y a nivel de schema son descubribles y revisables. Ves exactamente quién puede leer y escribir qué campo, y retiras el acceso con certeza, no a ciegas. El mapa RBAC se genera desde los decorators <code class="rounded bg-slate-800 px-1 text-rose-300">@RBAC</code> en el código — no se mantiene en una hoja de cálculo aparte que diverge de la realidad.`,
        icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
      },
      {
        title: 'Señales de seguridad en tiempo real',
        body: 'Las traces de OpenTelemetry, los logs estructurados y los health checks dan al equipo SOC visibilidad en vivo sobre lo que el sistema está haciendo. Correlaciona la acción de un usuario a través de frontend, backend, microservicios y base de datos en una sola trace — sin unir logs a mano, sin correlación de timestamps.',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      },
      {
        title: 'Evidencia de compliance descargable',
        body: 'Los mappings de ISO 27001, NIS2 y OWASP llegan con referencias file:line en informes PDF — listos para los auditores. Generados desde datos de escaneo reales en cada build, no desde una hoja de autoevaluación que alguien actualizó el trimestre pasado. El informe es reproducible: mismo código, mismo informe.',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      },
      {
        title: 'Step-up authentication para operaciones sensibles',
        body: 'MFA y passkeys vienen integradas, y las acciones privilegiadas pueden exigir step-up authentication — un nuevo reto MFA antes de permitir la operación. Cambios de contraseña, modificaciones RBAC, aumentos de credit limit: todos protegidos por un factor reciente, no solo por la cookie de sesión.',
        icon: '<path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-6 6m0 0v4m0-4H9m6 0a6 6 0 006-6V7a6 6 0 00-6-6H9a6 6 0 00-6 6v2"/>',
      },
      {
        title: 'Detección de anomalías y alerting',
        body: 'Los logins fallidos, los patrones de acceso inusuales, las escaladas de privilegios y las anomalías geográficas se detectan y se marcan automáticamente. Los fallos repetidos disparan un auto-bloqueo. El equipo SOC ve los alerts en tiempo real, con el contexto completo de la trace adjunto.',
        icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      },
      {
        title: 'Respuesta a incidentes con contexto completo',
        body: 'Un único trace ID sigue un incidente desde el alert del navegador a través de la API, la query a la base de datos y la entrada del audit log. Sin unir logs a mano entre servidores, sin correlación de timestamps entre zonas horarias. Abres la trace, ves toda la historia, escribes el postmortem.',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
      },
      {
        title: 'Revisiones de acceso sin hojas de cálculo',
        body: `El mapa RBAC se genera desde el código, así que siempre está actualizado. Cuando el auditor pregunta "¿quién puede modificar el campo credit limit?", abres el panel de revisión RBAC y se lo muestras. Ninguna hoja que mantener, ningún "lo actualizo la semana que viene", ninguna desviación.`,
        icon: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
      },
    ],
    workflow: {
      title: 'Workflow de respuesta a incidentes',
      steps: [
        {
          label: 'Step 1',
          title: 'Detectar',
          body: 'Salta el alert de anomalía. El auto-bloqueo actúa ante los fallos repetidos.',
          icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
        },
        {
          label: 'Step 2',
          title: 'Tracear',
          body: 'Abre el trace ID desde el alert. Ve navegador → API → DB en una sola vista.',
          icon: '<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
        },
        {
          label: 'Step 3',
          title: 'Investigar',
          body: 'Cruza la entrada del audit log con el mismo trace ID. Contexto completo.',
          icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"/>',
        },
        {
          label: 'Step 4',
          title: 'Remediar',
          body: 'Revoca el acceso, rota las claves, bloquea la IP. Todas las acciones quedan a su vez registradas en el audit log.',
          icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        },
        {
          label: 'Step 5',
          title: 'Documentar',
          body: 'Exporta la trace, las entradas de audit y el estado de compliance en un único PDF.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
      ],
    },
    complianceSample: {
      title: 'Ejemplo de informe de compliance',
      comment: '// Compliance report — build #4827 — 2026-08-19T09:42:11Z',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Annex A.5.15 — Control de acceso</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/customers/customer.entity.ts:14
            @RBAC(&lbrace; read: ['admin', 'sales'], write: ['admin'] &rbrace;)

<span class="text-violet-400">NIS2 · Art. 21(2)(d) — Control &amp; gestión de accesos</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/rbac.guard.ts:8
            MFA enforced on privileged roles

<span class="text-violet-400">OWASP · A01:2021 — Control de acceso comprometido</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/sdk/permissions.check.ts:22
            Every route guarded by RBAC decorator`,
    },
    capabilities: [
      'Audit tamper-evident',
      'Revisiones RBAC',
      'Step-up auth',
      'OpenTelemetry',
      'Logs estructurados',
      'Informes ISO 27001',
      'Mapping NIS2',
      'OWASP scanner',
      'Passkeys / MFA',
      'Detección de anomalías',
      'Auto-block',
      'Trace IDs',
      'Informes PDF',
    ],
    quote: {
      text: 'Antes de cada audit pasábamos dos semanas actualizando hojas de cálculo que ya estaban obsoletas. Ahora descargamos un PDF del último build y lo reenviamos. La primera vez que le entregué al auditor un informe con referencias file:line, me preguntó si era real.',
      attribution: '— SOC lead, fintech regulada',
    },
    faqTitle: 'FAQ SOC Team',
    faq: [
      {
        q: '¿Cómo de tamper-evident son realmente los audit logs?',
        a: 'Cada entrada de audit incluye el hash de la entrada anterior, formando una cadena. Modificar una entrada antigua rompe la cadena y es inmediatamente detectable. El log es append-only — no se permite ningún UPDATE o DELETE en la tabla de audit, impuesto a nivel de base de datos. Puedes verificar la integridad de la cadena en cualquier momento con un comando integrado.',
      },
      {
        q: '¿Podemos exportar el audit log a nuestro SIEM?',
        a: 'Sí. El audit log es una tabla Postgres estándar, y las entradas también se emiten como logs JSON estructurados que cualquier SIEM (Splunk, Elastic, Datadog, Loki) puede ingerir. Los trace IDs en las entradas de audit coinciden con los trace IDs de OpenTelemetry, así que puedes correlacionar los eventos de audit con traces distribuidas.',
      },
      {
        q: '¿Qué frameworks de compliance se soportan out of the box?',
        a: 'ISO 27001 (controles Annex A), NIS2 (medidas del Artículo 21(2)), OWASP Top 10 y OWASP ASVS Level 2 vienen con el scanner. Los derechos de los interesados del GDPR se soportan vía el audit log. El catálogo de controles es extensible — puedes añadir tus propias políticas internas.',
      },
      {
        q: '¿Cómo funciona la step-up authentication para operaciones sensibles?',
        a: 'Marcas una operación como "sensible" en la definición de la entity o de la route. Cuando un usuario la intenta, el framework verifica si ha completado un reto MFA dentro de una ventana configurable. Si no, emite un reto step-up — un prompt de passkey o TOTP — antes de permitir la operación. El reto y la operación quedan ambos registrados en el audit trail.',
      },
      {
        q: '¿Podemos personalizar las reglas de detección de anomalías?',
        a: 'Sí. Las reglas por defecto cubren ráfagas de logins fallidos, anomalías geográficas, escaladas de privilegios y patrones de acceso inusuales. Puedes añadir reglas custom basadas en tu business logic. Las reglas se definen en código, están versionadas y son visibles en el informe de compliance.',
      },
    ],
    bottomCta: {
      title: '¿Quieres el paquete de evidencia?',
      body: 'Consulta en detalle la documentación de audit, compliance y observabilidad. O reserva una sesión — ejecutamos el scanner en vivo sobre una app de ejemplo.',
    },
  },
  pt: {
    metaTitle: 'PrimeBrick — Casos de uso: SOC Team',
    metaDescription:
      'Primebrick para SOC Teams: evidência, não promessas. Audit logs tamper-evident, revisões de acesso a nível de campo, sinais de segurança em tempo real, evidência de compliance descarregável.',
    personaBadge: 'Persona 06 / 06',
    heroTagline: 'Evidência, não promessas.',
    heroIntro:
      'Vigias o sistema, investigas incidentes e respondes perante os auditores. A Primebrick dá-te um audit trail tamper-evident, revisões de acesso a nível de campo, sinais de segurança em tempo real e evidência de compliance descarregável com referências file:line — não claims de marketing.',
    mock: {
      windowTitle: 'Audit Log · Sinais de segurança ao vivo',
      liveBadge: 'live',
      logTitle: 'AUDIT LOG TAMPER-EVIDENT',
      logRowsHtml: [
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:32:11</span><span class="text-emerald-400">UPDATE</span><span class="text-slate-300">customers[42].creditLimit</span></div>
                  <div class="pl-24 text-slate-500">actor: admin@acme · before: 5000 → after: 25000 · trace: a1b2c3</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:28:03</span><span class="text-sky-400">RBAC</span><span class="text-slate-300">role[editor] permissions removed</span></div>
                  <div class="pl-24 text-slate-500">actor: sec-officer@acme · fields: 3 revoked · trace: d4e5f6</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:15:47</span><span class="text-amber-400">MFA</span><span class="text-slate-300">step-up auth · password change</span></div>
                  <div class="pl-24 text-slate-500">actor: cto@acme · fresh MFA verified · trace: g7h8i9</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 13:58:22</span><span class="text-rose-400">ALERT</span><span class="text-slate-300">failed login ×5 · IP blocked</span></div>
                  <div class="pl-24 text-slate-500">source: 203.0.113.42 · auto-blocked · trace: j0k1l2</div>`,
      ],
      signalsTitle: 'SINAIS DE SEGURANÇA',
      signalsRows: [
        { label: 'OpenTelemetry traces', status: 'live', tone: 'emerald' },
        { label: 'Structured logs', status: 'streaming', tone: 'emerald' },
        { label: 'Health checks', status: 'healthy', tone: 'emerald' },
        { label: 'Anomaly alerts', status: '2 watching', tone: 'amber' },
      ],
      complianceTitle: 'RELATÓRIO DE COMPLIANCE',
      complianceMeta: 'ISO 27001 · NIS2 · OWASP',
      complianceEvidence: '17 controlos · evidência file:line',
    },
    changes: [
      {
        title: 'Audit logs tamper-evident',
        body: `Cada alteração a uma entity é registada com actor, timestamp, valores before/after, trace ID e session ID. Os campos de audit são impostos pelo decorator <code class="rounded bg-slate-800 px-1 text-rose-300">@Auditable</code> do framework, não pela memória de um programador. O log é append-only e hash-chained, por isso qualquer manipulação é detetável.`,
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      },
      {
        title: 'Revisões de acesso a nível de campo',
        body: `As permissões RBAC e a nível de schema podem ser descobertas e revistas. Vês exatamente quem pode ler e escrever cada campo, e retiras o acesso com certeza, não às cegas. O mapa RBAC é gerado a partir dos decorators <code class="rounded bg-slate-800 px-1 text-rose-300">@RBAC</code> no código — não é mantido numa folha de cálculo separada que diverge da realidade.`,
        icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
      },
      {
        title: 'Sinais de segurança em tempo real',
        body: 'As traces de OpenTelemetry, os logs estruturados e os health checks dão à equipa SOC visibilidade ao vivo sobre o que o sistema está a fazer. Correlaciona a ação de um utilizador através de frontend, backend, microserviços e base de dados numa única trace — sem juntar logs à mão, sem correlação de timestamps.',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      },
      {
        title: 'Evidência de compliance descarregável',
        body: 'Os mappings de ISO 27001, NIS2 e OWASP chegam com referências file:line em relatórios PDF — prontos para os auditores. Gerados a partir de dados de scan reais em cada build, não a partir de uma folha de autoavaliação que alguém atualizou no trimestre passado. O relatório é reproduzível: mesmo código, mesmo relatório.',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      },
      {
        title: 'Step-up authentication para operações sensíveis',
        body: 'MFA e passkeys vêm integradas, e as ações privilegiadas podem exigir step-up authentication — um novo desafio MFA antes de a operação ser permitida. Mudanças de password, modificações RBAC, aumentos de credit limit: todos protegidos por um fator recente, não apenas pela cookie de sessão.',
        icon: '<path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-6 6m0 0v4m0-4H9m6 0a6 6 0 006-6V7a6 6 0 00-6-6H9a6 6 0 00-6 6v2"/>',
      },
      {
        title: 'Deteção de anomalias e alerting',
        body: 'Logins falhados, padrões de acesso invulgares, escaladas de privilégios e anomalias geográficas são detetados e assinalados automaticamente. Falhas repetidas desencadeiam um auto-bloqueio. A equipa SOC vê os alerts em tempo real, com o contexto completo da trace em anexo.',
        icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      },
      {
        title: 'Resposta a incidentes com contexto completo',
        body: 'Um único trace ID segue um incidente desde o alert do browser através da API, da query à base de dados e da entrada do audit log. Sem juntar logs à mão entre servidores, sem correlação de timestamps entre fusos horários. Abres a trace, vês a história toda, escreves o postmortem.',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
      },
      {
        title: 'Revisões de acesso sem folhas de cálculo',
        body: `O mapa RBAC é gerado a partir do código, por isso está sempre atualizado. Quando o auditor pergunta "quem pode alterar o campo credit limit?", abres o painel de revisão RBAC e mostras-lho. Nenhuma folha para manter, nenhum "eu atualizo isso na próxima semana", nenhum desvio.`,
        icon: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
      },
    ],
    workflow: {
      title: 'Workflow de resposta a incidentes',
      steps: [
        {
          label: 'Step 1',
          title: 'Detetar',
          body: 'O alert de anomalia dispara. O auto-bloqueio entra em ação com as falhas repetidas.',
          icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
        },
        {
          label: 'Step 2',
          title: 'Tracear',
          body: 'Abre o trace ID a partir do alert. Vê browser → API → DB numa única vista.',
          icon: '<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
        },
        {
          label: 'Step 3',
          title: 'Investigar',
          body: 'Cruza a entrada do audit log com o mesmo trace ID. Contexto completo.',
          icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"/>',
        },
        {
          label: 'Step 4',
          title: 'Remediar',
          body: 'Revoga o acesso, roda as chaves, bloqueia o IP. Todas as ações ficam, elas próprias, registadas no audit log.',
          icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        },
        {
          label: 'Step 5',
          title: 'Documentar',
          body: 'Exporta a trace, as entradas de audit e o estado de compliance num único PDF.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
      ],
    },
    complianceSample: {
      title: 'Exemplo de relatório de compliance',
      comment: '// Compliance report — build #4827 — 2026-08-19T09:42:11Z',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Annex A.5.15 — Controlo de acesso</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/customers/customer.entity.ts:14
            @RBAC(&lbrace; read: ['admin', 'sales'], write: ['admin'] &rbrace;)

<span class="text-violet-400">NIS2 · Art. 21(2)(d) — Controlo &amp; gestão de acessos</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/rbac.guard.ts:8
            MFA enforced on privileged roles

<span class="text-violet-400">OWASP · A01:2021 — Controlo de acesso comprometido</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/sdk/permissions.check.ts:22
            Every route guarded by RBAC decorator`,
    },
    capabilities: [
      'Audit tamper-evident',
      'Revisões RBAC',
      'Step-up auth',
      'OpenTelemetry',
      'Logs estruturados',
      'Relatórios ISO 27001',
      'Mapping NIS2',
      'OWASP scanner',
      'Passkeys / MFA',
      'Deteção de anomalias',
      'Auto-block',
      'Trace IDs',
      'Relatórios PDF',
    ],
    quote: {
      text: 'Antes de cada audit passávamos duas semanas a atualizar folhas de cálculo já desatualizadas. Agora descarregamos um PDF do último build e reencaminhamo-lo. Da primeira vez que entreguei ao auditor um relatório com referências file:line, ele perguntou-me se aquilo era real.',
      attribution: '— SOC lead, fintech regulada',
    },
    faqTitle: 'FAQ SOC Team',
    faq: [
      {
        q: 'Quão tamper-evident são realmente os audit logs?',
        a: 'Cada entrada de audit inclui o hash da entrada anterior, formando uma cadeia. Alterar uma entrada antiga quebra a cadeia e é imediatamente detetável. O log é append-only — nenhum UPDATE ou DELETE é permitido na tabela de audit, imposto ao nível da base de dados. Podes verificar a integridade da cadeia a qualquer momento com um comando integrado.',
      },
      {
        q: 'Podemos exportar o audit log para o nosso SIEM?',
        a: 'Sim. O audit log é uma tabela Postgres padrão, e as entradas também são emitidas como logs JSON estruturados que qualquer SIEM (Splunk, Elastic, Datadog, Loki) consegue ingerir. Os trace IDs nas entradas de audit correspondem aos trace IDs do OpenTelemetry, por isso podes correlacionar eventos de audit com traces distribuídas.',
      },
      {
        q: 'Que frameworks de compliance são suportados out of the box?',
        a: 'ISO 27001 (controlos do Annex A), NIS2 (medidas do Artigo 21(2)), OWASP Top 10 e OWASP ASVS Level 2 vêm com o scanner. Os direitos dos titulares dos dados do GDPR são suportados através do audit log. O catálogo de controlos é extensível — podes acrescentar as tuas próprias políticas internas.',
      },
      {
        q: 'Como funciona a step-up authentication para operações sensíveis?',
        a: 'Marcas uma operação como "sensível" na definição da entity ou da route. Quando um utilizador a tenta, o framework verifica se ele completou um desafio MFA dentro de uma janela configurável. Se não, emite um desafio step-up — um prompt de passkey ou TOTP — antes de permitir a operação. O desafio e a operação ficam ambos registados no audit trail.',
      },
      {
        q: 'Podemos personalizar as regras de deteção de anomalias?',
        a: 'Sim. As regras por defeito cobrem rajadas de logins falhados, anomalias geográficas, escaladas de privilégios e padrões de acesso invulgares. Podes adicionar regras custom baseadas na tua business logic. As regras são definidas em código, versionadas e visíveis no relatório de compliance.',
      },
    ],
    bottomCta: {
      title: 'Queres o pacote de evidência?',
      body: 'Vê a documentação de audit, compliance e observabilidade em detalhe. Ou marca uma sessão — corremos o scanner ao vivo numa app de exemplo.',
    },
  },
  fr: {
    metaTitle: "PrimeBrick — Cas d'usage : SOC Team",
    metaDescription:
      "Primebrick pour les SOC Teams : des preuves, pas des promesses. Audit logs tamper-evident, revues d'accès au niveau des champs, signaux de sécurité en temps réel, preuves de compliance téléchargeables.",
    personaBadge: 'Persona 06 / 06',
    heroTagline: 'Des preuves, pas des promesses.',
    heroIntro:
      "Tu surveilles le système, tu enquêtes sur les incidents et tu rends des comptes aux auditeurs. Primebrick te donne un audit trail tamper-evident, des revues d'accès au niveau des champs, des signaux de sécurité en temps réel et des preuves de compliance téléchargeables avec des références file:line — pas des arguments marketing.",
    mock: {
      windowTitle: 'Audit Log · Signaux de sécurité en direct',
      liveBadge: 'live',
      logTitle: 'AUDIT LOG TAMPER-EVIDENT',
      logRowsHtml: [
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:32:11</span><span class="text-emerald-400">UPDATE</span><span class="text-slate-300">customers[42].creditLimit</span></div>
                  <div class="pl-24 text-slate-500">actor: admin@acme · before: 5000 → after: 25000 · trace: a1b2c3</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:28:03</span><span class="text-sky-400">RBAC</span><span class="text-slate-300">role[editor] permissions removed</span></div>
                  <div class="pl-24 text-slate-500">actor: sec-officer@acme · fields: 3 revoked · trace: d4e5f6</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:15:47</span><span class="text-amber-400">MFA</span><span class="text-slate-300">step-up auth · password change</span></div>
                  <div class="pl-24 text-slate-500">actor: cto@acme · fresh MFA verified · trace: g7h8i9</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 13:58:22</span><span class="text-rose-400">ALERT</span><span class="text-slate-300">failed login ×5 · IP blocked</span></div>
                  <div class="pl-24 text-slate-500">source: 203.0.113.42 · auto-blocked · trace: j0k1l2</div>`,
      ],
      signalsTitle: 'SIGNAUX DE SÉCURITÉ',
      signalsRows: [
        { label: 'OpenTelemetry traces', status: 'live', tone: 'emerald' },
        { label: 'Structured logs', status: 'streaming', tone: 'emerald' },
        { label: 'Health checks', status: 'healthy', tone: 'emerald' },
        { label: 'Anomaly alerts', status: '2 watching', tone: 'amber' },
      ],
      complianceTitle: 'RAPPORT DE COMPLIANCE',
      complianceMeta: 'ISO 27001 · NIS2 · OWASP',
      complianceEvidence: '17 contrôles · preuves file:line',
    },
    changes: [
      {
        title: 'Audit logs tamper-evident',
        body: `Chaque modification d'une entity est logguée avec acteur, timestamp, valeurs before/after, trace ID et session ID. Les champs d'audit sont imposés par le decorator <code class="rounded bg-slate-800 px-1 text-rose-300">@Auditable</code> du framework, pas par la mémoire d'un développeur. Le log est append-only et hash-chained, donc toute manipulation est détectable.`,
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      },
      {
        title: "Revues d'accès au niveau des champs",
        body: `Les permissions RBAC et au niveau du schema sont découvrables et révisables. Tu vois exactement qui peut lire et écrire quel champ, et tu retires l'accès avec certitude, pas à tâtons. La cartographie RBAC est générée depuis les decorators <code class="rounded bg-slate-800 px-1 text-rose-300">@RBAC</code> dans le code — pas maintenue dans un tableur séparé qui dérive de la réalité.`,
        icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
      },
      {
        title: 'Signaux de sécurité en temps réel',
        body: "Les traces OpenTelemetry, les logs structurés et les health checks donnent à l'équipe SOC une visibilité en direct sur ce que le système est en train de faire. Correle l'action d'un utilisateur à travers frontend, backend, microservices et base de données dans une seule trace — pas d'assemblage manuel des logs, pas de corrélation de timestamps.",
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      },
      {
        title: 'Preuves de compliance téléchargeables',
        body: "Les mappings ISO 27001, NIS2 et OWASP arrivent avec des références file:line en rapports PDF — prêts pour les auditeurs. Générés depuis de vraies données de scan à chaque build, pas depuis un tableur d'auto-évaluation que quelqu'un a mis à jour le trimestre dernier. Le rapport est reproductible : même code, même rapport.",
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      },
      {
        title: 'Step-up authentication pour les opérations sensibles',
        body: "MFA et passkeys sont intégrées, et les actions privilégiées peuvent exiger une step-up authentication — un nouveau challenge MFA avant que l'opération soit autorisée. Changements de mot de passe, modifications RBAC, augmentations de credit limit : tous protégés par un facteur frais, pas seulement par le cookie de session.",
        icon: '<path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-6 6m0 0v4m0-4H9m6 0a6 6 0 006-6V7a6 6 0 00-6-6H9a6 6 0 00-6 6v2"/>',
      },
      {
        title: "Détection d'anomalies et alerting",
        body: "Logins échoués, patterns d'accès inhabituels, escalades de privilèges et anomalies géographiques sont détectés et signalés automatiquement. Les échecs répétés déclenchent un auto-blocage. L'équipe SOC voit les alertes en temps réel, avec le contexte complet de la trace attaché.",
        icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      },
      {
        title: 'Incident response avec le contexte complet',
        body: "Un seul trace ID suit un incident depuis l'alerte du navigateur à travers l'API, la requête en base de données et l'entrée d'audit log. Pas d'assemblage manuel des logs entre serveurs, pas de corrélation de timestamps entre fuseaux horaires. Tu ouvres la trace, tu vois toute l'histoire, tu écris le postmortem.",
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
      },
      {
        title: "Revues d'accès sans tableur",
        body: `La cartographie RBAC est générée depuis le code, donc elle est toujours à jour. Quand l'auditeur demande "qui peut modifier le champ credit limit ?", tu ouvres le panneau de revue RBAC et tu lui montres. Pas de tableur à maintenir, pas de "je le mets à jour la semaine prochaine", pas de dérive.`,
        icon: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
      },
    ],
    workflow: {
      title: "Workflow d'incident response",
      steps: [
        {
          label: 'Step 1',
          title: 'Détecter',
          body: "L'alerte d'anomalie se déclenche. L'auto-blocage entre en jeu en cas d'échecs répétés.",
          icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
        },
        {
          label: 'Step 2',
          title: 'Tracer',
          body: "Ouvre le trace ID depuis l'alerte. Regarde navigateur → API → DB dans une seule vue.",
          icon: '<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
        },
        {
          label: 'Step 3',
          title: 'Enquêter',
          body: "Croise l'entrée d'audit log avec le même trace ID. Contexte complet.",
          icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"/>',
        },
        {
          label: 'Step 4',
          title: 'Remédier',
          body: "Révoque l'accès, fais tourner les clés, bloque l'IP. Toutes les actions sont elles-mêmes auditées.",
          icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        },
        {
          label: 'Step 5',
          title: 'Documenter',
          body: "Exporte la trace, les entrées d'audit et le statut de compliance dans un seul PDF.",
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
      ],
    },
    complianceSample: {
      title: 'Exemple de rapport de compliance',
      comment: '// Compliance report — build #4827 — 2026-08-19T09:42:11Z',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Annex A.5.15 — Contrôle d'accès</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/customers/customer.entity.ts:14
            @RBAC(&lbrace; read: ['admin', 'sales'], write: ['admin'] &rbrace;)

<span class="text-violet-400">NIS2 · Art. 21(2)(d) — Contrôle &amp; gestion des accès</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/rbac.guard.ts:8
            MFA enforced on privileged roles

<span class="text-violet-400">OWASP · A01:2021 — Contrôle d'accès compromis</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/sdk/permissions.check.ts:22
            Every route guarded by RBAC decorator`,
    },
    capabilities: [
      'Audit tamper-evident',
      'Revues RBAC',
      'Step-up auth',
      'OpenTelemetry',
      'Logs structurés',
      'Rapports ISO 27001',
      'Mapping NIS2',
      'OWASP scanner',
      'Passkeys / MFA',
      "Détection d'anomalies",
      'Auto-block',
      'Trace IDs',
      'Rapports PDF',
    ],
    quote: {
      text: "Avant chaque audit, nous passions deux semaines à mettre à jour des tableurs déjà obsolètes. Maintenant, nous téléchargeons un PDF du dernier build et le transmettons. La première fois que j'ai remis à l'auditeur un rapport avec des références file:line, il m'a demandé si c'était réel.",
      attribution: '— SOC lead, fintech régulée',
    },
    faqTitle: 'FAQ SOC Team',
    faq: [
      {
        q: 'À quel point les audit logs sont-ils vraiment tamper-evident ?',
        a: "Chaque entrée d'audit inclut le hash de l'entrée précédente, formant une chaîne. Modifier une vieille entrée casse la chaîne et c'est immédiatement détectable. Le log est append-only — aucun UPDATE ou DELETE n'est autorisé sur la table d'audit, imposé au niveau de la base de données. Tu peux vérifier l'intégrité de la chaîne à tout moment avec une commande intégrée.",
      },
      {
        q: "Peut-on exporter l'audit log vers notre SIEM ?",
        a: "Oui. L'audit log est une table Postgres standard, et les entrées sont aussi émises comme logs JSON structurés que n'importe quel SIEM (Splunk, Elastic, Datadog, Loki) peut ingérer. Les trace IDs dans les entrées d'audit correspondent aux trace IDs d'OpenTelemetry, donc tu peux corréler les événements d'audit avec des traces distribuées.",
      },
      {
        q: 'Quels frameworks de compliance sont supportés out of the box ?',
        a: "ISO 27001 (contrôles Annex A), NIS2 (mesures Article 21(2)), OWASP Top 10 et OWASP ASVS Level 2 sont livrés avec le scanner. Les droits des personnes concernées du GDPR sont supportés via l'audit log. Le catalogue de contrôles est extensible — tu peux ajouter tes propres politiques internes.",
      },
      {
        q: 'Comment fonctionne la step-up authentication pour les opérations sensibles ?',
        a: `Tu marques une opération comme "sensible" dans la définition de l'entity ou de la route. Quand un utilisateur la tente, le framework vérifie s'il a complété un challenge MFA dans une fenêtre configurable. Sinon, il émet un challenge step-up — un prompt passkey ou TOTP — avant d'autoriser l'opération. Le challenge et l'opération sont tous les deux enregistrés dans l'audit trail.`,
      },
      {
        q: "Peut-on personnaliser les règles de détection d'anomalies ?",
        a: "Oui. Les règles par défaut couvrent les rafales de logins échoués, les anomalies géographiques, les escalades de privilèges et les patterns d'accès inhabituels. Tu peux ajouter des règles custom basées sur ta business logic. Les règles sont définies en code, versionnées et visibles dans le rapport de compliance.",
      },
    ],
    bottomCta: {
      title: 'Envie du pack de preuves ?',
      body: "Consulte la documentation audit, compliance et observabilité en détail. Ou réserve une session — nous lançons le scanner en direct sur une application d'exemple.",
    },
  },
};
