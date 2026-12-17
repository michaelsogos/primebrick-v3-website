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

/**
 * WAVE 2 truth-consolidation 2026-12-11 — every claim below was verified
 * against the product repos before being written (census in
 * ai-plans/feature-website-content-review.md). Fabrications removed:
 * hash-chained audit, anomaly-detection engine, OWASP ASVS, @RBAC decorator,
 * session IDs in audit, NIS2 21(2)(d) mis-citation. What remains is what
 * ships: immutable-by-construction audit with field-level delta, 12-month
 * pg_partman retention enforced by the database, frozen attribution
 * (CGUE C-484/24 + Art. 17(3) GDPR), brute-force account lockout with
 * auth events, step-up MFA, passkeys, the real 17-control scanner.
 * FLE/crypto-shredding is deliberately ABSENT — it ships with the
 * feature-field-security-fle plan, then the copy earns it.
 */
export const socTeamCopy: LangCopy<SocTeamPageCopy> = {
  en: {
    metaTitle: 'PrimeBrick — Use Cases: SOC Team',
    metaDescription:
      'Primebrick for SOC Teams: evidence, not promises. An audit trail no code path can rewrite, retention enforced by the database itself, brute-force lockout, step-up authentication, compliance evidence with file:line references.',
    personaBadge: 'Persona 06 / 06',
    heroTagline: 'Evidence, not promises.',
    heroIntro:
      'You watch the system, investigate incidents, and answer to auditors. Primebrick gives you an audit trail no code path can rewrite, field-level before/after diffs on every change, retention the database enforces itself, and compliance evidence generated from real source code on every build — not marketing claims.',
    mock: {
      windowTitle: 'Audit Log · Live Security Signals',
      liveBadge: 'live',
      logTitle: 'AUDIT LOG · FIELD-LEVEL EVIDENCE',
      logRowsHtml: [
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:32:11</span><span class="text-emerald-400">UPDATE</span><span class="text-slate-300">customers[42].creditLimit</span></div>
                  <div class="pl-24 text-slate-500">actor: admin@acme · before: 5000 → after: 25000 · v15</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:28:03</span><span class="text-sky-400">RBAC</span><span class="text-slate-300">role[editor] permissions removed</span></div>
                  <div class="pl-24 text-slate-500">actor: sec-officer@acme · audited row change · v3</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:15:47</span><span class="text-amber-400">MFA</span><span class="text-slate-300">step-up auth · password change</span></div>
                  <div class="pl-24 text-slate-500">actor: cto@acme · fresh factor verified · v9</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 13:58:22</span><span class="text-rose-400">LOCK</span><span class="text-slate-300">failed sign-in ×5 · account locked</span></div>
                  <div class="pl-24 text-slate-500">actor: unknown · lockout event recorded · v1</div>`,
      ],
      signalsTitle: 'SECURITY SIGNALS',
      signalsRows: [
        { label: 'OpenTelemetry traces', status: 'live', tone: 'emerald' },
        { label: 'Structured logs', status: 'streaming', tone: 'emerald' },
        { label: 'Health checks', status: 'healthy', tone: 'emerald' },
        { label: 'Failed-login lockout', status: 'armed', tone: 'emerald' },
      ],
      complianceTitle: 'COMPLIANCE REPORT',
      complianceMeta: 'ISO 27001 · NIS2 · GDPR · OWASP',
      complianceEvidence: '17 controls · file:line evidence',
    },
    changes: [
      {
        title: 'An audit trail no code path can rewrite',
        body: `Every entity change is written with actor, timestamp, version and a field-level before/after delta — enforced by the framework, not by a developer's memory. No code path in the product updates or deletes an audit row: the only removal is retention, executed by the database itself — expired partitions drop on schedule, 12 months by default. Immutability here is architecture, not a promise.`,
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      },
      {
        title: 'Access reviews without a spreadsheet',
        body: `Permissions follow a closed grammar, enforced server-side on every route — and role mappings are governed data rows, so every permission change is itself an audited event. When the auditor asks "who can change credit limits?", you open the role mappings and show data, not a spreadsheet. The compliance scanner corroborates with file:line evidence of where enforcement lives in the code.`,
        icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
      },
      {
        title: 'Real-time security signals',
        body: 'OpenTelemetry traces, structured logs and health checks give the SOC team live visibility into what the system is doing. Trace propagation is automatic across HTTP and NATS — one request through the API, the microservices and the database query shares a single trace ID. No log stitching, no timestamp correlation.',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      },
      {
        title: 'Downloadable compliance evidence',
        body: 'ISO 27001, NIS2, GDPR, CCPA and OWASP Top 10 mappings ship with file:line references as PDF reports — ready for auditors. Generated on every build by scanning the actual source code of the product repositories — 17 controls today — never from a self-assessment spreadsheet someone updated last quarter. The report is reproducible: same code, same report.',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      },
      {
        title: 'Step-up authentication for sensitive operations',
        body: 'MFA and passkeys are built in, and privileged actions can require step-up authentication — a fresh MFA challenge before the operation is allowed. Password changes, permission modifications, critical operations: all gated by a fresh factor, not just the session cookie.',
        icon: '<path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-6 6m0 0v4m0-4H9m6 0a6 6 0 006-6V7a6 6 0 00-6-6H9a6 6 0 00-6 6v2"/>',
      },
      {
        title: "Brute-force protection that doesn't wait for you",
        body: 'Every sign-in attempt — success or failure — is recorded as a first-class auth event. Repeated failures lock the account, and the lock itself emits an auditable event, so the SOC sees the attack and the response in the same trail. Brute-forcing credentials hits a wall that is already up — no bolt-on to configure.',
        icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      },
      {
        title: 'Incident response with full context',
        body: 'A single trace ID follows a request from the API through the services to the database — propagation is automatic, not opt-in. The audit trail gives you the field-level before/after of every change, with the actor frozen at write time. You open the trace, you see the story, you write the postmortem.',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
      },
      {
        title: "Erasure that doesn't destroy your evidence",
        body: `Privacy-positive engineering: the audit trail stores the actor's display name frozen at write time. When a person exercises their GDPR rights and their profile is erased, the person disappears — the operational signature survives. Attribution without surveillance, grounded in CGUE case C-484/24 and Art. 17(3) GDPR: legal obligations and legal claims are legitimate reasons to keep evidence. Your audit trail and your GDPR posture stop fighting each other.`,
        icon: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
      },
    ],
    workflow: {
      title: 'Incident response workflow',
      steps: [
        {
          label: 'Step 1',
          title: 'Detect',
          body: 'Repeated failed sign-ins lock the account — the lock itself is an auditable event.',
          icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
        },
        {
          label: 'Step 2',
          title: 'Trace',
          body: 'Open the trace. See API → services → database in one view — propagation is automatic.',
          icon: '<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
        },
        {
          label: 'Step 3',
          title: 'Investigate',
          body: 'Cross-reference the audit entries: field-level before/after, actor frozen at write time, version by version.',
          icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"/>',
        },
        {
          label: 'Step 4',
          title: 'Remediate',
          body: 'Revoke access, reset credentials, review role mappings. Every remediation action is itself audited.',
          icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        },
        {
          label: 'Step 5',
          title: 'Report',
          body: 'Download the compliance report from the latest build — 17 controls, status per control, file:line evidence, PDF ready for the auditor.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
      ],
    },
    complianceSample: {
      title: 'Compliance report sample',
      comment: '// Compliance report — build #4827 — 2026-08-19T09:42:11Z',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Annex A.5.15 — Access control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/role-mappings.router.ts:42
            requirePermission('system.role_mappings.write')

<span class="text-violet-400">NIS2 · Art. 21(2)(i) — Access control policies</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/auth.middleware.ts:8
            permissions expanded per request, enforced server-side

<span class="text-violet-400">OWASP Top 10 · A01:2021 — Broken Access Control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/sdk/permissions.check.ts:22
            every entity route guarded, no wildcard bypass`,
    },
    capabilities: [
      'Field-level audit delta',
      'RBAC reviews',
      'Step-up auth',
      'OpenTelemetry',
      'Structured logs',
      'ISO 27001 reports',
      'NIS2 mapping',
      'OWASP scanner',
      'Passkeys / MFA',
      'Brute-force lockout',
      'Retention enforced',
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
        q: 'How immutable is the audit trail, really?',
        a: 'Architecturally, not cryptographically — and we say it plainly. The product contains no code path that updates or deletes an audit row: writes are insert-only by construction, and the tables are monthly partitions whose only removal is the retention policy the database executes itself — 12 months by default, configurable per entity. Every entry carries the actor, the version and the field-level before/after delta. An attacker with raw database access is outside any application-level perimeter — but inside the product, history cannot be rewritten. You can verify every word of this in the source.',
      },
      {
        q: 'Can we export the audit log to our SIEM?',
        a: 'Yes. Audit tables are standard Postgres — partition-aligned and queryable with the tools you already have — and operational events are emitted as structured JSON logs that any SIEM (Splunk, Elastic, Datadog, Loki) can ingest. OpenTelemetry trace IDs propagate across HTTP and NATS automatically, so the traces in your observability backend and the audit entries for the same incident tell one story.',
      },
      {
        q: 'What compliance frameworks are supported out of the box?',
        a: 'The scanner checks ISO 27001 Annex A controls, NIS2 Article 21(2) measures, OWASP Top 10 categories, GDPR and CCPA patterns — 17 controls in the catalog today, each with file:line evidence from the actual source code, regenerated on every build. The catalog is code: extending it is a pull request, not a procurement process.',
      },
      {
        q: 'How does step-up authentication work for sensitive operations?',
        a: 'You mark an operation as sensitive in the entity or route definition. When a user attempts it, the framework checks whether they have completed an MFA challenge within a configurable window. If not, it issues a step-up challenge — a passkey or TOTP prompt — before allowing the operation. The challenge and the operation both land in the audit trail.',
      },
      {
        q: 'What happens to the audit trail when a user exercises their GDPR rights?',
        a: 'The person is erased — the evidence is not. Audit entries store the actor display name frozen at write time, so deleting the profile never deletes the operational signature. This is deliberate privacy-positive design, grounded in CGUE case C-484/24 and the legal-obligation and legal-claims basis of Art. 17(3) GDPR: you can honor erasure and still answer "who did what" — to an auditor, a court, or yourself two years from now.',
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
      'Primebrick per i SOC Team: evidenze, non promesse. Un audit trail che nessun code path può riscrivere, retention enforced dal database stesso, lockout brute-force, step-up authentication, evidenze di compliance con riferimenti file:line.',
    personaBadge: 'Profilo 06 / 06',
    heroTagline: 'Evidenze, non promesse.',
    heroIntro:
      "Sorvegli il sistema, indaghi sugli incidenti e rispondi agli auditor. Primebrick ti dà un audit trail che nessun code path può riscrivere, diff before/after a livello di campo su ogni modifica, una retention che il database enforce da sé ed evidenze di compliance generate dal codice sorgente reale a ogni build — non claim di marketing.",
    mock: {
      windowTitle: 'Audit Log · Segnali di sicurezza live',
      liveBadge: 'live',
      logTitle: 'AUDIT LOG · EVIDENZA FIELD-LEVEL',
      logRowsHtml: [
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:32:11</span><span class="text-emerald-400">UPDATE</span><span class="text-slate-300">customers[42].creditLimit</span></div>
                  <div class="pl-24 text-slate-500">actor: admin@acme · before: 5000 → after: 25000 · v15</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:28:03</span><span class="text-sky-400">RBAC</span><span class="text-slate-300">role[editor] permissions removed</span></div>
                  <div class="pl-24 text-slate-500">actor: sec-officer@acme · audited row change · v3</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:15:47</span><span class="text-amber-400">MFA</span><span class="text-slate-300">step-up auth · password change</span></div>
                  <div class="pl-24 text-slate-500">actor: cto@acme · fresh factor verified · v9</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 13:58:22</span><span class="text-rose-400">LOCK</span><span class="text-slate-300">failed sign-in ×5 · account locked</span></div>
                  <div class="pl-24 text-slate-500">actor: unknown · lockout event recorded · v1</div>`,
      ],
      signalsTitle: 'SEGNALI DI SICUREZZA',
      signalsRows: [
        { label: 'OpenTelemetry traces', status: 'live', tone: 'emerald' },
        { label: 'Structured logs', status: 'streaming', tone: 'emerald' },
        { label: 'Health checks', status: 'healthy', tone: 'emerald' },
        { label: 'Failed-login lockout', status: 'armed', tone: 'emerald' },
      ],
      complianceTitle: 'REPORT DI COMPLIANCE',
      complianceMeta: 'ISO 27001 · NIS2 · GDPR · OWASP',
      complianceEvidence: '17 controlli · evidenza file:line',
    },
    changes: [
      {
        title: 'Un audit trail che nessun code path può riscrivere',
        body: `Ogni modifica alle entity viene scritta con attore, timestamp, versione e un delta before/after a livello di campo — imposto dal framework, non dalla memoria di uno sviluppatore. Nessun code path nel prodotto aggiorna o cancella una riga di audit: l'unica rimozione è la retention, eseguita dal database stesso — le partizioni scadute cadono a calendario, 12 mesi di default. L'immutabilità qui è architettura, non una promessa.`,
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      },
      {
        title: 'Access review senza fogli di calcolo',
        body: `Le permission seguono una grammatica chiusa, enforced server-side su ogni route — e i role mapping sono righe di dati governed, quindi ogni modifica ai permessi è essa stessa un evento auditato. Quando l'auditor chiede "chi può modificare i credit limit?", apri i role mapping e mostri dati, non un foglio di calcolo. Lo scanner di compliance corrobora con evidenza file:line di dove vive l'enforcement nel codice.`,
        icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
      },
      {
        title: 'Segnali di sicurezza in tempo reale',
        body: "Trace OpenTelemetry, log strutturati e health check danno al SOC team visibilità live su ciò che il sistema sta facendo. La propagazione delle trace è automatica su HTTP e NATS — una richiesta attraverso l'API, i microservizi e la query sul database condivide un singolo trace ID. Niente cucitura di log, niente correlazione di timestamp.",
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      },
      {
        title: 'Evidenze di compliance scaricabili',
        body: "I mapping ISO 27001, NIS2, GDPR, CCPA e OWASP Top 10 arrivano con riferimenti file:line in report PDF — pronti per gli auditor. Generati a ogni build scansionando il codice sorgente reale dei repository del prodotto — 17 controlli oggi — mai da un foglio di autovalutazione aggiornato il trimestre scorso. Il report è riproducibile: stesso codice, stesso report.",
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      },
      {
        title: 'Step-up authentication per le operazioni sensibili',
        body: "MFA e passkey sono integrate, e le azioni privilegiate possono richiedere step-up authentication — una nuova sfida MFA prima che l'operazione sia consentita. Cambi password, modifiche ai permessi, operazioni critiche: tutti protetti da un fattore fresco, non solo dal cookie di sessione.",
        icon: '<path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-6 6m0 0v4m0-4H9m6 0a6 6 0 006-6V7a6 6 0 00-6-6H9a6 6 0 00-6 6v2"/>',
      },
      {
        title: 'Protezione brute-force che non aspetta te',
        body: "Ogni tentativo di login — riuscito o fallito — è registrato come auth event di prima classe. I fallimenti ripetuti bloccano l'account, e il blocco stesso emette un evento auditabile, così il SOC vede l'attacco e la risposta nella stessa traccia. Il brute-force sulle credenziali urta un muro che è già alzato — nessun bolt-on da configurare.",
        icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      },
      {
        title: 'Incident response con contesto completo',
        body: "Un singolo trace ID segue una richiesta dall'API attraverso i servizi fino al database — la propagazione è automatica, non opt-in. L'audit trail ti dà il before/after a livello di campo di ogni modifica, con l'attore congelato al momento della scrittura. Apri la trace, vedi la storia, scrivi il postmortem.",
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
      },
      {
        title: 'Una cancellazione che non distrugge le tue evidenze',
        body: `Privacy-positive engineering: l'audit trail conserva il display name dell'attore congelato al momento della scrittura. Quando una persona esercita i suoi diritti GDPR e il suo profilo viene cancellato, la persona scompare — la firma operativa sopravvive. Attribuzione senza sorveglianza, fondata sul caso CGUE C-484/24 e sull'Art. 17(3) GDPR: obblighi legali e diritti in sede legale sono ragioni legittime per conservare evidenza. Il tuo audit trail e la tua postura GDPR smettono di combattersi.`,
        icon: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
      },
    ],
    workflow: {
      title: 'Workflow di incident response',
      steps: [
        {
          label: 'Step 1',
          title: 'Rileva',
          body: "I login falliti ripetuti bloccano l'account — il blocco stesso è un evento auditabile.",
          icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
        },
        {
          label: 'Step 2',
          title: 'Traccia',
          body: "Apri la trace. Vedi API → servizi → database in una vista sola — la propagazione è automatica.",
          icon: '<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
        },
        {
          label: 'Step 3',
          title: 'Indaga',
          body: "Incrocia le voci di audit: before/after a livello di campo, attore congelato alla scrittura, versione per versione.",
          icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"/>',
        },
        {
          label: 'Step 4',
          title: 'Rimedia',
          body: 'Revoca accessi, resetta credenziali, revisiona i role mapping. Ogni azione di remediation è essa stessa auditata.',
          icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        },
        {
          label: 'Step 5',
          title: 'Riporta',
          body: "Scarica il report di compliance dall'ultima build — 17 controlli, stato per controllo, evidenza file:line, PDF pronto per l'auditor.",
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
      ],
    },
    complianceSample: {
      title: 'Esempio di report di compliance',
      comment: '// Compliance report — build #4827 — 2026-08-19T09:42:11Z',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Annex A.5.15 — Access control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/role-mappings.router.ts:42
            requirePermission('system.role_mappings.write')

<span class="text-violet-400">NIS2 · Art. 21(2)(i) — Access control policies</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/auth.middleware.ts:8
            permissions expanded per request, enforced server-side

<span class="text-violet-400">OWASP Top 10 · A01:2021 — Broken Access Control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/sdk/permissions.check.ts:22
            every entity route guarded, no wildcard bypass`,
    },
    capabilities: [
      'Audit delta field-level',
      'RBAC reviews',
      'Step-up auth',
      'OpenTelemetry',
      'Structured logs',
      'Report ISO 27001',
      'NIS2 mapping',
      'OWASP scanner',
      'Passkeys / MFA',
      'Brute-force lockout',
      'Retention enforced',
      'Trace IDs',
      'Report PDF',
    ],
    quote: {
      text: 'We used to spend two weeks before every audit updating spreadsheets that were already out of date. Now we download a PDF from the last build and forward it. The first time I handed the auditor a file:line report, they asked me if it was real.',
      attribution: '— SOC lead, regulated fintech',
    },
    faqTitle: 'FAQ SOC Team',
    faq: [
      {
        q: "Quanto è immutabile l'audit trail, davvero?",
        a: "Architetturalmente, non crittograficamente — e lo diciamo chiaramente. Il prodotto non contiene alcun code path che aggiorna o cancella una riga di audit: le scritture sono insert-only per costruzione, e le tabelle sono partizioni mensili la cui unica rimozione è la retention policy che il database esegue da sé — 12 mesi di default, configurabile per entity. Ogni voce porta attore, versione e delta before/after a livello di campo. Un attaccante con accesso raw al database è fuori da qualunque perimetro applicativo — ma dentro il prodotto, la storia non si riscrive. Puoi verificare ogni parola nel sorgente.",
      },
      {
        q: 'Possiamo esportare il log di audit nel nostro SIEM?',
        a: "Sì. Le tabelle di audit sono Postgres standard — allineate alle partizioni e interrogabili con gli strumenti che già avete — e gli eventi operativi sono emessi come log JSON strutturati che qualunque SIEM (Splunk, Elastic, Datadog, Loki) può ingerire. I trace ID OpenTelemetry si propagano automaticamente su HTTP e NATS, così le trace nel tuo backend di osservabilità e le voci di audit dello stesso incidente raccontano una storia sola.",
      },
      {
        q: 'Quali framework di compliance sono supportati out of the box?',
        a: "Lo scanner verifica controlli ISO 27001 Annex A, misure NIS2 Articolo 21(2), categorie OWASP Top 10, pattern GDPR e CCPA — 17 controlli nel catalogo oggi, ciascuno con evidenza file:line dal codice sorgente reale, rigenerata a ogni build. Il catalogo è codice: estenderlo è una pull request, non un processo di procurement.",
      },
      {
        q: "Come funziona la step-up authentication per le operazioni sensibili?",
        a: "Marchi un'operazione come sensibile nella definizione dell'entity o della route. Quando un utente la tenta, il framework verifica se ha completato una sfida MFA entro una finestra configurabile. Se no, emette una sfida step-up — una passkey o un prompt TOTP — prima di consentire l'operazione. La sfida e l'operazione finiscono entrambe nell'audit trail.",
      },
      {
        q: "Cosa succede all'audit trail quando un utente esercita i suoi diritti GDPR?",
        a: "La persona viene cancellata — l'evidenza no. Le voci di audit conservano il display name dell'attore congelato al momento della scrittura, quindi eliminare il profilo non elimina mai la firma operativa. È privacy-positive design deliberato, fondato sul caso CGUE C-484/24 e sulla base di obbligo legale e diritti in sede legale dell'Art. 17(3) GDPR: puoi onorare la cancellazione e comunque rispondere \"chi ha fatto cosa\" — a un auditor, a un tribunale, o a te stesso tra due anni.",
      },
    ],
    bottomCta: {
      title: "Vuoi il pacchetto di evidenze?",
      body: "Vedi la documentazione su audit, compliance e osservabilità in dettaglio. O prenota una sessione — eseguiamo lo scanner su un'app di esempio dal vivo.",
    },
  },
  de: {
    metaTitle: 'PrimeBrick — Anwendungsfälle: SOC-Team',
    metaDescription:
      'Primebrick für SOC-Teams: Beweise statt Versprechen. Ein Audit-Trail, den kein Code-Pfad umschreiben kann, vom Datenbanksystem selbst durchgesetzte Aufbewahrung, Brute-Force-Sperrung, Step-up-Authentifizierung, Compliance-Nachweise mit file:line-Referenzen.',
    personaBadge: 'Persona 06 / 06',
    heroTagline: 'Beweise statt Versprechen.',
    heroIntro:
      'Du überwachst das System, untersuchst Vorfälle und antwortest Prüfern. Primebrick gibt dir einen Audit-Trail, den kein Code-Pfad umschreiben kann, Before/After-Diffs auf Feldebene bei jeder Änderung, eine Aufbewahrung, die die Datenbank selbst durchsetzt, und Compliance-Nachweise, die bei jedem Build aus echtem Quellcode generiert werden — keine Marketing-Behauptungen.',
    mock: {
      windowTitle: 'Audit-Log · Live-Sicherheitssignale',
      liveBadge: 'live',
      logTitle: 'AUDIT-LOG · FELDLEVEL-NACHWEIS',
      logRowsHtml: [
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:32:11</span><span class="text-emerald-400">UPDATE</span><span class="text-slate-300">customers[42].creditLimit</span></div>
                  <div class="pl-24 text-slate-500">actor: admin@acme · before: 5000 → after: 25000 · v15</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:28:03</span><span class="text-sky-400">RBAC</span><span class="text-slate-300">role[editor] permissions removed</span></div>
                  <div class="pl-24 text-slate-500">actor: sec-officer@acme · audited row change · v3</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:15:47</span><span class="text-amber-400">MFA</span><span class="text-slate-300">step-up auth · password change</span></div>
                  <div class="pl-24 text-slate-500">actor: cto@acme · fresh factor verified · v9</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 13:58:22</span><span class="text-rose-400">LOCK</span><span class="text-slate-300">failed sign-in ×5 · account locked</span></div>
                  <div class="pl-24 text-slate-500">actor: unknown · lockout event recorded · v1</div>`,
      ],
      signalsTitle: 'SICHERHEITSSIGNALE',
      signalsRows: [
        { label: 'OpenTelemetry traces', status: 'live', tone: 'emerald' },
        { label: 'Structured logs', status: 'streaming', tone: 'emerald' },
        { label: 'Health checks', status: 'healthy', tone: 'emerald' },
        { label: 'Failed-login lockout', status: 'armed', tone: 'emerald' },
      ],
      complianceTitle: 'COMPLIANCE-BERICHT',
      complianceMeta: 'ISO 27001 · NIS2 · GDPR · OWASP',
      complianceEvidence: '17 Kontrollen · file:line-Nachweis',
    },
    changes: [
      {
        title: 'Ein Audit-Trail, den kein Code-Pfad umschreiben kann',
        body: `Jede Entity-Änderung wird mit Akteur, Zeitstempel, Version und einem Before/After-Delta auf Feldebene geschrieben — vom Framework erzwungen, nicht vom Gedächtnis eines Entwicklers abhängig. Kein Code-Pfad im Produkt aktualisiert oder löscht eine Audit-Zeile: die einzige Entfernung ist die Aufbewahrung, ausgeführt von der Datenbank selbst — abgelaufene Partitionen fallen planmäßig, standardmäßig 12 Monate. Unveränderlichkeit ist hier Architektur, kein Versprechen.`,
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      },
      {
        title: 'Zugriffsüberprüfungen ohne Tabellenkalkulation',
        body: `Berechtigungen folgen einer geschlossenen Grammatik, serverseitig auf jeder Route erzwungen — und Rollenzuordnungen sind verwaltete Datenzeilen, sodass jede Berechtigungsänderung selbst ein auditiertes Ereignis ist. Wenn der Prüfer fragt "wer kann Kreditlimits ändern?", öffnest du die Rollenzuordnungen und zeigst Daten, keine Tabelle. Der Compliance-Scanner untermauert mit file:line-Nachweisen, wo die Durchsetzung im Code lebt.`,
        icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
      },
      {
        title: 'Echtzeit-Sicherheitssignale',
        body: 'OpenTelemetry-Traces, strukturierte Logs und Health Checks geben dem SOC-Team Live-Sichtbarkeit darüber, was das System tut. Trace-Propagierung ist automatisch über HTTP und NATS — eine Anfrage durch die API, die Microservices und die Datenbankabfrage teilt eine einzige Trace-ID. Kein Log-Zusammennähen, keine Zeitstempel-Korrelation.',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      },
      {
        title: 'Herunterladbare Compliance-Nachweise',
        body: 'ISO-27001-, NIS2-, GDPR-, CCPA- und OWASP-Top-10-Zuordnungen werden mit file:line-Referenzen als PDF-Berichte geliefert — bereit für Prüfer. Bei jedem Build durch Scannen des tatsächlichen Quellcodes der Produkt-Repositories generiert — heute 17 Kontrollen — niemals aus einer Selbstbewertungstabelle, die letztes Quartal aktualisiert wurde. Der Bericht ist reproduzierbar: gleicher Code, gleicher Bericht.',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      },
      {
        title: 'Step-up-Authentifizierung für sensible Operationen',
        body: 'MFA und Passkeys sind eingebaut, und privilegierte Aktionen können Step-up-Authentifizierung erfordern — eine frische MFA-Herausforderung, bevor die Operation erlaubt wird. Passwortänderungen, Berechtigungsänderungen, kritische Operationen: alle durch einen frischen Faktor abgesichert, nicht nur durch das Session-Cookie.',
        icon: '<path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-6 6m0 0v4m0-4H9m6 0a6 6 0 006-6V7a6 6 0 00-6-6H9a6 6 0 00-6 6v2"/>',
      },
      {
        title: 'Brute-Force-Schutz, der nicht auf dich wartet',
        body: 'Jeder Anmeldeversuch — Erfolg oder Misserfolg — wird als erstklassiges Auth-Event aufgezeichnet. Wiederholte Fehlschläge sperren das Konto, und die Sperrung selbst emittiert ein auditierbares Ereignis, sodass das SOC Angriff und Reaktion in derselben Spur sieht. Brute-Force auf Zugangsdaten trifft eine Mauer, die bereits steht — kein Bolt-on zu konfigurieren.',
        icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      },
      {
        title: 'Incident Response mit vollem Kontext',
        body: 'Eine einzige Trace-ID folgt einer Anfrage von der API durch die Services bis zur Datenbank — Propagierung ist automatisch, nicht opt-in. Der Audit-Trail liefert das Before/After auf Feldebene jeder Änderung, mit dem zum Schreibzeitpunkt eingefrorenen Akteur. Du öffnest den Trace, siehst die Geschichte, schreibst das Postmortem.',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
      },
      {
        title: 'Löschung, die deine Beweise nicht zerstört',
        body: `Privacy-positive Engineering: der Audit-Trail speichert den Anzeigenamen des Akteurs zum Schreibzeitpunkt eingefroren. Wenn eine Person ihre GDPR-Rechte ausübt und ihr Profil gelöscht wird, verschwindet die Person — die operative Signatur überlebt. Attribution ohne Überwachung, fundiert auf dem EuGH-Urteil C-484/24 und Art. 17(3) GDPR: rechtliche Verpflichtungen und Rechtsansprüche sind legitime Gründe, Beweise aufzubewahren. Dein Audit-Trail und deine GDPR-Haltung hören auf, einander zu bekämpfen.`,
        icon: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
      },
    ],
    workflow: {
      title: 'Incident-Response-Workflow',
      steps: [
        {
          label: 'Schritt 1',
          title: 'Erkennen',
          body: 'Wiederholte Fehlanmeldungen sperren das Konto — die Sperrung selbst ist ein auditierbares Ereignis.',
          icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
        },
        {
          label: 'Schritt 2',
          title: 'Verfolgen',
          body: 'Öffne den Trace. Sieh API → Services → Datenbank in einer Ansicht — Propagierung ist automatisch.',
          icon: '<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
        },
        {
          label: 'Schritt 3',
          title: 'Untersuchen',
          body: 'Kreuzreferenziere die Audit-Einträge: Before/After auf Feldebene, zum Schreibzeitpunkt eingefrorener Akteur, Version für Version.',
          icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"/>',
        },
        {
          label: 'Schritt 4',
          title: 'Beheben',
          body: 'Zugriff entziehen, Zugangsdaten zurücksetzen, Rollenzuordnungen überprüfen. Jede Behebungsaktion ist selbst auditiert.',
          icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        },
        {
          label: 'Schritt 5',
          title: 'Berichten',
          body: 'Lade den Compliance-Bericht des letzten Builds herunter — 17 Kontrollen, Status pro Kontrolle, file:line-Nachweis, PDF bereit für den Prüfer.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
      ],
    },
    complianceSample: {
      title: 'Beispiel eines Compliance-Berichts',
      comment: '// Compliance report — build #4827 — 2026-08-19T09:42:11Z',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Annex A.5.15 — Access control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/role-mappings.router.ts:42
            requirePermission('system.role_mappings.write')

<span class="text-violet-400">NIS2 · Art. 21(2)(i) — Access control policies</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/auth.middleware.ts:8
            permissions expanded per request, enforced server-side

<span class="text-violet-400">OWASP Top 10 · A01:2021 — Broken Access Control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/sdk/permissions.check.ts:22
            every entity route guarded, no wildcard bypass`,
    },
    capabilities: [
      'Audit-Delta auf Feldebene',
      'RBAC-Reviews',
      'Step-up-Auth',
      'OpenTelemetry',
      'Strukturierte Logs',
      'ISO-27001-Berichte',
      'NIS2-Mapping',
      'OWASP-Scanner',
      'Passkeys / MFA',
      'Brute-Force-Sperrung',
      'Aufbewahrung erzwungen',
      'Trace-IDs',
      'PDF-Berichte',
    ],
    quote: {
      text: 'We used to spend two weeks before every audit updating spreadsheets that were already out of date. Now we download a PDF from the last build and forward it. The first time I handed the auditor a file:line report, they asked me if it was real.',
      attribution: '— SOC lead, regulated fintech',
    },
    faqTitle: 'SOC-Team FAQ',
    faq: [
      {
        q: 'Wie unveränderlich ist der Audit-Trail wirklich?',
        a: 'Architektonisch, nicht kryptographisch — und wir sagen es offen. Das Produkt enthält keinen Code-Pfad, der eine Audit-Zeile aktualisiert oder löscht: Schreibvorgänge sind per Konstruktion insert-only, und die Tabellen sind monatliche Partitionen, deren einzige Entfernung die Aufbewahrungsrichtlinie ist, die die Datenbank selbst ausführt — standardmäßig 12 Monate, pro Entity konfigurierbar. Jeder Eintrag trägt Akteur, Version und das Before/After-Delta auf Feldebene. Ein Angreifer mit rohem Datenbankzugriff liegt außerhalb jedes Anwendungsperimeters — aber innerhalb des Produkts kann Geschichte nicht umgeschrieben werden. Du kannst jedes Wort davon im Quellcode überprüfen.',
      },
      {
        q: 'Können wir das Audit-Log in unser SIEM exportieren?',
        a: 'Ja. Audit-Tabellen sind Standard-Postgres — partitionsausgerichtet und mit den Werkzeugen abfragbar, die ihr bereits habt — und operative Ereignisse werden als strukturierte JSON-Logs emittiert, die jedes SIEM (Splunk, Elastic, Datadog, Loki) aufnehmen kann. OpenTelemetry-Trace-IDs propagieren automatisch über HTTP und NATS, sodass die Traces in eurem Observability-Backend und die Audit-Einträge desselben Vorfalls eine Geschichte erzählen.',
      },
      {
        q: 'Welche Compliance-Frameworks werden out of the box unterstützt?',
        a: 'Der Scanner prüft ISO-27001-Annex-A-Kontrollen, NIS2-Artikel-21(2)-Maßnahmen, OWASP-Top-10-Kategorien, GDPR- und CCPA-Muster — heute 17 Kontrollen im Katalog, jede mit file:line-Nachweis aus dem tatsächlichen Quellcode, bei jedem Build neu generiert. Der Katalog ist Code: ihn zu erweitern ist ein Pull Request, kein Beschaffungsprozess.',
      },
      {
        q: 'Wie funktioniert Step-up-Authentifizierung für sensible Operationen?',
        a: 'Du markierst eine Operation als sensibel in der Entity- oder Routendefinition. Wenn ein Benutzer sie versucht, prüft das Framework, ob er eine MFA-Herausforderung innerhalb eines konfigurierbaren Fensters abgeschlossen hat. Wenn nicht, stellt es eine Step-up-Herausforderung — ein Passkey- oder TOTP-Prompt — bevor die Operation erlaubt wird. Herausforderung und Operation landen beide im Audit-Trail.',
      },
      {
        q: 'Was passiert mit dem Audit-Trail, wenn ein Benutzer seine GDPR-Rechte ausübt?',
        a: 'Die Person wird gelöscht — der Beweis nicht. Audit-Einträge speichern den Anzeigenamen des Akteurs zum Schreibzeitpunkt eingefroren, sodass das Löschen des Profils niemals die operative Signatur löscht. Das ist bewusstes privacy-positives Design, fundiert auf dem EuGH-Urteil C-484/24 und der Rechtsverpflichtungs- und Rechtsanspruchsbasis von Art. 17(3) GDPR: du kannst Löschung honorieren und trotzdem "wer hat was getan" beantworten — einem Prüfer, einem Gericht oder dir selbst in zwei Jahren.',
      },
    ],
    bottomCta: {
      title: 'Willst du das Beweispaket?',
      body: 'Sieh dir die Audit-, Compliance- und Observability-Docs im Detail an. Oder buche eine Session — wir führen den Scanner live auf einer Beispiel-App aus.',
    },
  },
  es: {
    metaTitle: 'PrimeBrick — Casos de Uso: Equipo SOC',
    metaDescription:
      'Primebrick para equipos SOC: evidencia, no promesas. Un audit trail que ningún code path puede reescribir, retención enforceada por la propia base de datos, bloqueo brute-force, autenticación step-up, evidencia de cumplimiento con referencias file:line.',
    personaBadge: 'Perfil 06 / 06',
    heroTagline: 'Evidencia, no promesas.',
    heroIntro:
      'Vigilas el sistema, investigas incidentes y respondes a los auditores. Primebrick te da un audit trail que ningún code path puede reescribir, diffs before/after a nivel de campo en cada cambio, una retención que la base de datos enforcea por sí misma y evidencia de cumplimiento generada del código fuente real en cada build — no claims de marketing.',
    mock: {
      windowTitle: 'Audit Log · Señales de seguridad live',
      liveBadge: 'live',
      logTitle: 'AUDIT LOG · EVIDENCIA FIELD-LEVEL',
      logRowsHtml: [
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:32:11</span><span class="text-emerald-400">UPDATE</span><span class="text-slate-300">customers[42].creditLimit</span></div>
                  <div class="pl-24 text-slate-500">actor: admin@acme · before: 5000 → after: 25000 · v15</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:28:03</span><span class="text-sky-400">RBAC</span><span class="text-slate-300">role[editor] permissions removed</span></div>
                  <div class="pl-24 text-slate-500">actor: sec-officer@acme · audited row change · v3</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:15:47</span><span class="text-amber-400">MFA</span><span class="text-slate-300">step-up auth · password change</span></div>
                  <div class="pl-24 text-slate-500">actor: cto@acme · fresh factor verified · v9</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 13:58:22</span><span class="text-rose-400">LOCK</span><span class="text-slate-300">failed sign-in ×5 · account locked</span></div>
                  <div class="pl-24 text-slate-500">actor: unknown · lockout event recorded · v1</div>`,
      ],
      signalsTitle: 'SEÑALES DE SEGURIDAD',
      signalsRows: [
        { label: 'OpenTelemetry traces', status: 'live', tone: 'emerald' },
        { label: 'Structured logs', status: 'streaming', tone: 'emerald' },
        { label: 'Health checks', status: 'healthy', tone: 'emerald' },
        { label: 'Failed-login lockout', status: 'armed', tone: 'emerald' },
      ],
      complianceTitle: 'INFORME DE CUMPLIMIENTO',
      complianceMeta: 'ISO 27001 · NIS2 · GDPR · OWASP',
      complianceEvidence: '17 controles · evidencia file:line',
    },
    changes: [
      {
        title: 'Un audit trail que ningún code path puede reescribir',
        body: `Cada cambio de entity se escribe con actor, timestamp, versión y un delta before/after a nivel de campo — impuesto por el framework, no por la memoria de un desarrollador. Ningún code path del producto actualiza o borra una fila de audit: la única eliminación es la retención, ejecutada por la propia base de datos — las particiones expiradas caen según calendario, 12 meses por defecto. La inmutabilidad aquí es arquitectura, no una promesa.`,
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      },
      {
        title: 'Revisiones de acceso sin hojas de cálculo',
        body: `Los permisos siguen una gramática cerrada, enforceada server-side en cada ruta — y los role mappings son filas de datos governed, así que cada cambio de permisos es en sí mismo un evento auditado. Cuando el auditor pregunta "¿quién puede cambiar los límites de crédito?", abres los role mappings y muestras datos, no una hoja de cálculo. El scanner de cumplimiento corrobora con evidencia file:line de dónde vive el enforcement en el código.`,
        icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
      },
      {
        title: 'Señales de seguridad en tiempo real',
        body: 'Trazas OpenTelemetry, logs estructurados y health checks dan al equipo SOC visibilidad live de lo que el sistema está haciendo. La propagación de trazas es automática sobre HTTP y NATS — una petición a través de la API, los microservicios y la query de base de datos comparte un único trace ID. Nada de coser logs, nada de correlación de timestamps.',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      },
      {
        title: 'Evidencia de cumplimiento descargable',
        body: 'Los mappings ISO 27001, NIS2, GDPR, CCPA y OWASP Top 10 llegan con referencias file:line en informes PDF — listos para los auditores. Generados en cada build escaneando el código fuente real de los repositorios del producto — 17 controles hoy — nunca de una hoja de autoevaluación actualizada el trimestre pasado. El informe es reproducible: mismo código, mismo informe.',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      },
      {
        title: 'Autenticación step-up para operaciones sensibles',
        body: 'MFA y passkeys están integrados, y las acciones privilegiadas pueden requerir autenticación step-up — un nuevo desafío MFA antes de permitir la operación. Cambios de contraseña, modificaciones de permisos, operaciones críticas: todos protegidos por un factor fresco, no solo por la cookie de sesión.',
        icon: '<path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-6 6m0 0v4m0-4H9m6 0a6 6 0 006-6V7a6 6 0 00-6-6H9a6 6 0 00-6 6v2"/>',
      },
      {
        title: 'Protección brute-force que no te espera',
        body: 'Cada intento de login — éxito o fracaso — se registra como auth event de primera clase. Los fallos repetidos bloquean la cuenta, y el bloqueo mismo emite un evento auditable, así el SOC ve el ataque y la respuesta en el mismo rastro. El brute-force de credenciales choca con un muro que ya está levantado — ningún bolt-on que configurar.',
        icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      },
      {
        title: 'Respuesta a incidentes con contexto completo',
        body: 'Un único trace ID sigue una petición desde la API a través de los servicios hasta la base de datos — la propagación es automática, no opt-in. El audit trail te da el before/after a nivel de campo de cada cambio, con el actor congelado en el momento de escritura. Abres la traza, ves la historia, escribes el postmortem.',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
      },
      {
        title: 'Un borrado que no destruye tu evidencia',
        body: `Ingeniería privacy-positive: el audit trail conserva el display name del actor congelado en el momento de escritura. Cuando una persona ejerce sus derechos GDPR y su perfil es borrado, la persona desaparece — la firma operativa sobrevive. Atribución sin vigilancia, fundada en el caso TJUE C-484/24 y el Art. 17(3) GDPR: obligaciones legales y reclamaciones legales son razones legítimas para conservar evidencia. Tu audit trail y tu postura GDPR dejan de combatirse.`,
        icon: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
      },
    ],
    workflow: {
      title: 'Workflow de respuesta a incidentes',
      steps: [
        {
          label: 'Paso 1',
          title: 'Detectar',
          body: 'Los logins fallidos repetidos bloquean la cuenta — el bloqueo mismo es un evento auditable.',
          icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
        },
        {
          label: 'Paso 2',
          title: 'Trazar',
          body: 'Abre la traza. Ve API → servicios → base de datos en una sola vista — la propagación es automática.',
          icon: '<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
        },
        {
          label: 'Paso 3',
          title: 'Investigar',
          body: 'Cruza las entradas de audit: before/after a nivel de campo, actor congelado en la escritura, versión por versión.',
          icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"/>',
        },
        {
          label: 'Paso 4',
          title: 'Remediar',
          body: 'Revoca accesos, resetea credenciales, revisa los role mappings. Cada acción de remediación es en sí misma auditada.',
          icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        },
        {
          label: 'Paso 5',
          title: 'Reportar',
          body: 'Descarga el informe de cumplimiento del último build — 17 controles, estado por control, evidencia file:line, PDF listo para el auditor.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
      ],
    },
    complianceSample: {
      title: 'Ejemplo de informe de cumplimiento',
      comment: '// Compliance report — build #4827 — 2026-08-19T09:42:11Z',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Annex A.5.15 — Access control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/role-mappings.router.ts:42
            requirePermission('system.role_mappings.write')

<span class="text-violet-400">NIS2 · Art. 21(2)(i) — Access control policies</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/auth.middleware.ts:8
            permissions expanded per request, enforced server-side

<span class="text-violet-400">OWASP Top 10 · A01:2021 — Broken Access Control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/sdk/permissions.check.ts:22
            every entity route guarded, no wildcard bypass`,
    },
    capabilities: [
      'Audit delta field-level',
      'RBAC reviews',
      'Step-up auth',
      'OpenTelemetry',
      'Logs estructurados',
      'Informes ISO 27001',
      'NIS2 mapping',
      'OWASP scanner',
      'Passkeys / MFA',
      'Bloqueo brute-force',
      'Retención enforceada',
      'Trace IDs',
      'Informes PDF',
    ],
    quote: {
      text: 'We used to spend two weeks before every audit updating spreadsheets that were already out of date. Now we download a PDF from the last build and forward it. The first time I handed the auditor a file:line report, they asked me if it was real.',
      attribution: '— SOC lead, regulated fintech',
    },
    faqTitle: 'FAQ Equipo SOC',
    faq: [
      {
        q: '¿Cuán inmutable es el audit trail, realmente?',
        a: 'Arquitectónicamente, no criptográficamente — y lo decimos claramente. El producto no contiene ningún code path que actualice o borre una fila de audit: las escrituras son insert-only por construcción, y las tablas son particiones mensuales cuya única eliminación es la política de retención que la base de datos ejecuta por sí misma — 12 meses por defecto, configurable por entity. Cada entrada lleva actor, versión y el delta before/after a nivel de campo. Un atacante con acceso raw a la base de datos está fuera de cualquier perímetro aplicativo — pero dentro del producto, la historia no se reescribe. Puedes verificar cada palabra en el código fuente.',
      },
      {
        q: '¿Podemos exportar el log de audit a nuestro SIEM?',
        a: 'Sí. Las tablas de audit son Postgres estándar — alineadas a las particiones y consultables con las herramientas que ya tenéis — y los eventos operativos se emiten como logs JSON estructurados que cualquier SIEM (Splunk, Elastic, Datadog, Loki) puede ingerir. Los trace IDs OpenTelemetry se propagan automáticamente sobre HTTP y NATS, así las trazas en vuestro backend de observabilidad y las entradas de audit del mismo incidente cuentan una sola historia.',
      },
      {
        q: '¿Qué frameworks de cumplimiento se soportan out of the box?',
        a: 'El scanner verifica controles ISO 27001 Annex A, medidas NIS2 Artículo 21(2), categorías OWASP Top 10, patrones GDPR y CCPA — 17 controles en el catálogo hoy, cada uno con evidencia file:line del código fuente real, regenerada en cada build. El catálogo es código: extenderlo es un pull request, no un proceso de procurement.',
      },
      {
        q: '¿Cómo funciona la autenticación step-up para operaciones sensibles?',
        a: 'Marcas una operación como sensible en la definición de la entity o de la ruta. Cuando un usuario la intenta, el framework verifica si ha completado un desafío MFA dentro de una ventana configurable. Si no, emite un desafío step-up — una passkey o un prompt TOTP — antes de permitir la operación. El desafío y la operación acaban ambos en el audit trail.',
      },
      {
        q: '¿Qué pasa con el audit trail cuando un usuario ejerce sus derechos GDPR?',
        a: 'La persona es borrada — la evidencia no. Las entradas de audit conservan el display name del actor congelado en el momento de escritura, así que eliminar el perfil nunca elimina la firma operativa. Es diseño privacy-positive deliberado, fundado en el caso TJUE C-484/24 y en la base de obligación legal y reclamaciones legales del Art. 17(3) GDPR: puedes honrar el borrado y aun así responder "quién hizo qué" — a un auditor, a un tribunal, o a ti mismo dentro de dos años.',
      },
    ],
    bottomCta: {
      title: '¿Quieres el paquete de evidencia?',
      body: 'Ve la documentación de audit, cumplimiento y observabilidad en detalle. O reserva una sesión — ejecutamos el scanner en una app de ejemplo en vivo.',
    },
  },
  pt: {
    metaTitle: 'PrimeBrick — Casos de Uso: Equipe SOC',
    metaDescription:
      'Primebrick para equipes SOC: evidências, não promessas. Um audit trail que nenhum code path pode reescrever, retenção enforced pelo próprio banco de dados, bloqueio brute-force, autenticação step-up, evidências de compliance com referências file:line.',
    personaBadge: 'Perfil 06 / 06',
    heroTagline: 'Evidências, não promessas.',
    heroIntro:
      'Você vigia o sistema, investiga incidentes e responde a auditores. A Primebrick te dá um audit trail que nenhum code path pode reescrever, diffs before/after a nível de campo em cada mudança, uma retenção que o banco de dados enforce por si mesmo e evidências de compliance geradas do código-fonte real em cada build — não claims de marketing.',
    mock: {
      windowTitle: 'Audit Log · Sinais de segurança live',
      liveBadge: 'live',
      logTitle: 'AUDIT LOG · EVIDÊNCIA FIELD-LEVEL',
      logRowsHtml: [
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:32:11</span><span class="text-emerald-400">UPDATE</span><span class="text-slate-300">customers[42].creditLimit</span></div>
                  <div class="pl-24 text-slate-500">actor: admin@acme · before: 5000 → after: 25000 · v15</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:28:03</span><span class="text-sky-400">RBAC</span><span class="text-slate-300">role[editor] permissions removed</span></div>
                  <div class="pl-24 text-slate-500">actor: sec-officer@acme · audited row change · v3</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:15:47</span><span class="text-amber-400">MFA</span><span class="text-slate-300">step-up auth · password change</span></div>
                  <div class="pl-24 text-slate-500">actor: cto@acme · fresh factor verified · v9</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 13:58:22</span><span class="text-rose-400">LOCK</span><span class="text-slate-300">failed sign-in ×5 · account locked</span></div>
                  <div class="pl-24 text-slate-500">actor: unknown · lockout event recorded · v1</div>`,
      ],
      signalsTitle: 'SINAIS DE SEGURANÇA',
      signalsRows: [
        { label: 'OpenTelemetry traces', status: 'live', tone: 'emerald' },
        { label: 'Structured logs', status: 'streaming', tone: 'emerald' },
        { label: 'Health checks', status: 'healthy', tone: 'emerald' },
        { label: 'Failed-login lockout', status: 'armed', tone: 'emerald' },
      ],
      complianceTitle: 'RELATÓRIO DE COMPLIANCE',
      complianceMeta: 'ISO 27001 · NIS2 · GDPR · OWASP',
      complianceEvidence: '17 controles · evidência file:line',
    },
    changes: [
      {
        title: 'Um audit trail que nenhum code path pode reescrever',
        body: `Cada mudança de entity é escrita com ator, timestamp, versão e um delta before/after a nível de campo — imposto pelo framework, não pela memória de um desenvolvedor. Nenhum code path no produto atualiza ou apaga uma linha de audit: a única remoção é a retenção, executada pelo próprio banco de dados — partições expiradas caem no calendário, 12 meses por padrão. Imutabilidade aqui é arquitetura, não uma promessa.`,
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      },
      {
        title: 'Revisões de acesso sem planilhas',
        body: `As permissões seguem uma gramática fechada, enforced server-side em cada rota — e os role mappings são linhas de dados governed, então cada mudança de permissão é ela mesma um evento auditado. Quando o auditor pergunta "quem pode alterar limites de crédito?", você abre os role mappings e mostra dados, não uma planilha. O scanner de compliance corrobora com evidência file:line de onde vive o enforcement no código.`,
        icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
      },
      {
        title: 'Sinais de segurança em tempo real',
        body: 'Traces OpenTelemetry, logs estruturados e health checks dão à equipe SOC visibilidade live do que o sistema está fazendo. A propagação de traces é automática sobre HTTP e NATS — uma requisição através da API, dos microsserviços e da query no banco compartilha um único trace ID. Nada de costurar logs, nada de correlação de timestamps.',
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      },
      {
        title: 'Evidências de compliance baixáveis',
        body: 'Os mappings ISO 27001, NIS2, GDPR, CCPA e OWASP Top 10 chegam com referências file:line em relatórios PDF — prontos para auditores. Gerados em cada build escaneando o código-fonte real dos repositórios do produto — 17 controles hoje — nunca de uma planilha de autoavaliação atualizada no trimestre passado. O relatório é reproduzível: mesmo código, mesmo relatório.',
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      },
      {
        title: 'Autenticação step-up para operações sensíveis',
        body: 'MFA e passkeys são integrados, e ações privilegiadas podem exigir autenticação step-up — um novo desafio MFA antes da operação ser permitida. Mudanças de senha, modificações de permissões, operações críticas: todas protegidas por um fator fresco, não apenas pelo cookie de sessão.',
        icon: '<path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-6 6m0 0v4m0-4H9m6 0a6 6 0 006-6V7a6 6 0 00-6-6H9a6 6 0 00-6 6v2"/>',
      },
      {
        title: 'Proteção brute-force que não espera por você',
        body: 'Cada tentativa de login — sucesso ou falha — é registrada como auth event de primeira classe. Falhas repetidas bloqueiam a conta, e o bloqueio em si emite um evento auditável, assim o SOC vê o ataque e a resposta no mesmo rastro. Brute-force de credenciais bate num muro que já está erguido — nenhum bolt-on para configurar.',
        icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      },
      {
        title: 'Resposta a incidentes com contexto completo',
        body: 'Um único trace ID segue uma requisição da API através dos serviços até o banco de dados — a propagação é automática, não opt-in. O audit trail te dá o before/after a nível de campo de cada mudança, com o ator congelado no momento da escrita. Você abre o trace, vê a história, escreve o postmortem.',
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
      },
      {
        title: 'Um apagamento que não destrói suas evidências',
        body: `Engenharia privacy-positive: o audit trail armazena o display name do ator congelado no momento da escrita. Quando uma pessoa exerce seus direitos GDPR e seu perfil é apagado, a pessoa desaparece — a assinatura operacional sobrevive. Atribuição sem vigilância, fundamentada no caso TJUE C-484/24 e no Art. 17(3) GDPR: obrigações legais e reclamações legais são razões legítimas para conservar evidência. Seu audit trail e sua postura GDPR param de brigar entre si.`,
        icon: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
      },
    ],
    workflow: {
      title: 'Workflow de resposta a incidentes',
      steps: [
        {
          label: 'Passo 1',
          title: 'Detectar',
          body: 'Logins falhos repetidos bloqueiam a conta — o bloqueio em si é um evento auditável.',
          icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
        },
        {
          label: 'Passo 2',
          title: 'Rastrear',
          body: 'Abra o trace. Veja API → serviços → banco de dados numa única visão — a propagação é automática.',
          icon: '<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
        },
        {
          label: 'Passo 3',
          title: 'Investigar',
          body: 'Cruze as entradas de audit: before/after a nível de campo, ator congelado na escrita, versão por versão.',
          icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"/>',
        },
        {
          label: 'Passo 4',
          title: 'Remediar',
          body: 'Revogue acessos, resete credenciais, revise os role mappings. Cada ação de remediação é ela mesma auditada.',
          icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        },
        {
          label: 'Passo 5',
          title: 'Reportar',
          body: 'Baixe o relatório de compliance do último build — 17 controles, status por controle, evidência file:line, PDF pronto para o auditor.',
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
      ],
    },
    complianceSample: {
      title: 'Exemplo de relatório de compliance',
      comment: '// Compliance report — build #4827 — 2026-08-19T09:42:11Z',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Annex A.5.15 — Access control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/role-mappings.router.ts:42
            requirePermission('system.role_mappings.write')

<span class="text-violet-400">NIS2 · Art. 21(2)(i) — Access control policies</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/auth.middleware.ts:8
            permissions expanded per request, enforced server-side

<span class="text-violet-400">OWASP Top 10 · A01:2021 — Broken Access Control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/sdk/permissions.check.ts:22
            every entity route guarded, no wildcard bypass`,
    },
    capabilities: [
      'Audit delta field-level',
      'RBAC reviews',
      'Step-up auth',
      'OpenTelemetry',
      'Logs estruturados',
      'Relatórios ISO 27001',
      'NIS2 mapping',
      'OWASP scanner',
      'Passkeys / MFA',
      'Bloqueio brute-force',
      'Retenção enforced',
      'Trace IDs',
      'Relatórios PDF',
    ],
    quote: {
      text: 'We used to spend two weeks before every audit updating spreadsheets that were already out of date. Now we download a PDF from the last build and forward it. The first time I handed the auditor a file:line report, they asked me if it was real.',
      attribution: '— SOC lead, regulated fintech',
    },
    faqTitle: 'FAQ Equipe SOC',
    faq: [
      {
        q: 'Quão imutável é o audit trail, realmente?',
        a: 'Arquitetonicamente, não criptograficamente — e dizemos isso claramente. O produto não contém nenhum code path que atualize ou apague uma linha de audit: escritas são insert-only por construção, e as tabelas são partições mensais cuja única remoção é a política de retenção que o banco de dados executa por si mesmo — 12 meses por padrão, configurável por entity. Cada entrada carrega ator, versão e o delta before/after a nível de campo. Um atacante com acesso raw ao banco está fora de qualquer perímetro aplicativo — mas dentro do produto, a história não se reescreve. Você pode verificar cada palavra no código-fonte.',
      },
      {
        q: 'Podemos exportar o log de audit para nosso SIEM?',
        a: 'Sim. As tabelas de audit são Postgres padrão — alinhadas às partições e consultáveis com as ferramentas que vocês já têm — e eventos operacionais são emitidos como logs JSON estruturados que qualquer SIEM (Splunk, Elastic, Datadog, Loki) pode ingerir. Trace IDs OpenTelemetry propagam automaticamente sobre HTTP e NATS, assim os traces no seu backend de observabilidade e as entradas de audit do mesmo incidente contam uma só história.',
      },
      {
        q: 'Quais frameworks de compliance são suportados out of the box?',
        a: 'O scanner verifica controles ISO 27001 Annex A, medidas NIS2 Artigo 21(2), categorias OWASP Top 10, padrões GDPR e CCPA — 17 controles no catálogo hoje, cada um com evidência file:line do código-fonte real, regenerada em cada build. O catálogo é código: estendê-lo é um pull request, não um processo de procurement.',
      },
      {
        q: 'Como funciona a autenticação step-up para operações sensíveis?',
        a: 'Você marca uma operação como sensível na definição da entity ou da rota. Quando um usuário a tenta, o framework verifica se ele completou um desafio MFA dentro de uma janela configurável. Se não, emite um desafio step-up — uma passkey ou um prompt TOTP — antes de permitir a operação. O desafio e a operação caem ambos no audit trail.',
      },
      {
        q: 'O que acontece com o audit trail quando um usuário exerce seus direitos GDPR?',
        a: 'A pessoa é apagada — a evidência não. As entradas de audit armazenam o display name do ator congelado no momento da escrita, então apagar o perfil nunca apaga a assinatura operacional. É design privacy-positive deliberado, fundamentado no caso TJUE C-484/24 e na base de obrigação legal e reclamações legais do Art. 17(3) GDPR: você pode honrar o apagamento e ainda responder "quem fez o quê" — a um auditor, a um tribunal, ou a você mesmo daqui a dois anos.',
      },
    ],
    bottomCta: {
      title: 'Quer o pacote de evidências?',
      body: 'Veja a documentação de audit, compliance e observabilidade em detalhe. Ou reserve uma sessão — executamos o scanner num app de exemplo ao vivo.',
    },
  },
  fr: {
    metaTitle: "PrimeBrick — Cas d'Usage : Équipe SOC",
    metaDescription:
      "Primebrick pour les équipes SOC : des preuves, pas des promesses. Un audit trail qu'aucun code path ne peut réécrire, rétention enforced par la base de données elle-même, verrouillage brute-force, authentification step-up, preuves de conformité avec références file:line.",
    personaBadge: 'Profil 06 / 06',
    heroTagline: 'Des preuves, pas des promesses.',
    heroIntro:
      "Vous surveillez le système, enquêtez sur les incidents et répondez aux auditeurs. Primebrick vous donne un audit trail qu'aucun code path ne peut réécrire, des diffs before/after au niveau champ sur chaque modification, une rétention que la base de données enforce elle-même et des preuves de conformité générées du code source réel à chaque build — pas des claims marketing.",
    mock: {
      windowTitle: 'Audit Log · Signaux de sécurité live',
      liveBadge: 'live',
      logTitle: 'AUDIT LOG · PREUVE FIELD-LEVEL',
      logRowsHtml: [
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:32:11</span><span class="text-emerald-400">UPDATE</span><span class="text-slate-300">customers[42].creditLimit</span></div>
                  <div class="pl-24 text-slate-500">actor: admin@acme · before: 5000 → after: 25000 · v15</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:28:03</span><span class="text-sky-400">RBAC</span><span class="text-slate-300">role[editor] permissions removed</span></div>
                  <div class="pl-24 text-slate-500">actor: sec-officer@acme · audited row change · v3</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 14:15:47</span><span class="text-amber-400">MFA</span><span class="text-slate-300">step-up auth · password change</span></div>
                  <div class="pl-24 text-slate-500">actor: cto@acme · fresh factor verified · v9</div>`,
        `<div class="flex items-start gap-2 text-slate-400"><span class="text-slate-600">2026-08-19 13:58:22</span><span class="text-rose-400">LOCK</span><span class="text-slate-300">failed sign-in ×5 · account locked</span></div>
                  <div class="pl-24 text-slate-500">actor: unknown · lockout event recorded · v1</div>`,
      ],
      signalsTitle: 'SIGNAUX DE SÉCURITÉ',
      signalsRows: [
        { label: 'OpenTelemetry traces', status: 'live', tone: 'emerald' },
        { label: 'Structured logs', status: 'streaming', tone: 'emerald' },
        { label: 'Health checks', status: 'healthy', tone: 'emerald' },
        { label: 'Failed-login lockout', status: 'armed', tone: 'emerald' },
      ],
      complianceTitle: 'RAPPORT DE CONFORMITÉ',
      complianceMeta: 'ISO 27001 · NIS2 · GDPR · OWASP',
      complianceEvidence: '17 contrôles · preuve file:line',
    },
    changes: [
      {
        title: "Un audit trail qu'aucun code path ne peut réécrire",
        body: `Chaque modification d'entity est écrite avec acteur, timestamp, version et un delta before/after au niveau champ — imposé par le framework, pas par la mémoire d'un développeur. Aucun code path du produit ne met à jour ni ne supprime une ligne d'audit : la seule suppression est la rétention, exécutée par la base de données elle-même — les partitions expirées tombent selon le calendrier, 12 mois par défaut. L'immutabilité ici est architecture, pas une promesse.`,
        icon: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
      },
      {
        title: 'Revue des accès sans tableur',
        body: `Les permissions suivent une grammaire fermée, enforced côté serveur sur chaque route — et les role mappings sont des lignes de données governed, donc chaque changement de permission est lui-même un événement audité. Quand l'auditeur demande "qui peut modifier les limites de crédit ?", vous ouvrez les role mappings et montrez des données, pas un tableur. Le scanner de conformité corrobore avec la preuve file:line de où vit l'enforcement dans le code.`,
        icon: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
      },
      {
        title: 'Signaux de sécurité en temps réel',
        body: "Traces OpenTelemetry, logs structurés et health checks donnent à l'équipe SOC une visibilité live sur ce que le système fait. La propagation des traces est automatique sur HTTP et NATS — une requête à travers l'API, les microservices et la requête base de données partage un seul trace ID. Pas de couture de logs, pas de corrélation de timestamps.",
        icon: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
      },
      {
        title: 'Preuves de conformité téléchargeables',
        body: "Les mappings ISO 27001, NIS2, GDPR, CCPA et OWASP Top 10 arrivent avec références file:line en rapports PDF — prêts pour les auditeurs. Générés à chaque build en scannant le code source réel des dépôts du produit — 17 contrôles aujourd'hui — jamais d'un tableur d'auto-évaluation mis à jour le trimestre dernier. Le rapport est reproductible : même code, même rapport.",
        icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
      },
      {
        title: 'Authentification step-up pour les opérations sensibles',
        body: "MFA et passkeys sont intégrés, et les actions privilégiées peuvent exiger une authentification step-up — un nouveau défi MFA avant que l'opération soit permise. Changements de mot de passe, modifications de permissions, opérations critiques : tous protégés par un facteur frais, pas seulement par le cookie de session.",
        icon: '<path d="M15 7a2 2 0 012 2m4 0a6 6 0 01-6 6m0 0v4m0-4H9m6 0a6 6 0 006-6V7a6 6 0 00-6-6H9a6 6 0 00-6 6v2"/>',
      },
      {
        title: "Protection brute-force qui ne vous attend pas",
        body: "Chaque tentative de connexion — succès ou échec — est enregistrée comme auth event de première classe. Les échecs répétés verrouillent le compte, et le verrouillage lui-même émet un événement auditable, ainsi le SOC voit l'attaque et la réponse dans la même piste. Le brute-force des identifiants heurte un mur déjà dressé — aucun bolt-on à configurer.",
        icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
      },
      {
        title: 'Réponse aux incidents avec contexte complet',
        body: "Un seul trace ID suit une requête de l'API à travers les services jusqu'à la base de données — la propagation est automatique, pas opt-in. L'audit trail vous donne le before/after au niveau champ de chaque modification, avec l'acteur figé au moment de l'écriture. Vous ouvrez la trace, vous voyez l'histoire, vous écrivez le postmortem.",
        icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
      },
      {
        title: "Un effacement qui ne détruit pas vos preuves",
        body: `Ingénierie privacy-positive : l'audit trail conserve le display name de l'acteur figé au moment de l'écriture. Quand une personne exerce ses droits GDPR et que son profil est effacé, la personne disparaît — la signature opérationnelle survit. Attribution sans surveillance, fondée sur l'arrêt CJUE C-484/24 et l'Art. 17(3) GDPR : obligations légales et droits en justice sont des raisons légitimes de conserver des preuves. Votre audit trail et votre posture GDPR cessent de se combattre.`,
        icon: '<path d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
      },
    ],
    workflow: {
      title: "Workflow de réponse aux incidents",
      steps: [
        {
          label: 'Étape 1',
          title: 'Détecter',
          body: "Les connexions échouées répétées verrouillent le compte — le verrouillage lui-même est un événement auditable.",
          icon: '<path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>',
        },
        {
          label: 'Étape 2',
          title: 'Tracer',
          body: "Ouvrez la trace. Voyez API → services → base de données dans une seule vue — la propagation est automatique.",
          icon: '<path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>',
        },
        {
          label: 'Étape 3',
          title: 'Enquêter',
          body: "Croisez les entrées d'audit : before/after au niveau champ, acteur figé à l'écriture, version par version.",
          icon: '<path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2"/>',
        },
        {
          label: 'Étape 4',
          title: 'Remédier',
          body: "Révoquez les accès, réinitialisez les identifiants, revisez les role mappings. Chaque action de remédiation est elle-même auditée.",
          icon: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
        },
        {
          label: 'Étape 5',
          title: 'Rapporter',
          body: "Téléchargez le rapport de conformité du dernier build — 17 contrôles, statut par contrôle, preuve file:line, PDF prêt pour l'auditeur.",
          icon: '<path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
        },
      ],
    },
    complianceSample: {
      title: 'Exemple de rapport de conformité',
      comment: '// Compliance report — build #4827 — 2026-08-19T09:42:11Z',
      bodyHtml: `<span class="text-violet-400">ISO 27001 · Annex A.5.15 — Access control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/role-mappings.router.ts:42
            requirePermission('system.role_mappings.write')

<span class="text-violet-400">NIS2 · Art. 21(2)(i) — Access control policies</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/modules/auth/auth.middleware.ts:8
            permissions expanded per request, enforced server-side

<span class="text-violet-400">OWASP Top 10 · A01:2021 — Broken Access Control</span>
  Status:   <span class="text-emerald-400">PASS</span>
  Evidence: src/sdk/permissions.check.ts:22
            every entity route guarded, no wildcard bypass`,
    },
    capabilities: [
      'Audit delta field-level',
      'RBAC reviews',
      'Step-up auth',
      'OpenTelemetry',
      'Logs structurés',
      'Rapports ISO 27001',
      'NIS2 mapping',
      'OWASP scanner',
      'Passkeys / MFA',
      'Verrouillage brute-force',
      'Rétention enforced',
      'Trace IDs',
      'Rapports PDF',
    ],
    quote: {
      text: 'We used to spend two weeks before every audit updating spreadsheets that were already out of date. Now we download a PDF from the last build and forward it. The first time I handed the auditor a file:line report, they asked me if it was real.',
      attribution: '— SOC lead, regulated fintech',
    },
    faqTitle: 'FAQ Équipe SOC',
    faq: [
      {
        q: "À quel point l'audit trail est-il immuable, vraiment ?",
        a: "Architecturalement, pas cryptographiquement — et nous le disons clairement. Le produit ne contient aucun code path qui met à jour ou supprime une ligne d'audit : les écritures sont insert-only par construction, et les tables sont des partitions mensuelles dont la seule suppression est la politique de rétention que la base de données exécute elle-même — 12 mois par défaut, configurable par entity. Chaque entrée porte acteur, version et le delta before/after au niveau champ. Un attaquant avec accès brut à la base est hors de tout périmètre applicatif — mais dans le produit, l'histoire ne se réécrit pas. Vous pouvez vérifier chaque mot dans le code source.",
      },
      {
        q: 'Peut-on exporter le log d\'audit vers notre SIEM ?',
        a: "Oui. Les tables d'audit sont du Postgres standard — alignées sur les partitions et requêtables avec les outils que vous avez déjà — et les événements opérationnels sont émis comme logs JSON structurés que tout SIEM (Splunk, Elastic, Datadog, Loki) peut ingérer. Les trace IDs OpenTelemetry se propagent automatiquement sur HTTP et NATS, donc les traces dans votre backend d'observabilité et les entrées d'audit du même incident racontent une seule histoire.",
      },
      {
        q: 'Quels frameworks de conformité sont supportés out of the box ?',
        a: "Le scanner vérifie les contrôles ISO 27001 Annex A, les mesures NIS2 Article 21(2), les catégories OWASP Top 10, les motifs GDPR et CCPA — 17 contrôles au catalogue aujourd'hui, chacun avec preuve file:line du code source réel, régénérée à chaque build. Le catalogue est du code : l'étendre est une pull request, pas un processus de procurement.",
      },
      {
        q: "Comment fonctionne l'authentification step-up pour les opérations sensibles ?",
        a: "Vous marquez une opération comme sensible dans la définition de l'entity ou de la route. Quand un utilisateur la tente, le framework vérifie s'il a complété un défi MFA dans une fenêtre configurable. Sinon, il émet un défi step-up — une passkey ou un prompt TOTP — avant de permettre l'opération. Le défi et l'opération atterrissent tous deux dans l'audit trail.",
      },
      {
        q: "Que se passe-t-il pour l'audit trail quand un utilisateur exerce ses droits GDPR ?",
        a: "La personne est effacée — la preuve ne l'est pas. Les entrées d'audit conservent le display name de l'acteur figé au moment de l'écriture, donc supprimer le profil ne supprime jamais la signature opérationnelle. C'est du design privacy-positive délibéré, fondé sur l'arrêt CJUE C-484/24 et la base d'obligation légale et de droits en justice de l'Art. 17(3) GDPR : vous pouvez honorer l'effacement et répondre quand même \"qui a fait quoi\" — à un auditeur, à un tribunal, ou à vous-même dans deux ans.",
      },
    ],
    bottomCta: {
      title: "Vous voulez le package de preuves ?",
      body: "Consultez la documentation audit, conformité et observabilité en détail. Ou réservez une session — nous exécutons le scanner sur une app d'exemple en direct.",
    },
  },
};
