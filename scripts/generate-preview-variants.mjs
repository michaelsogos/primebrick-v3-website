/**
 * R4 wave-1-fix — generates the home preview variant pages (throwaway scaffolding).
 *
 * Reads src/pages/[lang]/index.astro, splits it into its 23 flat <section> blocks
 * (positional — verified count, the script THROWS if the anatomy drifts), then
 * reassembles two variants:
 *
 * - home-a: pure hierarchy inversion (benefits before product depth), zero copy change
 * - home-b: same order + injected value-props section (UUIDv7/navigability/metadata
 *   contract — distilled from the user-ratified website-landing-value-props plan) +
 *   GDPR privacy section replaced with the privacy-positive audit-trail story
 *   (distilled from the user-ratified compliance deep-dive)
 *
 * Preview pages: EN+IT only, noindex, visible PREVIEW badge, never linked from prod.
 * Re-run after any index.astro change: node scripts/generate-preview-variants.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const SRC = 'src/pages/[lang]/index.astro';
const src = readFileSync(SRC, 'utf8');

// ─── split frontmatter / body ────────────────────────────────────────────────
const fmClose = src.indexOf('\n---', 4);
if (fmClose === -1) throw new Error('frontmatter close not found');
const frontmatter = src.slice(0, fmClose);
const body = src.slice(fmClose + 4);

// ─── anatomy-aware extraction: flat sections + interstitial gaps ─────────────
// Verified 2026-12-10 (census in R4 plan): 23 flat <section> blocks, plus depth-0
// interstitial content — critically the SchemaToProduction terminal island sits
// OUTSIDE any section. Gaps ride as prefix of the following section; a gap holding
// real component markup becomes its own movable block ('terminal').
const parts = [];
let cursor = 0;
while (true) {
  const start = body.indexOf('<section', cursor);
  if (start === -1) {
    parts.push({ type: 'tail', text: body.slice(cursor) });
    break;
  }
  parts.push({ type: 'gap', text: body.slice(cursor, start) });
  const end = body.indexOf('</section>', start);
  if (end === -1) throw new Error('unclosed section at ' + start);
  parts.push({ type: 'section', text: body.slice(start, end + '</section>'.length) });
  cursor = end + '</section>'.length;
}

const EXPECTED = 23;
if (parts.filter((p) => p.type === 'section').length !== EXPECTED) {
  throw new Error(
    `index.astro anatomy drifted: expected ${EXPECTED} flat sections. ` +
      'Re-verify the section line-map in the R4 plan before regenerating.',
  );
}

const headHtml = parts[0].text;
const tailHtml = parts[parts.length - 1].text;

// movable blocks: key = section index, or 'terminal' for the interstitial island
const blocks = new Map();
const standalone = new Map();
for (let n = 0; n < EXPECTED; n++) {
  const secText = parts[2 * n + 1].text;
  if (n === 0) {
    blocks.set(0, secText);
    continue;
  }
  const gapText = parts[2 * n].text;
  const bare = gapText
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .trim();
  if (/<[A-Z]/.test(bare)) {
    standalone.set(bare.includes('SchemaToProduction') ? 'terminal' : `interstitial${n}`, gapText);
    blocks.set(n, secText);
  } else {
    blocks.set(n, gapText + secText);
  }
}
if (!standalone.has('terminal')) {
  throw new Error('SchemaToProduction terminal island not found in interstitial gaps — anatomy drifted');
}

// positional indices — labels verified against section content 2026-12-10
const S = {
  hero: 0, badges: 1, multicloud: 2, aiChat: 3, agentic: 4, designFree: 5, rules: 6, bricks: 7,
  modularity: 8, postgres: 9, realtime: 10, enterprise: 11, infrastructure: 12, rag: 13,
  architecture: 14, accessibility: 15, enforcedSecurity: 16, posture: 17, compliance: 18,
  privacy: 19, benefits: 20, openSource: 21, finalCta: 22,
};

// ─── shared preview copy ─────────────────────────────────────────────────────
const COPY_TS = `
const PREVIEW_COPY = {
  en: {
    vp: {
      badge: 'Why it compounds',
      title: 'The details that pay off every day',
      text: 'Architectural decisions you benefit from every day you operate — not promises you\u2019ll get around to someday (low priority).',
      cards: [
        { chip: 'border-sky-500/40 bg-sky-500/10 text-sky-400', title: 'Portable identity — UUID v7', text: 'Every record carries a time-ordered UUIDv7. Export it, move it, promote it across environments — identity never depends on one database\u2019s internal sequence.' },
        { chip: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400', title: 'Navigation is derived, never wired', text: 'Declare a reference once in metadata. Every cell drills through to the record; every record links back to its filtered lists — zero hand-wired links.' },
        { chip: 'border-violet-500/40 bg-violet-500/10 text-violet-400', title: 'One metadata contract', text: 'Declare a field once — it exists correctly in schema, API, forms, lists, filters and translations. Enforced by the toolchain, not by conventions.' },
        { chip: 'border-amber-500/40 bg-amber-500/10 text-amber-400', title: 'Closed contracts, lint-enforced', text: 'Extension points are closed contracts enforced at lint time — what violates the architecture does not compile, does not ship, does not silently rot.' },
        { chip: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400', title: 'Timezones per record', text: 'Every datetime carries the timezone of its business context — a deadline in Tokyo and one in New York read correctly for whoever looks, wherever the server runs.' },
        { chip: 'border-rose-500/40 bg-rose-500/10 text-rose-400', title: 'Six languages, managed in-product', text: 'UI and business-data translations edited where your users already work — localization is daily operations, not a release train.' },
      ],
    },
    aiNative: {
      badge: 'AI-native, end to end',
      title: 'AI is not a feature. It\u2019s the operating model.',
      text: 'In PrimeBrick, AI works on both sides of the glass: your users query live business data in plain language, your builders ship through agents that follow the same architecture — and everything stays governed, audited, permissioned.',
      cards: [
        { chip: 'border-violet-500/40 bg-violet-500/10 text-violet-400', title: 'For your users', text: 'Every app ships with a governed AI chat over live business data — answers filtered by the same row-level permissions as the UI. No exports, no shadow BI, no copy-paste into external tools.' },
        { chip: 'border-fuchsia-500/40 bg-fuchsia-500/10 text-fuchsia-400', title: 'For your builders', text: 'AI agents build features inside the platform\u2019s own contracts — closed and lint-enforced, so generated code is correct by construction and reviews like a colleague\u2019s work.' },
        { chip: 'border-purple-500/40 bg-purple-500/10 text-purple-400', title: 'For your operations', text: 'Agents act through the same governed APIs your users do — every action audited and attributed to a principal. AI you can actually answer for, in front of a customer or an auditor.' },
      ],
    },
    gdpr: {
      badge: 'GDPR — Privacy-positive engineering',
      title: 'Erasure-ready. Audit-proof. By construction.',
      text: 'Most platforms treat privacy as policy documents. PrimeBrick builds it into the data architecture — the hard part is not deleting data, it is staying accountable and compliant while doing it. Every card below cites the legal ground it stands on.',
      cards: [
        { chip: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400', title: 'Frozen attribution', cite: 'Art. 17(3) GDPR · art. 2220 c.c.', text: 'Every business record carries its author\u2019s name frozen at write time. The audit trail never depends on a profile surviving — attribution is part of the record, not a lookup.' },
        { chip: 'border-teal-500/40 bg-teal-500/10 text-teal-400', title: 'Erasure without amnesia', cite: 'Art. 17 GDPR · Art. 5(1)(c) data minimization', text: 'Personal data is architecturally separable from operational attribution: erasing a person never degrades the audit trail, and keeping the audit trail never requires keeping the person.' },
        { chip: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400', title: 'Retention that enforces itself', cite: 'Art. 5(1)(e) GDPR storage limitation', text: 'Audit history is automatically partitioned and dropped after 12 months by the database itself — shipped today, not on the roadmap. Retention is infrastructure, not a policy promise.' },
        { chip: 'border-green-500/40 bg-green-500/10 text-green-400', title: 'Lawful by design', cite: 'CJEU C-484/24 · Statuto art. 4 (l. 300/1970)', text: 'Operational attribution is the byproduct of a work tool, not employee surveillance — the distinction courts actually draw. PrimeBrick records authorship of business records, never activity timelines.' },
      ],
    },
    thesis: {
      line1: 'The back office is already built.',
      line2: 'You build only your business.',
    },
    frames: [
      { img: '/preview/story/shell.png', chip: 'border-sky-500/40 bg-sky-500/10 text-sky-400', frame: 'border-sky-500/30 shadow-sky-500/10', kicker: 'Modularity', title: 'The shell assembles itself around your bricks', text: 'Navigation derives from module metadata — add a brick and the shell grows with it. No menu wiring, ever.' },
      { img: '/preview/story/table.png', chip: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400', frame: 'border-cyan-500/30 shadow-cyan-500/10', kicker: 'Daily workflow', title: 'Your data, workable from day one', text: 'Search, filter, sort, bulk actions, view modes — the daily tools, finished before you start.' },
      { img: '/preview/story/ai.png', chip: 'border-violet-500/40 bg-violet-500/10 text-violet-400', frame: 'border-violet-500/30 shadow-violet-500/10', kicker: 'Governed AI', title: 'AI inside the product, not beside it', text: 'The agent works through governed APIs — every plan reviewed before execution, every action audited, nothing silent.' },
      { img: '/preview/story/versions.png', chip: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400', frame: 'border-emerald-500/30 shadow-emerald-500/10', kicker: 'Audit & evidence', title: 'Every action leaves evidence', text: 'Versioned records and a frozen audit trail — compliance you can show, not just claim.' },
      { img: '/preview/story/exports.png', chip: 'border-amber-500/40 bg-amber-500/10 text-amber-400', frame: 'border-amber-500/30 shadow-amber-500/10', kicker: 'Portability', title: 'Your data leaves when you say so', text: 'Exports in open formats, permission-checked — no lock-in, ever.' },
    ],
  },
  it: {
    vp: {
      badge: 'Perché conviene',
      title: 'I dettagli che ripagano ogni giorno',
      text: 'Decisioni architetturali da cui benefici ogni giorno di operatività — non promesse che un giorno (a bassa priorità) affronterai.',
      cards: [
        { chip: 'border-sky-500/40 bg-sky-500/10 text-sky-400', title: 'Identità portabile — UUID v7', text: 'Ogni record porta un UUIDv7 time-ordered. Esportalo, spostalo, promuovilo tra ambienti — l\u2019identità non dipende mai dalla sequenza interna di un database.' },
        { chip: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400', title: 'Navigazione derivata, mai cablata', text: 'Dichiari un riferimento una volta nei metadati. Ogni cella apre il record; ogni record linka le sue liste filtrate — zero link cablati a mano.' },
        { chip: 'border-violet-500/40 bg-violet-500/10 text-violet-400', title: 'Un solo contratto di metadati', text: 'Dichiari un campo una volta — esiste correttamente in schema, API, form, liste, filtri e traduzioni. Imposto dalla toolchain, non da convenzioni.' },
        { chip: 'border-amber-500/40 bg-amber-500/10 text-amber-400', title: 'Contratti chiusi, lint-enforced', text: 'I punti di estensione sono contratti chiusi imposti a lint time — ciò che viola l\u2019architettura non compila, non parte, non marcisce in silenzio.' },
        { chip: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400', title: 'Fusi orari per record', text: 'Ogni datetime porta il fuso del suo contesto di business — una scadenza a Tokyo e una a New York si leggono corrette per chiunque, ovunque giri il server.' },
        { chip: 'border-rose-500/40 bg-rose-500/10 text-rose-400', title: 'Sei lingue, gestite nel prodotto', text: 'Traduzioni di UI e dati di business modificate dove i tuoi utenti già lavorano — la localizzazione è operatività quotidiana, non un treno di release.' },
      ],
    },
    aiNative: {
      badge: 'AI nativa, end to end',
      title: 'L\u2019AI non è una feature. È il modello operativo.',
      text: 'In PrimeBrick l\u2019AI lavora su entrambi i lati del vetro: i tuoi utenti interrogano i dati di business live in linguaggio naturale, i tuoi builder rilasciano tramite agenti che seguono la stessa architettura — e tutto resta governato, auditato, autorizzato.',
      cards: [
        { chip: 'border-violet-500/40 bg-violet-500/10 text-violet-400', title: 'Per i tuoi utenti', text: 'Ogni app include una chat AI governata sui dati di business live — risposte filtrate dalle stesse permission row-level della UI. Niente export, niente shadow BI, niente copia-incolla in strumenti esterni.' },
        { chip: 'border-fuchsia-500/40 bg-fuchsia-500/10 text-fuchsia-400', title: 'Per i tuoi builder', text: 'Gli agenti AI costruiscono feature dentro i contratti della piattaforma — chiusi e lint-enforced, così il codice generato è corretto per costruzione e si revisiona come quello di un collega.' },
        { chip: 'border-purple-500/40 bg-purple-500/10 text-purple-400', title: 'Per le tue operations', text: 'Gli agenti agiscono tramite le stesse API governate dei tuoi utenti — ogni azione auditata e attribuita a un principal. Un\u2019AI di cui puoi davvero rispondere, davanti a un cliente o a un auditor.' },
      ],
    },
    gdpr: {
      badge: 'GDPR — Ingegneria privacy-positive',
      title: 'Cancellazione vera. Audit intatto. Per costruzione.',
      text: 'Molte piattaforme trattano la privacy come documenti di policy. PrimeBrick la costruisce nell\u2019architettura dei dati — la parte difficile non è cancellare, è restare accountable e compliant mentre lo fai. Ogni card cita il fondamento legale su cui poggia.',
      cards: [
        { chip: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400', title: 'Attribuzione congelata', cite: 'Art. 17(3) GDPR · art. 2220 c.c.', text: 'Ogni record di business porta il nome del suo autore congelato al momento della scrittura. L\u2019audit trail non dipende mai dalla sopravvivenza di un profilo — l\u2019attribuzione è parte del record, non una lookup.' },
        { chip: 'border-teal-500/40 bg-teal-500/10 text-teal-400', title: 'Cancellazione senza amnesia', cite: 'Art. 17 GDPR · Art. 5(1)(c) minimizzazione', text: 'I dati personali sono architetturalmente separabili dall\u2019attribuzione operativa: cancellare una persona non degrada mai l\u2019audit trail, e conservare l\u2019audit trail non richiede mai di conservare la persona.' },
        { chip: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400', title: 'Retention che si auto-impone', cite: 'Art. 5(1)(e) GDPR limitazione della conservazione', text: 'Lo storico audit è partizionato automaticamente ed eliminato dopo 12 mesi dal database stesso — già in produzione, non in roadmap. La retention è infrastruttura, non una promessa di policy.' },
        { chip: 'border-green-500/40 bg-green-500/10 text-green-400', title: 'Lecito per design', cite: 'CGUE C-484/24 · Statuto art. 4 (l. 300/1970)', text: 'L\u2019attribuzione operativa è il sottoprodotto di uno strumento di lavoro, non sorveglianza dei dipendenti — la distinzione che le corti tracciano davvero. PrimeBrick registra la paternità dei record di business, mai timeline di attività.' },
      ],
    },
    thesis: {
      line1: 'Il backoffice è già costruito.',
      line2: 'Tu costruisci solo il tuo business.',
    },
    frames: [
      { img: '/preview/story/shell.png', chip: 'border-sky-500/40 bg-sky-500/10 text-sky-400', frame: 'border-sky-500/30 shadow-sky-500/10', kicker: 'Modularità', title: 'La shell si assembla attorno ai tuoi brick', text: 'La navigazione deriva dai metadati dei moduli — aggiungi un brick e la shell cresce con lui. Zero menu cablati, mai.' },
      { img: '/preview/story/table.png', chip: 'border-cyan-500/40 bg-cyan-500/10 text-cyan-400', frame: 'border-cyan-500/30 shadow-cyan-500/10', kicker: 'Lavoro quotidiano', title: 'I tuoi dati, lavorabili dal primo giorno', text: 'Ricerca, filtri, ordinamento, azioni bulk, viste — gli strumenti di ogni giorno, finiti prima che inizi.' },
      { img: '/preview/story/ai.png', chip: 'border-violet-500/40 bg-violet-500/10 text-violet-400', frame: 'border-violet-500/30 shadow-violet-500/10', kicker: 'AI governata', title: 'L\u2019AI dentro il prodotto, non accanto', text: 'L\u2019agente lavora tramite API governate — ogni piano revisionato prima dell\u2019esecuzione, ogni azione auditata, niente di silenzioso.' },
      { img: '/preview/story/versions.png', chip: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400', frame: 'border-emerald-500/30 shadow-emerald-500/10', kicker: 'Audit ed evidenza', title: 'Ogni azione lascia evidenza', text: 'Record versionati e audit trail congelato — compliance che mostri, non solo dichiari.' },
      { img: '/preview/story/exports.png', chip: 'border-amber-500/40 bg-amber-500/10 text-amber-400', frame: 'border-amber-500/30 shadow-amber-500/10', kicker: 'Portabilità', title: 'I tuoi dati escono quando lo decidi tu', text: 'Export in formati aperti, controllati dai permessi — nessun lock-in, mai.' },
    ],
  },
};
`;

// injected section templates (same visual anatomy as the surrounding sections)
const vpSection = `<section class="relative z-10 px-6 py-24">
      <div class="mx-auto max-w-5xl">
        <div class="text-center">
          <div class="mb-4 inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-1.5 text-xs font-medium text-fuchsia-300">
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
            {pv.vp.badge}
          </div>
          <h2 class="bg-gradient-to-r from-sky-400 via-fuchsia-400 to-sky-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">{pv.vp.title}</h2>
          <p class="mx-auto mt-4 max-w-2xl text-lg text-slate-400">{pv.vp.text}</p>
        </div>
        <div class="mt-12 grid gap-6 sm:grid-cols-3">
          {pv.vp.cards.map((card) => (
            <div class={'group rounded-2xl border bg-slate-900/30 p-6 backdrop-blur-sm transition-all hover:bg-slate-900/60 ' + card.chip.split(' ')[0]}>
              <h3 class="text-lg font-semibold text-white">{card.title}</h3>
              <p class="mt-2 text-sm text-slate-400">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>`;

const gdprSection = `<section class="relative z-10 px-6 py-24">
      <div class="mx-auto max-w-5xl">
        <div class="text-center">
          <div class="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300">
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
            {pv.gdpr.badge}
          </div>
          <h2 class="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">{pv.gdpr.title}</h2>
          <p class="mx-auto mt-4 max-w-2xl text-lg text-slate-400">{pv.gdpr.text}</p>
        </div>
        <div class="mt-12 grid gap-6 sm:grid-cols-2">
          {pv.gdpr.cards.map((card) => (
            <div class="group rounded-2xl border border-slate-800/50 bg-slate-900/30 p-6 backdrop-blur-sm transition-all hover:bg-slate-900/60">
              <div class={'mb-3 inline-flex items-center rounded-md border px-2.5 py-1 text-[11px] font-semibold tracking-wide ' + card.chip}>{card.cite}</div>
              <h3 class="text-lg font-semibold text-white">{card.title}</h3>
              <p class="mt-2 text-sm text-slate-400">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>`;

const aiNativeSection = `<section class="relative z-10 px-6 py-24">
      <div class="mx-auto max-w-5xl">
        <div class="text-center">
          <div class="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1.5 text-xs font-medium text-violet-300">
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 3v3m0 12v3M3 12h3m12 0h3M5.6 5.6l2.1 2.1m8.6 8.6l2.1 2.1m0-12.8l-2.1 2.1M7.7 16.3l-2.1 2.1" /><circle cx="12" cy="12" r="3.5" />
            </svg>
            {pv.aiNative.badge}
          </div>
          <h2 class="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-violet-400 bg-clip-text text-3xl font-bold text-transparent sm:text-4xl">{pv.aiNative.title}</h2>
          <p class="mx-auto mt-4 max-w-2xl text-lg text-slate-400">{pv.aiNative.text}</p>
        </div>
        <div class="mt-12 grid gap-6 sm:grid-cols-3">
          {pv.aiNative.cards.map((card) => (
            <div class="group rounded-2xl border border-slate-800/50 bg-slate-900/30 p-6 backdrop-blur-sm transition-all hover:bg-slate-900/60">
              <div class={'mb-3 inline-flex h-1.5 w-10 rounded-full ' + card.chip.split(' ')[1]}></div>
              <h3 class="text-lg font-semibold text-white">{card.title}</h3>
              <p class="mt-2 text-sm text-slate-400">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>`;

// ─── order definitions ───────────────────────────────────────────────────────
// variant A: benefits first, proof demo right after, depth later, heavy diagrams late
const orderA = [
  S.hero, S.badges, S.benefits, 'terminal', S.multicloud, S.agentic, S.aiChat, S.designFree, S.rules, S.bricks,
  S.modularity, S.postgres, S.realtime, S.enterprise, S.enforcedSecurity, S.posture, S.compliance,
  S.privacy, S.accessibility, S.architecture, S.infrastructure, S.rag, S.openSource, S.finalCta,
];
// variant B: same + value props after benefits, GDPR story replaces the privacy section
const orderB = [
  S.hero, S.badges, S.benefits, 'vp', 'terminal', S.multicloud, S.agentic, S.aiChat, S.designFree, S.rules, S.bricks,
  S.modularity, S.postgres, S.realtime, S.enterprise, S.enforcedSecurity, S.posture, S.compliance,
  'gdpr', S.accessibility, S.architecture, S.infrastructure, S.rag, S.openSource, S.finalCta,
];
// variant C (iter 2): tech-out — terminal/agentic/infra/rag/architecture dropped (moved to
// dev persona+docs); AI-native pervasive section carries the AI story for end-users+builders
const orderC = [
  S.hero, S.badges, S.benefits, 'vp', 'aiNative', S.aiChat, S.multicloud, S.designFree, S.rules, S.bricks,
  S.modularity, S.postgres, S.realtime, S.enterprise, S.enforcedSecurity, S.posture, S.compliance,
  'gdpr', S.accessibility, S.openSource, S.finalCta,
];
// variant D (iter 5): thesis after hero, visual storytelling before the proofs,
// then slim founder-scan — C minus the remaining tech-depth sections
const orderD = [
  S.hero, S.badges, 'thesis', 'story', S.benefits, 'vp', 'aiNative', S.multicloud, S.bricks, S.modularity, S.realtime,
  S.enforcedSecurity, S.posture, S.compliance, 'gdpr', S.openSource, S.finalCta,
];

// iter-5: thesis statement — one line, no cards, the key to read everything after it
const thesisSection = `<section class="relative z-10 px-6 pb-4 pt-24">
  <div class="mx-auto max-w-4xl text-center">
    <p class="text-3xl font-bold leading-snug sm:text-4xl md:text-5xl" style="background-image:linear-gradient(to right,#7dd3fc,#f0abfc 50%,#7dd3fc);-webkit-background-clip:text;background-clip:text;color:transparent">{pv.thesis.line1}<br />{pv.thesis.line2}</p>
  </div>
</section>`;

// iter-5: visual storytelling — real product-UI frames, continuous parallax drift,
// ZERO scroll-capture (no sticky, no hijacking: the scroll never stops, ratified 2026-12-10)
const storySection = `<section class="relative z-10 px-6 py-16" data-story>
  <div class="mx-auto max-w-6xl">
    {pv.frames.map((f) => (
      <div data-story-frame class="mt-16 text-center first:mt-2">
        <div class={'inline-block rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ' + f.chip}>{f.kicker}</div>
        <h3 class="mx-auto mt-4 max-w-3xl text-3xl font-bold text-white sm:text-4xl">{f.title}</h3>
        <p class="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-slate-400">{f.text}</p>
        <div data-parallax class={'mx-auto mt-8 max-w-4xl overflow-hidden rounded-2xl border shadow-2xl will-change-transform ' + f.frame}>
          <img data-parallax-img src={f.img} alt={f.title} class="block h-auto w-full will-change-transform" loading="lazy" />
        </div>
      </div>
    ))}
  </div>
  <script is:inline>
    (function () {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      var els = document.querySelectorAll('[data-parallax]');
      if (!els.length) return;
      var ticking = false;
      function update() {
        ticking = false;
        var vh = window.innerHeight;
        els.forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.bottom < -100 || r.top > vh + 100) return;
          var delta = (r.top + r.height / 2 - vh / 2) / vh;
          // iter-7: drift up to ±80px across the traversal (was ±30 — invisible),
          // strong in the visible zone, clamped to the ratified max; plus a
          // counter-moving internal pan on the image itself (scale keeps full
          // coverage at max pan). Continuous motion only — scroll never captured.
          var drift = delta * -135;
          if (drift > 80) drift = 80;
          if (drift < -80) drift = -80;
          el.style.transform = 'translateY(' + drift.toFixed(1) + 'px)';
          var img = el.querySelector('[data-parallax-img]');
          if (img) img.style.transform = 'translateY(' + (delta * 40).toFixed(1) + 'px) scale(1.15)';
        });
      }
      function onScroll() {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      update();
    })();
  </script>
</section>`;

const badge = (label) =>
  `\n    <div class="fixed bottom-4 right-4 z-50 rounded-lg border-2 border-fuchsia-500 bg-fuchsia-950/95 px-4 py-2 text-xs font-bold uppercase tracking-wider text-fuchsia-300 shadow-xl shadow-fuchsia-500/20">Preview ${label} — scaffolding, not production</div>\n`;

const noindexHead = headHtml.replace(
  '<head>',
  '<head>\n    <meta name="robots" content="noindex, nofollow" />',
);
if (!noindexHead.includes('noindex')) throw new Error('noindex injection failed');

function buildPage(variantLabel, order, { injectCopy = false } = {}) {
  const fmMut = frontmatter
    .replace(
      'return LANGUAGES.map((lang) => ({',
      "return LANGUAGES.filter((l) => l.code === 'en' || l.code === 'it').map((lang) => ({",
    )
    // preview files live one directory deeper — deepen every relative import by one level
    .replace(/'(\.\.\/)/g, "'../$1");
  const pvLine = injectCopy ? '\nconst pv = PREVIEW_COPY[langCode] ?? PREVIEW_COPY.en;\n' : '\n';
  const copyDef = injectCopy ? '\n' + COPY_TS + '\n' : '';
  const fmOut = fmMut + copyDef + pvLine;
  const out = order.map((idx) => {
    if (idx === 'vp') return vpSection;
    if (idx === 'gdpr') return gdprSection;
    if (idx === 'aiNative') return aiNativeSection;
    if (idx === 'thesis') return thesisSection;
    if (idx === 'story') return storySection;
    if (typeof idx === 'string') return standalone.get(idx);
    return blocks.get(idx);
  });
  if (out.some((b) => b === undefined)) throw new Error('unresolved block in order array');
  return fmOut + '\n---' + noindexHead + badge(variantLabel) + out.join('\n\n    ') + tailHtml;
}

mkdirSync(dirname('src/pages/[lang]/preview/home-a.astro'), { recursive: true });
writeFileSync('src/pages/[lang]/preview/home-a.astro', buildPage('variant A', orderA));
writeFileSync('src/pages/[lang]/preview/home-b.astro', buildPage('variant B', orderB, { injectCopy: true }));
writeFileSync('src/pages/[lang]/preview/home-c.astro', buildPage('variant C', orderC, { injectCopy: true }));
writeFileSync('src/pages/[lang]/preview/home-d.astro', buildPage('variant D', orderD, { injectCopy: true }));
console.log('generated: preview home-a/b/c/d');
