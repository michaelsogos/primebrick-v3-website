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
      text: 'Architectural decisions you benefit from every day you operate — not marketing abstractions.',
      cards: [
        { title: 'Portable identity — UUID v7', text: 'Every record carries a time-ordered UUIDv7. Export it, move it, promote it across environments — identity never depends on one database\\u2019s internal sequence. Your data is yours, structurally.' },
        { title: 'Navigation is derived, never wired', text: 'Declare a reference once in metadata. Every table cell drills through to the record sheet; every record links back to its filtered lists. Zero hand-wired links, in every module you will ever build.' },
        { title: 'One metadata contract', text: 'Declare a field once. It exists correctly in the database schema, the API, the forms, the lists, the filters and the translations — enforced by the toolchain, not by conventions.' },
      ],
    },
    gdpr: {
      badge: 'GDPR — Privacy-positive engineering',
      title: 'Erasure-ready. Audit-proof. By construction.',
      text: 'Most platforms treat privacy as policy documents. PrimeBrick builds it into the data architecture — the hard part is not deleting data, it is staying accountable and compliant while doing it.',
      cards: [
        { title: 'Frozen attribution', text: 'Every business record carries its author\\u2019s name frozen at write time. The audit trail never depends on a profile surviving — attribution is part of the record, not a lookup.' },
        { title: 'Erasure without amnesia', text: 'Personal data is architecturally separable from operational attribution: erasing a person never degrades the audit trail, and keeping the audit trail never requires keeping the person. The erasure lifecycle is designed in from day one — not bolted on.' },
        { title: 'Retention that enforces itself', text: 'Audit history is automatically partitioned and dropped after 12 months by the database itself — shipped today, not on the roadmap. Retention is infrastructure, not a policy promise.' },
        { title: 'Lawful by design', text: 'Operational attribution is the byproduct of a work tool, not employee surveillance — the distinction courts actually draw (CJEU C-484/24). PrimeBrick records authorship of business records, never activity timelines.' },
      ],
    },
  },
  it: {
    vp: {
      badge: 'Perché conviene',
      title: 'I dettagli che ripagano ogni giorno',
      text: 'Decisioni architetturali da cui benefici ogni giorno di operatività — non astrazioni da marketing.',
      cards: [
        { title: 'Identità portabile — UUID v7', text: 'Ogni record porta un UUIDv7 time-ordered. Esportalo, spostalo, promuovilo tra ambienti — l\\u2019identità non dipende mai dalla sequenza interna di un database. I tuoi dati sono tuoi, strutturalmente.' },
        { title: 'Navigazione derivata, mai cablata', text: 'Dichiari un riferimento una volta nei metadati. Ogni cella di tabella apre la scheda del record; ogni record linka le sue liste filtrate. Zero link cablati a mano, in ogni modulo che costruirai.' },
        { title: 'Un solo contratto di metadati', text: 'Dichiari un campo una volta. Esiste correttamente nello schema del database, nelle API, nei form, nelle liste, nei filtri e nelle traduzioni — imposto dalla toolchain, non da convenzioni.' },
      ],
    },
    gdpr: {
      badge: 'GDPR — Ingegneria privacy-positive',
      title: 'Cancellazione vera. Audit intatto. Per costruzione.',
      text: 'Molte piattaforme trattano la privacy come documenti di policy. PrimeBrick la costruisce nell\\u2019architettura dei dati — la parte difficile non è cancellare, è restare accountable e compliant mentre lo fai.',
      cards: [
        { title: 'Attribuzione congelata', text: 'Ogni record di business porta il nome del suo autore congelato al momento della scrittura. L\\u2019audit trail non dipende mai dalla sopravvivenza di un profilo — l\\u2019attribuzione è parte del record, non una lookup.' },
        { title: 'Cancellazione senza amnesia', text: 'I dati personali sono architetturalmente separabili dall\\u2019attribuzione operativa: cancellare una persona non degrada mai l\\u2019audit trail, e conservare l\\u2019audit trail non richiede mai di conservare la persona. Il ciclo di vita della cancellazione è progettato fin dal primo giorno — non aggiunto dopo.' },
        { title: 'Retention che si auto-impone', text: 'Lo storico audit è partizionato automaticamente ed eliminato dopo 12 mesi dal database stesso — già in produzione, non in roadmap. La retention è infrastruttura, non una promessa di policy.' },
        { title: 'Lecito per design', text: 'L\\u2019attribuzione operativa è il sottoprodotto di uno strumento di lavoro, non sorveglianza dei dipendenti — la distinzione che le corti tracciano davvero (CGUE C-484/24). PrimeBrick registra la paternità dei record di business, mai timeline di attività.' },
      ],
    },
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
          <h2 class="text-3xl font-bold text-white sm:text-4xl">{pv.vp.title}</h2>
          <p class="mx-auto mt-4 max-w-2xl text-lg text-slate-400">{pv.vp.text}</p>
        </div>
        <div class="mt-12 grid gap-6 sm:grid-cols-3">
          {pv.vp.cards.map((card) => (
            <div class="group rounded-2xl border border-slate-800/50 bg-slate-900/30 p-6 backdrop-blur-sm transition-all hover:border-fuchsia-500/30 hover:bg-slate-900/50">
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
          <h2 class="text-3xl font-bold text-white sm:text-4xl">{pv.gdpr.title}</h2>
          <p class="mx-auto mt-4 max-w-2xl text-lg text-slate-400">{pv.gdpr.text}</p>
        </div>
        <div class="mt-12 grid gap-6 sm:grid-cols-2">
          {pv.gdpr.cards.map((card) => (
            <div class="group rounded-2xl border border-slate-800/50 bg-slate-900/30 p-6 backdrop-blur-sm transition-all hover:border-emerald-500/30 hover:bg-slate-900/50">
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
    if (typeof idx === 'string') return standalone.get(idx);
    return blocks.get(idx);
  });
  if (out.some((b) => b === undefined)) throw new Error('unresolved block in order array');
  return fmOut + '\n---' + noindexHead + badge(variantLabel) + out.join('\n\n    ') + tailHtml;
}

mkdirSync(dirname('src/pages/[lang]/preview/home-a.astro'), { recursive: true });
writeFileSync('src/pages/[lang]/preview/home-a.astro', buildPage('variant A', orderA));
writeFileSync('src/pages/[lang]/preview/home-b.astro', buildPage('variant B', orderB, { injectCopy: true }));
console.log('generated: preview home-a + home-b');
