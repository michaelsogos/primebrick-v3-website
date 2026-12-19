/**
 * Security sections deep content — the security sector page full stamp
 * (user 2026-12-19: "perfetta, avanti il prossimo"). Each of the nine
 * sections carries its demand→mechanism entries in the ratified privacy
 * register: what the framework demands → how the platform answers. Same
 * editorial thesis as privacy: the mechanisms repeat across sections
 * because one construction serves them all — and across pages, because
 * the physics of data does not care which law is asking. Truth discipline
 * per the plan coverage rows: real mechanisms in present tense, honest
 * scope notes where a framework certifies organizations or attests
 * reports rather than products. All six languages, definitive.
 */
import type { LangCode } from '../translations';
import type { MechanismEntry } from './copy-privacy-sections';

export type SecuritySectionKey =
  | 'iso-27001'
  | 'iso-27002'
  | 'iso-27017'
  | 'soc-2'
  | 'nist-csf'
  | 'cisa-ztmm'
  | 'nis2'
  | 'owasp'
  | 'cra';

export interface SecuritySectionContent {
  entries: MechanismEntry[];
  scopeNote?: string;
}

export interface SecuritySectionsCopy {
  whatLabel: string;
  howLabel: string;
  sections: Record<SecuritySectionKey, SecuritySectionContent>;
}

const en: SecuritySectionsCopy = {
  whatLabel: 'What the framework demands',
  howLabel: 'How the platform answers',
  sections: {
    'iso-27001': {
      entries: [
        {
          ref: 'Annex A · access control',
          title: 'Access control that executes, not a policy PDF',
          demand:
            'An information security management system must enforce least privilege — every actor reaching only what their role requires — and produce the records that prove it is happening.',
          answer:
            'Every API call in PrimeBrick passes the grant gate: permissions are per-entity and per-action, and field security is not bypassed by admin roles. Access control is a check that executes on every request — the policy is the code path, not a document.',
        },
        {
          ref: 'Clause 9 · performance evaluation',
          title: 'Evidence of operation, produced by operating',
          demand:
            'The standard wants records demonstrating what the controls did, when, for whom. When the auditor arrives, they sample those records — and the sampling must find them there.',
          answer:
            'The audit stream is write-once and carries frozen attribution: actor, action, timestamp sealed when the event happens. The evidence exists because the system produced it while working — nobody had to remember to collect it.',
        },
      ],
      scopeNote:
        'ISO/IEC 27001 certifies organizations, not products. No software can be “ISO 27001 certified” — the certificate belongs to the organization running its management system. What a platform can do is make the evidence that system needs exist by construction. That is the part we build.',
    },
    'iso-27002': {
      entries: [
        {
          ref: 'Control 8.24',
          title: 'Cryptography with real key management',
          demand:
            'Control 8.24 asks for cryptography used properly: strong algorithms, keys managed through their lifecycle, data protected at rest — not encryption as a marketing word.',
          answer:
            'PrimeBrick encrypts field by field inside the database itself: sensitive columns carry ciphertext envelopes, keys live in the vault, rotation is a platform operation. Whoever reads the database without the vault reads noise — including a stolen backup.',
        },
        {
          ref: 'Control 5.17',
          title: 'Authentication that cannot be replayed',
          demand:
            'Control 5.17 governs authentication information: a password must never be the only thing standing between an attacker and the data.',
          answer:
            'Passkeys and WebAuthn are first-class — phishing-resistant by construction. MFA step-up challenges the moment a sensitive operation happens, not just at login. A leaked password is a fact, not a breach.',
        },
      ],
    },
    'iso-27017': {
      entries: [
        {
          ref: 'Cloud shared responsibility',
          title: 'The boundary is yours to draw',
          demand:
            'Cloud security splits responsibility between provider and customer. You must know where your data physically runs and who can reach it — the model is only as strong as your side of it.',
          answer:
            'PrimeBrick runs on infrastructure you chose: your cloud account, your VPS, your server room. The platform never phones your data home — there is no vendor cloud copy to secure, because there is no vendor cloud holding your data.',
        },
        {
          ref: 'Cloud data deletion',
          title: 'Deletion that reaches the copies',
          demand:
            'Cloud guidance insists on control over data location and secure deletion across replicas and backups — where copies multiply, deletion gets weak.',
          answer:
            'Location is your choice by construction, and erasure is cryptographic: destroy the field key and every copy — production, replica, backup — becomes noise in the same instant. No scrubbing operations across infrastructure you do not control.',
        },
      ],
    },
    'soc-2': {
      entries: [
        {
          ref: 'TSC · CC7 monitoring',
          title: 'Evidence sampled over time, not a snapshot',
          demand:
            'A Type II audit samples evidence of controls operating across months. The question is never “do you have this control” — it is “show me it working, continuously”.',
          answer:
            'The audit stream never stops writing: every access, every change, every export — sealed when it happens. Sampling any window produces the same density of evidence, because producing evidence is what the system does while it works.',
        },
        {
          ref: 'TSC · confidentiality',
          title: 'Confidentiality enforced below the application',
          demand:
            'Confidentiality criteria ask that designated information is protected across its lifecycle — in use, at rest, in transit, in disposal.',
          answer:
            'Protection sits below the application: encrypted fields stay ciphertext at rest, grants filter what leaves the wire, disposal is cryptographic. Confidentiality is not a setting someone configures — it is the default physics of the data layer.',
        },
      ],
      scopeNote:
        'SOC 2 is an attestation: an auditor reports on an organization’s controls over a period. No product is “SOC 2 compliant” — the report belongs to the audited organization. What a platform can do is make the evidence continuous. That is the part we build.',
    },
    'nist-csf': {
      entries: [
        {
          ref: 'IDENTIFY + PROTECT',
          title: 'The inventory is the schema itself',
          demand:
            'IDENTIFY asks what you have — assets, data, risks. PROTECT asks for safeguards in place: access control, encryption, data security throughout the lifecycle.',
          answer:
            'In PrimeBrick every entity is declared in schema — the asset inventory is a fact of the codebase, not a spreadsheet someone maintains. Protection is built into the same declaration: encrypted fields, per-action grants, validated boundaries.',
        },
        {
          ref: 'DETECT + RESPOND + RECOVER',
          title: 'What happened is a query, not an investigation',
          demand:
            'DETECT asks for anomalies found in time. RESPOND asks for containment with facts. RECOVER asks for restoration with integrity intact.',
          answer:
            'Every event is already in the write-once stream with frozen attribution — “what happened” is a query answered in minutes, not a forensic reconstruction. Backups are encrypted at rest; recovery never trades integrity for speed.',
        },
      ],
    },
    'cisa-ztmm': {
      entries: [
        {
          ref: 'Identity pillar',
          title: 'Verify explicitly — humans and services alike',
          demand:
            'Zero trust starts from identity: no implicit trust by network position, every actor strongly authenticated — phishing-resistant where possible.',
          answer:
            'Humans authenticate with passkeys and MFA step-up. Services authenticate with signed identity envelopes: when one PrimeBrick service calls another — even on the same host — the call carries cryptographic identity or it does not execute.',
        },
        {
          ref: 'Assume breach',
          title: 'No standing trust inside the perimeter',
          demand:
            'Assume breach means designing as if the attacker were already inside: least privilege per operation, verification per request, no ambient authority anywhere.',
          answer:
            'There is no logged-in-and-trusted state in the architecture: every API checks the grant for that action on that entity, every time. Compromising one path buys no access to the next — each is gated on its own.',
        },
      ],
      scopeNote:
        'The Zero Trust Maturity Model is a roadmap, not a certificate — nobody certifies a maturity level for you. We claim the mechanisms, not a score.',
    },
    nis2: {
      entries: [
        {
          ref: 'Article 21',
          title: 'Risk-management measures, built not documented',
          demand:
            'Article 21 lists the measures: incident handling, supply-chain security, cryptography, access control, multi-factor authentication. Essential and important entities must implement them — and demonstrate the implementation.',
          answer:
            'The list reads like the platform’s architecture index: field-level cryptography in the database, per-action access control, MFA and passkeys, the write-once audit stream. The measures are not a policy binder — they are the construction.',
        },
        {
          ref: 'Article 23',
          title: 'The 24h/72h clock needs facts that already exist',
          demand:
            'Article 23 sets the clock: early warning within 24 hours, incident notification within 72 — with facts, under pressure, while the incident is still being managed.',
          answer:
            'The facts exist before the incident: the audit stream carries every event with actor and timestamp sealed at write time. Reconstructing the timeline is a query, not an emergency — the report writes itself from records nobody had to remember to keep.',
        },
      ],
    },
    owasp: {
      entries: [
        {
          ref: 'A03 · injection',
          title: 'Injection dies at construction',
          demand:
            'Injection — SQL, command, ORM — is untrusted input becoming executable. It has been in the Top 10 for twenty years because most stacks make it the developer’s problem, every single query.',
          answer:
            'In PrimeBrick the data layer parameterizes by construction: input arrives as data and stays data — there is no string-concatenated query path for a developer to misuse. The vulnerability class is dead below the API, not patched above it.',
        },
        {
          ref: 'A07 · authentication',
          title: 'Brute force hits a wall that thickens',
          demand:
            'Identification and authentication failures: credential stuffing, brute force, weak session protection — the automated attacks that never sleep.',
          answer:
            'Authentication is hardened where it lives: progressive rate limiting and lockout on repeated failures, passkeys that leave nothing to stuff, MFA step-up on sensitive operations. The door does not just resist — it gets heavier the harder it is pushed.',
        },
      ],
    },
    cra: {
      entries: [
        {
          ref: 'Annex I · secure by default',
          title: 'The default install is the hardened one',
          demand:
            'The Cyber Resilience Act requires products with digital elements to ship secure by default — no known exploitable vulnerabilities, protection active out of the box, not after a hardening project.',
          answer:
            'A fresh PrimeBrick install already encrypts sensitive fields, gates every API behind grants, ships with no telemetry and no vendor cloud holding your data. Hardening is not a second phase — it is the state the product is born in.',
        },
        {
          ref: 'Annex I · vulnerability handling',
          title: 'Inspectable code, pinned supply chain',
          demand:
            'Manufacturers must handle vulnerability reports, know their components, and deliver security updates — accountability for what is inside the product.',
          answer:
            'PrimeBrick is open source: the full codebase is inspectable, not trusted blind. Dependencies are pinned to exact versions, and the update machinery delivers new releases through the module system — what runs is what was reviewed, verifiable end to end.',
        },
      ],
      scopeNote:
        'The CRA’s manufacturer obligations depend on how software is commercially distributed — open-source nuances included. What we control is the construction: secure by default, inspectable, updatable. The legal qualification of a distribution is a question for counsel, not for a landing page.',
    },
  },
};

const it: SecuritySectionsCopy = {
  whatLabel: 'Cosa chiede il framework',
  howLabel: 'Come risponde la piattaforma',
  sections: {
    'iso-27001': {
      entries: [
        {
          ref: 'Allegato A · controllo accessi',
          title: 'Controllo accessi che si esegue, non un PDF di policy',
          demand:
            'Un sistema di gestione della sicurezza deve imporre il privilegio minimo — ogni attore raggiunge solo ciò che il suo ruolo richiede — e produrre le registrazioni che lo provano.',
          answer:
            'Ogni chiamata API in PrimeBrick passa il cancello dei grant: i permessi sono per entità e per azione, e la field security non viene scavalcata dai ruoli admin. Il controllo accessi è un check che si esegue a ogni richiesta — la policy è il cammino del codice, non un documento.',
        },
        {
          ref: 'Clausola 9 · valutazione',
          title: 'Evidenza di funzionamento, prodotta funzionando',
          demand:
            'Lo standard chiede registrazioni di cosa i controlli hanno fatto, quando, per chi. Quando arriva l’auditor, campiona quelle registrazioni — e il campionamento deve trovarle lì.',
          answer:
            'La scia di audit è write-once e porta attribuzione congelata: attore, azione, timestamp sigillati quando l’evento accade. L’evidenza esiste perché il sistema la produce lavorando — nessuno ha dovuto ricordarsi di raccoglierla.',
        },
      ],
      scopeNote:
        'ISO/IEC 27001 certifica le organizzazioni, non i prodotti. Nessun software può essere “certificato ISO 27001” — il certificato appartiene all’organizzazione che fa girare il suo sistema di gestione. Quello che una piattaforma può fare è far esistere per costruzione l’evidenza di cui quel sistema ha bisogno. È la parte che costruiamo noi.',
    },
    'iso-27002': {
      entries: [
        {
          ref: 'Controllo 8.24',
          title: 'Crittografia con vera gestione delle chiavi',
          demand:
            'Il controllo 8.24 chiede crittografia usata correttamente: algoritmi forti, chiavi gestite lungo il loro ciclo di vita, dati protetti a riposo — non cifratura come parola di marketing.',
          answer:
            'PrimeBrick cifra campo per campo dentro il database stesso: le colonne sensibili portano buste di ciphertext, le chiavi vivono nel vault, la rotazione è un’operazione della piattaforma. Chi legge il database senza il vault legge rumore — compreso un backup rubato.',
        },
        {
          ref: 'Controllo 5.17',
          title: 'Autenticazione che non si può replicare',
          demand:
            'Il controllo 5.17 governa le informazioni di autenticazione: una password non deve mai essere l’unica cosa tra un attaccante e i dati.',
          answer:
            'Passkey e WebAuthn sono di serie — resistenti al phishing per costruzione. Lo step-up MFA sfida nel momento in cui avviene l’operazione sensibile, non solo al login. Una password trafugata è un fatto, non una violazione.',
        },
      ],
    },
    'iso-27017': {
      entries: [
        {
          ref: 'Responsabilità condivisa cloud',
          title: 'Il confine lo disegni tu',
          demand:
            'La sicurezza cloud divide le responsabilità tra provider e cliente. Devi sapere dove girano fisicamente i tuoi dati e chi può raggiungerli — il modello è forte quanto il tuo lato del confine.',
          answer:
            'PrimeBrick gira su infrastruttura che hai scelto tu: il tuo account cloud, il tuo VPS, la tua server room. La piattaforma non spedisce mai i tuoi dati a casa sua — non c’è nessuna copia cloud del fornitore da proteggere, perché non c’è nessun cloud del fornitore che li ospita.',
        },
        {
          ref: 'Cancellazione nel cloud',
          title: 'La cancellazione che raggiunge le copie',
          demand:
            'La guida cloud insiste sul controllo della posizione dei dati e sulla cancellazione sicura attraverso repliche e backup — dove le copie si moltiplicano, la cancellazione si indebolisce.',
          answer:
            'La posizione è una tua scelta per costruzione, e la cancellazione è crittografica: distruggi la chiave del campo e ogni copia — produzione, replica, backup — diventa rumore nello stesso istante. Niente operazioni di ripulitura su un’infrastruttura che non controlli.',
        },
      ],
    },
    'soc-2': {
      entries: [
        {
          ref: 'TSC · CC7 monitoraggio',
          title: 'Evidenza campionata nel tempo, non un’istantanea',
          demand:
            'Un audit Type II campiona l’evidenza dei controlli in funzione per mesi. La domanda non è mai “hai questo controllo” — è “fammi vedere che funziona, in continuo”.',
          answer:
            'La scia di audit non smette mai di scrivere: ogni accesso, ogni modifica, ogni export — sigillati quando accadono. Campionando qualunque finestra si trova la stessa densità di evidenza, perché produrre evidenza è ciò che il sistema fa mentre lavora.',
        },
        {
          ref: 'TSC · riservatezza',
          title: 'Riservatezza imposta sotto l’applicazione',
          demand:
            'I criteri di riservatezza chiedono che le informazioni designate siano protette lungo tutto il ciclo di vita — in uso, a riposo, in transito, nella dismissione.',
          answer:
            'La protezione sta sotto l’applicazione: i campi cifrati restano ciphertext a riposo, i grant filtrano ciò che esce sul filo, la dismissione è crittografica. La riservatezza non è un’impostazione che qualcuno configura — è la fisica di default dello strato dati.',
        },
      ],
      scopeNote:
        'SOC 2 è un’attestazione: un auditor riporta sui controlli di un’organizzazione lungo un periodo. Nessun prodotto è “conforme SOC 2” — il report appartiene all’organizzazione auditata. Quello che una piattaforma può fare è rendere l’evidenza continua. È la parte che costruiamo noi.',
    },
    'nist-csf': {
      entries: [
        {
          ref: 'IDENTIFY + PROTECT',
          title: 'L’inventario è lo schema stesso',
          demand:
            'IDENTIFY chiede cosa hai — asset, dati, rischi. PROTECT chiede salvaguardie in posizione: controllo accessi, cifratura, sicurezza dei dati lungo il ciclo di vita.',
          answer:
            'In PrimeBrick ogni entità è dichiarata in schema — l’inventario degli asset è un fatto del codice, non un foglio di calcolo che qualcuno mantiene. La protezione è costruita nella stessa dichiarazione: campi cifrati, grant per azione, confini validati.',
        },
        {
          ref: 'DETECT + RESPOND + RECOVER',
          title: 'Cosa è successo è una query, non un’indagine',
          demand:
            'DETECT chiede anomalie trovate in tempo. RESPOND chiede contenimento coi fatti. RECOVER chiede ripristino con integrità intatta.',
          answer:
            'Ogni evento è già nella scia write-once con attribuzione congelata — “cosa è successo” è una query che risponde in minuti, non una ricostruzione forense. I backup sono cifrati a riposo; il ripristino non baratta mai integrità per velocità.',
        },
      ],
    },
    'cisa-ztmm': {
      entries: [
        {
          ref: 'Pilastro identità',
          title: 'Verifica esplicita — umani e servizi allo stesso modo',
          demand:
            'Lo zero trust parte dall’identità: niente fiducia implicita per posizione di rete, ogni attore autenticato forte — resistente al phishing dove possibile.',
          answer:
            'Gli umani si autenticano con passkey e step-up MFA. I servizi si autenticano con buste d’identità firmate: quando un servizio PrimeBrick ne chiama un altro — anche sullo stesso host — la chiamata porta identità crittografica o non si esegue.',
        },
        {
          ref: 'Assume breach',
          title: 'Nessuna fiducia permanente dentro il perimetro',
          demand:
            'Assume breach significa progettare come se l’attaccante fosse già dentro: privilegio minimo per operazione, verifica per richiesta, nessuna autorità ambientale da nessuna parte.',
          answer:
            'Non esiste uno stato loggato-e-fidato nell’architettura: ogni API controlla il grant per quell’azione su quell’entità, ogni volta. Compromettere un cammino non compra accesso al successivo — ognuno è serrato per conto suo.',
        },
      ],
      scopeNote:
        'Il Zero Trust Maturity Model è una roadmap, non un certificato — nessuno certifica un livello di maturità per te. Noi rivendichiamo i meccanismi, non un punteggio.',
    },
    nis2: {
      entries: [
        {
          ref: 'Articolo 21',
          title: 'Misure di gestione del rischio, costruite non documentate',
          demand:
            'L’articolo 21 elenca le misure: gestione degli incidenti, sicurezza della catena di fornitura, crittografia, controllo accessi, autenticazione a più fattori. I soggetti essenziali e importanti devono implementarle — e dimostrare l’implementazione.',
          answer:
            'La lista si legge come l’indice dell’architettura della piattaforma: crittografia campo per campo nel database, controllo accessi per azione, MFA e passkey, la scia di audit write-once. Le misure non sono un raccoglitore di policy — sono la costruzione.',
        },
        {
          ref: 'Articolo 23',
          title: 'L’orologio 24h/72h ha bisogno di fatti che esistono già',
          demand:
            'L’articolo 23 avvia l’orologio: preallarme entro 24 ore, notifica dell’incidente entro 72 — coi fatti, sotto pressione, mentre l’incidente è ancora in gestione.',
          answer:
            'I fatti esistono prima dell’incidente: la scia di audit porta ogni evento con attore e timestamp sigillati al momento della scrittura. Ricostruire la linea temporale è una query, non un’emergenza — il report si scrive da solo da registrazioni che nessuno ha dovuto ricordarsi di tenere.',
        },
      ],
    },
    owasp: {
      entries: [
        {
          ref: 'A03 · injection',
          title: 'L’iniezione muore alla costruzione',
          demand:
            'L’iniezione — SQL, command, ORM — è input non fidato che diventa eseguibile. È nella Top 10 da vent’anni perché la maggior parte degli stack la rende un problema dello sviluppatore, a ogni singola query.',
          answer:
            'In PrimeBrick lo strato dati parametrizza per costruzione: l’input arriva come dato e resta dato — non esiste un cammino di query concatenate a stringa che uno sviluppatore possa usare male. La classe di vulnerabilità è morta sotto l’API, non patchata sopra.',
        },
        {
          ref: 'A07 · autenticazione',
          title: 'Il brute force incontra un muro che si ispessisce',
          demand:
            'Fallimenti di identificazione e autenticazione: credential stuffing, brute force, protezione debole delle sessioni — gli attacchi automatici che non dormono mai.',
          answer:
            'L’autenticazione è indurita dove vive: rate limiting progressivo e lockout sui fallimenti ripetuti, passkey che non lasciano niente da imbottire, step-up MFA sulle operazioni sensibili. La porta non si limita a resistere — diventa più pesante quanto più la spingi.',
        },
      ],
    },
    cra: {
      entries: [
        {
          ref: 'Allegato I · sicuro di default',
          title: 'L’installazione di default è quella indurita',
          demand:
            'Il Cyber Resilience Act richiede che i prodotti con elementi digitali escano sicuri di default — niente vulnerabilità sfruttabili note, protezione attiva fuori dalla scatola, non dopo un progetto di hardening.',
          answer:
            'Un’installazione fresca di PrimeBrick già cifra i campi sensibili, serra ogni API dietro i grant, esce senza telemetria e senza un cloud del fornitore che ospita i tuoi dati. L’hardening non è una seconda fase — è lo stato in cui il prodotto nasce.',
        },
        {
          ref: 'Allegato I · gestione vulnerabilità',
          title: 'Codice ispezionabile, catena di fornitura bloccata',
          demand:
            'I fabbricanti devono gestire i report di vulnerabilità, conoscere i propri componenti e consegnare aggiornamenti di sicurezza — responsabilità per ciò che sta dentro il prodotto.',
          answer:
            'PrimeBrick è open source: il codice intero è ispezionabile, non fidato alla cieca. Le dipendenze sono bloccate a versioni esatte e la macchina degli aggiornamenti consegna le nuove release attraverso il sistema a moduli — ciò che gira è ciò che è stato revisionato, verificabile end to end.',
        },
      ],
      scopeNote:
        'Gli obblighi del fabbricante secondo il CRA dipendono da come il software viene distribuito commercialmente — sfumature open source incluse. Quello che controlliamo è la costruzione: sicura di default, ispezionabile, aggiornabile. La qualificazione legale di una distribuzione è una domanda per un legale, non per una landing page.',
    },
  },
};

const de: SecuritySectionsCopy = {
  whatLabel: 'Was das Framework verlangt',
  howLabel: 'Wie die Plattform antwortet',
  sections: {
    'iso-27001': {
      entries: [
        {
          ref: 'Anhang A · Zugriffskontrolle',
          title: 'Zugriffskontrolle, die ausgeführt wird — kein Policy-PDF',
          demand:
            'Ein Informationssicherheits-Managementsystem muss das Need-to-know-Prinzip durchsetzen — jeder Akteur erreicht nur, was seine Rolle erfordert — und die Aufzeichnungen liefern, die beweisen, dass es geschieht.',
          answer:
            'Jeder API-Aufruf in PrimeBrick passiert das Grant-Gate: Berechtigungen gelten pro Entität und pro Aktion, und die Feldabsicherung wird von Admin-Rollen nicht umgangen. Zugriffskontrolle ist eine Prüfung, die bei jeder Anfrage ausgeführt wird — die Richtlinie ist der Codepfad, kein Dokument.',
        },
        {
          ref: 'Klausel 9 · Bewertung',
          title: 'Betriebsnachweise, im Betrieb erzeugt',
          demand:
            'Der Standard verlangt Aufzeichnungen darüber, was die Kontrollen wann für wen getan haben. Wenn der Auditor kommt, zieht er Stichproben aus diesen Aufzeichnungen — und die Stichprobe muss sie vorfinden.',
          answer:
            'Der Audit-Stream ist write-once und trägt eingefrorene Attribution: Akteur, Aktion, Zeitstempel werden im Moment des Ereignisses versiegelt. Die Nachweise existieren, weil das System sie im Arbeiten erzeugt — niemand musste daran denken, sie zu sammeln.',
        },
      ],
      scopeNote:
        'ISO/IEC 27001 zertifiziert Organisationen, nicht Produkte. Keine Software kann „ISO-27001-zertifiziert“ sein — das Zertifikat gehört der Organisation, die ihr Managementsystem betreibt. Was eine Plattform tun kann: die Nachweise, die dieses System braucht, konstruktionsbedingt existieren lassen. Das ist der Teil, den wir bauen.',
    },
    'iso-27002': {
      entries: [
        {
          ref: 'Kontrolle 8.24',
          title: 'Kryptographie mit echtem Schlüsselmanagement',
          demand:
            'Kontrolle 8.24 verlangt korrekt eingesetzte Kryptographie: starke Algorithmen, über ihren Lebenszyklus verwaltete Schlüssel, ruhend geschützte Daten — nicht Verschlüsselung als Marketingwort.',
          answer:
            'PrimeBrick verschlüsselt Feld für Feld in der Datenbank selbst: sensible Spalten tragen Chiffretext-Umschläge, die Schlüssel leben im Vault, Rotation ist eine Plattformoperation. Wer die Datenbank ohne den Vault liest, liest Rauschen — einschließlich eines gestohlenen Backups.',
        },
        {
          ref: 'Kontrolle 5.17',
          title: 'Authentifizierung, die man nicht wiederverwenden kann',
          demand:
            'Kontrolle 5.17 regelt Authentifizierungsinformationen: Ein Passwort darf nie das Einzige sein, das zwischen einem Angreifer und den Daten steht.',
          answer:
            'Passkeys und WebAuthn sind serienmäßig — konstruktionsbedingt phishing-resistent. MFA-Step-up fordert in dem Moment heraus, in dem die sensible Operation geschieht, nicht nur beim Login. Ein geleaktes Passwort ist eine Tatsache, kein Einbruch.',
        },
      ],
    },
    'iso-27017': {
      entries: [
        {
          ref: 'Geteilte Cloud-Verantwortung',
          title: 'Die Grenze ziehst du',
          demand:
            'Cloud-Sicherheit teilt die Verantwortung zwischen Anbieter und Kunde. Du musst wissen, wo deine Daten physisch laufen und wer sie erreichen kann — das Modell ist nur so stark wie deine Seite der Grenze.',
          answer:
            'PrimeBrick läuft auf Infrastruktur, die du gewählt hast: dein Cloud-Konto, dein VPS, dein Serverraum. Die Plattform funkt deine Daten nie nach Hause — es gibt keine Hersteller-Cloud-Kopie zu sichern, weil es keine Hersteller-Cloud gibt, die sie beherbergt.',
        },
        {
          ref: 'Cloud-Löschung',
          title: 'Löschung, die die Kopien erreicht',
          demand:
            'Die Cloud-Leitlinie besteht auf Kontrolle über den Datenstandort und sicherer Löschung über Repliken und Backups hinweg — wo Kopien sich vervielfachen, wird Löschung schwach.',
          answer:
            'Der Standort ist konstruktionsbedingt deine Wahl, und die Löschung ist kryptographisch: Zerstöre den Feldschlüssel, und jede Kopie — Produktion, Replik, Backup — wird im selben Augenblick zu Rauschen. Keine Säuberungsaktionen über eine Infrastruktur, die du nicht kontrollierst.',
        },
      ],
    },
    'soc-2': {
      entries: [
        {
          ref: 'TSC · CC7 Überwachung',
          title: 'Über Monate beprobte Nachweise, keine Momentaufnahme',
          demand:
            'Ein Type-II-Audit zieht Stichproben von Kontrollen, die monatelang in Betrieb waren. Die Frage ist nie „hast du diese Kontrolle“ — sondern „zeig mir, dass sie kontinuierlich funktioniert“.',
          answer:
            'Der Audit-Stream hört nie auf zu schreiben: jeder Zugriff, jede Änderung, jeder Export — im Moment des Geschehens versiegelt. Jede Stichprobe findet dieselbe Nachweisdichte, weil das Erzeugen von Nachweisen das ist, was das System beim Arbeiten tut.',
        },
        {
          ref: 'TSC · Vertraulichkeit',
          title: 'Vertraulichkeit, unterhalb der Anwendung durchgesetzt',
          demand:
            'Die Vertraulichkeitskriterien verlangen, dass designierte Informationen über ihren gesamten Lebenszyklus geschützt sind — in Nutzung, im Ruhezustand, in der Übertragung, bei der Entsorgung.',
          answer:
            'Der Schutz sitzt unterhalb der Anwendung: verschlüsselte Felder bleiben im Ruhezustand Chiffretext, Grants filtern, was die Leitung verlässt, die Entsorgung ist kryptographisch. Vertraulichkeit ist keine Einstellung, die jemand konfiguriert — sie ist die Default-Physik der Datenschicht.',
        },
      ],
      scopeNote:
        'SOC 2 ist eine Attestierung: Ein Auditor berichtet über die Kontrollen einer Organisation über einen Zeitraum. Kein Produkt ist „SOC-2-konform“ — der Bericht gehört der auditierten Organisation. Was eine Plattform tun kann: die Nachweise kontinuierlich machen. Das ist der Teil, den wir bauen.',
    },
    'nist-csf': {
      entries: [
        {
          ref: 'IDENTIFY + PROTECT',
          title: 'Das Inventar ist das Schema selbst',
          demand:
            'IDENTIFY fragt, was du hast — Assets, Daten, Risiken. PROTECT verlangt vorhandene Schutzmaßnahmen: Zugriffskontrolle, Verschlüsselung, Datensicherheit über den Lebenszyklus.',
          answer:
            'In PrimeBrick ist jede Entität im Schema deklariert — das Asset-Inventar ist eine Tatsache der Codebasis, kein Tabellenblatt, das jemand pflegt. Der Schutz ist in dieselbe Deklaration eingebaut: verschlüsselte Felder, Grants pro Aktion, validierte Grenzen.',
        },
        {
          ref: 'DETECT + RESPOND + RECOVER',
          title: 'Was passiert ist, ist eine Abfrage, keine Untersuchung',
          demand:
            'DETECT verlangt rechtzeitig gefundene Anomalien. RESPOND verlangt Eindämmung mit Fakten. RECOVER verlangt Wiederherstellung mit intakter Integrität.',
          answer:
            'Jedes Ereignis liegt bereits im Write-once-Stream mit eingefrorener Attribution — „was passiert ist“ ist eine Abfrage, die in Minuten antwortet, keine forensische Rekonstruktion. Backups sind im Ruhezustand verschlüsselt; die Wiederherstellung tauscht nie Integrität gegen Geschwindigkeit.',
        },
      ],
    },
    'cisa-ztmm': {
      entries: [
        {
          ref: 'Identitätssäule',
          title: 'Explizit verifizieren — Menschen und Dienste gleichermaßen',
          demand:
            'Zero Trust beginnt bei der Identität: kein implizites Vertrauen durch Netzposition, jeder Akteur stark authentifiziert — wo möglich phishing-resistent.',
          answer:
            'Menschen authentifizieren sich mit Passkeys und MFA-Step-up. Dienste authentifizieren sich mit signierten Identitätsumschlägen: Wenn ein PrimeBrick-Dienst einen anderen aufruft — selbst auf demselben Host — trägt der Aufruf kryptographische Identität, oder er wird nicht ausgeführt.',
        },
        {
          ref: 'Assume Breach',
          title: 'Kein stehendes Vertrauen innerhalb des Perimeters',
          demand:
            'Assume Breach heißt, so zu entwerfen, als wäre der Angreifer bereits drinnen: geringste Privilegien pro Operation, Verifizierung pro Anfrage, nirgends umgebende Autorität.',
          answer:
            'Es gibt keinen eingeloggt-und-vertrauenswürdig-Zustand in der Architektur: Jede API prüft den Grant für jene Aktion auf jener Entität, jedes Mal. Einen Pfad zu kompromittieren kauft keinen Zugang zum nächsten — jeder ist für sich verriegelt.',
        },
      ],
      scopeNote:
        'Das Zero Trust Maturity Model ist eine Roadmap, kein Zertifikat — niemand zertifiziert dir einen Reifegrad. Wir reklamieren die Mechanismen, keine Punktzahl.',
    },
    nis2: {
      entries: [
        {
          ref: 'Artikel 21',
          title: 'Risikomanagement-Maßnahmen, gebaut statt dokumentiert',
          demand:
            'Artikel 21 listet die Maßnahmen: Vorfallbehandlung, Lieferkettensicherheit, Kryptographie, Zugriffskontrolle, Mehrfaktor-Authentifizierung. Wesentliche und wichtige Einrichtungen müssen sie umsetzen — und die Umsetzung nachweisen.',
          answer:
            'Die Liste liest sich wie das Architekturinhaltsverzeichnis der Plattform: Feldverschlüsselung in der Datenbank, Zugriffskontrolle pro Aktion, MFA und Passkeys, der Write-once-Audit-Stream. Die Maßnahmen sind kein Policy-Ordner — sie sind die Konstruktion.',
        },
        {
          ref: 'Artikel 23',
          title: 'Die 24h/72h-Uhr braucht Fakten, die bereits existieren',
          demand:
            'Artikel 23 startet die Uhr: Frühwarnung innerhalb von 24 Stunden, Vorfallmeldung innerhalb von 72 — mit Fakten, unter Druck, während der Vorfall noch bearbeitet wird.',
          answer:
            'Die Fakten existieren vor dem Vorfall: Der Audit-Stream trägt jedes Ereignis mit Akteur und Zeitstempel, versiegelt beim Schreiben. Die Zeitleiste zu rekonstruieren ist eine Abfrage, kein Notfall — der Bericht schreibt sich selbst aus Aufzeichnungen, die niemand zu führen vergessen musste.',
        },
      ],
    },
    owasp: {
      entries: [
        {
          ref: 'A03 · Injection',
          title: 'Injection stirbt bei der Konstruktion',
          demand:
            'Injection — SQL, Command, ORM — ist nicht vertrauenswürdige Eingabe, die ausführbar wird. Sie steht seit zwanzig Jahren in den Top 10, weil die meisten Stacks sie bei jeder einzelnen Abfrage zum Problem des Entwicklers machen.',
          answer:
            'In PrimeBrick parametrisiert die Datenschicht konstruktionsbedingt: Eingabe kommt als Datum an und bleibt Datum — es gibt keinen stringverketteten Abfragepfad, den ein Entwickler falsch benutzen könnte. Die Verwundbarkeitsklasse ist unterhalb der API tot, nicht oberhalb geflickt.',
        },
        {
          ref: 'A07 · Authentifizierung',
          title: 'Brute Force trifft eine Mauer, die dicker wird',
          demand:
            'Identifikations- und Authentifizierungsfehler: Credential Stuffing, Brute Force, schwacher Sitzungsschutz — die automatisierten Angriffe, die nie schlafen.',
          answer:
            'Die Authentifizierung ist dort gehärtet, wo sie lebt: progressives Rate-Limiting und Lockout bei wiederholten Fehlschlägen, Passkeys, die nichts zum Stopfen übrig lassen, MFA-Step-up bei sensiblen Operationen. Die Tür widersteht nicht nur — sie wird schwerer, je härter man drückt.',
        },
      ],
    },
    cra: {
      entries: [
        {
          ref: 'Anhang I · sicher im Auslieferungszustand',
          title: 'Die Standardinstallation ist die gehärtete',
          demand:
            'Der Cyber Resilience Act verlangt, dass Produkte mit digitalen Elementen sicher im Auslieferungszustand ausgeliefert werden — keine bekannten ausnutzbaren Schwachstellen, Schutz aktiv ab Werk, nicht erst nach einem Härtungsprojekt.',
          answer:
            'Eine frische PrimeBrick-Installation verschlüsselt bereits sensible Felder, verriegelt jede API hinter Grants, kommt ohne Telemetrie und ohne eine Hersteller-Cloud, die deine Daten beherbergt. Härtung ist keine zweite Phase — sie ist der Zustand, in dem das Produkt geboren wird.',
        },
        {
          ref: 'Anhang I · Schwachstellenbehandlung',
          title: 'Prüfbarer Code, angepinnte Lieferkette',
          demand:
            'Hersteller müssen Schwachstellenmeldungen behandeln, ihre Komponenten kennen und Sicherheitsupdates liefern — Verantwortung für das, was im Produkt steckt.',
          answer:
            'PrimeBrick ist Open Source: Die gesamte Codebasis ist prüfbar, nicht blind vertraut. Abhängigkeiten sind auf exakte Versionen angepinnt, und die Update-Maschinerie liefert neue Releases über das Modulsystem — was läuft, ist was geprüft wurde, Ende-zu-Ende verifizierbar.',
        },
      ],
      scopeNote:
        'Die Herstellerpflichten des CRA hängen davon ab, wie Software kommerziell verbreitet wird — Open-Source-Nuancen eingeschlossen. Was wir kontrollieren, ist die Konstruktion: sicher im Auslieferungszustand, prüfbar, aktualisierbar. Die rechtliche Qualifizierung einer Distribution ist eine Frage für den Juristen, nicht für eine Landingpage.',
    },
  },
};

const fr: SecuritySectionsCopy = {
  whatLabel: 'Ce que le référentiel exige',
  howLabel: 'Comment la plateforme répond',
  sections: {
    'iso-27001': {
      entries: [
        {
          ref: 'Annexe A · contrôle d’accès',
          title: 'Un contrôle d’accès qui s’exécute, pas un PDF de politique',
          demand:
            'Un système de management de la sécurité doit imposer le moindre privilège — chaque acteur n’atteint que ce que son rôle exige — et produire les enregistrements qui le prouvent.',
          answer:
            'Chaque appel d’API dans PrimeBrick passe la barrière des grants : les permissions sont par entité et par action, et la sécurité des champs n’est pas contournée par les rôles admin. Le contrôle d’accès est une vérification qui s’exécute à chaque requête — la politique est le chemin du code, pas un document.',
        },
        {
          ref: 'Clause 9 · évaluation',
          title: 'Des preuves d’opération, produites en opérant',
          demand:
            'La norme exige des enregistrements de ce que les contrôles ont fait, quand, pour qui. Quand l’auditeur arrive, il échantillonne ces enregistrements — et l’échantillonnage doit les y trouver.',
          answer:
            'La piste d’audit est write-once et porte une attribution figée : acteur, action, horodatage scellés au moment de l’événement. La preuve existe parce que le système la produit en travaillant — personne n’a eu à se souvenir de la collecter.',
        },
      ],
      scopeNote:
        'ISO/IEC 27001 certifie les organisations, pas les produits. Aucun logiciel ne peut être « certifié ISO 27001 » — le certificat appartient à l’organisation qui fait vivre son système de management. Ce qu’une plateforme peut faire : faire exister par construction la preuve dont ce système a besoin. C’est la partie que nous construisons.',
    },
    'iso-27002': {
      entries: [
        {
          ref: 'Contrôle 8.24',
          title: 'Cryptographie avec une vraie gestion des clés',
          demand:
            'Le contrôle 8.24 exige une cryptographie correctement employée : algorithmes forts, clés gérées sur leur cycle de vie, données protégées au repos — pas le chiffrement comme mot de marketing.',
          answer:
            'PrimeBrick chiffre champ par champ dans la base de données elle-même : les colonnes sensibles portent des enveloppes de ciphertext, les clés vivent dans le vault, la rotation est une opération de la plateforme. Qui lit la base sans le vault lit du bruit — y compris une sauvegarde volée.',
        },
        {
          ref: 'Contrôle 5.17',
          title: 'Une authentification qu’on ne peut pas rejouer',
          demand:
            'Le contrôle 5.17 gouverne les informations d’authentification : un mot de passe ne doit jamais être la seule chose entre un attaquant et les données.',
          answer:
            'Les passkeys et WebAuthn sont de série — résistants au phishing par construction. Le step-up MFA défie au moment où l’opération sensible se produit, pas seulement à la connexion. Un mot de passe volé est un fait, pas une brèche.',
        },
      ],
    },
    'iso-27017': {
      entries: [
        {
          ref: 'Responsabilité partagée cloud',
          title: 'C’est toi qui traces la frontière',
          demand:
            'La sécurité cloud partage la responsabilité entre fournisseur et client. Tu dois savoir où tes données tournent physiquement et qui peut les atteindre — le modèle ne vaut que par ton côté de la frontière.',
          answer:
            'PrimeBrick tourne sur l’infrastructure que tu as choisie : ton compte cloud, ton VPS, ta salle serveur. La plateforme ne renvoie jamais tes données chez elle — il n’y a pas de copie cloud du fournisseur à sécuriser, parce qu’il n’y a pas de cloud du fournisseur qui les héberge.',
        },
        {
          ref: 'Suppression dans le cloud',
          title: 'La suppression qui atteint les copies',
          demand:
            'Le guide cloud insiste sur le contrôle de la localisation des données et la suppression sûre à travers répliques et sauvegardes — là où les copies se multiplient, la suppression s’affaiblit.',
          answer:
            'La localisation est ton choix par construction, et l’effacement est cryptographique : détruis la clé du champ et chaque copie — production, réplique, sauvegarde — devient du bruit au même instant. Aucune opération de nettoyage sur une infrastructure que tu ne contrôles pas.',
        },
      ],
    },
    'soc-2': {
      entries: [
        {
          ref: 'TSC · CC7 surveillance',
          title: 'Des preuves échantillonnées dans le temps, pas un instantané',
          demand:
            'Un audit Type II échantillonne les preuves de contrôles en fonctionnement pendant des mois. La question n’est jamais « as-tu ce contrôle » — c’est « montre-moi qu’il fonctionne, en continu ».',
          answer:
            'La piste d’audit ne cesse jamais d’écrire : chaque accès, chaque modification, chaque export — scellés au moment où ils arrivent. Tout échantillon trouve la même densité de preuves, parce que produire la preuve est ce que le système fait en travaillant.',
        },
        {
          ref: 'TSC · confidentialité',
          title: 'Confidentialité imposée sous l’application',
          demand:
            'Les critères de confidentialité exigent que les informations désignées soient protégées sur tout leur cycle de vie — en usage, au repos, en transit, à l’élimination.',
          answer:
            'La protection siège sous l’application : les champs chiffrés restent ciphertext au repos, les grants filtrent ce qui sort sur le fil, l’élimination est cryptographique. La confidentialité n’est pas un réglage que quelqu’un configure — c’est la physique par défaut de la couche de données.',
        },
      ],
      scopeNote:
        'SOC 2 est une attestation : un auditeur rapporte sur les contrôles d’une organisation sur une période. Aucun produit n’est « conforme SOC 2 » — le rapport appartient à l’organisation auditée. Ce qu’une plateforme peut faire : rendre la preuve continue. C’est la partie que nous construisons.',
    },
    'nist-csf': {
      entries: [
        {
          ref: 'IDENTIFY + PROTECT',
          title: 'L’inventaire est le schéma lui-même',
          demand:
            'IDENTIFY demande ce que tu as — actifs, données, risques. PROTECT demande des sauvegardes en place : contrôle d’accès, chiffrement, sécurité des données sur le cycle de vie.',
          answer:
            'Dans PrimeBrick chaque entité est déclarée dans le schéma — l’inventaire des actifs est un fait du code, pas un tableur que quelqu’un maintient. La protection est construite dans la même déclaration : champs chiffrés, grants par action, frontières validées.',
        },
        {
          ref: 'DETECT + RESPOND + RECOVER',
          title: 'Ce qui s’est passé est une requête, pas une enquête',
          demand:
            'DETECT demande des anomalies trouvées à temps. RESPOND demande un confinement avec des faits. RECOVER demande une restauration avec l’intégrité intacte.',
          answer:
            'Chaque événement est déjà dans la piste write-once avec attribution figée — « ce qui s’est passé » est une requête qui répond en minutes, pas une reconstruction forensique. Les sauvegardes sont chiffrées au repos ; la restauration ne troque jamais l’intégrité contre la vitesse.',
        },
      ],
    },
    'cisa-ztmm': {
      entries: [
        {
          ref: 'Pilier identité',
          title: 'Vérifier explicitement — humains et services pareil',
          demand:
            'Le zero trust part de l’identité : aucune confiance implicite par position réseau, chaque acteur authentifié fort — résistant au phishing quand c’est possible.',
          answer:
            'Les humains s’authentifient avec passkeys et step-up MFA. Les services s’authentifient avec des enveloppes d’identité signées : quand un service PrimeBrick en appelle un autre — même sur le même hôte — l’appel porte une identité cryptographique ou il ne s’exécute pas.',
        },
        {
          ref: 'Assume breach',
          title: 'Aucune confiance permanente dans le périmètre',
          demand:
            'Assume breach signifie concevoir comme si l’attaquant était déjà dedans : moindre privilège par opération, vérification par requête, aucune autorité ambiante nulle part.',
          answer:
            'Il n’existe pas d’état connecté-et-fiable dans l’architecture : chaque API vérifie le grant pour cette action sur cette entité, à chaque fois. Compromettre un chemin n’achète aucun accès au suivant — chacun est verrouillé pour son compte.',
        },
      ],
      scopeNote:
        'Le Zero Trust Maturity Model est une feuille de route, pas un certificat — personne ne te certifie un niveau de maturité. Nous revendiquons les mécanismes, pas un score.',
    },
    nis2: {
      entries: [
        {
          ref: 'Article 21',
          title: 'Mesures de gestion du risque, construites pas documentées',
          demand:
            'L’article 21 liste les mesures : gestion des incidents, sécurité de la chaîne d’approvisionnement, cryptographie, contrôle d’accès, authentification multifacteur. Les entités essentielles et importantes doivent les mettre en œuvre — et démontrer la mise en œuvre.',
          answer:
            'La liste se lit comme la table des matières de l’architecture de la plateforme : cryptographie champ par champ dans la base, contrôle d’accès par action, MFA et passkeys, la piste d’audit write-once. Les mesures ne sont pas un classeur de politiques — elles sont la construction.',
        },
        {
          ref: 'Article 23',
          title: 'L’horloge 24h/72h a besoin de faits qui existent déjà',
          demand:
            'L’article 23 lance l’horloge : alerte précoce sous 24 heures, notification d’incident sous 72 — avec des faits, sous pression, pendant que l’incident est encore géré.',
          answer:
            'Les faits existent avant l’incident : la piste d’audit porte chaque événement avec acteur et horodatage scellés à l’écriture. Reconstruire la ligne de temps est une requête, pas une urgence — le rapport s’écrit tout seul depuis des enregistrements que personne n’a eu à se souvenir de tenir.',
        },
      ],
    },
    owasp: {
      entries: [
        {
          ref: 'A03 · injection',
          title: 'L’injection meurt à la construction',
          demand:
            'L’injection — SQL, commande, ORM — c’est de l’entrée non fiable devenue exécutable. Elle est dans le Top 10 depuis vingt ans parce que la plupart des stacks en font le problème du développeur, à chaque requête.',
          answer:
            'Dans PrimeBrick la couche de données paramètre par construction : l’entrée arrive comme donnée et reste donnée — il n’existe pas de chemin de requêtes concaténées en chaînes qu’un développeur pourrait mal utiliser. La classe de vulnérabilité est morte sous l’API, pas patchée au-dessus.',
        },
        {
          ref: 'A07 · authentification',
          title: 'La force brute frappe un mur qui s’épaissit',
          demand:
            'Défaillances d’identification et d’authentification : credential stuffing, force brute, protection de session faible — les attaques automatisées qui ne dorment jamais.',
          answer:
            'L’authentification est durcie là où elle vit : rate limiting progressif et verrouillage sur les échecs répétés, passkeys qui ne laissent rien à bourrer, step-up MFA sur les opérations sensibles. La porte ne résiste pas seulement — elle devient plus lourde à mesure qu’on la pousse.',
        },
      ],
    },
    cra: {
      entries: [
        {
          ref: 'Annexe I · sûr par défaut',
          title: 'L’installation par défaut est la durcie',
          demand:
            'Le Cyber Resilience Act exige que les produits avec éléments numériques sortent sûrs par défaut — aucune vulnérabilité exploitable connue, protection active dès le déballage, pas après un projet de durcissement.',
          answer:
            'Une installation fraîche de PrimeBrick chiffre déjà les champs sensibles, verrouille chaque API derrière les grants, sort sans télémétrie et sans cloud du fournisseur hébergeant tes données. Le durcissement n’est pas une seconde phase — c’est l’état dans lequel le produit naît.',
        },
        {
          ref: 'Annexe I · gestion des vulnérabilités',
          title: 'Code inspectable, chaîne d’approvisionnement épinglée',
          demand:
            'Les fabricants doivent traiter les rapports de vulnérabilités, connaître leurs composants et livrer des mises à jour de sécurité — responsabilité pour ce qui est dans le produit.',
          answer:
            'PrimeBrick est open source : la base de code entière est inspectable, pas crue aveuglément. Les dépendances sont épinglées à des versions exactes et la machine de mise à jour livre les nouvelles releases par le système de modules — ce qui tourne est ce qui a été revu, vérifiable de bout en bout.',
        },
      ],
      scopeNote:
        'Les obligations du fabricant selon le CRA dépendent de la façon dont le logiciel est distribué commercialement — nuances open source incluses. Ce que nous contrôlons, c’est la construction : sûre par défaut, inspectable, mettable à jour. La qualification légale d’une distribution est une question pour un juriste, pas pour une landing page.',
    },
  },
};

const es: SecuritySectionsCopy = {
  whatLabel: 'Lo que exige el marco',
  howLabel: 'Cómo responde la plataforma',
  sections: {
    'iso-27001': {
      entries: [
        {
          ref: 'Anexo A · control de acceso',
          title: 'Control de acceso que se ejecuta, no un PDF de política',
          demand:
            'Un sistema de gestión de seguridad debe imponer el mínimo privilegio — cada actor alcanza solo lo que su rol requiere — y producir los registros que lo prueban.',
          answer:
            'Cada llamada API en PrimeBrick pasa la puerta de grants: los permisos son por entidad y por acción, y la seguridad de campos no es esquivada por los roles admin. El control de acceso es un check que se ejecuta en cada petición — la política es el camino del código, no un documento.',
        },
        {
          ref: 'Cláusula 9 · evaluación',
          title: 'Evidencia de operación, producida operando',
          demand:
            'La norma exige registros de qué hicieron los controles, cuándo, para quién. Cuando llega el auditor, muestrea esos registros — y el muestreo debe encontrarlos ahí.',
          answer:
            'La estela de auditoría es write-once y lleva atribución congelada: actor, acción, timestamp sellados cuando el evento ocurre. La evidencia existe porque el sistema la produce trabajando — nadie tuvo que acordarse de recolectarla.',
        },
      ],
      scopeNote:
        'ISO/IEC 27001 certifica organizaciones, no productos. Ningún software puede ser «certificado ISO 27001» — el certificado pertenece a la organización que opera su sistema de gestión. Lo que una plataforma puede hacer es hacer existir por construcción la evidencia que ese sistema necesita. Es la parte que construimos nosotros.',
    },
    'iso-27002': {
      entries: [
        {
          ref: 'Control 8.24',
          title: 'Criptografía con gestión real de claves',
          demand:
            'El control 8.24 exige criptografía bien usada: algoritmos fuertes, claves gestionadas a lo largo de su ciclo de vida, datos protegidos en reposo — no cifrado como palabra de marketing.',
          answer:
            'PrimeBrick cifra campo a campo dentro de la propia base de datos: las columnas sensibles llevan envoltorios de ciphertext, las claves viven en el vault, la rotación es una operación de la plataforma. Quien lee la base sin el vault lee ruido — incluido un backup robado.',
        },
        {
          ref: 'Control 5.17',
          title: 'Autenticación que no se puede reutilizar',
          demand:
            'El control 5.17 gobierna la información de autenticación: una contraseña nunca debe ser lo único entre un atacante y los datos.',
          answer:
            'Passkeys y WebAuthn son de serie — resistentes al phishing por construcción. El step-up MFA desafía en el momento en que ocurre la operación sensible, no solo en el login. Una contraseña filtrada es un hecho, no una brecha.',
        },
      ],
    },
    'iso-27017': {
      entries: [
        {
          ref: 'Responsabilidad compartida cloud',
          title: 'La frontera la dibujas tú',
          demand:
            'La seguridad cloud divide la responsabilidad entre proveedor y cliente. Debes saber dónde corren físicamente tus datos y quién puede alcanzarlos — el modelo es tan fuerte como tu lado de la frontera.',
          answer:
            'PrimeBrick corre sobre infraestructura que elegiste tú: tu cuenta cloud, tu VPS, tu sala de servidores. La plataforma nunca envía tus datos a casa — no hay ninguna copia cloud del proveedor que proteger, porque no hay ninguna cloud del proveedor que los aloje.',
        },
        {
          ref: 'Borrado en la nube',
          title: 'El borrado que alcanza las copias',
          demand:
            'La guía cloud insiste en el control de la ubicación de los datos y el borrado seguro a través de réplicas y backups — donde las copias se multiplican, el borrado se debilita.',
          answer:
            'La ubicación es tu elección por construcción, y el borrado es criptográfico: destruye la clave del campo y cada copia — producción, réplica, backup — se vuelve ruido en el mismo instante. Nada de operaciones de limpieza sobre una infraestructura que no controlas.',
        },
      ],
    },
    'soc-2': {
      entries: [
        {
          ref: 'TSC · CC7 monitorización',
          title: 'Evidencia muestreada en el tiempo, no una instantánea',
          demand:
            'Una auditoría Type II muestrea evidencia de controles operando durante meses. La pregunta nunca es «¿tienes este control?» — es «muéstrame que funciona, en continuo».',
          answer:
            'La estela de auditoría nunca deja de escribir: cada acceso, cada cambio, cada export — sellados cuando ocurren. Muestreando cualquier ventana se encuentra la misma densidad de evidencia, porque producir evidencia es lo que el sistema hace mientras trabaja.',
        },
        {
          ref: 'TSC · confidencialidad',
          title: 'Confidencialidad impuesta bajo la aplicación',
          demand:
            'Los criterios de confidencialidad exigen que la información designada esté protegida a lo largo de su ciclo de vida — en uso, en reposo, en tránsito, en la disposición.',
          answer:
            'La protección está bajo la aplicación: los campos cifrados quedan ciphertext en reposo, los grants filtran lo que sale por el cable, la disposición es criptográfica. La confidencialidad no es un ajuste que alguien configura — es la física por defecto de la capa de datos.',
        },
      ],
      scopeNote:
        'SOC 2 es una atestación: un auditor reporta sobre los controles de una organización durante un período. Ningún producto es «conforme SOC 2» — el informe pertenece a la organización auditada. Lo que una plataforma puede hacer es hacer la evidencia continua. Es la parte que construimos nosotros.',
    },
    'nist-csf': {
      entries: [
        {
          ref: 'IDENTIFY + PROTECT',
          title: 'El inventario es el propio esquema',
          demand:
            'IDENTIFY pregunta qué tienes — activos, datos, riesgos. PROTECT exige salvaguardas en posición: control de acceso, cifrado, seguridad de datos a lo largo del ciclo de vida.',
          answer:
            'En PrimeBrick cada entidad está declarada en esquema — el inventario de activos es un hecho del código, no una hoja de cálculo que alguien mantiene. La protección está construida en la misma declaración: campos cifrados, grants por acción, fronteras validadas.',
        },
        {
          ref: 'DETECT + RESPOND + RECOVER',
          title: 'Lo que pasó es una consulta, no una investigación',
          demand:
            'DETECT exige anomalías encontradas a tiempo. RESPOND exige contención con hechos. RECOVER exige restauración con integridad intacta.',
          answer:
            'Cada evento ya está en la estela write-once con atribución congelada — «lo que pasó» es una consulta que responde en minutos, no una reconstrucción forense. Los backups están cifrados en reposo; la restauración nunca cambia integridad por velocidad.',
        },
      ],
    },
    'cisa-ztmm': {
      entries: [
        {
          ref: 'Pilar de identidad',
          title: 'Verificar explícitamente — humanos y servicios por igual',
          demand:
            'El zero trust parte de la identidad: nada de confianza implícita por posición de red, cada actor autenticado fuerte — resistente al phishing donde sea posible.',
          answer:
            'Los humanos se autentican con passkeys y step-up MFA. Los servicios se autentican con envoltorios de identidad firmados: cuando un servicio PrimeBrick llama a otro — incluso en el mismo host — la llamada lleva identidad criptográfica o no se ejecuta.',
        },
        {
          ref: 'Assume breach',
          title: 'Ninguna confianza permanente dentro del perímetro',
          demand:
            'Assume breach significa diseñar como si el atacante ya estuviera dentro: mínimo privilegio por operación, verificación por petición, ninguna autoridad ambiental en ninguna parte.',
          answer:
            'No existe un estado logueado-y-confiado en la arquitectura: cada API comprueba el grant para esa acción en esa entidad, cada vez. Comprometer un camino no compra acceso al siguiente — cada uno está cerrado por su cuenta.',
        },
      ],
      scopeNote:
        'El Zero Trust Maturity Model es una hoja de ruta, no un certificado — nadie te certifica un nivel de madurez. Nosotros reivindicamos los mecanismos, no una puntuación.',
    },
    nis2: {
      entries: [
        {
          ref: 'Artículo 21',
          title: 'Medidas de gestión del riesgo, construidas no documentadas',
          demand:
            'El artículo 21 lista las medidas: gestión de incidentes, seguridad de la cadena de suministro, criptografía, control de acceso, autenticación multifactor. Las entidades esenciales e importantes deben implementarlas — y demostrar la implementación.',
          answer:
            'La lista se lee como el índice de la arquitectura de la plataforma: criptografía campo a campo en la base de datos, control de acceso por acción, MFA y passkeys, la estela de auditoría write-once. Las medidas no son una carpeta de políticas — son la construcción.',
        },
        {
          ref: 'Artículo 23',
          title: 'El reloj 24h/72h necesita hechos que ya existen',
          demand:
            'El artículo 23 pone el reloj en marcha: alerta temprana en 24 horas, notificación del incidente en 72 — con hechos, bajo presión, mientras el incidente aún se está gestionando.',
          answer:
            'Los hechos existen antes del incidente: la estela de auditoría lleva cada evento con actor y timestamp sellados al escribirse. Reconstruir la línea temporal es una consulta, no una emergencia — el informe se escribe solo desde registros que nadie tuvo que acordarse de llevar.',
        },
      ],
    },
    owasp: {
      entries: [
        {
          ref: 'A03 · inyección',
          title: 'La inyección muere en la construcción',
          demand:
            'La inyección — SQL, command, ORM — es entrada no confiable que se vuelve ejecutable. Lleva veinte años en el Top 10 porque la mayoría de los stacks la convierten en problema del desarrollador, en cada consulta.',
          answer:
            'En PrimeBrick la capa de datos parametriza por construcción: la entrada llega como dato y queda como dato — no existe un camino de consultas concatenadas en string que un desarrollador pueda usar mal. La clase de vulnerabilidad está muerta bajo la API, no parcheada encima.',
        },
        {
          ref: 'A07 · autenticación',
          title: 'La fuerza bruta golpea un muro que se engrosa',
          demand:
            'Fallos de identificación y autenticación: credential stuffing, fuerza bruta, protección débil de sesiones — los ataques automáticos que nunca duermen.',
          answer:
            'La autenticación está endurecida donde vive: rate limiting progresivo y bloqueo en fallos repetidos, passkeys que no dejan nada que rellenar, step-up MFA en operaciones sensibles. La puerta no solo resiste — se vuelve más pesada cuanto más la empujan.',
        },
      ],
    },
    cra: {
      entries: [
        {
          ref: 'Anexo I · seguro por defecto',
          title: 'La instalación por defecto es la endurecida',
          demand:
            'El Cyber Resilience Act exige que los productos con elementos digitales salgan seguros por defecto — sin vulnerabilidades explotables conocidas, protección activa fuera de la caja, no después de un proyecto de hardening.',
          answer:
            'Una instalación fresca de PrimeBrick ya cifra los campos sensibles, cierra cada API tras los grants, sale sin telemetría y sin una cloud del proveedor alojando tus datos. El hardening no es una segunda fase — es el estado en que el producto nace.',
        },
        {
          ref: 'Anexo I · gestión de vulnerabilidades',
          title: 'Código inspeccionable, cadena de suministro fijada',
          demand:
            'Los fabricantes deben gestionar los reportes de vulnerabilidades, conocer sus componentes y entregar actualizaciones de seguridad — responsabilidad por lo que hay dentro del producto.',
          answer:
            'PrimeBrick es open source: la base de código entera es inspeccionable, no creída a ciegas. Las dependencias están fijadas a versiones exactas y la máquina de actualizaciones entrega las nuevas releases a través del sistema de módulos — lo que corre es lo que fue revisado, verificable de extremo a extremo.',
        },
      ],
      scopeNote:
        'Las obligaciones del fabricante según el CRA dependen de cómo se distribuye comercialmente el software — matices open source incluidos. Lo que controlamos es la construcción: segura por defecto, inspeccionable, actualizable. La calificación legal de una distribución es una pregunta para un abogado, no para una landing page.',
    },
  },
};

const pt: SecuritySectionsCopy = {
  whatLabel: 'O que o framework exige',
  howLabel: 'Como a plataforma responde',
  sections: {
    'iso-27001': {
      entries: [
        {
          ref: 'Anexo A · controlo de acesso',
          title: 'Controlo de acesso que se executa, não um PDF de política',
          demand:
            'Um sistema de gestão de segurança deve impor o privilégio mínimo — cada ator alcança apenas o que o seu papel exige — e produzir os registos que o provam.',
          answer:
            'Cada chamada API no PrimeBrick passa o portão dos grants: as permissões são por entidade e por ação, e a segurança de campos não é contornada pelos papéis admin. O controlo de acesso é uma verificação que se executa em cada pedido — a política é o caminho do código, não um documento.',
        },
        {
          ref: 'Cláusula 9 · avaliação',
          title: 'Evidência de operação, produzida a operar',
          demand:
            'A norma exige registos do que os controlos fizeram, quando, para quem. Quando o auditor chega, amostra esses registos — e a amostragem tem de os encontrar lá.',
          answer:
            'O rasto de auditoria é write-once e carrega atribuição congelada: ator, ação, timestamp selados quando o evento acontece. A evidência existe porque o sistema a produz a trabalhar — ninguém teve de se lembrar de a recolher.',
        },
      ],
      scopeNote:
        'A ISO/IEC 27001 certifica organizações, não produtos. Nenhum software pode ser «certificado ISO 27001» — o certificado pertence à organização que opera o seu sistema de gestão. O que uma plataforma pode fazer é fazer existir por construção a evidência de que esse sistema precisa. É a parte que construímos nós.',
    },
    'iso-27002': {
      entries: [
        {
          ref: 'Controlo 8.24',
          title: 'Criptografia com gestão real de chaves',
          demand:
            'O controlo 8.24 exige criptografia bem usada: algoritmos fortes, chaves geridas ao longo do seu ciclo de vida, dados protegidos em repouso — não cifragem como palavra de marketing.',
          answer:
            'O PrimeBrick cifra campo a campo dentro da própria base de dados: as colunas sensíveis carregam envelopes de ciphertext, as chaves vivem no vault, a rotação é uma operação da plataforma. Quem lê a base sem o vault lê ruído — incluindo um backup roubado.',
        },
        {
          ref: 'Controlo 5.17',
          title: 'Autenticação que não se pode reutilizar',
          demand:
            'O controlo 5.17 governa a informação de autenticação: uma password nunca deve ser a única coisa entre um atacante e os dados.',
          answer:
            'Passkeys e WebAuthn são de série — resistentes ao phishing por construção. O step-up MFA desafia no momento em que a operação sensível acontece, não só no login. Uma password roubada é um facto, não uma brecha.',
        },
      ],
    },
    'iso-27017': {
      entries: [
        {
          ref: 'Responsabilidade partilhada cloud',
          title: 'A fronteira é desenhada por ti',
          demand:
            'A segurança cloud divide a responsabilidade entre fornecedor e cliente. Tens de saber onde os teus dados correm fisicamente e quem pode alcançá-los — o modelo é tão forte quanto o teu lado da fronteira.',
          answer:
            'O PrimeBrick corre em infraestrutura que escolheste tu: a tua conta cloud, o teu VPS, a tua sala de servidores. A plataforma nunca envia os teus dados para casa — não há nenhuma cópia cloud do fornecedor para proteger, porque não há nenhuma cloud do fornecedor que os aloje.',
        },
        {
          ref: 'Eliminação na nuvem',
          title: 'A eliminação que alcança as cópias',
          demand:
            'O guia cloud insiste no controlo da localização dos dados e na eliminação segura através de réplicas e backups — onde as cópias se multiplicam, a eliminação enfraquece.',
          answer:
            'A localização é tua escolha por construção, e a eliminação é criptográfica: destrói a chave do campo e cada cópia — produção, réplica, backup — torna-se ruído no mesmo instante. Nada de operações de limpeza sobre uma infraestrutura que não controlas.',
        },
      ],
    },
    'soc-2': {
      entries: [
        {
          ref: 'TSC · CC7 monitorização',
          title: 'Evidência amostrada no tempo, não um instantâneo',
          demand:
            'Uma auditoria Type II amostra evidência de controlos a operar durante meses. A pergunta nunca é «tens este controlo» — é «mostra-me que funciona, em contínuo».',
          answer:
            'O rasto de auditoria nunca deixa de escrever: cada acesso, cada alteração, cada export — selados quando acontecem. Amostrando qualquer janela encontra-se a mesma densidade de evidência, porque produzir evidência é o que o sistema faz enquanto trabalha.',
        },
        {
          ref: 'TSC · confidencialidade',
          title: 'Confidencialidade imposta debaixo da aplicação',
          demand:
            'Os critérios de confidencialidade exigem que a informação designada esteja protegida ao longo do seu ciclo de vida — em uso, em repouso, em trânsito, na eliminação.',
          answer:
            'A proteção está debaixo da aplicação: os campos cifrados ficam ciphertext em repouso, os grants filtram o que sai no fio, a eliminação é criptográfica. A confidencialidade não é uma configuração que alguém ajusta — é a física por defeito da camada de dados.',
        },
      ],
      scopeNote:
        'O SOC 2 é um atestado: um auditor reporta sobre os controlos de uma organização durante um período. Nenhum produto é «conforme SOC 2» — o relatório pertence à organização auditada. O que uma plataforma pode fazer é tornar a evidência contínua. É a parte que construímos nós.',
    },
    'nist-csf': {
      entries: [
        {
          ref: 'IDENTIFY + PROTECT',
          title: 'O inventário é o próprio esquema',
          demand:
            'O IDENTIFY pergunta o que tens — ativos, dados, riscos. O PROTECT exige salvaguardas em posição: controlo de acesso, cifragem, segurança de dados ao longo do ciclo de vida.',
          answer:
            'No PrimeBrick cada entidade está declarada em esquema — o inventário de ativos é um facto do código, não uma folha de cálculo que alguém mantém. A proteção está construída na mesma declaração: campos cifrados, grants por ação, fronteiras validadas.',
        },
        {
          ref: 'DETECT + RESPOND + RECOVER',
          title: 'O que aconteceu é uma consulta, não uma investigação',
          demand:
            'O DETECT exige anomalias encontradas a tempo. O RESPOND exige contenção com factos. O RECOVER exige restauro com integridade intacta.',
          answer:
            'Cada evento já está no rasto write-once com atribuição congelada — «o que aconteceu» é uma consulta que responde em minutos, não uma reconstrução forense. Os backups estão cifrados em repouso; o restauro nunca troca integridade por velocidade.',
        },
      ],
    },
    'cisa-ztmm': {
      entries: [
        {
          ref: 'Pilar de identidade',
          title: 'Verificar explicitamente — humanos e serviços por igual',
          demand:
            'O zero trust parte da identidade: nada de confiança implícita por posição de rede, cada ator autenticado forte — resistente ao phishing onde possível.',
          answer:
            'Os humanos autenticam-se com passkeys e step-up MFA. Os serviços autenticam-se com envelopes de identidade assinados: quando um serviço PrimeBrick chama outro — mesmo no mesmo host — a chamada carrega identidade criptográfica ou não se executa.',
        },
        {
          ref: 'Assume breach',
          title: 'Nenhuma confiança permanente dentro do perímetro',
          demand:
            'Assume breach significa desenhar como se o atacante já estivesse dentro: privilégio mínimo por operação, verificação por pedido, nenhuma autoridade ambiente em parte nenhuma.',
          answer:
            'Não existe um estado logado-e-confiado na arquitetura: cada API verifica o grant para aquela ação naquela entidade, sempre. Comprometer um caminho não compra acesso ao seguinte — cada um está fechado por sua conta.',
        },
      ],
      scopeNote:
        'O Zero Trust Maturity Model é um roteiro, não um certificado — ninguém te certifica um nível de maturidade. Nós reivindicamos os mecanismos, não uma pontuação.',
    },
    nis2: {
      entries: [
        {
          ref: 'Artigo 21',
          title: 'Medidas de gestão do risco, construídas não documentadas',
          demand:
            'O artigo 21 lista as medidas: gestão de incidentes, segurança da cadeia de fornecimento, criptografia, controlo de acesso, autenticação multifator. As entidades essenciais e importantes devem implementá-las — e demonstrar a implementação.',
          answer:
            'A lista lê-se como o índice da arquitetura da plataforma: criptografia campo a campo na base de dados, controlo de acesso por ação, MFA e passkeys, o rasto de auditoria write-once. As medidas não são um dossiê de políticas — são a construção.',
        },
        {
          ref: 'Artigo 23',
          title: 'O relógio 24h/72h precisa de factos que já existem',
          demand:
            'O artigo 23 põe o relógio a contar: alerta precoce em 24 horas, notificação do incidente em 72 — com factos, sob pressão, enquanto o incidente ainda está a ser gerido.',
          answer:
            'Os factos existem antes do incidente: o rasto de auditoria carrega cada evento com ator e timestamp selados ao escrever. Reconstruir a linha temporal é uma consulta, não uma emergência — o relatório escreve-se sozinho a partir de registos que ninguém teve de se lembrar de manter.',
        },
      ],
    },
    owasp: {
      entries: [
        {
          ref: 'A03 · injeção',
          title: 'A injeção morre na construção',
          demand:
            'A injeção — SQL, command, ORM — é entrada não confiável que se torna executável. Está no Top 10 há vinte anos porque a maioria das stacks a torna problema do programador, em cada consulta.',
          answer:
            'No PrimeBrick a camada de dados parametriza por construção: a entrada chega como dado e fica como dado — não existe um caminho de consultas concatenadas em string que um programador possa usar mal. A classe de vulnerabilidade está morta debaixo da API, não remendada por cima.',
        },
        {
          ref: 'A07 · autenticação',
          title: 'A força bruta bate num muro que engrossa',
          demand:
            'Falhas de identificação e autenticação: credential stuffing, força bruta, proteção fraca de sessões — os ataques automáticos que nunca dormem.',
          answer:
            'A autenticação está endurecida onde vive: rate limiting progressivo e bloqueio em falhas repetidas, passkeys que não deixam nada para encher, step-up MFA em operações sensíveis. A porta não se limita a resistir — fica mais pesada quanto mais a empurram.',
        },
      ],
    },
    cra: {
      entries: [
        {
          ref: 'Anexo I · seguro por defeito',
          title: 'A instalação por defeito é a endurecida',
          demand:
            'O Cyber Resilience Act exige que os produtos com elementos digitais saiam seguros por defeito — sem vulnerabilidades exploráveis conhecidas, proteção ativa fora da caixa, não depois de um projeto de hardening.',
          answer:
            'Uma instalação fresca do PrimeBrick já cifra os campos sensíveis, fecha cada API atrás dos grants, sai sem telemetria e sem uma cloud do fornecedor a alojar os teus dados. O hardening não é uma segunda fase — é o estado em que o produto nasce.',
        },
        {
          ref: 'Anexo I · gestão de vulnerabilidades',
          title: 'Código inspecionável, cadeia de fornecimento fixada',
          demand:
            'Os fabricantes devem gerir os relatórios de vulnerabilidades, conhecer os seus componentes e entregar atualizações de segurança — responsabilidade pelo que está dentro do produto.',
          answer:
            'O PrimeBrick é open source: a base de código inteira é inspecionável, não acreditada às cegas. As dependências estão fixadas a versões exatas e a máquina de atualizações entrega as novas releases através do sistema de módulos — o que corre é o que foi revisto, verificável de ponta a ponta.',
        },
      ],
      scopeNote:
        'As obrigações do fabricante segundo o CRA dependem de como o software é distribuído comercialmente — nuances open source incluídas. O que controlamos é a construção: segura por defeito, inspecionável, atualizável. A qualificação legal de uma distribuição é uma pergunta para um jurista, não para uma landing page.',
    },
  },
};

const COPY: Record<LangCode, SecuritySectionsCopy> = { en, it, de, fr, es, pt };

export function getSecuritySectionsCopy(lang: LangCode): SecuritySectionsCopy {
  return COPY[lang] ?? COPY.en;
}
