/**
 * Developer persona page copy — the canonized dev-c content (copy mandate
 * ratified in feature-website-content-review.md: the preview variants pipeline
 * ended with dev-c the winner; this module IS its canonical extraction).
 * Scaffolding markers corrected at canonization: badge/metaTitle follow the
 * persona-family conventions; the proof sections' copy lives co-located in
 * the components (components/use-cases/dev/) — one file per proof, all
 * languages together.
 */
import type { LangCopy } from '../types';

export interface DeveloperPageCopy {
  metaTitle: string;
  metaDescription: string;
  personaBadge: string;
  heroTagline: string;
  heroVerse?: string;
  heroIntro: string;
  changes: Array<{ title: string; body: string; icon: string }>;
  wired?: {
    title: string;
    agentChain: { title: string; steps: Array<{ title: string; body: string }> };
    eventChain: { title: string; steps: Array<{ title: string; body: string }> };
    detailsTitle: string;
    details: Array<{ title: string; body: string }>;
  };
  artifacts?: {
    title: string;
    intro: string;
    windows: Array<{ title: string; caption: string; lines: string[] }>;
    demosTitle: string;
    demos: Array<{ label: string; href: string }>;
  };
  dayInLife: { title: string; steps: Array<{ time: string; title: string; body: string }> };
  comparison: {
    title: string;
    beforeLabel: string;
    withPrimebrickLabel: string;
    rows: Array<{ before: string; withPrimebrick: string }>;
  };
  capabilities: string[];
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  bottomCta: { title: string; body: string };
}

const ICONS: Record<string, string> = {
  bolt: '<path d="M13 10V3L4 14h7v7l9-11h-7z"/>',
  layers: '<path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  check: '<path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  doc: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><path d="M14 2v6h6"/>',
  cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M1 9h3M1 15h3M20 9h3M20 15h3"/>',
  code: '<path d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>',
  zap: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
  deploy: '<path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3"/>',
};

export const developerCopy: LangCopy<DeveloperPageCopy> = {
  en: {
    metaTitle: 'PrimeBrick — Use Cases: Developer',
    metaDescription: 'Write one class. Everything else derives — CRUD API, OpenAPI, admin UI, audit. No generation step, nothing to regenerate.',
    personaBadge: 'Persona 01 / 06',
    heroTagline: 'Write one class. Everything else derives.',
    heroVerse: '«One Class to rule them all, one Facade to find them, one Entity to bring them all, and in the Metadata bind them,\nin the heart of PrimeBrick, where everything takes shape.»',
    heroIntro:
      'No scaffolding command, no generated code, nothing to regenerate. You declare an entity once — the CRUD API, the OpenAPI spec, the admin UI and the audit trail derive from it at runtime. Your job is the business logic only your product needs.',
    changes: [
      {
        title: 'Nothing to generate, nothing to regenerate',
        icon: ICONS.bolt,
        body: 'There is no scaffolding command because there is nothing to scaffold. Declare the entity once; the CRUD endpoints, the OpenAPI spec, the admin UI and the audit trail derive from its metadata at runtime. No drift between schema and code, no stale generated files, no "remember to re-run the generator" — because there isn\u2019t one.',
      },
      {
        title: 'AI agents, wired for real',
        icon: ICONS.cpu,
        body: 'Not a REST manual and good luck: an MCP server over OAuth 2.1. The agent authenticates with its own client identity, discovers tools that describe themselves — entity queries, aggregates, bulk operations, service registry — and every call passes the same permission check as a user request. Mutations write through the same entity layer as the UI: same validation, same insert-only audit, attributed to the agent.',
      },
      {
        title: 'Every write is an event',
        icon: ICONS.zap,
        body: 'The DAL write path itself publishes a schema-versioned envelope to JetStream on every create, update, delete, restore, purge — wired once at boot, zero per-entity code. Reactions are data, not consumer code: a trigger row declares its event subject, a declarative payload map shapes the input, and event-only triggers dispatch immediately on match. No listener code, anywhere.',
      },
      {
        title: 'Behaviors compose in the class signature',
        icon: ICONS.layers,
        body: 'Audit and soft-delete are mixins you read in one line: <code class="rounded bg-slate-800 px-1 text-sky-300">Deletable(Auditable(EntityBase))</code>. A newcomer opens one file and understands what the entity does — no archaeology through middleware chains, no "ask Bob, he wrote that in 2019."',
      },
      {
        title: 'Caching that tells you the truth',
        icon: ICONS.clock,
        body: '<code class="rounded bg-slate-800 px-1 text-sky-300">@Cached(300_000)</code> — the TTL is milliseconds, explicit, and omitting it means "immutable data only". Invalidation is framework-managed on writes; if Redis is down the repository answers directly, best-effort by design. Documented behavior, not a hidden fallback.',
      },
      {
        title: 'Type-safe end to end',
        icon: ICONS.check,
        body: 'Column types are declared, lint-enforced, and carried to the wire as snake_case end to end — no DTO renames. Even calendar dates are branded strings pg→entity→JSON→FE, because a date has no timezone and a <code class="rounded bg-slate-800 px-1 text-sky-300">Date</code> object would silently shift the day. Change a column type and the compiler finds every consumer, before your users do.',
      },
      {
        title: 'OpenAPI that cannot drift',
        icon: ICONS.doc,
        body: 'One declaration — <code class="rounded bg-slate-800 px-1 text-sky-300">makeServiceRoutes</code> — produces both the routers and <code class="rounded bg-slate-800 px-1 text-sky-300">/api/v1/openapi.json</code>. The spec is a projection of the routes, not a file you maintain. It cannot lie about what the API does.',
      },
      {
        title: 'Errors are a contract',
        icon: ICONS.doc,
        body: 'Every error is RFC 7807 problem+json — machine-readable type, title, status, detail: the client branches on the type, never regex-parses free-form strings. Even a 401 is a typed document you can switch on, not an incident to interpret.',
      },
      {
        title: 'Auth, permissions and audit are built in',
        icon: ICONS.shield,
        body: 'Passkeys, MFA and OIDC ship with the platform. Permissions are a closed grammar enforced at the entity layer — API and UI alike. The audit trail is insert-only by construction: no code path in the entity layer can rewrite history, and the database itself enforces retention.',
      },
      {
        title: 'Open source, MIT, no per-seat anything',
        icon: ICONS.code,
        body: 'MIT-licensed and public. Use it, fork it, ship a commercial product with it — no per-seat fees, no per-request fees, no "contact sales for enterprise pricing". Every claim on this page maps to source you can read, with compliance evidence linked to file and line.',
      },
      {
        title: 'Deploy anywhere Docker runs',
        icon: ICONS.deploy,
        body: 'The services ship as container images; the development stack itself runs in Docker Compose. Same images, same behavior, your infrastructure — no vendor-specific adapters, no lock-in. Move when you want, stay where you want.',
      },
    ],
    wired: {
      title: 'How it\u2019s wired — the mechanism, not the marketing',
      agentChain: {
        title: 'How your agent is wired in',
        steps: [
          { title: 'Connect', body: 'The agent points at the MCP endpoint — a plain HTTP surface. No SDK required, no reverse-engineering the admin UI.' },
          { title: 'Authenticate', body: 'OAuth 2.1 client credentials: the agent is its own client with its own identity — never a shared human login, never a god-mode API key.' },
          { title: 'Discover', body: 'Tools describe themselves: list the entities available per module, query with filters, sorting and aggregates, bulk operations, inspect the service registry. The vocabulary is the platform\u2019s real operation surface — not a parallel API built for show.' },
          { title: 'Operate inside permissions', body: 'Every call passes the same closed-grammar permission check as a user request. The agent\u2019s role decides what exists for it — everything else simply isn\u2019t there.' },
          { title: 'Leave a trail', body: 'Mutations write through the same entity layer as the UI: same validation, same insert-only audit — attributed to the agent\u2019s own identity, not to whichever human lent the credentials.' },
        ],
      },
      eventChain: {
        title: 'How events flow',
        steps: [
          { title: 'Write', body: 'Any entity write in the DAL — create, update, delete, restore, purge, duplicate, and their bulk forms.' },
          { title: 'Emit', body: 'The write path itself publishes a schema-versioned envelope to JetStream — wired once at boot, zero per-entity code, impossible to forget.' },
          { title: 'Match', body: 'Reactions are data, not consumer code: a trigger row declares which event subject it cares about. Adding a reaction is inserting a row, not deploying a service.' },
          { title: 'Map', body: 'A declarative payload map reshapes the event into the target callable\u2019s input — constants, paths, injected values, fallbacks. No glue code.' },
          { title: 'Dispatch', body: 'Event-only triggers fire immediately on match; scheduled ones combine with calendar specs. There is no listener code anywhere in consumers — the platform is the bus.' },
        ],
      },
      detailsTitle: 'The details that compound',
      details: [
        { title: 'uuidv7 keys', body: 'Primary keys generated in Postgres by <code class="rounded bg-slate-800 px-1 text-sky-300">uuidv7()</code> — time-ordered by construction, so indexes stay compact and inserts stay sequential.' },
        { title: 'Field-level audit delta', body: 'Every audit row carries the old/new diff per field as jsonb. Not "something changed" — exactly what, from what, to what, by whom, when.' },
        { title: 'Frozen attribution', body: 'The author\u2019s display name is frozen at write time. If the person is later erased for privacy, the operational attribution survives — evidence and privacy, by design.' },
        { title: 'Timezone-proof dates', body: 'Calendar dates are branded strings end-to-end. A contract date is a calendar day, not a moment — it cannot silently shift because a server sits in the wrong timezone.' },
        { title: 'Retention the database enforces', body: 'Audit history lives in monthly partitions the database itself maintains — retention is a structural property, not a cron job you hope runs.' },
        { title: 'Traces end-to-end', body: 'OpenTelemetry spans across HTTP, NATS and the data layer — one trace id follows a request through every service it touches.' },
      ],
    },
    dayInLife: {
      title: 'A day in the life',
      steps: [
        { time: '09:00', title: 'Write the entity', body: 'One file: columns, constraints, behaviors in the signature. Done.' },
        { time: '09:15', title: 'Restart', body: 'CRUD API, OpenAPI spec and admin UI already exist. You never wrote them.' },
        { time: '10:00', title: 'Write the logic only you can write', body: 'The custom validation, the business action, the migration patch — signed and applied.' },
        { time: '11:30', title: 'Test against real Postgres', body: 'The data layer tests run on a live database, not mocks. Push before lunch.' },
      ],
    },
    comparison: {
      title: 'Before vs. with Primebrick',
      beforeLabel: 'Before (DIY)',
      withPrimebrickLabel: 'With Primebrick',
      rows: [
        { before: 'Write CRUD endpoints, admin UI and OpenAPI by hand', withPrimebrick: 'They derive at runtime from one entity class' },
        { before: 'Wire cache invalidation by hand and hope it is correct', withPrimebrick: '@Cached(300_000) — invalidation managed by the framework' },
        { before: 'Give your AI agent a REST manual and shared credentials', withPrimebrick: 'MCP tools over OAuth 2.1 — own identity, role-scoped, audited' },
        { before: 'Build an event bus, then wire listeners in every service', withPrimebrick: 'Writes emit by construction — reactions are rows, not code' },
      ],
    },
    capabilities: [
      '@Entity / @Column / @Key',
      'Auditable / Deletable mixins',
      '@Cached(300_000)',
      'makeServiceRoutes',
      'OpenAPI auto-gen',
      'MCP server · OAuth 2.1',
      'Entity events · JetStream',
      'Passkeys / MFA',
      'Closed-grammar permissions',
      'pgvector',
      'MIT license',
      'Docker',
    ],
    faqTitle: 'Developer FAQ',
    faq: [
      {
        q: 'Is there really no code generation?',
        a: 'Really none — and that is the point. Generated code is a snapshot that drifts from the schema the moment you edit it. Derived behavior cannot drift, because it is computed from the live metadata on every boot. The file you write is the only copy of the truth.',
      },
      {
        q: 'How does the in-product assistant work?',
        a: 'It answers with citations from your own documentation — similarity search over the docs corpus in pgvector — and acts through the same MCP tools an external agent would use, with every mutation behind an explicit confirmation dialog. One integration surface, inside and out.',
      },
      {
        q: 'Can I use my own identity provider?',
        a: 'Yes. Authentication is standard OIDC with a configurable issuer, and passkeys/MFA are built in. Permissions are evaluated by the platform regardless of where the roles come from.',
      },
      {
        q: 'What databases are supported?',
        a: 'PostgreSQL is the primary target, with pgvector for AI workloads. The data layer is abstracted — but Postgres is what gives you the full feature set, including JSONB and full-text search.',
      },
      {
        q: 'Can I read or fork the framework?',
        a: 'Yes — MIT-licensed and public. Every behavior described here is implemented in repositories you can read, and the compliance scanner links its evidence to file and line.',
      },
    ],
    bottomCta: {
      title: 'Ready to create your first 3 pages in a few hours?',
      body: 'Read the docs or get in touch — we will walk your first entity with you.',
    },
  },
  it: {
    metaTitle: 'PrimeBrick — Casi d\'Uso: Developer',
    metaDescription: 'Scrivi una classe. Tutto il resto deriva — CRUD API, OpenAPI, admin UI, audit. Nessuna generazione, niente da rigenerare.',
    personaBadge: 'Profilo 01 / 06',
    heroTagline: 'Scrivi una classe. Tutto il resto deriva.',
    heroVerse: '«Una Classe per domarli, un Facade per trovarli, una Entità per ghermirli e nei Metadata incatenarli,\nnel cuore di PrimeBrick, dove tutto prende forma.»',
    heroIntro:
      'Nessun comando di scaffolding, nessun codice generato, niente da rigenerare. Dichiari un\u2019entità una volta — CRUD API, specifica OpenAPI, admin UI e audit trail derivano da essa a runtime. Il tuo lavoro è la business logic che solo il tuo prodotto richiede.',
    changes: [
      {
        title: 'Niente da generare, niente da rigenerare',
        icon: ICONS.bolt,
        body: 'Non esiste un comando di scaffolding perché non c\u2019è niente da scaffoldare. Dichiari l\u2019entità una volta; gli endpoint CRUD, la specifica OpenAPI, la admin UI e l\u2019audit trail derivano dai suoi metadati a runtime. Niente disallineamento tra schema e codice, niente file generati che invecchiano, niente "ricordati di rilanciare il generatore" — perché non esiste.',
      },
      {
        title: 'Agent AI, cablati per davvero',
        icon: ICONS.cpu,
        body: 'Non un manuale REST e buona fortuna: un server MCP su OAuth 2.1. L\u2019agent si autentica con la propria identità client, scopre tool che descrivono sé stessi — query sulle entità, aggregazioni, operazioni bulk, service registry — e ogni chiamata passa lo stesso controllo permessi di una richiesta utente. Le mutazioni scrivono attraverso lo stesso entity layer della UI: stessa validazione, stesso audit insert-only, attribuito all\u2019agent.',
      },
      {
        title: 'Ogni scrittura è un evento',
        icon: ICONS.zap,
        body: 'Il write path del DAL stesso pubblica un envelope schema-versionato su JetStream a ogni create, update, delete, restore, purge — cablato una volta al boot, zero codice per-entity. Le reazioni sono dati, non codice consumer: una riga trigger dichiara il suo event subject, una payload map dichiarativa modella l\u2019input, e i trigger event-only dispatcano immediatamente al match. Nessun listener, da nessuna parte.',
      },
      {
        title: 'I comportamenti compongono nella firma della classe',
        icon: ICONS.layers,
        body: 'Audit e soft-delete sono mixin che leggi in una riga: <code class="rounded bg-slate-800 px-1 text-sky-300">Deletable(Auditable(EntityBase))</code>. Chi è nuovo apre un file e capisce cosa fa l\u2019entità — niente archeologia tra catene di middleware.',
      },
      {
        title: 'Una cache che dice la verità',
        icon: ICONS.clock,
        body: '<code class="rounded bg-slate-800 px-1 text-sky-300">@Cached(300_000)</code> — il TTL è in millisecondi, esplicito, e ometterlo significa "solo dati immutabili". L\u2019invalidazione è gestita dal framework sulle scritture; se Redis è giù il repository risponde direttamente, best-effort per design. Comportamento documentato, non un fallback nascosto.',
      },
      {
        title: 'Type-safe in tutto lo stack',
        icon: ICONS.check,
        body: 'I tipi delle colonne sono dichiarati, enforced dal lint e portati sul wire come snake_case end-to-end — niente rinomine DTO. Persino le date calendario sono branded string pg→entity→JSON→FE, perché una data non ha timezone e un oggetto <code class="rounded bg-slate-800 px-1 text-sky-300">Date</code> sposterebbe silenziosamente il giorno. Cambi il tipo di una colonna e il compilatore trova ogni consumatore, prima dei tuoi utenti.',
      },
      {
        title: 'OpenAPI che non può disallinearsi',
        icon: ICONS.doc,
        body: 'Una dichiarazione — <code class="rounded bg-slate-800 px-1 text-sky-300">makeServiceRoutes</code> — produce sia i router che <code class="rounded bg-slate-800 px-1 text-sky-300">/api/v1/openapi.json</code>. La spec è una proiezione delle route, non un file che mantieni. Non può mentire su cosa fa l\u2019API.',
      },
      {
        title: 'Gli errori sono un contratto',
        icon: ICONS.doc,
        body: 'Ogni errore è RFC 7807 problem+json — type machine-readable, title, status, detail: il client decide sul tipo, mai regex su stringhe libere. Persino un 401 è un documento tipizzato su cui fare switch, non un incidente da interpretare.',
      },
      {
        title: 'Auth, permessi e audit integrati',
        icon: ICONS.shield,
        body: 'Passkey, MFA e OIDC arrivano con la piattaforma. I permessi sono una grammatica chiusa enforced a livello entity — API e UI allo stesso modo. L\u2019audit trail è insert-only per costruzione: nessun code path nel layer entity può riscrivere la storia, e la retention la enforce il database stesso.',
      },
      {
        title: 'Open source, MIT, niente per-seat',
        icon: ICONS.code,
        body: 'Licenza MIT e repository pubblici. Usalo, forkalo, shippa un prodotto commerciale — niente fee per seat, niente fee per richiesta, niente "contatta sales per il pricing enterprise". Ogni claim di questa pagina mappa a sorgente che puoi leggere, con evidenza di compliance collegata a file e riga.',
      },
      {
        title: 'Deploy ovunque giri Docker',
        icon: ICONS.deploy,
        body: 'I servizi arrivano come immagini container; lo stack di sviluppo stesso gira in Docker Compose. Stesse immagini, stesso comportamento, la tua infrastruttura — niente adapter vendor-specifici, niente lock-in. Muoviti quando vuoi, resta dove vuoi.',
      },
    ],
    wired: {
      title: 'Come è cablato — il meccanismo, non il marketing',
      agentChain: {
        title: 'Come il tuo agent entra nel sistema',
        steps: [
          { title: 'Connessione', body: 'L\u2019agent punta all\u2019endpoint MCP — una superficie HTTP semplice. Nessun SDK richiesto, niente reverse-engineering della admin UI.' },
          { title: 'Autenticazione', body: 'Credenziali client OAuth 2.1: l\u2019agent è un client proprio con la propria identità — mai un login umano condiviso, mai una API key god-mode.' },
          { title: 'Discovery', body: 'I tool descrivono sé stessi: elencare le entità disponibili per modulo, query con filtri, ordinamenti e aggregazioni, operazioni bulk, ispezione del service registry. Il vocabolario è la superficie operativa reale della piattaforma — non un\u2019API parallela costruita per vetrina.' },
          { title: 'Opera dentro i permessi', body: 'Ogni chiamata passa lo stesso controllo a grammatica chiusa di una richiesta utente. Il ruolo dell\u2019agent decide cosa esiste per lui — tutto il resto semplicemente non c\u2019è.' },
          { title: 'Lascia una traccia', body: 'Le mutazioni scrivono attraverso lo stesso entity layer della UI: stessa validazione, stesso audit insert-only — attribuito all\u2019identità dell\u2019agent, non a qualsiasi umano gli abbia prestato le credenziali.' },
        ],
      },
      eventChain: {
        title: 'Come fluiscono gli eventi',
        steps: [
          { title: 'Scrittura', body: 'Qualsiasi scrittura entity nel DAL — create, update, delete, restore, purge, duplicate, e le loro forme bulk.' },
          { title: 'Emissione', body: 'Il write path stesso pubblica un envelope schema-versionato su JetStream — cablato una volta al boot, zero codice per-entity, impossibile da dimenticare.' },
          { title: 'Match', body: 'Le reazioni sono dati, non codice consumer: una riga trigger dichiara a quale event subject è interessata. Aggiungere una reazione è inserire una riga, non deployare un servizio.' },
          { title: 'Mapping', body: 'Una payload map dichiarativa rimodella l\u2019evento nell\u2019input del callable target — costanti, path, valori injected, fallback. Zero glue code.' },
          { title: 'Dispatch', body: 'I trigger event-only scattano immediatamente al match; quelli schedulati si combinano con specifiche a calendario. Non c\u2019è codice listener in nessun consumer — la piattaforma è il bus.' },
        ],
      },
      detailsTitle: 'I dettagli che pagano ogni giorno',
      details: [
        { title: 'Chiavi uuidv7', body: 'Primary key generate in Postgres da <code class="rounded bg-slate-800 px-1 text-sky-300">uuidv7()</code> — time-ordered per costruzione: gli indici restano compatti e gli insert sequenziali.' },
        { title: 'Delta audit field-level', body: 'Ogni riga audit porta il diff old/new per campo come jsonb. Non "qualcosa è cambiato" — esattamente cosa, da cosa, a cosa, da chi, quando.' },
        { title: 'Attribuzione congelata', body: 'Il display name dell\u2019autore è congelato al momento della scrittura. Se la persona viene poi cancellata per privacy, l\u2019attribuzione operativa sopravvive — evidenza e privacy, per design.' },
        { title: 'Date a prova di timezone', body: 'Le date calendario sono branded string end-to-end. Una data contrattuale è un giorno di calendario, non un istante — non può spostarsi silenziosamente perché un server sta nella timezone sbagliata.' },
        { title: 'Retention enforced dal database', body: 'La storia audit vive in partizioni mensili che il database stesso mantiene — la retention è una proprietà strutturale, non un cron job che speri giri.' },
        { title: 'Trace end-to-end', body: 'Span OpenTelemetry attraverso HTTP, NATS e il data layer — un solo trace id segue una richiesta attraverso ogni servizio che tocca.' },
      ],
    },
    dayInLife: {
      title: 'Una giornata tipo',
      steps: [
        { time: '09:00', title: 'Scrivi l\u2019entità', body: 'Un file: colonne, vincoli, comportamenti nella firma. Fatto.' },
        { time: '09:15', title: 'Riavvia', body: 'CRUD API, spec OpenAPI e admin UI esistono già. Non le hai mai scritte.' },
        { time: '10:00', title: 'Scrivi la logica che solo tu puoi scrivere', body: 'La validazione custom, l\u2019azione di business, la migration patch — firmata e applicata.' },
        { time: '11:30', title: 'Testa su Postgres reale', body: 'I test del data layer girano su un database vivo, non su mock. Push prima di pranzo.' },
      ],
    },
    comparison: {
      title: 'Prima vs. con Primebrick',
      beforeLabel: 'Prima (fai-da-te)',
      withPrimebrickLabel: 'Con Primebrick',
      rows: [
        { before: 'Scrivere endpoint CRUD, admin UI e OpenAPI a mano', withPrimebrick: 'Derivano a runtime da una classe entity' },
        { before: 'Cablare l\u2019invalidazione cache a mano sperando sia giusta', withPrimebrick: '@Cached(300_000) — invalidazione gestita dal framework' },
        { before: 'Dare al tuo agent un manuale REST e credenziali condivise', withPrimebrick: 'Tool MCP su OAuth 2.1 — identità propria, scoped, auditato' },
        { before: 'Costruire un event bus e cablare listener in ogni servizio', withPrimebrick: 'Le scritture emettono per costruzione — le reazioni sono righe' },
      ],
    },
    capabilities: [
      '@Entity / @Column / @Key',
      'Mixin Auditable / Deletable',
      '@Cached(300_000)',
      'makeServiceRoutes',
      'OpenAPI auto-gen',
      'Server MCP · OAuth 2.1',
      'Entity events · JetStream',
      'Passkey / MFA',
      'Permessi a grammatica chiusa',
      'pgvector',
      'Licenza MIT',
      'Docker',
    ],
    faqTitle: 'FAQ Developer',
    faq: [
      {
        q: 'Davvero non c\u2019è generazione di codice?',
        a: 'Davvero nessuna — ed è il punto. Il codice generato è una fotografia che si disallinea dallo schema appena lo modifichi. Il comportamento derivato non può disallinearsi, perché è computato dai metadati vivi a ogni boot. Il file che scrivi è l\u2019unica copia della verità.',
      },
      {
        q: 'Come funziona l\u2019assistente in-prodotto?',
        a: 'Risponde con citazioni dalla tua stessa documentazione — similarity search sul corpus docs in pgvector — e agisce attraverso gli stessi tool MCP che userebbe un agent esterno, con ogni mutazione dietro una conferma esplicita. Una sola superficie di integrazione, dentro e fuori.',
      },
      {
        q: 'Posso usare il mio identity provider?',
        a: 'Sì. L\u2019autenticazione è OIDC standard con issuer configurabile, e passkey/MFA sono integrate. I permessi sono valutati dalla piattaforma indipendentemente da dove arrivano i ruoli.',
      },
      {
        q: 'Quali database sono supportati?',
        a: 'PostgreSQL è il target primario, con pgvector per i workload AI. Il data layer è astratto — ma Postgres è quello che ti dà il feature set completo, inclusi JSONB e ricerca full-text.',
      },
      {
        q: 'Posso leggere o forkare il framework?',
        a: 'Sì — licenza MIT e repository pubblici. Ogni comportamento descritto qui è implementato in repository che puoi leggere, e lo scanner di compliance collega la sua evidenza a file e riga.',
      },
    ],
    bottomCta: {
      title: 'Pronto a creare le prime 3 pagine in poche ore?',
      body: 'Leggi la docs o contattaci — percorriamo insieme la tua prima entità.',
    },
  },
  de: {
    metaTitle: 'PrimeBrick — Anwendungsfälle: Developer',
    metaDescription: 'Schreib eine Klasse. Alles andere wird abgeleitet — CRUD API, OpenAPI, Admin-UI, Audit. Kein Generierungsschritt, nichts neu zu generieren.',
    personaBadge: 'Persona 01 / 06',
    heroTagline: 'Schreib eine Klasse. Alles andere wird abgeleitet.',
    heroVerse: '«Eine Class, sie alle zu beherrschen, eine Facade, sie zu finden, eine Entity, sie alle zu bringen, und in den Metadaten zu binden,\nim Herzen von PrimeBrick, wo alles Gestalt annimmt.»',
    heroIntro:
      'Kein Scaffolding-Kommando, kein generierter Code, nichts neu zu generieren. Du deklarierst eine Entität einmal — die CRUD API, die OpenAPI-Spec, die Admin-UI und der Audit-Trail werden zur Laufzeit daraus abgeleitet. Deine Aufgabe ist die Geschäftslogik, die nur dein Produkt braucht.',
    changes: [
      {
        title: 'Nichts zu generieren, nichts neu zu generieren',
        icon: ICONS.bolt,
        body: 'Es gibt kein Scaffolding-Kommando, weil es nichts zu scaffolden gibt. Deklariere die Entität einmal; die CRUD-Endpunkte, die OpenAPI-Spec, die Admin-UI und der Audit-Trail werden zur Laufzeit aus ihren Metadaten abgeleitet. Kein Drift zwischen Schema und Code, keine veralteten generierten Dateien, kein „denk dran, den Generator neu laufen zu lassen“ — weil es keinen gibt.',
      },
      {
        title: 'AI Agents, echt verdrahtet',
        icon: ICONS.cpu,
        body: 'Kein REST-Handbuch und viel Glück: ein MCP-Server über OAuth 2.1. Der Agent authentifiziert sich mit seiner eigenen Client-Identität, entdeckt Tools, die sich selbst beschreiben — Entity-Queries, Aggregate, Bulk-Operationen, Service-Registry — und jeder Aufruf durchläuft denselben Permission-Check wie ein User-Request. Mutationen schreiben durch denselben Entity-Layer wie die UI: gleiche Validierung, gleiches insert-only Audit, dem Agenten zugeschrieben.',
      },
      {
        title: 'Jeder Write ist ein Event',
        icon: ICONS.zap,
        body: 'Der Write-Path der DAL selbst publiziert bei jedem Create, Update, Delete, Restore, Purge einen schema-versionierten Envelope an JetStream — einmal beim Boot verdrahtet, null per-Entity-Code. Reaktionen sind Daten, nicht Consumer-Code: eine Trigger-Row deklariert ihr Event-Subject, eine deklarative Payload-Map formt den Input, und Event-only-Trigger dispatchen sofort bei Match. Kein Listener-Code, nirgendwo.',
      },
      {
        title: 'Behaviors komponieren in der Klassen-Signatur',
        icon: ICONS.layers,
        body: 'Audit und Soft-Delete sind Mixins, die du in einer Zeile liest: <code class="rounded bg-slate-800 px-1 text-sky-300">Deletable(Auditable(EntityBase))</code>. Ein Neuer öffnet eine Datei und versteht, was die Entität tut — keine Archäologie durch Middleware-Ketten, kein „frag Bob, der hat das 2019 geschrieben“.',
      },
      {
        title: 'Caching, das dir die Wahrheit sagt',
        icon: ICONS.clock,
        body: '<code class="rounded bg-slate-800 px-1 text-sky-300">@Cached(300_000)</code> — der TTL ist Millisekunden, explizit, und ihn wegzulassen bedeutet „nur immutable Daten“. Invalidierung ist framework-verwaltet bei Writes; wenn Redis down ist, antwortet das Repository direkt, best-effort by design. Dokumentiertes Verhalten, kein versteckter Fallback.',
      },
      {
        title: 'Type-safe end to end',
        icon: ICONS.check,
        body: 'Column-Typen sind deklariert, lint-erzwungen und werden als snake_case end to end auf die Leitung getragen — keine DTO-Umbenennungen. Selbst Kalenderdaten sind branded strings pg→entity→JSON→FE, weil ein Datum keine Zeitzone hat und ein <code class="rounded bg-slate-800 px-1 text-sky-300">Date</code>-Objekt den Tag still verschieben würde. Ändere einen Column-Typ und der Compiler findet jeden Consumer, bevor es deine User tun.',
      },
      {
        title: 'OpenAPI, das nicht driften kann',
        icon: ICONS.doc,
        body: 'Eine Deklaration — <code class="rounded bg-slate-800 px-1 text-sky-300">makeServiceRoutes</code> — produziert sowohl die Router als auch <code class="rounded bg-slate-800 px-1 text-sky-300">/api/v1/openapi.json</code>. Die Spec ist eine Projektion der Routen, keine Datei, die du pflegst. Sie kann nicht lügen über das, was die API tut.',
      },
      {
        title: 'Errors sind ein Contract',
        icon: ICONS.doc,
        body: 'Jeder Error ist RFC 7807 problem+json — maschinenlesbarer type, title, status, detail: der Client verzweigt auf den type, statt Freitext-Strings per Regex zu parsen. Selbst ein 401 ist ein typisiertes Dokument, auf das du switchen kannst, kein Incident zum Interpretieren.',
      },
      {
        title: 'Auth, Permissions und Audit sind eingebaut',
        icon: ICONS.shield,
        body: 'Passkeys, MFA und OIDC kommen mit der Plattform. Permissions sind eine geschlossene Grammatik, enforced am Entity-Layer — API und UI gleichermaßen. Der Audit-Trail ist insert-only by construction: kein Code-Path im Entity-Layer kann die Geschichte umschreiben, und die Datenbank selbst erzwingt die Retention.',
      },
      {
        title: 'Open Source, MIT, nichts pro Seat',
        icon: ICONS.code,
        body: 'MIT-lizenziert und öffentlich. Nutze es, forke es, ship ein kommerzielles Produkt damit — keine per-seat-Gebühren, keine per-request-Gebühren, kein „kontaktiere Sales für Enterprise-Preise“. Jede Aussage auf dieser Seite zeigt auf Source, den du lesen kannst, mit Compliance-Evidence verlinkt auf Datei und Zeile.',
      },
      {
        title: 'Deploy überall, wo Docker läuft',
        icon: ICONS.deploy,
        body: 'Die Services shippen als Container-Images; der Development-Stack selbst läuft in Docker Compose. Gleiche Images, gleiches Verhalten, deine Infrastruktur — keine vendor-spezifischen Adapter, kein Lock-in. Zieh um, wann du willst, bleib, wo du willst.',
      },
    ],
    wired: {
      title: 'Wie es verdrahtet ist — der Mechanismus, nicht das Marketing',
      agentChain: {
        title: 'Wie dein Agent eingebunden wird',
        steps: [
          { title: 'Verbinden', body: 'Der Agent zeigt auf den MCP-Endpoint — eine schlichte HTTP-Oberfläche. Kein SDK nötig, kein Reverse-Engineering der Admin-UI.' },
          { title: 'Authentifizieren', body: 'OAuth 2.1 Client Credentials: der Agent ist sein eigener Client mit eigener Identität — nie ein geteiltes menschliches Login, nie ein God-Mode-API-Key.' },
          { title: 'Entdecken', body: 'Tools beschreiben sich selbst: liste die verfügbaren Entitäten pro Modul, query mit Filtern, Sortierung und Aggregaten, Bulk-Operationen, inspiziere die Service-Registry. Das Vokabular ist die echte Operations-Oberfläche der Plattform — keine Parallel-API zur Schau.' },
          { title: 'Innerhalb der Permissions operieren', body: 'Jeder Aufruf durchläuft denselben Closed-Grammar-Permission-Check wie ein User-Request. Die Rolle des Agenten entscheidet, was für ihn existiert — alles andere ist schlicht nicht da.' },
          { title: 'Eine Spur hinterlassen', body: 'Mutationen schreiben durch denselben Entity-Layer wie die UI: gleiche Validierung, gleiches insert-only Audit — der eigenen Identität des Agenten zugeschrieben, nicht dem Menschen, der die Credentials geliehen hat.' },
        ],
      },
      eventChain: {
        title: 'Wie Events fließen',
        steps: [
          { title: 'Schreiben', body: 'Jeder Entity-Write in der DAL — Create, Update, Delete, Restore, Purge, Duplicate und ihre Bulk-Formen.' },
          { title: 'Emit', body: 'Der Write-Path selbst publiziert einen schema-versionierten Envelope an JetStream — einmal beim Boot verdrahtet, null per-Entity-Code, unmöglich zu vergessen.' },
          { title: 'Match', body: 'Reaktionen sind Daten, nicht Consumer-Code: eine Trigger-Row deklariert, welches Event-Subject sie interessiert. Eine Reaktion hinzuzufügen heißt eine Row einzufügen, nicht einen Service zu deployen.' },
          { title: 'Map', body: 'Eine deklarative Payload-Map formt das Event in den Input des Ziel-Callables um — Konstanten, Pfade, injizierte Werte, Fallbacks. Kein Glue-Code.' },
          { title: 'Dispatch', body: 'Event-only-Trigger feuern sofort bei Match; geplante kombinieren sich mit Calendar-Specs. Es gibt keinen Listener-Code irgendwo in Consumern — die Plattform ist der Bus.' },
        ],
      },
      detailsTitle: 'Die Details, die sich summieren',
      details: [
        { title: 'uuidv7-Keys', body: 'Primary Keys, generiert in Postgres von <code class="rounded bg-slate-800 px-1 text-sky-300">uuidv7()</code> — zeitgeordnet by construction, sodass Indexes kompakt und Inserts sequenziell bleiben.' },
        { title: 'Field-Level-Audit-Delta', body: 'Jede Audit-Row trägt den Alt/Neu-Diff pro Feld als jsonb. Nicht „irgendwas hat sich geändert“ — exakt was, von was, zu was, von wem, wann.' },
        { title: 'Eingefrorene Attribution', body: 'Der Anzeigename des Autors wird zum Write-Zeitpunkt eingefroren. Wird die Person später aus Privacy-Gründen gelöscht, überlebt die operative Attribution — Evidence und Privacy, by design.' },
        { title: 'Zeitzonen-sichere Daten', body: 'Kalenderdaten sind branded strings end-to-end. Ein Vertragsdatum ist ein Kalendertag, kein Moment — es kann nicht still verschieben, weil ein Server in der falschen Zeitzone sitzt.' },
        { title: 'Retention, die die Datenbank erzwingt', body: 'Audit-History lebt in monatlichen Partitionen, die die Datenbank selbst pflegt — Retention ist eine strukturelle Eigenschaft, kein Cron-Job, von dem man hofft, dass er läuft.' },
        { title: 'Traces end-to-end', body: 'OpenTelemetry-Spans über HTTP, NATS und den Data Layer — eine Trace-ID folgt einem Request durch jeden Service, den er berührt.' },
      ],
    },
    dayInLife: {
      title: 'Ein Tag im Leben',
      steps: [
        { time: '09:00', title: 'Die Entität schreiben', body: 'Eine Datei: Columns, Constraints, Behaviors in der Signatur. Fertig.' },
        { time: '09:15', title: 'Neustart', body: 'CRUD API, OpenAPI-Spec und Admin-UI existieren bereits. Du hast sie nie geschrieben.' },
        { time: '10:00', title: 'Die Logik schreiben, die nur du schreiben kannst', body: 'Die Custom-Validierung, die Business-Action, der Migrations-Patch — signiert und angewendet.' },
        { time: '11:30', title: 'Gegen echtes Postgres testen', body: 'Die Data-Layer-Tests laufen auf einer live Datenbank, nicht auf Mocks. Push vor dem Mittagessen.' },
      ],
    },
    comparison: {
      title: 'Vorher vs. mit Primebrick',
      beforeLabel: 'Vorher (DIY)',
      withPrimebrickLabel: 'Mit Primebrick',
      rows: [
        { before: 'CRUD-Endpunkte, Admin-UI und OpenAPI von Hand schreiben', withPrimebrick: 'Sie werden zur Laufzeit aus einer Entity-Klasse abgeleitet' },
        { before: 'Cache-Invalidierung von Hand verdrahten und hoffen, dass sie stimmt', withPrimebrick: '@Cached(300_000) — Invalidierung vom Framework verwaltet' },
        { before: 'Deinem AI-Agenten ein REST-Handbuch und geteilte Credentials geben', withPrimebrick: 'MCP-Tools über OAuth 2.1 — eigene Identität, role-scoped, auditiert' },
        { before: 'Einen Event-Bus bauen, dann Listener in jedem Service verdrahten', withPrimebrick: 'Writes emitieren by construction — Reaktionen sind Rows, nicht Code' },
      ],
    },
    capabilities: [
      '@Entity / @Column / @Key',
      'Auditable / Deletable Mixins',
      '@Cached(300_000)',
      'makeServiceRoutes',
      'OpenAPI Auto-Gen',
      'MCP-Server · OAuth 2.1',
      'Entity-Events · JetStream',
      'Passkeys / MFA',
      'Closed-Grammar-Permissions',
      'pgvector',
      'MIT-Lizenz',
      'Docker',
    ],
    faqTitle: 'Developer FAQ',
    faq: [
      {
        q: 'Gibt es wirklich keinerlei Code-Generierung?',
        a: 'Wirklich keine — und das ist der Punkt. Generierter Code ist ein Snapshot, der vom Schema driftet, sobald du ihn editierst. Abgeleitetes Verhalten kann nicht driften, weil es bei jedem Boot aus den lebenden Metadaten berechnet wird. Die Datei, die du schreibst, ist die einzige Kopie der Wahrheit.',
      },
      {
        q: 'Wie funktioniert der In-Produkt-Assistant?',
        a: 'Er antwortet mit Zitaten aus deiner eigenen Dokumentation — Similarity-Search über den Docs-Korpus in pgvector — und handelt durch dieselben MCP-Tools, die ein externer Agent nutzen würde, mit jeder Mutation hinter einem expliziten Bestätigungs-Dialog. Eine Integrations-Oberfläche, innen wie außen.',
      },
      {
        q: 'Kann ich meinen eigenen Identity Provider nutzen?',
        a: 'Ja. Authentifizierung ist Standard-OIDC mit konfigurierbarem Issuer, und Passkeys/MFA sind eingebaut. Permissions werden von der Plattform ausgewertet, egal woher die Rollen kommen.',
      },
      {
        q: 'Welche Datenbanken werden unterstützt?',
        a: 'PostgreSQL ist das primäre Target, mit pgvector für AI-Workloads. Der Data Layer ist abstrahiert — aber Postgres ist es, das dir den vollen Feature-Set gibt, inklusive JSONB und Full-Text-Search.',
      },
      {
        q: 'Kann ich das Framework lesen oder forken?',
        a: 'Ja — MIT-lizenziert und öffentlich. Jedes hier beschriebene Verhalten ist in Repositories implementiert, die du lesen kannst, und der Compliance-Scanner verlinkt seine Evidence auf Datei und Zeile.',
      },
    ],
    bottomCta: {
      title: 'Bereit, deine ersten 3 Seiten in wenigen Stunden zu erstellen?',
      body: 'Lies die Docs oder melde dich — wir gehen deine erste Entität mit dir durch.',
    },
  },
  es: {
    metaTitle: 'PrimeBrick — Casos de uso: Developer',
    metaDescription: 'Escribe una clase. Todo lo demás se deriva — CRUD API, OpenAPI, admin UI, audit. Sin paso de generación, nada que regenerar.',
    personaBadge: 'Persona 01 / 06',
    heroTagline: 'Escribe una clase. Todo lo demás se deriva.',
    heroVerse: '«Una Class para gobernarlos a todos, una Facade para encontrarlos, una Entity para traerlos a todos, y en los Metadatos atarlos,\nen el corazón de PrimeBrick, donde todo toma forma.»',
    heroIntro:
      'Sin comando de scaffolding, sin código generado, nada que regenerar. Declaras una entidad una vez — la CRUD API, la spec OpenAPI, la admin UI y el audit trail se derivan de ella en runtime. Tu trabajo es la lógica de negocio que solo tu producto necesita.',
    changes: [
      {
        title: 'Nada que generar, nada que regenerar',
        icon: ICONS.bolt,
        body: 'No hay comando de scaffolding porque no hay nada que scaffoldar. Declara la entidad una vez; los endpoints CRUD, la spec OpenAPI, la admin UI y el audit trail se derivan de sus metadatos en runtime. Sin drift entre schema y código, sin archivos generados obsoletos, sin «recuerda volver a ejecutar el generador» — porque no existe.',
      },
      {
        title: 'Agentes AI, conectados de verdad',
        icon: ICONS.cpu,
        body: 'No un manual REST y buena suerte: un servidor MCP sobre OAuth 2.1. El agente se autentica con su propia identidad de cliente, descubre tools que se describen a sí mismos — queries de entidades, agregados, operaciones bulk, service registry — y cada llamada pasa el mismo permission check que un request de usuario. Las mutaciones escriben a través del mismo entity layer que la UI: misma validación, mismo audit insert-only, atribuido al agente.',
      },
      {
        title: 'Cada escritura es un evento',
        icon: ICONS.zap,
        body: 'El propio write path de la DAL publica un envelope schema-versionado a JetStream en cada create, update, delete, restore, purge — conectado una vez en el boot, cero código por entidad. Las reacciones son datos, no código consumidor: una trigger row declara su event subject, un payload map declarativo da forma al input, y los triggers event-only despachan inmediatamente al hacer match. Sin código listener, en ninguna parte.',
      },
      {
        title: 'Los behaviors componen en la firma de la clase',
        icon: ICONS.layers,
        body: 'Audit y soft-delete son mixins que lees en una línea: <code class="rounded bg-slate-800 px-1 text-sky-300">Deletable(Auditable(EntityBase))</code>. Un recién llegado abre un archivo y entiende lo que hace la entidad — sin arqueología por cadenas de middleware, sin «pregúntale a Bob, que lo escribió en 2019».',
      },
      {
        title: 'Caching que te dice la verdad',
        icon: ICONS.clock,
        body: '<code class="rounded bg-slate-800 px-1 text-sky-300">@Cached(300_000)</code> — el TTL son milisegundos, explícito, y omitirlo significa «solo datos inmutables». La invalidación la gestiona el framework en las escrituras; si Redis cae, el repositorio responde directamente, best-effort por diseño. Comportamiento documentado, no un fallback oculto.',
      },
      {
        title: 'Type-safe de extremo a extremo',
        icon: ICONS.check,
        body: 'Los tipos de columna se declaran, se imponen por lint y viajan al wire como snake_case de extremo a extremo — sin renombres DTO. Incluso las fechas de calendario son branded strings pg→entity→JSON→FE, porque una fecha no tiene zona horaria y un objeto <code class="rounded bg-slate-800 px-1 text-sky-300">Date</code> desplazaría el día silenciosamente. Cambia un tipo de columna y el compilador encuentra cada consumidor, antes que tus usuarios.',
      },
      {
        title: 'OpenAPI que no puede driftar',
        icon: ICONS.doc,
        body: 'Una declaración — <code class="rounded bg-slate-800 px-1 text-sky-300">makeServiceRoutes</code> — produce tanto los routers como <code class="rounded bg-slate-800 px-1 text-sky-300">/api/v1/openapi.json</code>. La spec es una proyección de las rutas, no un archivo que mantienes. No puede mentir sobre lo que hace la API.',
      },
      {
        title: 'Los errores son un contrato',
        icon: ICONS.doc,
        body: 'Cada error es RFC 7807 problem+json — type, title, status, detail legibles por máquina: el cliente ramifica sobre el type, nunca parsea strings libres con regex. Incluso un 401 es un documento tipado sobre el que puedes hacer switch, no un incidente que interpretar.',
      },
      {
        title: 'Auth, permisos y audit vienen integrados',
        icon: ICONS.shield,
        body: 'Passkeys, MFA y OIDC vienen con la plataforma. Los permisos son una gramática cerrada aplicada en el entity layer — API y UI por igual. El audit trail es insert-only por construcción: ningún code path en el entity layer puede reescribir la historia, y la propia base de datos impone la retención.',
      },
      {
        title: 'Open source, MIT, nada por asiento',
        icon: ICONS.code,
        body: 'Licencia MIT y público. Úsalo, hazle fork, lanza un producto comercial con él — sin fees por asiento, sin fees por request, sin «contacta a ventas para precios enterprise». Cada afirmación de esta página apunta a código fuente que puedes leer, con evidencia de compliance enlazada a archivo y línea.',
      },
      {
        title: 'Deploy dondequiera que corra Docker',
        icon: ICONS.deploy,
        body: 'Los servicios se distribuyen como imágenes de contenedor; el propio stack de desarrollo corre en Docker Compose. Mismas imágenes, mismo comportamiento, tu infraestructura — sin adaptadores específicos del vendor, sin lock-in. Muévete cuando quieras, quédate donde quieras.',
      },
    ],
    wired: {
      title: 'Cómo está conectado — el mecanismo, no el marketing',
      agentChain: {
        title: 'Cómo se conecta tu agente',
        steps: [
          { title: 'Conectar', body: 'El agente apunta al endpoint MCP — una superficie HTTP simple. Sin SDK requerido, sin ingeniería inversa de la admin UI.' },
          { title: 'Autenticar', body: 'OAuth 2.1 client credentials: el agente es su propio cliente con su propia identidad — nunca un login humano compartido, nunca una API key de modo dios.' },
          { title: 'Descubrir', body: 'Los tools se describen a sí mismos: lista las entidades disponibles por módulo, query con filtros, ordenación y agregados, operaciones bulk, inspecciona el service registry. El vocabulario es la superficie de operaciones real de la plataforma — no una API paralela de exhibición.' },
          { title: 'Operar dentro de los permisos', body: 'Cada llamada pasa el mismo permission check de gramática cerrada que un request de usuario. El rol del agente decide qué existe para él — todo lo demás simplemente no está ahí.' },
          { title: 'Dejar rastro', body: 'Las mutaciones escriben a través del mismo entity layer que la UI: misma validación, mismo audit insert-only — atribuido a la identidad propia del agente, no al humano que prestó las credenciales.' },
        ],
      },
      eventChain: {
        title: 'Cómo fluyen los eventos',
        steps: [
          { title: 'Escribir', body: 'Cualquier escritura de entidad en la DAL — create, update, delete, restore, purge, duplicate y sus formas bulk.' },
          { title: 'Emitir', body: 'El propio write path publica un envelope schema-versionado a JetStream — conectado una vez en el boot, cero código por entidad, imposible de olvidar.' },
          { title: 'Match', body: 'Las reacciones son datos, no código consumidor: una trigger row declara qué event subject le interesa. Añadir una reacción es insertar una row, no desplegar un servicio.' },
          { title: 'Mapear', body: 'Un payload map declarativo remodela el evento en el input del callable destino — constantes, paths, valores inyectados, fallbacks. Sin glue code.' },
          { title: 'Despachar', body: 'Los triggers event-only se disparan inmediatamente al hacer match; los programados se combinan con specs de calendario. No hay código listener en ningún consumidor — la plataforma es el bus.' },
        ],
      },
      detailsTitle: 'Los detalles que se acumulan',
      details: [
        { title: 'Claves uuidv7', body: 'Primary keys generadas en Postgres por <code class="rounded bg-slate-800 px-1 text-sky-300">uuidv7()</code> — ordenadas por tiempo por construcción, así los índices se mantienen compactos y los inserts secuenciales.' },
        { title: 'Delta de audit a nivel de campo', body: 'Cada row de audit lleva el diff viejo/nuevo por campo como jsonb. No «algo cambió» — exactamente qué, de qué, a qué, por quién, cuándo.' },
        { title: 'Atribución congelada', body: 'El nombre visible del autor se congela en el momento de escritura. Si la persona se borra después por privacidad, la atribución operativa sobrevive — evidencia y privacidad, por diseño.' },
        { title: 'Fechas a prueba de zonas horarias', body: 'Las fechas de calendario son branded strings de extremo a extremo. Una fecha de contrato es un día de calendario, no un instante — no puede desplazarse silenciosamente porque un servidor esté en la zona horaria equivocada.' },
        { title: 'Retención que la base de datos impone', body: 'La historia de audit vive en particiones mensuales que la propia base de datos mantiene — la retención es una propiedad estructural, no un cron job que esperas que corra.' },
        { title: 'Trazas de extremo a extremo', body: 'Spans de OpenTelemetry a través de HTTP, NATS y el data layer — un trace id sigue un request por cada servicio que toca.' },
      ],
    },
    dayInLife: {
      title: 'Un día en la vida',
      steps: [
        { time: '09:00', title: 'Escribir la entidad', body: 'Un archivo: columnas, constraints, behaviors en la firma. Hecho.' },
        { time: '09:15', title: 'Reiniciar', body: 'CRUD API, spec OpenAPI y admin UI ya existen. Nunca las escribiste.' },
        { time: '10:00', title: 'Escribir la lógica que solo tú puedes escribir', body: 'La validación custom, la acción de negocio, el migration patch — firmado y aplicado.' },
        { time: '11:30', title: 'Testar contra Postgres real', body: 'Los tests del data layer corren sobre una base de datos viva, no mocks. Push antes de comer.' },
      ],
    },
    comparison: {
      title: 'Antes vs. con Primebrick',
      beforeLabel: 'Antes (DIY)',
      withPrimebrickLabel: 'Con Primebrick',
      rows: [
        { before: 'Escribir endpoints CRUD, admin UI y OpenAPI a mano', withPrimebrick: 'Se derivan en runtime de una clase de entidad' },
        { before: 'Conectar la invalidación de caché a mano y esperar que sea correcta', withPrimebrick: '@Cached(300_000) — invalidación gestionada por el framework' },
        { before: 'Darle a tu agente AI un manual REST y credenciales compartidas', withPrimebrick: 'Tools MCP sobre OAuth 2.1 — identidad propia, role-scoped, auditado' },
        { before: 'Construir un event bus y conectar listeners en cada servicio', withPrimebrick: 'Las escrituras emiten por construcción — las reacciones son rows, no código' },
      ],
    },
    capabilities: [
      '@Entity / @Column / @Key',
      'Auditable / Deletable mixins',
      '@Cached(300_000)',
      'makeServiceRoutes',
      'OpenAPI auto-gen',
      'Servidor MCP · OAuth 2.1',
      'Eventos de entidad · JetStream',
      'Passkeys / MFA',
      'Permisos de gramática cerrada',
      'pgvector',
      'Licencia MIT',
      'Docker',
    ],
    faqTitle: 'FAQ Developer',
    faq: [
      {
        q: '¿De verdad no hay generación de código?',
        a: 'De verdad ninguna — y ese es el punto. El código generado es una instantánea que drifta del schema en cuanto lo editas. El comportamiento derivado no puede driftar, porque se computa de los metadatos vivos en cada boot. El archivo que escribes es la única copia de la verdad.',
      },
      {
        q: '¿Cómo funciona el asistente dentro del producto?',
        a: 'Responde con citas de tu propia documentación — similarity search sobre el corpus de docs en pgvector — y actúa a través de los mismos tools MCP que usaría un agente externo, con cada mutación detrás de un diálogo de confirmación explícito. Una sola superficie de integración, dentro y fuera.',
      },
      {
        q: '¿Puedo usar mi propio identity provider?',
        a: 'Sí. La autenticación es OIDC estándar con issuer configurable, y passkeys/MFA vienen integrados. Los permisos los evalúa la plataforma independientemente de dónde vengan los roles.',
      },
      {
        q: '¿Qué bases de datos se soportan?',
        a: 'PostgreSQL es el target primario, con pgvector para workloads AI. El data layer está abstraído — pero Postgres es lo que te da el feature set completo, incluidos JSONB y búsqueda full-text.',
      },
      {
        q: '¿Puedo leer o forkear el framework?',
        a: 'Sí — licencia MIT y público. Cada comportamiento descrito aquí está implementado en repositorios que puedes leer, y el scanner de compliance enlaza su evidencia a archivo y línea.',
      },
    ],
    bottomCta: {
      title: '¿Listo para crear tus primeras 3 páginas en pocas horas?',
      body: 'Lee los docs o ponte en contacto — recorremos tu primera entidad contigo.',
    },
  },
  pt: {
    metaTitle: 'PrimeBrick — Casos de uso: Developer',
    metaDescription: 'Escreve uma classe. Tudo o resto deriva — CRUD API, OpenAPI, admin UI, audit. Sem passo de geração, nada para regenerar.',
    personaBadge: 'Persona 01 / 06',
    heroTagline: 'Escreve uma classe. Tudo o resto deriva.',
    heroVerse: '«Uma Class para a todos governar, uma Facade para os encontrar, uma Entity para a todos trazer, e nos Metadados os prender,\nno coração de PrimeBrick, onde tudo toma forma.»',
    heroIntro:
      'Sem comando de scaffolding, sem código gerado, nada para regenerar. Declaras uma entidade uma vez — a CRUD API, a spec OpenAPI, a admin UI e o audit trail derivam dela em runtime. O teu trabalho é a lógica de negócio de que só o teu produto precisa.',
    changes: [
      {
        title: 'Nada para gerar, nada para regenerar',
        icon: ICONS.bolt,
        body: 'Não há comando de scaffolding porque não há nada para scaffoldar. Declara a entidade uma vez; os endpoints CRUD, a spec OpenAPI, a admin UI e o audit trail derivam dos seus metadados em runtime. Sem drift entre schema e código, sem ficheiros gerados obsoletos, sem «lembra-te de voltar a correr o gerador» — porque não existe.',
      },
      {
        title: 'Agentes AI, ligados a sério',
        icon: ICONS.cpu,
        body: 'Não um manual REST e boa sorte: um servidor MCP sobre OAuth 2.1. O agente autentica-se com a sua própria identidade de cliente, descobre tools que se descrevem a si mesmos — queries de entidades, agregados, operações bulk, service registry — e cada chamada passa o mesmo permission check que um request de utilizador. As mutações escrevem através do mesmo entity layer que a UI: mesma validação, mesmo audit insert-only, atribuído ao agente.',
      },
      {
        title: 'Cada escrita é um evento',
        icon: ICONS.zap,
        body: 'O próprio write path da DAL publica um envelope schema-versionado para o JetStream em cada create, update, delete, restore, purge — ligado uma vez no boot, zero código por entidade. As reações são dados, não código consumidor: uma trigger row declara o seu event subject, um payload map declarativo molda o input, e os triggers event-only despacham imediatamente no match. Sem código listener, em lado nenhum.',
      },
      {
        title: 'Os behaviors compõem na assinatura da classe',
        icon: ICONS.layers,
        body: 'Audit e soft-delete são mixins que lês numa linha: <code class="rounded bg-slate-800 px-1 text-sky-300">Deletable(Auditable(EntityBase))</code>. Um recém-chegado abre um ficheiro e percebe o que a entidade faz — sem arqueologia por cadeias de middleware, sem «pergunta ao Bob, ele escreveu isso em 2019».',
      },
      {
        title: 'Caching que te diz a verdade',
        icon: ICONS.clock,
        body: '<code class="rounded bg-slate-800 px-1 text-sky-300">@Cached(300_000)</code> — o TTL é em milissegundos, explícito, e omiti-lo significa «apenas dados imutáveis». A invalidação é gerida pelo framework nas escritas; se o Redis cair, o repositório responde diretamente, best-effort por design. Comportamento documentado, não um fallback escondido.',
      },
      {
        title: 'Type-safe de ponta a ponta',
        icon: ICONS.check,
        body: 'Os tipos de coluna são declarados, impostos por lint e transportados para o wire como snake_case de ponta a ponta — sem renomeações de DTO. Até as datas de calendário são branded strings pg→entity→JSON→FE, porque uma data não tem fuso horário e um objeto <code class="rounded bg-slate-800 px-1 text-sky-300">Date</code> deslocaria o dia silenciosamente. Muda um tipo de coluna e o compilador encontra cada consumidor, antes dos teus utilizadores.',
      },
      {
        title: 'OpenAPI que não pode driftar',
        icon: ICONS.doc,
        body: 'Uma declaração — <code class="rounded bg-slate-800 px-1 text-sky-300">makeServiceRoutes</code> — produz tanto os routers como <code class="rounded bg-slate-800 px-1 text-sky-300">/api/v1/openapi.json</code>. A spec é uma projeção das rotas, não um ficheiro que manténs. Não pode mentir sobre o que a API faz.',
      },
      {
        title: 'Os erros são um contrato',
        icon: ICONS.doc,
        body: 'Cada erro é RFC 7807 problem+json — type, title, status, detail legíveis por máquina: o cliente ramifica sobre o type, nunca faz regex-parse de strings livres. Até um 401 é um documento tipado sobre o qual podes fazer switch, não um incidente para interpretar.',
      },
      {
        title: 'Auth, permissões e audit vêm integrados',
        icon: ICONS.shield,
        body: 'Passkeys, MFA e OIDC vêm com a plataforma. As permissões são uma gramática fechada aplicada no entity layer — API e UI igualmente. O audit trail é insert-only por construção: nenhum code path no entity layer pode reescrever a história, e a própria base de dados impõe a retenção.',
      },
      {
        title: 'Open source, MIT, nada por lugar',
        icon: ICONS.code,
        body: 'Licenciado MIT e público. Usa-o, faz fork, lança um produto comercial com ele — sem fees por lugar, sem fees por request, sem «contacta vendas para preços enterprise». Cada afirmação nesta página aponta para código-fonte que podes ler, com evidência de compliance ligada a ficheiro e linha.',
      },
      {
        title: 'Deploy onde quer que o Docker corra',
        icon: ICONS.deploy,
        body: 'Os serviços são distribuídos como imagens de contentor; o próprio stack de desenvolvimento corre em Docker Compose. Mesmas imagens, mesmo comportamento, a tua infraestrutura — sem adaptadores específicos do vendor, sem lock-in. Muda quando quiseres, fica onde quiseres.',
      },
    ],
    wired: {
      title: 'Como está ligado — o mecanismo, não o marketing',
      agentChain: {
        title: 'Como o teu agente é ligado',
        steps: [
          { title: 'Ligar', body: 'O agente aponta para o endpoint MCP — uma superfície HTTP simples. Sem SDK necessário, sem engenharia reversa da admin UI.' },
          { title: 'Autenticar', body: 'OAuth 2.1 client credentials: o agente é o seu próprio cliente com a sua própria identidade — nunca um login humano partilhado, nunca uma API key de modo deus.' },
          { title: 'Descobrir', body: 'Os tools descrevem-se a si mesmos: lista as entidades disponíveis por módulo, query com filtros, ordenação e agregados, operações bulk, inspeciona o service registry. O vocabulário é a superfície de operações real da plataforma — não uma API paralela de exposição.' },
          { title: 'Operar dentro das permissões', body: 'Cada chamada passa o mesmo permission check de gramática fechada que um request de utilizador. O papel do agente decide o que existe para ele — tudo o resto simplesmente não está lá.' },
          { title: 'Deixar rasto', body: 'As mutações escrevem através do mesmo entity layer que a UI: mesma validação, mesmo audit insert-only — atribuído à identidade própria do agente, não ao humano que emprestou as credenciais.' },
        ],
      },
      eventChain: {
        title: 'Como os eventos fluem',
        steps: [
          { title: 'Escrever', body: 'Qualquer escrita de entidade na DAL — create, update, delete, restore, purge, duplicate e as suas formas bulk.' },
          { title: 'Emitir', body: 'O próprio write path publica um envelope schema-versionado para o JetStream — ligado uma vez no boot, zero código por entidade, impossível de esquecer.' },
          { title: 'Match', body: 'As reações são dados, não código consumidor: uma trigger row declara qual o event subject que lhe interessa. Adicionar uma reação é inserir uma row, não fazer deploy de um serviço.' },
          { title: 'Mapear', body: 'Um payload map declarativo remodela o evento no input do callable de destino — constantes, paths, valores injetados, fallbacks. Sem glue code.' },
          { title: 'Despachar', body: 'Os triggers event-only disparam imediatamente no match; os agendados combinam-se com specs de calendário. Não há código listener em nenhum consumidor — a plataforma é o bus.' },
        ],
      },
      detailsTitle: 'Os detalhes que se acumulam',
      details: [
        { title: 'Chaves uuidv7', body: 'Primary keys geradas no Postgres por <code class="rounded bg-slate-800 px-1 text-sky-300">uuidv7()</code> — ordenadas por tempo por construção, por isso os índices ficam compactos e os inserts sequenciais.' },
        { title: 'Delta de audit ao nível do campo', body: 'Cada row de audit carrega o diff antigo/novo por campo como jsonb. Não «algo mudou» — exatamente o quê, de quê, para quê, por quem, quando.' },
        { title: 'Atribuição congelada', body: 'O nome visível do autor é congelado no momento da escrita. Se a pessoa for depois apagada por privacidade, a atribuição operativa sobrevive — evidência e privacidade, por design.' },
        { title: 'Datas à prova de fusos horários', body: 'As datas de calendário são branded strings de ponta a ponta. Uma data de contrato é um dia de calendário, não um instante — não pode deslocar-se silenciosamente porque um servidor está no fuso errado.' },
        { title: 'Retenção que a base de dados impõe', body: 'O histórico de audit vive em partições mensais que a própria base de dados mantém — a retenção é uma propriedade estrutural, não um cron job que esperas que corra.' },
        { title: 'Traces de ponta a ponta', body: 'Spans de OpenTelemetry através de HTTP, NATS e o data layer — um trace id segue um request por cada serviço que toca.' },
      ],
    },
    dayInLife: {
      title: 'Um dia na vida',
      steps: [
        { time: '09:00', title: 'Escrever a entidade', body: 'Um ficheiro: colunas, constraints, behaviors na assinatura. Feito.' },
        { time: '09:15', title: 'Reiniciar', body: 'CRUD API, spec OpenAPI e admin UI já existem. Nunca as escreveste.' },
        { time: '10:00', title: 'Escrever a lógica que só tu podes escrever', body: 'A validação custom, a ação de negócio, o migration patch — assinado e aplicado.' },
        { time: '11:30', title: 'Testar contra Postgres real', body: 'Os testes do data layer correm numa base de dados viva, não em mocks. Push antes do almoço.' },
      ],
    },
    comparison: {
      title: 'Antes vs. com Primebrick',
      beforeLabel: 'Antes (DIY)',
      withPrimebrickLabel: 'Com Primebrick',
      rows: [
        { before: 'Escrever endpoints CRUD, admin UI e OpenAPI à mão', withPrimebrick: 'Derivam em runtime de uma classe de entidade' },
        { before: 'Ligar a invalidação de cache à mão e esperar que esteja correta', withPrimebrick: '@Cached(300_000) — invalidação gerida pelo framework' },
        { before: 'Dar ao teu agente AI um manual REST e credenciais partilhadas', withPrimebrick: 'Tools MCP sobre OAuth 2.1 — identidade própria, role-scoped, auditado' },
        { before: 'Construir um event bus e ligar listeners em cada serviço', withPrimebrick: 'As escritas emitem por construção — as reações são rows, não código' },
      ],
    },
    capabilities: [
      '@Entity / @Column / @Key',
      'Auditable / Deletable mixins',
      '@Cached(300_000)',
      'makeServiceRoutes',
      'OpenAPI auto-gen',
      'Servidor MCP · OAuth 2.1',
      'Eventos de entidade · JetStream',
      'Passkeys / MFA',
      'Permissões de gramática fechada',
      'pgvector',
      'Licença MIT',
      'Docker',
    ],
    faqTitle: 'FAQ Developer',
    faq: [
      {
        q: 'Não há mesmo geração de código?',
        a: 'Mesmo nenhuma — e esse é o ponto. Código gerado é um instantâneo que drifta do schema assim que o editas. O comportamento derivado não pode driftar, porque é computado dos metadados vivos em cada boot. O ficheiro que escreves é a única cópia da verdade.',
      },
      {
        q: 'Como funciona o assistente dentro do produto?',
        a: 'Responde com citações da tua própria documentação — similarity search sobre o corpus de docs em pgvector — e atua através dos mesmos tools MCP que um agente externo usaria, com cada mutação atrás de um diálogo de confirmação explícito. Uma única superfície de integração, dentro e fora.',
      },
      {
        q: 'Posso usar o meu próprio identity provider?',
        a: 'Sim. A autenticação é OIDC standard com issuer configurável, e passkeys/MFA vêm integrados. As permissões são avaliadas pela plataforma independentemente de onde vêm os papéis.',
      },
      {
        q: 'Que bases de dados são suportadas?',
        a: 'PostgreSQL é o target primário, com pgvector para workloads AI. O data layer é abstraído — mas Postgres é o que te dá o feature set completo, incluindo JSONB e pesquisa full-text.',
      },
      {
        q: 'Posso ler ou fazer fork do framework?',
        a: 'Sim — licenciado MIT e público. Cada comportamento descrito aqui está implementado em repositórios que podes ler, e o scanner de compliance liga a sua evidência a ficheiro e linha.',
      },
    ],
    bottomCta: {
      title: 'Pronto para criar as tuas primeiras 3 páginas em poucas horas?',
      body: 'Lê os docs ou contacta-nos — percorremos a tua primeira entidade contigo.',
    },
  },
  fr: {
    metaTitle: 'PrimeBrick — Cas d\u2019usage : Developer',
    metaDescription: 'Écris une classe. Tout le reste dérive — CRUD API, OpenAPI, admin UI, audit. Aucune étape de génération, rien à régénérer.',
    personaBadge: 'Persona 01 / 06',
    heroTagline: 'Écris une classe. Tout le reste dérive.',
    heroVerse: '«Une Class pour les gouverner tous, une Facade pour les trouver, une Entity pour les amener tous, et dans les Métadonnées les lier,\nau cœur de PrimeBrick, où tout prend forme.»',
    heroIntro:
      'Aucune commande de scaffolding, aucun code généré, rien à régénérer. Tu déclares une entité une fois — la CRUD API, la spec OpenAPI, l\u2019admin UI et l\u2019audit trail en dérivent au runtime. Ton travail, c\u2019est la logique métier dont seul ton produit a besoin.',
    changes: [
      {
        title: 'Rien à générer, rien à régénérer',
        icon: ICONS.bolt,
        body: 'Il n\u2019y a pas de commande de scaffolding parce qu\u2019il n\u2019y a rien à scaffolder. Déclare l\u2019entité une fois ; les endpoints CRUD, la spec OpenAPI, l\u2019admin UI et l\u2019audit trail dérivent de ses métadonnées au runtime. Aucun drift entre schéma et code, aucun fichier généré obsolète, aucun «pense à relancer le générateur» — parce qu\u2019il n\u2019y en a pas.',
      },
      {
        title: 'Agents AI, branchés pour de vrai',
        icon: ICONS.cpu,
        body: 'Pas un manuel REST et bonne chance : un serveur MCP sur OAuth 2.1. L\u2019agent s\u2019authentifie avec sa propre identité de client, découvre des tools qui se décrivent eux-mêmes — requêtes d\u2019entités, agrégats, opérations bulk, service registry — et chaque appel passe le même permission check qu\u2019une requête utilisateur. Les mutations écrivent à travers le même entity layer que l\u2019UI : même validation, même audit insert-only, attribué à l\u2019agent.',
      },
      {
        title: 'Chaque écriture est un événement',
        icon: ICONS.zap,
        body: 'Le write path de la DAL lui-même publie une envelope schema-versionnée vers JetStream à chaque create, update, delete, restore, purge — branché une fois au boot, zéro code par entité. Les réactions sont de la donnée, pas du code consommateur : une trigger row déclare son event subject, une payload map déclarative forme l\u2019input, et les triggers event-only dispatchent immédiatement au match. Aucun code listener, nulle part.',
      },
      {
        title: 'Les behaviors composent dans la signature de la classe',
        icon: ICONS.layers,
        body: 'Audit et soft-delete sont des mixins que tu lis en une ligne : <code class="rounded bg-slate-800 px-1 text-sky-300">Deletable(Auditable(EntityBase))</code>. Un nouveau venu ouvre un fichier et comprend ce que fait l\u2019entité — pas d\u2019archéologie à travers les chaînes de middleware, pas de «demande à Bob, il a écrit ça en 2019».',
      },
      {
        title: 'Un caching qui te dit la vérité',
        icon: ICONS.clock,
        body: '<code class="rounded bg-slate-800 px-1 text-sky-300">@Cached(300_000)</code> — le TTL est en millisecondes, explicite, et l\u2019omettre signifie «données immuables uniquement». L\u2019invalidation est gérée par le framework sur les écritures ; si Redis tombe, le repository répond directement, best-effort by design. Comportement documenté, pas un fallback caché.',
      },
      {
        title: 'Type-safe de bout en bout',
        icon: ICONS.check,
        body: 'Les types de colonnes sont déclarés, imposés par le lint, et transportés sur le wire en snake_case de bout en bout — aucun renommage de DTO. Même les dates calendaires sont des branded strings pg→entity→JSON→FE, parce qu\u2019une date n\u2019a pas de fuseau horaire et qu\u2019un objet <code class="rounded bg-slate-800 px-1 text-sky-300">Date</code> décalerait silencieusement le jour. Change un type de colonne et le compilateur trouve chaque consommateur, avant tes utilisateurs.',
      },
      {
        title: 'Une OpenAPI qui ne peut pas drifter',
        icon: ICONS.doc,
        body: 'Une déclaration — <code class="rounded bg-slate-800 px-1 text-sky-300">makeServiceRoutes</code> — produit à la fois les routers et <code class="rounded bg-slate-800 px-1 text-sky-300">/api/v1/openapi.json</code>. La spec est une projection des routes, pas un fichier que tu maintiens. Elle ne peut pas mentir sur ce que fait l\u2019API.',
      },
      {
        title: 'Les erreurs sont un contrat',
        icon: ICONS.doc,
        body: 'Chaque erreur est RFC 7807 problem+json — type, title, status, detail lisibles par machine : le client branche sur le type, jamais de regex-parsing de strings libres. Même un 401 est un document typé sur lequel tu peux switcher, pas un incident à interpréter.',
      },
      {
        title: 'Auth, permissions et audit sont intégrés',
        icon: ICONS.shield,
        body: 'Passkeys, MFA et OIDC sont livrés avec la plateforme. Les permissions sont une grammaire fermée appliquée au niveau de l\u2019entity layer — API et UI pareil. L\u2019audit trail est insert-only by construction : aucun code path dans l\u2019entity layer ne peut réécrire l\u2019histoire, et la base de données elle-même impose la rétention.',
      },
      {
        title: 'Open source, MIT, rien par siège',
        icon: ICONS.code,
        body: 'Licence MIT et public. Utilise-le, forke-le, livre un produit commercial avec — aucun fee par siège, aucun fee par requête, aucun «contacte les ventes pour les prix enterprise». Chaque affirmation de cette page pointe vers du source que tu peux lire, avec l\u2019evidence de compliance liée au fichier et à la ligne.',
      },
      {
        title: 'Déploie partout où Docker tourne',
        icon: ICONS.deploy,
        body: 'Les services sont livrés en images conteneur ; le stack de développement lui-même tourne dans Docker Compose. Mêmes images, même comportement, ton infrastructure — aucun adaptateur spécifique au vendor, aucun lock-in. Déménage quand tu veux, reste où tu veux.',
      },
    ],
    wired: {
      title: 'Comment c\u2019est branché — le mécanisme, pas le marketing',
      agentChain: {
        title: 'Comment ton agent est branché',
        steps: [
          { title: 'Connecter', body: 'L\u2019agent pointe vers l\u2019endpoint MCP — une surface HTTP simple. Aucun SDK requis, aucun reverse-engineering de l\u2019admin UI.' },
          { title: 'S\u2019authentifier', body: 'OAuth 2.1 client credentials : l\u2019agent est son propre client avec sa propre identité — jamais un login humain partagé, jamais une API key en mode dieu.' },
          { title: 'Découvrir', body: 'Les tools se décrivent eux-mêmes : liste les entités disponibles par module, requête avec filtres, tri et agrégats, opérations bulk, inspecte le service registry. Le vocabulaire est la surface d\u2019opérations réelle de la plateforme — pas une API parallèle de vitrine.' },
          { title: 'Opérer dans les permissions', body: 'Chaque appel passe le même permission check de grammaire fermée qu\u2019une requête utilisateur. Le rôle de l\u2019agent décide de ce qui existe pour lui — tout le reste n\u2019est simplement pas là.' },
          { title: 'Laisser une trace', body: 'Les mutations écrivent à travers le même entity layer que l\u2019UI : même validation, même audit insert-only — attribué à l\u2019identité propre de l\u2019agent, pas à l\u2019humain qui a prêté les credentials.' },
        ],
      },
      eventChain: {
        title: 'Comment les événements circulent',
        steps: [
          { title: 'Écrire', body: 'Toute écriture d\u2019entité dans la DAL — create, update, delete, restore, purge, duplicate et leurs formes bulk.' },
          { title: 'Émettre', body: 'Le write path lui-même publie une envelope schema-versionnée vers JetStream — branché une fois au boot, zéro code par entité, impossible à oublier.' },
          { title: 'Matcher', body: 'Les réactions sont de la donnée, pas du code consommateur : une trigger row déclare quel event subject l\u2019intéresse. Ajouter une réaction, c\u2019est insérer une row, pas déployer un service.' },
          { title: 'Mapper', body: 'Une payload map déclarative remodèle l\u2019événement en l\u2019input du callable cible — constantes, paths, valeurs injectées, fallbacks. Aucun glue code.' },
          { title: 'Dispatcher', body: 'Les triggers event-only tirent immédiatement au match ; les planifiés se combinent avec des specs de calendrier. Il n\u2019y a aucun code listener dans les consommateurs — la plateforme est le bus.' },
        ],
      },
      detailsTitle: 'Les détails qui se cumulent',
      details: [
        { title: 'Clés uuidv7', body: 'Primary keys générées dans Postgres par <code class="rounded bg-slate-800 px-1 text-sky-300">uuidv7()</code> — ordonnées dans le temps by construction, donc les index restent compacts et les inserts séquentiels.' },
        { title: 'Delta d\u2019audit au niveau champ', body: 'Chaque row d\u2019audit porte le diff ancien/nouveau par champ en jsonb. Pas «quelque chose a changé» — exactement quoi, de quoi, vers quoi, par qui, quand.' },
        { title: 'Attribution figée', body: 'Le nom d\u2019affichage de l\u2019auteur est figé au moment de l\u2019écriture. Si la personne est ensuite effacée pour privacy, l\u2019attribution opérationnelle survit — evidence et privacy, by design.' },
        { title: 'Dates à l\u2019épreuve des fuseaux horaires', body: 'Les dates calendaires sont des branded strings de bout en bout. Une date de contrat est un jour calendaire, pas un instant — elle ne peut pas se décaler silencieusement parce qu\u2019un serveur est dans le mauvais fuseau.' },
        { title: 'Rétention imposée par la base', body: 'L\u2019historique d\u2019audit vit dans des partitions mensuelles que la base de données maintient elle-même — la rétention est une propriété structurelle, pas un cron job dont on espère qu\u2019il tourne.' },
        { title: 'Traces de bout en bout', body: 'Spans OpenTelemetry à travers HTTP, NATS et le data layer — un trace id suit une requête à travers chaque service qu\u2019elle touche.' },
      ],
    },
    dayInLife: {
      title: 'Une journée dans la vie',
      steps: [
        { time: '09:00', title: 'Écrire l\u2019entité', body: 'Un fichier : colonnes, contraintes, behaviors dans la signature. Terminé.' },
        { time: '09:15', title: 'Redémarrer', body: 'CRUD API, spec OpenAPI et admin UI existent déjà. Tu ne les as jamais écrites.' },
        { time: '10:00', title: 'Écrire la logique que toi seul peux écrire', body: 'La validation custom, l\u2019action métier, le migration patch — signé et appliqué.' },
        { time: '11:30', title: 'Tester contre un vrai Postgres', body: 'Les tests du data layer tournent sur une base vivante, pas des mocks. Push avant le déjeuner.' },
      ],
    },
    comparison: {
      title: 'Avant vs. avec Primebrick',
      beforeLabel: 'Avant (DIY)',
      withPrimebrickLabel: 'Avec Primebrick',
      rows: [
        { before: 'Écrire endpoints CRUD, admin UI et OpenAPI à la main', withPrimebrick: 'Ils dérivent au runtime d\u2019une classe d\u2019entité' },
        { before: 'Brancher l\u2019invalidation de cache à la main et espérer qu\u2019elle soit correcte', withPrimebrick: '@Cached(300_000) — invalidation gérée par le framework' },
        { before: 'Donner à ton agent AI un manuel REST et des credentials partagés', withPrimebrick: 'Tools MCP sur OAuth 2.1 — identité propre, role-scoped, audité' },
        { before: 'Construire un event bus, puis brancher des listeners dans chaque service', withPrimebrick: 'Les écritures émettent by construction — les réactions sont des rows, pas du code' },
      ],
    },
    capabilities: [
      '@Entity / @Column / @Key',
      'Auditable / Deletable mixins',
      '@Cached(300_000)',
      'makeServiceRoutes',
      'OpenAPI auto-gen',
      'Serveur MCP · OAuth 2.1',
      'Événements d\u2019entité · JetStream',
      'Passkeys / MFA',
      'Permissions de grammaire fermée',
      'pgvector',
      'Licence MIT',
      'Docker',
    ],
    faqTitle: 'FAQ Developer',
    faq: [
      {
        q: 'Il n\u2019y a vraiment aucune génération de code ?',
        a: 'Vraiment aucune — et c\u2019est le point. Le code généré est un instantané qui drift du schéma dès que tu l\u2019édites. Le comportement dérivé ne peut pas drifter, parce qu\u2019il est calculé des métadonnées vivantes à chaque boot. Le fichier que tu écris est l\u2019unique copie de la vérité.',
      },
      {
        q: 'Comment fonctionne l\u2019assistant dans le produit ?',
        a: 'Il répond avec des citations de ta propre documentation — similarity search sur le corpus de docs dans pgvector — et agit à travers les mêmes tools MCP qu\u2019un agent externe utiliserait, chaque mutation derrière un dialogue de confirmation explicite. Une seule surface d\u2019intégration, dedans comme dehors.',
      },
      {
        q: 'Puis-je utiliser mon propre identity provider ?',
        a: 'Oui. L\u2019authentification est OIDC standard avec issuer configurable, et passkeys/MFA sont intégrés. Les permissions sont évaluées par la plateforme peu importe d\u2019où viennent les rôles.',
      },
      {
        q: 'Quelles bases de données sont supportées ?',
        a: 'PostgreSQL est la cible primaire, avec pgvector pour les workloads AI. Le data layer est abstrait — mais Postgres est ce qui te donne le feature set complet, y compris JSONB et la recherche full-text.',
      },
      {
        q: 'Puis-je lire ou forker le framework ?',
        a: 'Oui — licence MIT et public. Chaque comportement décrit ici est implémenté dans des repositories que tu peux lire, et le scanner de compliance lie son evidence au fichier et à la ligne.',
      },
    ],
    bottomCta: {
      title: 'Prêt à créer tes 3 premières pages en quelques heures ?',
      body: 'Lis les docs ou contacte-nous — on parcourt ta première entité avec toi.',
    },
  },
};
