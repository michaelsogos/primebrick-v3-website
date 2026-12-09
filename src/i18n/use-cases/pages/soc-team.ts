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
};
