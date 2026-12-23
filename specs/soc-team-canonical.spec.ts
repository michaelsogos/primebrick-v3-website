/**
 * SOC use-case page — CANONICAL contract (feature-website-soc-deep-treatment.md,
 * canonization sweep 2026-12-19). The preview is dead: the seven proof sections
 * now live inside the real use-case page /[lang]/use-cases/soc-team/ ×6 languages,
 * merged with the pre-existing page content (user binding: "senza perdere quello
 * che già c'è" — mock window and compliance sample STAY by explicit decision).
 *
 * What this spec pins, end-user side:
 *   - the seven proofs render inside the canonical page with every pin the
 *     preview contract carried (ported verbatim — the bytes never changed);
 *   - the merge loses NOTHING: mock window, what-changes, workflow, compliance
 *     sample, capabilities, FAQ, persona nav are still there, in order;
 *   - the invented persona quote is GONE — in this page and in all five
 *     persona pages ×6 languages (user decision 2026-12-19, scope all-5);
 *   - de/es/fr/pt render the proofs in their own language — positive probes,
 *     byte-exact title accents, never fallback-to-english silence;
 *   - the preview route is dead everywhere.
 *
 * Requires the harness server (dev default or ephemeral).
 */
import { describe, test, expect } from 'vitest';
import { resolveBase } from './support/base-url.mjs';
import { extractVisibleText } from './support/html-text.mjs';

const BASE = resolveBase();

async function visibleText(path: string): Promise<{ status: number; fragments: string[] }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, fragments: res.status === 200 ? extractVisibleText(await res.text()) : [] };
}

/** Language-agnostic markers — product/math truth, never translated.
 *  Iteration 5 (user correction 2026-12-18): code is the DEVELOPER's evidence
 *  language — a SOC verifies through operational artifacts, never source.
 *  The pins flip: ceremony-machine.ts/volatileDelete become ABSENCE guards. */
const CEREMONY_MARKERS = ['Shamir', '2-of-3'];
const NORM_MARKERS = ['ISO 11568', 'PCI PIN'];

describe('soc-team canonical page — the ceremony proof renders with honest evidence', () => {
  for (const lang of ['en', 'it']) {
    test(`/${lang}/use-cases/soc-team/ renders 200 with the ceremony proof`, async () => {
      const { status, fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      expect(status).toBe(200);
      const text = fragments.join(' ');
      for (const marker of CEREMONY_MARKERS) {
        expect(text, `missing ceremony marker ${marker}`).toContain(marker);
      }
      for (const marker of NORM_MARKERS) {
        expect(text, `missing norm marker ${marker}`).toContain(marker);
      }
    });

    test(`/${lang}/use-cases/soc-team/ carries the iteration-3 title — the revelation is the wow`, async () => {
      const { fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      const text = fragments.join(' ');
      // user direction 2026-12-18 (verbatim): "Compliance & Ceremony walk
      // together. Master keys are mandatory for total disaster recovery.
      // The need nobody tells you!" — rhetoric is dead weight; the content
      // IS the effect. The section title states the thesis (compliance and
      // ceremony walk together), the opening hook states the hidden need.
      if (lang === 'en') {
        expect(text).toContain('Compliance and ceremony walk together');
        expect(text).toContain('Master keys are mandatory');
        // iteration 4 — grammar fix ratified by the user ("attenzione alla
        // grammatica, verbatim sulle mie parole non so"): the phrasal verb
        // needs its preposition — "tells you ABOUT", never bare "tells you".
        expect(text).toContain('the need nobody tells you about');
        expect(text).not.toContain('the need nobody tells you.');
        expect(text).not.toContain('Only the people you choose');
        expect(text).not.toContain('Not even we');
      } else {
        expect(text).toContain('Compliance e cerimonia camminano insieme');
        expect(text).toContain('master key sono obbligatorie');
        expect(text).toContain('nessuno ti parla');
        expect(text).not.toContain('Solo le persone che scegli tu');
        expect(text).not.toContain('Nemmeno noi');
      }
    });

    test(`/${lang}/use-cases/soc-team/ iteration 5 — the ceremony is operational evidence, ZERO code`, async () => {
      const { fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      const text = fragments.join(' ');
      // user correction 2026-12-18: "il codice che cazzo c'entra? se metti
      // codice allora devi dire cosa fa il DEV non cosa ottiene" — the COME
      // window was the dev-c template blindly replicated. The SOC evidence
      // medium is the ceremony AS IT RUNS: the operator seeing the
      // passphrase once, the dictatable proof codes, the forensic ledger.
      expect(text).not.toContain('ceremony-machine.ts');
      expect(text).not.toContain('volatileDelete');
      expect(text).not.toContain('Verbatim');
      // the operational truths of the real machine (census 2026-12-18):
      // VL1 single display copy-forced, 8-char dictatable codes verified
      // by fingerprint only, the PG forensic ledger rows.
      expect(text).not.toContain('pgInsert');
      if (lang === 'en') {
        expect(text).toContain('phone');
        expect(text).toContain('forensic ledger');
        expect(text).toContain('fingerprint');
      } else {
        expect(text).toContain('telefono');
        expect(text).toContain('registro forense');
        expect(text).toContain('impronta');
      }
    });

    test(`/${lang}/use-cases/soc-team/ iteration 10 — ZERO recreation narration: visual self-explanation is total`, async () => {
      const { fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      const text = fragments.join(' ');
      // user verdict 2026-12-18 (verbatim): the caption is dead weight —
      // "via queste merde". The honesty evolution completes: pill (dead
      // iter-6) → caption outside the frame (iter 6-9) → NOTHING. The
      // recreation explains itself through stereotyped values and real
      // chrome — any text that narrates what-you-are-looking-at is proof
      // the visual is not explaining. Both caption variants die: the
      // section-1 flow one and the section-2/3 surfaces one.
      expect(text).not.toMatch(/[Rr]icostrui|[Rr]ecreated|[Rr]ecreation|[Rr]icreazione|[Rr]icostruzione/);
      expect(text).not.toMatch(/[Ss]tereotyped recreation/);
      expect(text).not.toMatch(/never a screenshot|mai uno screenshot/);
      const res = await fetch(`${BASE}/${lang}/use-cases/soc-team/`);
      const html = await res.text();
      expect(html).not.toContain('rec-caption');
    });

    test(`/${lang}/use-cases/soc-team/ iteration 6 — the REAL dialog is the evidence, visual self-explanation`, async () => {
      // user correction 2026-12-18: "usa le dialog o le sheet, più skeleton,
      // non si capisce niente, vedi dev use case!" + the ratified visual
      // doctrine (compliance-pages Part M4, verbatim on THIS artifact):
      // "togli anche la pill, se la preview non spiega senza fare testi
      // allora è una merda". The recreation medium flips from invented
      // act-rows to the REAL product artifact — KmsCeremonyDialog.svelte
      // (census: fe-v3, the guided BorderedDialog flow) — stereotyped.
      const res = await fetch(`${BASE}/${lang}/use-cases/soc-team/`);
      const html = await res.text();

      // 1. the ceremony steps render in the real product order —
      //    recipients → vl1 → vl2 — byte order IS visual order.
      const iRec = html.indexOf('data-ceremony-step="recipients"');
      const iVl1 = html.indexOf('data-ceremony-step="vl1"');
      const iVl2 = html.indexOf('data-ceremony-step="vl2"');
      expect(iRec, 'recipients dialog missing').toBeGreaterThan(-1);
      expect(iVl1, 'vl1 dialog missing').toBeGreaterThan(-1);
      expect(iVl2, 'vl2 dialog missing').toBeGreaterThan(-1);
      expect(iRec).toBeLessThan(iVl1);
      expect(iVl1).toBeLessThan(iVl2);

      // 2. the VL1 passphrase surface enforces selection-disabled IN THE
      //    BYTES — the product truth (KmsCeremonyDialog: user-select:none,
      //    the only capture path is the copy button) recreated faithfully.
      const vl1Box = html.slice(iVl1, iVl2);
      expect(vl1Box).toContain('user-select');
      expect(vl1Box).toContain('none');

      // 3. skeleton carries the non-essential chrome — narration furniture
      //    is dead, placeholder shapes stand in for explanations.
      const skeletons = html.match(/data-skeleton/g) ?? [];
      expect(skeletons.length, 'skeleton bars missing — visual must explain, not text').toBeGreaterThanOrEqual(6);

      // 4. the iteration-5 furniture is GONE — invented act-labels are
      //    narration, never artifacts.
      const { fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      const text = fragments.join(' ');
      expect(text).not.toContain('THE OPERATOR SEES IT');
      expect(text).not.toContain('THE SHARES GO OUT');
      expect(text).not.toContain('THE PROOFS COME BACK');
      expect(text).not.toContain('L\u2019OPERATORE LA VEDE');
      // 5. the pill is dead (ratified verbatim: "togli anche la pill") —
      //    honesty is a caption outside the frame, never a chip badge.
      expect(html).not.toContain('recreation-pill');
      expect(html).not.toContain('effetto-chip');
    });

    test(`/${lang}/use-cases/soc-team/ section 2 — keys die, data dies: rotation + oblivion as real artifacts`, async () => {
      // section 2 of the plan (Part E): rotation reale + crypto-shredding +
      // the Art. 17 backup paradox. Census-verified truth (2026-12-18):
      //   - M9 rotation: rotating→sweeping→retired, retirement NEVER forced
      //     (zero stale rows first), writes born into the new generation —
      //     dashboard generation 4 live, the generations behind it retired
      //   - oblivion: per-subject DEK destroyed, the ShieldX destructive is
      //     the ONLY rendering for EVERY viewer (TableCell.svelte) — physics,
      //     not permission; ciphertext format enc:v1:<subject>:<b64>; the
      //     [[erased]] sentinel derived, never written
      //   - the paradox: backups carry ciphertext only — key destruction
      //     reaches backwards (NIST SP 800-57)
      const res = await fetch(`${BASE}/${lang}/use-cases/soc-team/`);
      const html = await res.text();
      const { fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      const text = fragments.join(' ');

      // the title is the thesis — content wow, never rhetoric
      if (lang === 'en') {
        expect(text).toContain('Keys die. Data dies.');
      } else {
        expect(text).toContain('Le chiavi muoiono. I dati muoiono.');
      }

      // rotation is visible as GENERATIONS — retired ones die, one is active
      expect(html).toContain('data-generation-active');
      const retired = html.match(/data-generation-retired/g) ?? [];
      expect(retired.length, 'retired generations must be visible — keys die').toBeGreaterThanOrEqual(2);

      // the oblivion is visible as erased fields — the destructive shield
      const erased = html.match(/data-erased-field/g) ?? [];
      expect(erased.length, 'erased fields must be visible — data dies').toBeGreaterThanOrEqual(2);

      // the backup paradox is visible — snapshots written BEFORE the erasure
      const snapshots = html.match(/data-backup-snapshot/g) ?? [];
      expect(snapshots.length, 'backup snapshots must exist in the paradox strip').toBeGreaterThanOrEqual(2);

      // real formats only — the ciphertext wire shape and the sentinel
      expect(html).toContain('enc:v1:');
      expect(text).toContain('[[erased]]');

      // iteration 8 — "più significativa": the MECHANISM must be visible,
      // not abstractions. The sweep is rows migrating generations (mixed
      // badges before, uniform after); the oblivion is a real table with
      // rows; the paradox is the restore inversion — restoring the backup
      // resurrects noise.
      const g3 = html.match(/data-sweep-badge="3"/g) ?? [];
      const g4 = html.match(/data-sweep-badge="4"/g) ?? [];
      expect(g3.length, 'gen-3 rows must be visible mid-sweep').toBeGreaterThanOrEqual(2);
      expect(g4.length, 'gen-4 rows must dominate after the sweep').toBeGreaterThanOrEqual(4);
      const oblRows = html.match(/data-oblivion-row/g) ?? [];
      expect(oblRows.length, 'the oblivion is a real table — multiple rows').toBeGreaterThanOrEqual(3);
      expect(html, 'the restore inversion must be visible').toContain('data-backup-restore');

      // normative anchors — verified names only, never invented frameworks
      expect(text).toContain('NIST SP 800-57');
      expect(text).toMatch(/Art(icle)?\.?\s*17|art\.?\s*17/i);
    });

    test(`/${lang}/use-cases/soc-team/ section 3 — the audit that cannot lie: atomic append, frozen attribution, retention`, async () => {
      // section 3 of the plan (Part E): append-per-costruzione + frozen
      // attribution + retention auto-enforced, A09:2021 framing. Census
      // verified 2026-12-18 (doc receipts in the plan):
      //   - writeAudit (entity-service.ts:632): the audit port exposes
      //     INSERT only — no update/delete API exists for audit rows
      //   - dal.ts:892: every mutation injects the audit port TX-BOUND —
      //     the write and its evidence commit together or not at all
      //   - changed_by_name frozen at write time — erasing the person never
      //     erases their operational signature (CGUE C-484/24)
      //   - retention intrinsic: monthly pg_partman partitions, 12 months,
      //     expired partitions DROPPED by the chancellor job — never by hand
      //   - the real surface: VersionHistoryPanel timeline — action colors
      //     semaphoric, anonymize red-900 critical chrome, shield-lock for
      //     secured deltas (the event is recorded, never the secret)
      //   - OWASP A09:2021 verbatim: audit trail with integrity controls
      //     to prevent tampering or deletion, such as append-only database
      //     tables — the exact control, here inseparable from writing
      const res = await fetch(`${BASE}/${lang}/use-cases/soc-team/`);
      const html = await res.text();
      const { fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      const text = fragments.join(' ');

      // the title is the thesis — impossibility grounded in construction
      if (lang === 'en') {
        expect(text).toContain('The audit that cannot lie');
      } else {
        expect(text).toContain('audit che non può mentire');
      }

      // the title anatomy — the accent carries the FULL claim and a white
      // tail completes the value after it (user verdict iteration 12: the
      // punchline-only accent did not read — revert to the full-gradient
      // claim extended by white text, the exact shape of sections 1-2).
      // Pins: the h2 opens directly with the accent span, the span holds
      // the whole claim up to the comma, the white tail follows after it.
      // The apostrophe is matched by wildcard — the variant is not the point
      expect(html).toMatch(/<h2 data-proof-title[^>]*>\s*<span data-title-accent/);
      if (lang === 'en') {
        expect(html).toMatch(/<span data-title-accent[^>]*>The audit that cannot lie,<\/span>\s*without taking anyone/);
      } else {
        expect(html).toMatch(/<span data-title-accent[^>]*>L.audit che non può mentire,<\/span>\s*senza fidarti/);
      }

      // the real surface — the version history timeline stereotyped
      const entries = html.match(/data-audit-entry/g) ?? [];
      expect(entries.length, 'the audit is a timeline of entries').toBeGreaterThanOrEqual(3);

      // real action semaphores — the record life: born, changed, erased
      expect(html).toContain('data-action="INSERT"');
      expect(html).toContain('data-action="UPDATE"');
      expect(html).toContain('data-action="ANONYMIZE"');

      // real product labels only — never invented vocabulary
      if (lang === 'en') {
        expect(text).toContain('Version History');
        expect(text).toContain('Creation');
        expect(text).toContain('Modification');
        expect(text).toContain('Personal data erasure');
      } else {
        expect(text).toContain('Storico Versioni');
        expect(text).toContain('Creazione');
        expect(text).toContain('Modifica');
        expect(text).toContain('Cancellazione dati personali');
      }

      // the delta tells the double truth in one breath: plain fields show
      // old and new VALUES, secured fields show the shield-lock — the audit
      // knows every event and no secret
      expect(html).toContain('data-delta-old');
      expect(html).toContain('data-delta-new');
      expect(html).toContain('data-delta-secured');

      // the three mechanisms are visible — not narrated:
      // atomic-write (TX capsule binding row+audit, no edit/no delete on
      // the audit row), frozen-signature (the person erased, the signature
      // crisp), retention (the partition conveyor, expired ones dropping)
      expect(html).toContain('data-mechanism="atomic-write"');
      expect(html).toContain('data-mechanism="frozen-signature"');
      expect(html).toContain('data-mechanism="retention"');
      const txWrites = html.match(/data-tx-write/g) ?? [];
      expect(txWrites.length, 'the TX capsule binds two writes').toBeGreaterThanOrEqual(2);
      expect(html).toContain('data-no-edit');
      expect(html).toContain('data-no-delete');
      expect(html).toContain('data-person-erased');
      expect(html).toContain('data-signature-persist');
      const partitions = html.match(/data-partition[ >]/g) ?? [];
      expect(partitions.length, 'the retention window is visible as partitions').toBeGreaterThanOrEqual(10);
      expect(html).toContain('data-partition-drop');

      // normative anchors — verified verbatim only: OWASP A09 append-only
      // tables, the European court doctrine on attribution
      expect(text).toContain('A09');
      expect(text).toMatch(/append-only/);
      expect(text).toContain('C-484/24');
    });

    test(`/${lang}/use-cases/soc-team/ section 4 — the report writes itself: scanner-generated compliance evidence`, async () => {
      // section 4 of the plan (Part E): compliance evidence every build.
      // Census verified 2026-12-18 on the REAL artifacts:
      //   - compliance-scan.mjs (docs repo): 17 controls (NOT 15 — the plan
      //     census was stale) mapped to exact clauses of ISO 27001/NIS2/
      //     GDPR/CCPA/OWASP, evidence file:line:snippet per control
      //   - build chain VERIFIED (docs package.json:20): compliance-scan →
      //     generate-compliance-pdf inside build:full — every build
      //   - the real report (public/compliance/compliance-report.json):
      //     88.2% overall, 14 compliant + 2 partial + 1 NON-COMPLIANT —
      //     the red is visible in the document, never triaged away;
      //     violations are conservative over-reporting on test fixtures —
      //     the scanner fails loud, never silent
      //   - pdfmake A4 artifact: score banner, framework score table,
      //     status-colored control rows
      const res = await fetch(`${BASE}/${lang}/use-cases/soc-team/`);
      const html = await res.text();
      const { fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      const text = fragments.join(' ');

      // the title is the revelation — no human writes this document
      if (lang === 'en') {
        expect(text).toContain('The report writes itself');
      } else {
        expect(text).toContain('report si scrive da sé');
      }

      // same anatomy — full claim in the accent, white tail after
      expect(html).toMatch(/<h2 data-proof-title[^>]*>\s*<span data-title-accent/);
      if (lang === 'en') {
        expect(html).toMatch(/<span data-title-accent[^>]*>The report writes itself,<\/span>\s*without inventing/);
      } else {
        expect(html).toMatch(/<span data-title-accent[^>]*>Il report si scrive da sé,<\/span>\s*senza inventare/);
      }

      // the artifact is the PDF page — the paper the auditor receives
      expect(html).toContain('data-report-paper');

      // the real score banner — real numbers of the real report
      expect(text).toContain('88.2');

      // framework rows — the five mapped frameworks, real names only
      const fwRows = html.match(/data-framework-row/g) ?? [];
      expect(fwRows.length, 'framework score rows visible').toBeGreaterThanOrEqual(5);
      expect(text).toContain('ISO 27001');
      expect(text).toContain('NIS2');
      expect(text).toContain('GDPR');
      expect(text).toContain('CCPA');
      expect(text).toContain('OWASP');

      // the status spectrum is visible INCLUDING THE RED — the honesty of
      // the report is the point: green compliant, amber partial, and at
      // least one red non-compliant row never hidden
      expect(html).toContain('data-control-status="compliant"');
      expect(html).toContain('data-control-status="partially-compliant"');
      expect(html).toContain('data-control-status="non-compliant"');

      // evidence is file:line — the auditor verifies, never trusts
      expect(html).toContain('data-evidence-line');
      const evMatch = html.match(/data-evidence-line[^>]*>([^<]*)</);
      expect(evMatch, 'evidence carries file:line shape').toBeTruthy();
      expect(evMatch![1]).toMatch(/\.ts:\d+/);

      // the regeneration chain is visible — commit, scan, document
      expect(html).toContain('data-mechanism="build-chain"');
      const chainNodes = html.match(/data-chain-node/g) ?? [];
      expect(chainNodes.length, 'the build chain nodes visible').toBeGreaterThanOrEqual(3);

      // the structural truths — regenerated every build, red shown
      if (lang === 'en') {
        expect(text).toContain('every build');
        expect(text).toMatch(/fails loud|does not flatter/);
      } else {
        expect(text).toContain('ogni build');
        expect(text).toMatch(/fallisce rumoroso|non si lusinga/);
      }
    });

    test(`/${lang}/use-cases/soc-team/ section 5 — the attack timeline: uniform bytes, forensic truth, the second wall`, async () => {
      // census file:line (2026-12-18):
      //   - be-v3 auth-session.service.ts:510-527 — R18 uniform contract:
      //     the wire NEVER carries the verbatim reason — user-not-exists vs
      //     wrong-password vs account-locked byte-identical 401; true reason
      //     preserved in auth_events.failure_reason
      //   - be-v3 auth-uniform-responses.spec.ts:1-30 — even locked accounts
      //     byte-identical; webauthn mints FAKE well-formed options for
      //     unknown users; rows wire-identical carry DIFFERENT true reasons
      //   - be-v3 user-locked-events.ts — governed USER_LOCKED event,
      //     onset-gated one per freeze window, notification facts in the
      //     recipient locale; subject events.api.user_profile.on.locked
      //   - be-v3 mfa-step-up.middleware.ts — single-use action authorization
      //     consumed at the door; protects delete-organization, bulk-delete
      //     config entries, purge role-mapping
      //   - fe-v3 MfaStepUpDialog.svelte — the REAL surface; labels from the
      //     i18n seeds: "Verify your identity"/"Verifica la tua identita",
      //     "Verify and continue"/"Verifica e continua", 6-digit OTP input
      //   - OWASP A07:2021 verbatim (github raw Top10): "the same messages
      //     for all outcomes" + "log all failures and alert administrators"
      const res = await fetch(`${BASE}/${lang}/use-cases/soc-team/`);
      const html = await res.text();
      const { fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      const text = fragments.join(' ');

      // the title is the asymmetry — iteration-12 anatomy: full claim in the
      // accent up to the comma, white value tail after
      expect(html).toMatch(/<h2 data-proof-title[^>]*>\s*<span data-title-accent/);
      if (lang === 'en') {
        expect(html).toMatch(/<span data-title-accent[^>]*>The attacker learns nothing,<\/span>\s*the platform records everything/);
      } else {
        expect(html).toMatch(/<span data-title-accent[^>]*>L.attaccante non scopre nulla,<\/span>\s*la piattaforma registra tutto/);
      }

      // the three acts of the attack, stereotyped
      const panels = html.match(/data-attack-panel/g) ?? [];
      expect(panels.length, 'probe/truth/wall panels visible').toBeGreaterThanOrEqual(3);

      // the uniform wall — identical responses, and the spec verifies the
      // byte-identity of what the recreation shows: extract the chip bodies
      // and compare them pairwise — the visual contract IS their equality
      const chipBodies = [...html.matchAll(/data-uniform-response[^>]*>(.*?)</g)].map((m) => m[1]);
      expect(chipBodies.length, 'at least three uniform responses shown').toBeGreaterThanOrEqual(3);
      expect(new Set(chipBodies).size, 'every uniform response chip is byte-identical').toBe(1);
      expect(html).toContain('/errors/authentication-failed');

      // the forensic plane is a SIEM stream — the way the operator actually
      // reads it: timestamped mono lines, schema-real keys, sources federated
      // census: be-v3 db-meta init_database.sql:23-33 — auth_events columns
      //   (event_at timestamptz, attempted_username, ip_address inet,
      //   failure_reason, success); auth-events.service.ts:42-52 — real
      //   event_types login/login_failed/mfa_verify/passkey_signin;
      //   user_locked is NOT an auth_events row — it is the governed bus
      //   event, and a SIEM federates sources: the red line is honest
      const stream = html.match(/data-log-stream/g) ?? [];
      expect(stream.length, 'the forensic truth renders as a SIEM log stream').toBeGreaterThanOrEqual(1);
      const lines = html.match(/data-log-line/g) ?? [];
      expect(lines.length, 'the stream carries the attack sequence').toBeGreaterThanOrEqual(5);
      // timestamptz-real timestamps on every line — ISO shape, never prose
      const tsCount = html.match(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z/g) ?? [];
      expect(tsCount.length, 'every log line carries its ISO timestamp').toBeGreaterThanOrEqual(5);
      expect(text).toContain('login_failed');
      // the attack is one source — the attacker ip repeats across the failed
      // lines (RFC 5737 documentation range = the stereotyping-grade honest ip)
      const attackerIps = html.match(/203\.0\.113\.\d+/g) ?? [];
      expect(attackerIps.length, 'the same attacker ip across the failed attempts').toBeGreaterThanOrEqual(3);
      // schema-real structured keys — the stream is key=value shaped
      expect(html).toContain('failure_reason');
      // the governed lockout — federated into the stream, real subject verbatim
      expect(html).toContain('events.api.user_profile.on.locked');

      // the wall is the dev-c canon composition — same dialog anatomy, same
      // colors, same style as the dev use-case MFA proof (user direction):
      // delete-confirm destructive + OTP overlapping, light BorderedDialog
      expect(html).toContain('data-delete-dialog');
      expect(html).toContain('data-otp-dialog');
      // the strip anatomy carries the exact dev-c hex — visual consistency
      // is pinned at the byte level, never described
      expect(html).toContain('#ef4444, #f87171');
      expect(html).toContain('#6366f1, #0ea5e9');

      // the second wall — real product labels only
      if (lang === 'en') {
        expect(text).toContain('Verify your identity');
        expect(text).toContain('Verify and continue');
      } else {
        expect(text).toContain('Verifica la tua identit');
        expect(text).toContain('Verifica e continua');
      }
      const otpCells = html.match(/data-otp-cell/g) ?? [];
      expect(otpCells.length, 'the 6-digit OTP input').toBe(6);

      // skeleton discipline
      const skels = html.match(/data-skeleton/g) ?? [];
      expect(skels.length, 'skeleton bars carry the non-essential chrome').toBeGreaterThanOrEqual(6);

      // the structural truths — uniformity, the surviving detail, the OWASP control
      if (lang === 'en') {
        expect(text).toMatch(/byte-identical|byte for byte/);
        expect(text).toContain('the same messages for all outcomes');
      } else {
        expect(text).toMatch(/identiche al byte|byte per byte/);
        expect(text).toContain('the same messages for all outcomes');
      }
    });

    test(`/${lang}/use-cases/soc-team/ carries ZERO invented persona attributions`, async () => {
      const { fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      const text = fragments.join(' ');
      // the KO pattern: quoted fake people — "…" — Role, Company attributions
      expect(text).not.toMatch(/SOC lead, regulated fintech/i);
      expect(text).not.toMatch(/—\s*(CTO|CISO|CIO|VP|Head of|lead|engineer|architect),/i);
    });
  }

  test('every section title carries its OWN gradient — repetition is the bug (user verdict iteration 13)', async () => {
    // dev-c canon anatomy: each proof section owns a distinct hue family,
    // tonal two-stop of the same hue — never a cross-page repeat, never a
    // cheap reversal of a sibling. Pin: extract every title-accent gradient
    // across the page and assert cardinality + pairwise distinctness.
    const res = await fetch(`${BASE}/it/use-cases/soc-team/`);
    const html = await res.text();
    const gradients = [...html.matchAll(/data-title-accent[^>]*linear-gradient\(90deg,\s*([^;]+?)\)/g)].map((m) =>
      m[1].replace(/\s+/g, ''),
    );
    expect(gradients.length, 'one accent gradient per proof section').toBeGreaterThanOrEqual(5);
    expect(new Set(gradients).size, 'no two section titles share the same gradient').toBe(gradients.length);
    // tonal anatomy: the two stops of each gradient are the SAME hue family —
    // cross-hue rainbows are not the canon. Verified by the exact pairs.
    expect(gradients).toContain('#fb7185,#e11d48'); // ceremony — tonal rose
    expect(gradients).toContain('#34d399,#059669'); // keys die — tonal emerald
    expect(gradients).toContain('#38bdf8,#2563eb'); // audit — tonal sky
    expect(gradients).toContain('#fbbf24,#d97706'); // report — tonal amber
    expect(gradients).toContain('#f87171,#dc2626'); // attack — tonal red
    expect(gradients).toContain('#a78bfa,#7c3aed'); // trace — tonal violet
    expect(gradients).toContain('#e879f9,#c026d3'); // rbac-field — tonal fuchsia
  });

  for (const lang of ['en', 'it']) {
    test(`/${lang}/use-cases/soc-team/ section 6 — one trace, whole truth: the waterfall and the correlated logs`, async () => {
      // census file:line (2026-12-18):
      //   - sdk telemetry/otel.ts:1-18 — context manager + W3C propagator
      //     ALWAYS registered, even when telemetry disabled: log correlation
      //     and traceparent propagation on NATS/HTTP keep working
      //   - sdk http/http-server.ts:107-120 — SERVER span `${method} ${path}`,
      //     ERROR status on >=500
      //   - sdk nats/nats-client.ts:346-352 — `nats.consume <subject>`
      //     CONSUMER span, parent extracted from message headers: the
      //     consumer is a CHILD of the HTTP SERVER span
      //   - be modules/system/api-event-emissions.ts:20-38 — entity writes
      //     emit `events.api.<entity>.<uuid>` lifecycle subjects
      //   - sdk docs/dev-guide/telemetry-logging.mdx — every log line
      //     carries trace_id/span_id; log_format=json "for SIEM pipelines";
      //     no collector shipped: OTLP endpoint -> Datadog/Grafana/Elastic/
      //     Splunk; config in config_entries, hot restartTelemetry
      const res = await fetch(`${BASE}/${lang}/use-cases/soc-team/`);
      const html = await res.text();
      const { fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      const text = fragments.join(' ');

      // the title — iteration-12 anatomy: full claim in the accent, white tail
      expect(html).toMatch(/<h2 data-proof-title[^>]*>\s*<span data-title-accent/);
      if (lang === 'en') {
        expect(html).toMatch(/<span data-title-accent[^>]*>One trace, the whole truth,<\/span>/);
      } else {
        expect(html).toMatch(/<span data-title-accent[^>]*>Una traccia sola, tutta la verit.,<\/span>/);
      }

      // the waterfall exists and carries the span anatomy
      expect(html).toContain('data-trace-waterfall');
      const spans = html.match(/data-trace-span/g) ?? [];
      expect(spans.length, 'the waterfall carries the span chain').toBeGreaterThanOrEqual(5);

      // real span shapes — census-verbatim, never invented:
      // the HTTP SERVER span shape, the NATS consumer shape, the pg shape
      expect(html).toMatch(/(POST|PUT) \/api\/v1\/entities\//);
      expect(html).toContain('nats.consume events.api.');
      expect(html).toContain('pg.query');

      // THE central contract — one trace id everywhere: extract every
      // trace-id occurrence across waterfall header and correlated log
      // lines and assert they are the SAME id (the punchline is equality,
      // so the spec verifies equality — never describes it)
      const ids = [...html.matchAll(/data-trace-id[^>]*>([0-9a-f…]+)</g)].map((m) => m[1]);
      expect(ids.length, 'the trace id appears in the waterfall and in the log lines').toBeGreaterThanOrEqual(3);
      expect(new Set(ids).size, 'every visible trace id is the same id').toBe(1);

      // the correlated log strip — doc-verbatim shape (telemetry-logging.mdx)
      const logLines = html.match(/data-trace-log/g) ?? [];
      expect(logLines.length, 'correlated log lines visible').toBeGreaterThanOrEqual(2);
      expect(html).toContain('trace=');

      // the structural truths in copy
      if (lang === 'en') {
        expect(text).toMatch(/disabled|zero overhead/i);
        expect(text).toMatch(/Datadog|Grafana|Splunk|Elastic/);
      } else {
        expect(text).toMatch(/disabilitat|overhead zero|spento/i);
        expect(text).toMatch(/Datadog|Grafana|Splunk|Elastic/);
      }
    });

    test(`/${lang}/use-cases/soc-team/ section 7 — rbac down to the field: the masked column and the wire contract`, async () => {
      // census file:line (2026-12-19):
      //   - sdk http/entity-router.ts:522-556 — stripSecuredForUser, the ONE
      //     stripping point at the owner-service wire boundary: grant absent
      //     -> property REMOVED (never null, never sentinel — the NO-PROP
      //     contract); isAdmin NEVER consulted; bare `*` filtered out —
      //     bootstrap is an explicit audited grant
      //   - sdk http/entity-router.ts:558-591 — stripSecuredAuditDeltasForUser:
      //     the fact-of-change KEY survives, values collapse to empty objects
      //   - be modules/system/fieldsecurity-inventory.ts:1-52 — census-derived
      //     leaves `fieldsecurity.{entity}.{column}.{read|export}` from the
      //     live service_registry inventory; malformed rows fail closed
      //   - fe TableCell.svelte:309-328 — ShieldLock warning color with
      //     tooltip, evaluated BEFORE every type branch: never "-", never
      //     blank, never "*****"
      //   - be db-meta/patches/20270103140000_i18n_secured_field_shield.sql —
      //     verbatim labels it "Campo protetto — non hai il permesso di
      //     visualizzare questo valore." / en "Protected field — you don't
      //     have permission to view this value."
      //   - PCI DSS v4.0.1 Req 7 verbatim: "Need to know" refers to providing
      //     access to only the least amount of data needed to perform a job
      const res = await fetch(`${BASE}/${lang}/use-cases/soc-team/`);
      const html = await res.text();
      const { fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      const text = fragments.join(' ');

      // the title — factual register: the mechanism IS the claim
      expect(html).toMatch(/<h2 data-proof-title[^>]*>\s*<span data-title-accent/);
      if (lang === 'en') {
        expect(html).toMatch(/<span data-title-accent[^>]*>Control reaches the single field,<\/span>/);
      } else {
        expect(html).toMatch(/<span data-title-accent[^>]*>Il controllo arriva al singolo campo,<\/span>/);
      }

      // the masked table exists — the shield-lock rendering in the
      // protected column, stereotyped from the real TableCell chrome
      expect(html).toContain('data-rbac-table');
      const shields = html.match(/data-secured-shield/g) ?? [];
      expect(shields.length, 'the protected column carries the shield-lock').toBeGreaterThanOrEqual(3);

      // the tooltip is the REAL verbatim label — census SQL patch, never invented
      if (lang === 'en') {
        expect(html).toContain('Protected field');
        expect(html).toContain('permission to view this value');
      } else {
        expect(html).toContain('Campo protetto');
        expect(html).toContain('permesso di visualizzare questo valore');
      }

      // THE central contract made visible — the wire fragments:
      // granted carries the value, denied does not carry the KEY at all.
      // the spec verifies absence mechanically: no @ inside the denied wire
      expect(html).toContain('data-wire-granted');
      expect(html).toContain('data-wire-denied');
      expect(html).toContain('fieldsecurity.customer.email.read');
      const granted = html.match(/data-wire-granted[^>]*>([\s\S]*?)<\/div>/);
      const denied = html.match(/data-wire-denied[^>]*>([\s\S]*?)<\/div>/);
      expect(granted, 'granted wire fragment present').toBeTruthy();
      expect(denied, 'denied wire fragment present').toBeTruthy();
      const grantedBody = granted?.[1] ?? '';
      const deniedBody = denied?.[1] ?? '';
      expect(grantedBody).toContain('one@example.com');
      expect(deniedBody, 'the denied wire carries NO value — the key is absent').not.toContain('@');
      expect(deniedBody, 'the denied wire carries NO email key at all').not.toContain('email');

      // the structural truths in copy — admin/wildcard never honored,
      // census-derived leaves, PCI need-to-know verbatim quote
      if (lang === 'en') {
        expect(text).toMatch(/wildcard|admin/i);
        expect(text).toContain('least amount of data');
      } else {
        expect(text).toMatch(/wildcard|admin/i);
        expect(text).toContain('least amount of data');
      }
    });
  }

  test('the preview is dead — /preview/soc-deep/ returns 404 in every language it ever served', async () => {
    for (const lang of ['en', 'it']) {
      const { status } = await visibleText(`/${lang}/preview/soc-deep/`);
      expect(status, `preview must be dead for ${lang}`).toBe(404);
    }
  });

  test('the merge loses nothing — the pre-existing sections survive around the proofs', async () => {
    // user binding 2026-12-19: "senza perdere quello che già c'è". Pins are
    // language-independent tokens of the surviving sections:
    //   mock window rows (shared verbatim html across languages),
    //   compliance sample build comment + norm token,
    //   persona nav hrefs.
    for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr']) {
      const res = await fetch(`${BASE}/${lang}/use-cases/soc-team/`);
      expect(res.status, `${lang} canonical page renders`).toBe(200);
      const html = await res.text();
      // the mock window survives — verbatim audit rows shared across languages
      expect(html, `${lang} mock window rows`).toContain('actor: admin@acme');
      expect(html).toContain('before: 5000');
      // the compliance sample survives — build comment + norm token
      expect(html, `${lang} compliance sample`).toContain('Compliance report');
      expect(html).toContain('ISO 27001');
      // persona nav survives — language-independent hrefs
      expect(html, `${lang} persona nav`).toContain('/use-cases/developer/');
      expect(html).toContain('/use-cases/visionary-entrepreneur/');
      // ordering — the mock window comes BEFORE the proofs, the proofs before
      // the copy sections: index algebra on real bytes
      const iMock = html.indexOf('actor: admin@acme');
      const iProof = html.indexOf('data-title-accent');
      const iSample = html.indexOf('Compliance report');
      expect(iMock, 'mock present').toBeGreaterThan(-1);
      expect(iProof, 'proofs present').toBeGreaterThan(-1);
      expect(iSample, 'sample present').toBeGreaterThan(-1);
      expect(iMock < iProof, `${lang} mock window before proofs`).toBe(true);
      expect(iProof < iSample, `${lang} proofs before compliance sample`).toBe(true);
    }
  });

  test('the structural proof anatomy renders in ALL SIX languages — data markers are language-independent', async () => {
    for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr']) {
      const res = await fetch(`${BASE}/${lang}/use-cases/soc-team/`);
      const html = await res.text();
      // one accent gradient per proof section — all seven
      const accents = html.match(/data-title-accent/g) ?? [];
      expect(accents.length, `${lang} carries all seven proof titles`).toBeGreaterThanOrEqual(7);
      // the language-independent anatomy of every proof
      expect(html).toContain('data-trace-waterfall');
      expect(html).toContain('data-log-stream');
      expect(html).toContain('data-rbac-table');
      expect(html).toContain('data-wire-granted');
      expect(html).toContain('data-wire-denied');
      expect(html).toContain('data-otp-dialog');
      expect(html).toContain('data-delete-dialog');
    }
  });

  test('de/es/fr/pt render every proof title in their OWN language — byte-exact accents, never silent fallback', async () => {
    // positive probes — the strongest form of the x6 contract. The accents
    // are the user-visible headlines; a fallback-to-english failure mode
    // shows up here immediately because the bytes would be the english ones.
    const PROBES: Record<string, string[]> = {
      de: [
        'Compliance und Zeremonie',
        'Schlüssel sterben.',
        'Das Audit, das nicht lügen kann,',
        'Der Report schreibt sich selbst,',
        'Der Angreifer erfährt nichts,',
        'Eine Trace, die ganze Wahrheit,',
        'Die Kontrolle reicht bis zum einzelnen Feld,',
      ],
      es: [
        'Cumplimiento y ceremonia',
        'Las claves mueren.',
        'La auditoría que no puede mentir,',
        'El informe se escribe solo,',
        'El atacante no descubre nada,',
        'Una sola traza, toda la verdad,',
        'El control llega al campo individual,',
      ],
      fr: [
        'Conformité et cérémonie',
        'Les clés meurent.',
        "L’audit qui ne peut pas mentir,",
        "Le rapport s’écrit tout seul,",
        "L’attaquant ne découvre rien,",
        'Une seule trace, toute la vérité,',
        'Le contrôle atteint le champ individuel,',
      ],
      pt: [
        'Conformidade e cerimônia',
        'As chaves morrem.',
        'A auditoria que não pode mentir,',
        'O relatório se escreve sozinho,',
        'O atacante não descobre nada,',
        'Um só trace, toda a verdade,',
        'O controle chega ao campo individual,',
      ],
    };
    for (const [lang, accents] of Object.entries(PROBES)) {
      const { status, fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      expect(status).toBe(200);
      const text = fragments.join(' ');
      for (const accent of accents) {
        expect(text, `${lang} missing in-language accent: ${accent}`).toContain(accent);
      }
      // negative probe — the ENGLISH accents must NOT be there (fallback detector)
      expect(text, `${lang} must not fall back to english titles`).not.toContain('Keys die.');
      expect(text).not.toContain('The report writes itself,');
    }
  });

  test('the invented quote is GONE — all five persona pages, all six languages', async () => {
    // user decision 2026-12-19 (scope all-5, explicit): the fabricated
    // testimonial dies everywhere. <blockquote> was the quote anatomy —
    // its absence is the mechanical pin, plus the invented-role patterns.
    for (const page of ['soc-team', 'cto', 'solution-architect', 'tech-leader', 'visionary-entrepreneur']) {
      for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr']) {
        const res = await fetch(`${BASE}/${lang}/use-cases/${page}/`);
        expect(res.status, `${page}/${lang} renders`).toBe(200);
        const html = await res.text();
        expect(html, `${page}/${lang} carries no blockquote`).not.toContain('<blockquote');
        expect(html).not.toMatch(/SOC lead, regulated fintech/i);
        expect(html).not.toMatch(/—\s*(CTO|CISO|CIO|VP|Head of|lead|engineer|architect|Founder|Manager),/i);
      }
    }
  });
});

describe('soc-team canonical page — the bottom CTA tells only verified truth (user verdict 2026-12-20: fabrication KO)', () => {
  // The invented service motion — "book a session, we run the scanner on a
  // sample app live" — described a commercial activity that DOES NOT EXIST
  // and is in no plan: fabrication under the truth matrix, user verdict
  // "ma sei matto". The honest replacement states only verified facts:
  // the scanner is open source (docs repo scripts/compliance-scan.mjs),
  // it scans the real source code on every build (build:full chain), and
  // the report shows the violations too (88.2% — fails loud, never silent).
  const TRUTH_PINS: Record<string, { absent: string; present: string }> = {
    en: { absent: 'book a session', present: 'the report shows the violations' },
    it: { absent: 'prenota una sessione', present: 'il report mostra anche le violazioni' },
    de: { absent: 'buche eine Session', present: 'der Report zeigt auch die Verst\u00f6\u00dfe' },
    es: { absent: 'reserva una sesi\u00f3n', present: 'el informe muestra tambi\u00e9n las violaciones' },
    pt: { absent: 'reserve uma sess\u00e3o', present: 'o relat\u00f3rio mostra tamb\u00e9m as viola\u00e7\u00f5es' },
    fr: { absent: 'r\u00e9servez une session', present: 'le rapport montre aussi les violations' },
  };

  for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr']) {
    test(`/${lang}/use-cases/soc-team/ bottom CTA — invented session motion absent, scanner truth present`, async () => {
      const { status, fragments } = await visibleText(`/${lang}/use-cases/soc-team/`);
      expect(status).toBe(200);
      const text = fragments.join(' ');
      const pin = TRUTH_PINS[lang];
      expect(text, `${lang} still carries the invented booking promise`).not.toContain(pin.absent);
      expect(text, `${lang} missing the honest scanner truth in the bottom CTA`).toContain(pin.present);
    });
  }
});

describe('T6/T8 coherence — the GDPR narrative is ONE story across the page and across the site', () => {
  // Census-verified 2026-12-20: the home GDPR section and the soc audit
  // proof are built on the SAME four pieces — frozen attribution, erasure
  // without amnesia, self-enforcing retention, C-484/24 lawful attribution.
  // These pins make the alignment mechanical: drift in either page fails.
  // T8 work item from the plan (line 245): the soc<->home cross-reference
  // is curated here — it did not exist before this sweep.

  async function rawHtml(path: string): Promise<{ status: number; html: string }> {
    // GDPR narrative contract lives on the preserved classic home (2026-12-23)
    const res = await fetch(`${BASE}${path.replace(/^\/([a-z]{2})\/$/, '/$1/home-classic/')}`);
    return { status: res.status, html: res.status === 200 ? await res.text() : '' };
  }

  const SOCLINK_PROBES: Record<string, string> = {
    en: 'How a SOC team verifies this, every day',
    it: 'Come un team SOC lo verifica, ogni giorno',
    de: 'Wie ein SOC-Team das jeden Tag verifiziert',
    es: 'equipo SOC lo verifica, cada día',
    pt: 'equipe SOC verifica isso, todos os dias',
    fr: 'équipe SOC le vérifie',
  };

  const FLELINK_PROBES: Record<string, string> = {
    en: 'The mechanism behind these proofs',
    it: 'Il meccanismo dietro queste prove',
    de: 'Der Mechanismus hinter diesen Beweisen',
    es: 'El mecanismo detrás de estas pruebas',
    pt: 'O mecanismo por trás destas provas',
    fr: 'Le mécanisme derrière ces preuves',
  };

  for (const lang of ['en', 'it', 'de', 'es', 'pt', 'fr']) {
    test(`/${lang}/ home carries the cross-reference to the soc use-case — link + visible text`, async () => {
      const { status, html } = await rawHtml(`/${lang}/`);
      expect(status).toBe(200);
      expect(html, `home ${lang} misses the deep-link to the soc use-case`).toContain(`href="/${lang}/use-cases/soc-team/"`);
      const text = extractVisibleText(html).join(' ');
      expect(text, `home ${lang} misses the cross-reference visible copy`).toContain(SOCLINK_PROBES[lang]);
    });

    test(`/${lang}/use-cases/soc-team/ carries the cross-reference back to the home FLE section`, async () => {
      const { status, html } = await rawHtml(`/${lang}/use-cases/soc-team/`);
      expect(status).toBe(200);
      expect(html, `soc ${lang} misses the deep-link back to home#fle`).toContain(`href="/${lang}/#fle"`);
      const text = extractVisibleText(html).join(' ');
      expect(text, `soc ${lang} misses the cross-reference visible copy`).toContain(FLELINK_PROBES[lang]);
    });

    test(`/${lang}/ home FLE section is deep-linkable — the #fle anchor exists`, async () => {
      const { html } = await rawHtml(`/${lang}/`);
      expect(html).toMatch(/<section[^>]*id="fle"/);
    });

    test(`/${lang}/ retention invariant — home and soc state the SAME duration`, async () => {
      const WORD12: Record<string, string> = { en: 'twelve', it: 'dodici', de: 'zwölf', es: 'doce', pt: 'doze', fr: 'douze' };
      const UNIT: Record<string, string> = { en: 'months', it: 'mesi', de: 'Monate', es: 'meses', pt: 'meses', fr: 'mois' };
      const extract = (text: string): string | null => {
        const re = new RegExp(`(\\d+|${WORD12[lang]})\\s+(${UNIT[lang]})`, 'i');
        const m = text.match(re);
        if (!m) return null;
        return /^\d+$/.test(m[1]) ? m[1] : '12';
      };
      const home = extractVisibleText((await rawHtml(`/${lang}/`)).html).join(' ');
      const soc = extractVisibleText((await rawHtml(`/${lang}/use-cases/soc-team/`)).html).join(' ');
      const homeN = extract(home);
      const socN = extract(soc);
      expect(homeN, `home ${lang} carries no retention duration`).not.toBeNull();
      expect(socN, `soc ${lang} carries no retention duration`).not.toBeNull();
      expect(socN, `retention drift: home says ${homeN}, soc says ${socN}`).toBe(homeN);
    });

    test(`/${lang}/ frozen-attribution invariant — the C-484/24 court citation lives in BOTH pages`, async () => {
      const home = extractVisibleText((await rawHtml(`/${lang}/`)).html).join(' ');
      const soc = extractVisibleText((await rawHtml(`/${lang}/use-cases/soc-team/`)).html).join(' ');
      expect(home, `home ${lang} lost the C-484/24 citation`).toContain('484/24');
      expect(soc, `soc ${lang} lost the C-484/24 citation`).toContain('484/24');
    });

    test(`/${lang}/ the in-page thread holds — the same customer family and the same person cross the sections`, async () => {
      const soc = extractVisibleText((await rawHtml(`/${lang}/use-cases/soc-team/`)).html).join(' ');
      expect(soc).toContain('Elena Ferrari');
      expect(soc).toContain('Mario Rossi');
      expect(soc).toContain('CUST-00041');
    });
  }
});
