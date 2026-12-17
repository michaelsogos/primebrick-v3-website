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
};
