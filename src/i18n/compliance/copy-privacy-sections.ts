/**
 * Privacy sections deep content — the page completion (user 2026-12-19:
 * "la pagina è da completare"). Each of the five non-GDPR sections carries
 * its demand→mechanism entries in the ratified GDPR register: what the law
 * or standard demands → how the platform answers. The mechanisms repeat
 * across sections because the page thesis is structural: one construction
 * serves them all. Truth discipline: existing mechanisms in present tense,
 * roadmap machinery in the doctrine-ratified voice, honest scope notes where
 * a standard certifies organizations rather than products. All six languages,
 * definitive from the first write.
 */
import type { LangCode } from '../translations';

export type PrivacySectionKey = 'ccpa-cpra' | 'iso-27701' | 'iso-27018' | 'iso-27555' | 'eu-data-act';

export interface MechanismEntry {
  ref: string;
  title: string;
  demand: string;
  answer: string;
}

export interface PrivacySectionContent {
  entries: MechanismEntry[];
  scopeNote?: string;
}

export interface PrivacySectionsCopy {
  whatLabel: string;
  howLabel: string;
  sections: Record<PrivacySectionKey, PrivacySectionContent>;
}

const en: PrivacySectionsCopy = {
  whatLabel: 'What the law demands',
  howLabel: 'How the platform answers',
  sections: {
    'ccpa-cpra': {
      entries: [
        {
          ref: '§1798.110–115',
          title: 'Knowing and receiving',
          demand:
            'The consumer can demand to know exactly which personal data was collected about them — and receive it in portable, machine-readable form. The clock is statutory: 45 days, one extension, no silence.',
          answer:
            'The same machinery the GDPR section describes — intake, identity verification, cross-store collection, export bundle. One construction serves both laws: access is not a feature per jurisdiction, it is a property of how data is held.',
        },
        {
          ref: '§1798.105',
          title: 'Deletion on request',
          demand:
            'The consumer can demand the deletion of their personal data, with narrow exceptions. And deleted must mean deleted — not hidden, not archived.',
          answer:
            'The same erasure orchestration as GDPR Article 17 — crypto-shredding at the decrypt seam, cascade across owned records, evidence written once. The mechanism repeats not because it was copied, but because deletion is one physical problem.',
        },
        {
          ref: '§1798.120/.135',
          title: 'Opt-out and the GPC signal',
          demand:
            'The consumer can refuse the sale or sharing of their data — and the browser’s Global Privacy Control signal must be honored automatically, without a click.',
          answer:
            'Selling data is the deployer’s business decision, never the platform’s — but honoring the refusal is mechanics: consent records that schematize the choice, and a middleware that reads the signal at intake. The obligation becomes executable instead of aspirational.',
        },
        {
          ref: '§1798.121',
          title: 'Sensitive data, limited by construction',
          demand:
            'CPRA adds a sharper category — sensitive personal information: credentials, precise location, government identifiers. The consumer can demand that its use be limited to what is strictly necessary.',
          answer:
            'In PrimeBrick sensitive columns are declared @FieldSecured: encrypted per record, readable only behind per-column grants, excluded from exports without the explicit right. The limitation is not a policy someone must remember — it is the shape of the data itself.',
        },
      ],
    },
    'iso-27701': {
      entries: [
        {
          ref: 'ISO/IEC 27701',
          title: 'Privacy as a system, not as effort',
          demand:
            'The standard extends the security management system to privacy: every processing of personal data must live inside a system — roles, records, evidence — that an auditor can inspect at any time. Not documents written once: evidence produced continuously.',
          answer:
            'PrimeBrick produces evidence as a byproduct of operation: every access logged in a write-once trail, every change carrying its before and after, every erasure with its sealed timestamp. The audit does not start when the auditor arrives — it never stopped.',
        },
        {
          ref: 'Annex A · controller / Annex B · processor',
          title: 'Two roles, one machinery',
          demand:
            'The annexes split the controls by role: what you owe as the controller deciding why data is processed, what you owe as the processor executing someone else’s instructions.',
          answer:
            'Whichever role the deployer plays, the controls expect mechanisms — encryption, erasure, export, access logging — and those mechanisms are inside the platform. The role is a contract; the machinery is construction.',
        },
      ],
      scopeNote:
        'ISO/IEC 27701 certifies organizations, not products. No software can be “27701 certified” — whoever promises that is selling fiction. What a platform can do is make every control executable. That is what is here.',
    },
    'iso-27018': {
      entries: [
        {
          ref: 'ISO/IEC 27018',
          title: 'Your data is never the product',
          demand:
            'The code of practice binds the cloud processor: personal data is used only for the agreed service — never for advertising, never for profiling, never a hidden business model behind the service.',
          answer:
            'PrimeBrick runs on your infrastructure: there is no third-party cloud behind the deployment monetizing what it hosts. The prohibition does not need a contract clause — it holds because of where the software physically runs.',
        },
        {
          ref: 'Return & deletion at contract end',
          title: 'Nothing to return — nothing ever left',
          demand:
            'At the end of the contract the data must be returned and deleted — all of it, demonstrably, including the copies the provider scattered across its infrastructure.',
          answer:
            'The database is yours, the backups are yours, the keys are yours: custody never leaves your machines. There is nothing to hand back because nothing ever left — and where destruction is required, the erasure machinery answers.',
        },
        {
          ref: 'Incident notification',
          title: 'The evidence exists before the investigation',
          demand:
            'The processor must notify incidents without delay and document what happened — what was touched, when, by whom. Silence is the violation.',
          answer:
            'Every access already lives in the audit trail. When something goes wrong the reconstruction is a query, not an excavation — and the notification carries facts instead of apologies.',
        },
      ],
    },
    'iso-27555': {
      entries: [
        {
          ref: 'ISO/IEC 27555',
          title: 'Deletion means deletion',
          demand:
            'The guideline harmonizes the vocabulary: deletion is the physical impossibility of recovery — not hiding a row, not a flag in a column. And it demands rules: what is deleted, when, by whose authority.',
          answer:
            'Crypto-shredding makes the definition physical: anonymize destroys the key material, and the ciphertext left behind is noise to anyone, forever. The record does not disappear from the table — the possibility of reading it disappears from the universe.',
        },
        {
          ref: 'Copies, replicas, backups',
          title: 'Erasure that reaches where operations cannot',
          demand:
            'The guideline is explicit about copies: deletion that stops at the production database is not deletion. Replicas, exports and backups must follow — every one of them.',
          answer:
            'This is where encryption per record pays its deepest dividend: backups hold only ciphertext, so shredding the keys erases every copy at once — including the backup files nobody could have reached in time. Construction reaches where operations cannot.',
        },
        {
          ref: 'Documented deletion',
          title: 'The proof is part of the deletion',
          demand:
            'The guideline makes documentation part of the act itself: what was erased, when, how, under whose authority. An undocumented deletion is a deletion you cannot defend.',
          answer:
            'The anonymize action writes its own evidence: a write-once audit entry, the timestamp sealed at write time, the actor frozen. The proof exists before anyone asks — the only moment a proof is worth anything.',
        },
      ],
      scopeNote:
        'ISO/IEC 27555:2021 is the reference vocabulary — edition 2 was in FDIS at the end of 2026: the terminology is stable, the design follows it.',
    },
    'eu-data-act': {
      entries: [
        {
          ref: 'Reg. (EU) 2023/2854',
          title: 'Access to your data is a right',
          demand:
            'The law makes access structural: whoever uses a product or service can obtain the data it generates — in structured, commonly used, machine-readable form, without friction and without gatekeepers.',
          answer:
            'Export in PrimeBrick is machinery, not a favor: machine-readable bundles built by the same cross-store collection that answers access requests. The format is boring on purpose — it is meant to be read by whatever comes next.',
        },
        {
          ref: 'Switching providers',
          title: 'The exit was open before you entered',
          demand:
            'A full chapter attacks lock-in: providers must remove the obstacles — contractual, technical, economic — that make switching impossible. Exit becomes a designed capability, not an accident.',
          answer:
            'PrimeBrick is open source and self-hosted: the database is standard PostgreSQL on your machines, the codebase is public, the exports are machine-readable. There is nothing to escape from — lock-in requires a lock.',
        },
        {
          ref: 'Interoperability',
          title: 'Integration is not reverse engineering',
          demand:
            'The law pushes interoperability: data must move between services without rebuilding everything from scratch — formats, interfaces and semantics must travel together.',
          answer:
            'The platform is API-first with a public SDK — the same interfaces the product itself uses, documented and versioned. Whoever builds on your data starts from the specification, not from a hex dump.',
        },
      ],
    },
  },
};

const it: PrivacySectionsCopy = {
  whatLabel: 'Cosa chiede la legge',
  howLabel: 'Come risponde la piattaforma',
  sections: {
    'ccpa-cpra': {
      entries: [
        {
          ref: '§1798.110–115',
          title: 'Sapere e ricevere',
          demand:
            'Il consumatore può pretendere di sapere esattamente quali dati personali sono stati raccolti su di lui — e riceverli in forma portabile e leggibile da macchina. L’orologio è di legge: 45 giorni, una proroga, niente silenzio.',
          answer:
            'La stessa macchina descritta nella sezione GDPR — intake, verifica dell’identità, raccolta cross-store, bundle di export. Una costruzione sola serve entrambe le leggi: l’accesso non è una funzionalità per giurisdizione, è una proprietà di come i dati sono custoditi.',
        },
        {
          ref: '§1798.105',
          title: 'La cancellazione su richiesta',
          demand:
            'Il consumatore può pretendere la cancellazione dei propri dati personali, con eccezioni limitate. E cancellato deve voler dire cancellato — non nascosto, non archiviato.',
          answer:
            'La stessa orchestrazione di cancellazione dell’Art. 17 GDPR — crypto-shredding al punto di decifratura, cascata sui record posseduti, evidenza scritta una volta sola. Il meccanismo si ripete non perché è stato copiato, ma perché la cancellazione è un problema fisico solo.',
        },
        {
          ref: '§1798.120/.135',
          title: 'L’opt-out e il segnale GPC',
          demand:
            'Il consumatore può rifiutare la vendita o la condivisione dei propri dati — e il segnale Global Privacy Control del browser deve essere onorato automaticamente, senza un click.',
          answer:
            'Vendere dati è una decisione di business di chi distribuisce, mai della piattaforma — ma onorare il rifiuto è meccanica: record di consenso che schematizzano la scelta e un middleware che legge il segnale all’ingresso. L’obbligo diventa eseguibile invece che aspirazionale.',
        },
        {
          ref: '§1798.121',
          title: 'I dati sensibili, limitati per costruzione',
          demand:
            'Il CPRA aggiunge una categoria più affilata — sensitive personal information: credenziali, posizione precisa, identificatori governativi. Il consumatore può pretendere che il loro uso sia limitato allo stretto necessario.',
          answer:
            'In PrimeBrick le colonne sensibili sono dichiarate @FieldSecured: cifrate per record, leggibili solo dietro grant per colonna, escluse dagli export senza il diritto esplicito. La limitazione non è una policy che qualcuno deve ricordare — è la forma del dato stesso.',
        },
      ],
    },
    'iso-27701': {
      entries: [
        {
          ref: 'ISO/IEC 27701',
          title: 'La privacy come sistema, non come sforzo',
          demand:
            'Lo standard estende il sistema di gestione della sicurezza alla privacy: ogni trattamento di dati personali deve vivere dentro un sistema — ruoli, registrazioni, evidenze — che un auditor può ispezionare in qualsiasi momento. Non documenti scritti una volta: evidenza prodotta in continuo.',
          answer:
            'PrimeBrick produce evidenza come sottoprodotto dell’operazione: ogni accesso registrato in una scia write-once, ogni modifica col suo prima e il suo dopo, ogni cancellazione col suo timestamp sigillato. L’audit non inizia quando arriva l’auditor — non si è mai fermato.',
        },
        {
          ref: 'Annex A · titolare / Annex B · responsabile',
          title: 'Due ruoli, una meccanica',
          demand:
            'Gli allegati dividono i controlli per ruolo: cosa devi come titolare che decide perché i dati sono trattati, cosa devi come responsabile che esegue le istruzioni di qualcun altro.',
          answer:
            'Qualunque ruolo giochi chi distribuisce, i controlli si aspettano meccanismi — cifratura, cancellazione, export, registrazione degli accessi — e quei meccanismi sono dentro la piattaforma. Il ruolo è un contratto; la meccanica è costruzione.',
        },
      ],
      scopeNote:
        'ISO/IEC 27701 certifica le organizzazioni, non i prodotti. Nessun software può essere “certificato 27701” — chi lo promette vende fumo. Quello che una piattaforma può fare è rendere ogni controllo eseguibile. È quello che c’è qui.',
    },
    'iso-27018': {
      entries: [
        {
          ref: 'ISO/IEC 27018',
          title: 'I tuoi dati non sono mai il prodotto',
          demand:
            'Il codice di condotta vincola il fornitore cloud: i dati personali sono usati solo per il servizio concordato — mai per pubblicità, mai per profilazione, mai un modello di business nascosto dietro il servizio.',
          answer:
            'PrimeBrick gira sulla tua infrastruttura: non c’è un cloud di terzi dietro il deployment che monetizza ciò che ospita. Il divieto non ha bisogno di una clausola contrattuale — vale per dove il software fisicamente gira.',
        },
        {
          ref: 'Restituzione e cancellazione a fine contratto',
          title: 'Niente da restituire — niente è mai uscito',
          demand:
            'Alla fine del contratto i dati devono essere restituiti e cancellati — tutti, dimostrabilmente, comprese le copie che il fornitore ha sparso nella sua infrastruttura.',
          answer:
            'Il database è tuo, i backup sono tuoi, le chiavi sono tue: la custodia non lascia mai le tue macchine. Non c’è niente da restituire perché niente è mai uscito — e dove serve distruggere, risponde la macchina della cancellazione.',
        },
        {
          ref: 'Notifica degli incidenti',
          title: 'L’evidenza esiste prima dell’indagine',
          demand:
            'Il fornitore deve notificare gli incidenti senza ritardo e documentare cosa è successo — cosa è stato toccato, quando, da chi. Il silenzio è la violazione.',
          answer:
            'Ogni accesso vive già nella scia di audit. Quando qualcosa va storto la ricostruzione è una query, non uno scavo — e la notifica porta fatti invece che scuse.',
        },
      ],
    },
    'iso-27555': {
      entries: [
        {
          ref: 'ISO/IEC 27555',
          title: 'Cancellare vuol dire cancellare',
          demand:
            'La linea guida armonizza il vocabolario: cancellazione è l’impossibilità fisica del recupero — non nascondere una riga, non un flag in una colonna. E pretende regole: cosa è cancellato, quando, con l’autorità di chi.',
          answer:
            'Il crypto-shredding rende la definizione fisica: l’anonimizzazione distrugge il materiale delle chiavi, e il ciphertext che resta è rumore per chiunque, per sempre. Il record non sparisce dalla tabella — la possibilità di leggerlo sparisce dall’universo.',
        },
        {
          ref: 'Copie, repliche, backup',
          title: 'La cancellazione che arriva dove le operazioni non possono',
          demand:
            'La linea guida è esplicita sulle copie: una cancellazione che si ferma al database di produzione non è cancellazione. Repliche, export e backup devono seguire — tutti quanti.',
          answer:
            'È qui che la cifratura per record paga il suo dividendo più profondo: i backup contengono solo ciphertext, quindi distruggere le chiavi cancella ogni copia in un colpo solo — compresi i file di backup che nessuno avrebbe potuto raggiungere in tempo. La costruzione arriva dove le operazioni non possono.',
        },
        {
          ref: 'Cancellazione documentata',
          title: 'La prova è parte della cancellazione',
          demand:
            'La linea guida rende la documentazione parte dell’atto stesso: cosa è stato cancellato, quando, come, con l’autorità di chi. Una cancellazione non documentata è una cancellazione che non puoi difendere.',
          answer:
            'L’azione di anonimizzazione scrive la propria evidenza da sola: una voce di audit write-once, il timestamp sigillato al momento della scrittura, l’attore congelato. La prova esiste prima che qualcuno la chieda — l’unico momento in cui una prova vale qualcosa.',
        },
      ],
      scopeNote:
        'ISO/IEC 27555:2021 è il vocabolario di riferimento — la seconda edizione era in FDIS alla fine del 2026: la terminologia è stabile, il design la segue.',
    },
    'eu-data-act': {
      entries: [
        {
          ref: 'Reg. (UE) 2023/2854',
          title: 'L’accesso ai tuoi dati è un diritto',
          demand:
            'La legge rende l’accesso strutturale: chi usa un prodotto o un servizio può ottenere i dati che genera — in forma strutturata, di uso comune, leggibile da macchina, senza attriti e senza gatekeeper.',
          answer:
            'L’export in PrimeBrick è meccanica, non un favore: bundle leggibili da macchina costruiti dalla stessa raccolta cross-store che risponde alle richieste di accesso. Il formato è noioso apposta — è fatto per essere letto da quello che viene dopo.',
        },
        {
          ref: 'Cambio di fornitore',
          title: 'L’uscita era aperta prima che entrassi',
          demand:
            'Un capitolo intero attacca il lock-in: i fornitori devono rimuovere gli ostacoli — contrattuali, tecnici, economici — che rendono impossibile cambiare. L’uscita diventa una capacità progettata, non un incidente.',
          answer:
            'PrimeBrick è open source e self-hosted: il database è PostgreSQL standard sulle tue macchine, il codice è pubblico, gli export sono leggibili da macchina. Non c’è niente da cui scappare — il lock-in richiede una serratura.',
        },
        {
          ref: 'Interoperabilità',
          title: 'Integrare non è reverse engineering',
          demand:
            'La legge spinge l’interoperabilità: i dati devono muoversi tra servizi senza ricostruire tutto da zero — formati, interfacce e semantica devono viaggiare insieme.',
          answer:
            'La piattaforma è API-first con un SDK pubblico — le stesse interfacce che il prodotto stesso usa, documentate e versionate. Chi costruisce sui tuoi dati parte dalla specifica, non da un hex dump.',
        },
      ],
    },
  },
};

const de: PrivacySectionsCopy = {
  whatLabel: 'Was das Gesetz verlangt',
  howLabel: 'Wie die Plattform antwortet',
  sections: {
    'ccpa-cpra': {
      entries: [
        {
          ref: '§1798.110–115',
          title: 'Wissen und erhalten',
          demand:
            'Der Verbraucher kann verlangen, genau zu erfahren, welche personenbezogenen Daten über ihn erhoben wurden — und sie in portabler, maschinenlesbarer Form erhalten. Die Uhr ist gesetzlich: 45 Tage, eine Verlängerung, kein Schweigen.',
          answer:
            'Dieselbe Maschinerie, die der GDPR-Abschnitt beschreibt — Intake, Identitätsprüfung, Cross-Store-Sammlung, Export-Bundle. Eine einzige Konstruktion bedient beide Gesetze: Auskunft ist kein Feature pro Jurisdiktion, sondern eine Eigenschaft der Art, wie Daten verwahrt werden.',
        },
        {
          ref: '§1798.105',
          title: 'Löschung auf Anfrage',
          demand:
            'Der Verbraucher kann die Löschung seiner personenbezogenen Daten verlangen, mit engen Ausnahmen. Und gelöscht muss gelöscht heißen — nicht versteckt, nicht archiviert.',
          answer:
            'Dieselbe Lösch-Orchestrierung wie bei GDPR Artikel 17 — Crypto-Shredding an der Entschlüsselungsnaht, Kaskade über die eigenen Datensätze, einmalig geschriebene Evidenz. Der Mechanismus wiederholt sich nicht, weil er kopiert wurde, sondern weil Löschung ein einziges physikalisches Problem ist.',
        },
        {
          ref: '§1798.120/.135',
          title: 'Opt-out und das GPC-Signal',
          demand:
            'Der Verbraucher kann den Verkauf oder die Weitergabe seiner Daten ablehnen — und das Global-Privacy-Control-Signal des Browsers muss automatisch honoriert werden, ohne einen Klick.',
          answer:
            'Daten zu verkaufen ist die Geschäftsentscheidung des Betreibers, niemals der Plattform — aber die Ablehnung zu honorieren ist Mechanik: Consent-Datensätze, die die Wahl schematisieren, und eine Middleware, die das Signal beim Eingang liest. Die Pflicht wird ausführbar statt aspirational.',
        },
        {
          ref: '§1798.121',
          title: 'Sensible Daten, per Konstruktion begrenzt',
          demand:
            'CPRA fügt eine schärfere Kategorie hinzu — sensitive personal information: Zugangsdaten, präziser Standort, staatliche Kennungen. Der Verbraucher kann verlangen, dass ihre Nutzung auf das strikt Notwendige begrenzt wird.',
          answer:
            'In PrimeBrick werden sensible Spalten als @FieldSecured deklariert: pro Datensatz verschlüsselt, nur hinter spaltenweisen Grants lesbar, ohne explizites Recht aus Exporten ausgeschlossen. Die Begrenzung ist keine Richtlinie, an die sich jemand erinnern muss — sie ist die Form der Daten selbst.',
        },
      ],
    },
    'iso-27701': {
      entries: [
        {
          ref: 'ISO/IEC 27701',
          title: 'Datenschutz als System, nicht als Mühe',
          demand:
            'Der Standard erweitert das Sicherheits-Managementsystem um Privatsphäre: jede Verarbeitung personenbezogener Daten muss in einem System leben — Rollen, Aufzeichnungen, Evidenz — das ein Auditor jederzeit prüfen kann. Nicht einmal geschriebene Dokumente: kontinuierlich erzeugte Evidenz.',
          answer:
            'PrimeBrick erzeugt Evidenz als Nebenprodukt des Betriebs: jeder Zugriff in einer Write-once-Spur protokolliert, jede Änderung mit ihrem Vorher und Nachher, jede Löschung mit ihrem versiegelten Zeitstempel. Das Audit beginnt nicht, wenn der Auditor eintrifft — es hat nie aufgehört.',
        },
        {
          ref: 'Annex A · Verantwortlicher / Annex B · Auftragsverarbeiter',
          title: 'Zwei Rollen, eine Mechanik',
          demand:
            'Die Anhänge teilen die Kontrollen nach Rolle: was du als Verantwortlicher schuldest, der entscheidet, warum Daten verarbeitet werden, was du als Auftragsverarbeiter schuldest, der fremde Anweisungen ausführt.',
          answer:
            'Welche Rolle der Betreiber auch spielt — die Kontrollen erwarten Mechanismen: Verschlüsselung, Löschung, Export, Zugriffsprotokollierung. Und diese Mechanismen stecken in der Plattform. Die Rolle ist ein Vertrag; die Mechanik ist Konstruktion.',
        },
      ],
      scopeNote:
        'ISO/IEC 27701 zertifiziert Organisationen, nicht Produkte. Keine Software kann „27701-zertifiziert“ sein — wer das verspricht, verkauft Fiktion. Was eine Plattform tun kann, ist, jede Kontrolle ausführbar zu machen. Genau das ist hier.',
    },
    'iso-27018': {
      entries: [
        {
          ref: 'ISO/IEC 27018',
          title: 'Deine Daten sind nie das Produkt',
          demand:
            'Der Verhaltenskodex bindet den Cloud-Prozessor: personenbezogene Daten werden nur für den vereinbarten Dienst genutzt — nie für Werbung, nie fürs Profiling, nie ein verstecktes Geschäftsmodell hinter dem Dienst.',
          answer:
            'PrimeBrick läuft auf deiner Infrastruktur: es gibt keine Drittanbieter-Cloud hinter dem Deployment, die monetarisiert, was sie beherbergt. Das Verbot braucht keine Vertragsklausel — es gilt durch den Ort, an dem die Software physisch läuft.',
        },
        {
          ref: 'Rückgabe & Löschung bei Vertragsende',
          title: 'Nichts zurückzugeben — nichts ist je gegangen',
          demand:
            'Bei Vertragsende müssen die Daten zurückgegeben und gelöscht werden — alle, nachweisbar, einschließlich der Kopien, die der Anbieter über seine Infrastruktur verstreut hat.',
          answer:
            'Die Datenbank gehört dir, die Backups gehören dir, die Schlüssel gehören dir: die Verwahrung verlässt deine Maschinen nie. Es gibt nichts zurückzuhändigen, weil nichts je gegangen ist — und wo Vernichtung gefordert ist, antwortet die Löschmaschinerie.',
        },
        {
          ref: 'Vorfall-Meldung',
          title: 'Die Evidenz existiert vor der Untersuchung',
          demand:
            'Der Prozessor muss Vorfälle unverzüglich melden und dokumentieren, was geschehen ist — was berührt wurde, wann, von wem. Schweigen ist die Verletzung.',
          answer:
            'Jeder Zugriff lebt bereits in der Audit-Spur. Wenn etwas schiefgeht, ist die Rekonstruktion eine Abfrage, keine Ausgrabung — und die Meldung trägt Fakten statt Entschuldigungen.',
        },
      ],
    },
    'iso-27555': {
      entries: [
        {
          ref: 'ISO/IEC 27555',
          title: 'Löschen heißt löschen',
          demand:
            'Die Leitlinie harmonisiert das Vokabular: Löschung ist die physikalische Unmöglichkeit der Wiederherstellung — nicht eine Zeile verstecken, nicht ein Flag in einer Spalte. Und sie verlangt Regeln: was gelöscht wird, wann, mit wessen Autorität.',
          answer:
            'Crypto-Shredding macht die Definition physikalisch: die Anonymisierung zerstört das Schlüsselmaterial, und der verbleibende Ciphertext ist Rauschen für jeden, für immer. Der Datensatz verschwindet nicht aus der Tabelle — die Möglichkeit, ihn zu lesen, verschwindet aus dem Universum.',
        },
        {
          ref: 'Kopien, Replikas, Backups',
          title: 'Löschung, die dorthin reicht, wo Operationen nicht können',
          demand:
            'Die Leitlinie ist explizit bei Kopien: eine Löschung, die an der Produktionsdatenbank halt macht, ist keine Löschung. Replikas, Exporte und Backups müssen folgen — jedes einzelne.',
          answer:
            'Hier zahlt die Verschlüsselung pro Datensatz ihre tiefste Dividende: Backups enthalten nur Ciphertext, also löscht die Zerstörung der Schlüssel jede Kopie auf einen Schlag — einschließlich der Backup-Dateien, die niemand rechtzeitig hätte erreichen können. Konstruktion reicht, wo Operationen nicht können.',
        },
        {
          ref: 'Dokumentierte Löschung',
          title: 'Der Beweis ist Teil der Löschung',
          demand:
            'Die Leitlinie macht die Dokumentation zum Teil des Aktes selbst: was gelöscht wurde, wann, wie, mit wessen Autorität. Eine undokumentierte Löschung ist eine Löschung, die du nicht verteidigen kannst.',
          answer:
            'Die Anonymisierungsaktion schreibt ihre eigene Evidenz: ein Write-once-Audit-Eintrag, der beim Schreiben versiegelte Zeitstempel, der eingefrorene Akteur. Der Beweis existiert, bevor ihn jemand verlangt — der einzige Moment, in dem ein Beweis etwas wert ist.',
        },
      ],
      scopeNote:
        'ISO/IEC 27555:2021 ist das Referenzvokabular — die zweite Edition lag Ende 2026 als FDIS vor: die Terminologie ist stabil, das Design folgt ihr.',
    },
    'eu-data-act': {
      entries: [
        {
          ref: 'VO (EU) 2023/2854',
          title: 'Zugang zu deinen Daten ist ein Recht',
          demand:
            'Das Gesetz macht Zugang strukturell: wer ein Produkt oder einen Dienst nutzt, kann die erzeugten Daten erhalten — in strukturierter, gängiger, maschinenlesbarer Form, ohne Reibung und ohne Gatekeeper.',
          answer:
            'Export in PrimeBrick ist Mechanik, kein Gefallen: maschinenlesbare Bundles, gebaut von derselben Cross-Store-Sammlung, die Auskunftsanfragen beantwortet. Das Format ist absichtlich langweilig — es ist dafür gemacht, von dem gelesen zu werden, was als Nächstes kommt.',
        },
        {
          ref: 'Anbieterwechsel',
          title: 'Der Ausgang war offen, bevor du eintratst',
          demand:
            'Ein ganzes Kapitel attackiert Lock-in: Anbieter müssen die Hindernisse beseitigen — vertraglich, technisch, ökonomisch — die den Wechsel unmöglich machen. Der Ausstieg wird eine geplante Fähigkeit, kein Unfall.',
          answer:
            'PrimeBrick ist Open Source und self-hosted: die Datenbank ist Standard-PostgreSQL auf deinen Maschinen, der Code ist öffentlich, die Exporte sind maschinenlesbar. Es gibt nichts, dem man entkommen müsste — Lock-in braucht ein Schloss.',
        },
        {
          ref: 'Interoperabilität',
          title: 'Integration ist kein Reverse Engineering',
          demand:
            'Das Gesetz treibt Interoperabilität voran: Daten müssen zwischen Diensten wandern können, ohne alles neu zu bauen — Formate, Schnittstellen und Semantik müssen zusammen reisen.',
          answer:
            'Die Plattform ist API-first mit einem öffentlichen SDK — dieselben Schnittstellen, die das Produkt selbst nutzt, dokumentiert und versioniert. Wer auf deinen Daten aufbaut, beginnt bei der Spezifikation, nicht beim Hex-Dump.',
        },
      ],
    },
  },
};

const fr: PrivacySectionsCopy = {
  whatLabel: 'Ce que la loi exige',
  howLabel: 'Comment la plateforme répond',
  sections: {
    'ccpa-cpra': {
      entries: [
        {
          ref: '§1798.110–115',
          title: 'Savoir et recevoir',
          demand:
            'Le consommateur peut exiger de savoir exactement quelles données personnelles ont été collectées sur lui — et les recevoir sous une forme portable et lisible par machine. L’horloge est légale : 45 jours, une extension, pas de silence.',
          answer:
            'La même machinerie que décrit la section GDPR — intake, vérification d’identité, collecte cross-store, bundle d’export. Une seule construction sert les deux lois : l’accès n’est pas une fonctionnalité par juridiction, c’est une propriété de la façon dont les données sont conservées.',
        },
        {
          ref: '§1798.105',
          title: 'L’effacement sur demande',
          demand:
            'Le consommateur peut exiger l’effacement de ses données personnelles, avec des exceptions étroites. Et effacé doit vouloir dire effacé — pas caché, pas archivé.',
          answer:
            'La même orchestration d’effacement que l’article 17 du GDPR — crypto-shredding au point de déchiffrement, cascade sur les enregistrements possédés, évidence écrite une seule fois. Le mécanisme se répète non parce qu’il a été copié, mais parce que l’effacement est un seul problème physique.',
        },
        {
          ref: '§1798.120/.135',
          title: 'L’opt-out et le signal GPC',
          demand:
            'Le consommateur peut refuser la vente ou le partage de ses données — et le signal Global Privacy Control du navigateur doit être honoré automatiquement, sans un clic.',
          answer:
            'Vendre des données est la décision commerciale du déployeur, jamais de la plateforme — mais honorer le refus est mécanique : des enregistrements de consentement qui schématisent le choix, et un middleware qui lit le signal à l’entrée. L’obligation devient exécutable au lieu d’être aspirationnelle.',
        },
        {
          ref: '§1798.121',
          title: 'Les données sensibles, limitées par construction',
          demand:
            'Le CPRA ajoute une catégorie plus affûtée — sensitive personal information : identifiants, localisation précise, identifiants gouvernementaux. Le consommateur peut exiger que leur usage soit limité au strict nécessaire.',
          answer:
            'Dans PrimeBrick, les colonnes sensibles sont déclarées @FieldSecured : chiffrées par enregistrement, lisibles uniquement derrière des grants par colonne, exclues des exports sans le droit explicite. La limitation n’est pas une politique que quelqu’un doit se rappeler — c’est la forme de la donnée elle-même.',
        },
      ],
    },
    'iso-27701': {
      entries: [
        {
          ref: 'ISO/IEC 27701',
          title: 'La vie privée comme système, pas comme effort',
          demand:
            'La norme étend le système de management de la sécurité à la vie privée : tout traitement de données personnelles doit vivre dans un système — rôles, enregistrements, évidences — qu’un auditeur peut inspecter à tout moment. Pas des documents écrits une fois : de l’évidence produite en continu.',
          answer:
            'PrimeBrick produit de l’évidence comme sous-produit de l’opération : chaque accès journalisé dans une trace write-once, chaque modification avec son avant et son après, chaque effacement avec son timestamp scellé. L’audit ne commence pas quand l’auditeur arrive — il ne s’est jamais arrêté.',
        },
        {
          ref: 'Annexe A · responsable / Annexe B · sous-traitant',
          title: 'Deux rôles, une mécanique',
          demand:
            'Les annexes divisent les contrôles par rôle : ce que tu dois en tant que responsable décidant pourquoi les données sont traitées, ce que tu dois en tant que sous-traitant exécutant les instructions d’un autre.',
          answer:
            'Quel que soit le rôle du déployeur, les contrôles attendent des mécanismes — chiffrement, effacement, export, journalisation des accès — et ces mécanismes sont dans la plateforme. Le rôle est un contrat ; la mécanique est construction.',
        },
      ],
      scopeNote:
        'ISO/IEC 27701 certifie les organisations, pas les produits. Aucun logiciel ne peut être « certifié 27701 » — qui le promet vend de la fiction. Ce qu’une plateforme peut faire, c’est rendre chaque contrôle exécutable. C’est ce qu’il y a ici.',
    },
    'iso-27018': {
      entries: [
        {
          ref: 'ISO/IEC 27018',
          title: 'Tes données ne sont jamais le produit',
          demand:
            'Le code de conduite lie le fournisseur cloud : les données personnelles ne sont utilisées que pour le service convenu — jamais pour la publicité, jamais pour le profilage, jamais un modèle économique caché derrière le service.',
          answer:
            'PrimeBrick tourne sur ton infrastructure : il n’y a pas de cloud tiers derrière le déploiement qui monétise ce qu’il héberge. L’interdiction n’a pas besoin d’une clause contractuelle — elle vaut par l’endroit où le logiciel tourne physiquement.',
        },
        {
          ref: 'Restitution & effacement en fin de contrat',
          title: 'Rien à restituer — rien n’est jamais sorti',
          demand:
            'En fin de contrat, les données doivent être restituées et effacées — toutes, de façon démontrable, y compris les copies que le fournisseur a dispersées dans son infrastructure.',
          answer:
            'La base de données est à toi, les sauvegardes sont à toi, les clés sont à toi : la garde ne quitte jamais tes machines. Il n’y a rien à restituer parce que rien n’est jamais sorti — et là où il faut détruire, la machinerie d’effacement répond.',
        },
        {
          ref: 'Notification d’incidents',
          title: 'L’évidence existe avant l’enquête',
          demand:
            'Le fournisseur doit notifier les incidents sans délai et documenter ce qui s’est passé — ce qui a été touché, quand, par qui. Le silence est la violation.',
          answer:
            'Chaque accès vit déjà dans la trace d’audit. Quand quelque chose tourne mal, la reconstruction est une requête, pas une excavation — et la notification porte des faits au lieu d’excuses.',
        },
      ],
    },
    'iso-27555': {
      entries: [
        {
          ref: 'ISO/IEC 27555',
          title: 'Effacer veut dire effacer',
          demand:
            'La ligne directrice harmonise le vocabulaire : l’effacement est l’impossibilité physique de récupération — pas cacher une ligne, pas un flag dans une colonne. Et elle exige des règles : quoi est effacé, quand, avec l’autorité de qui.',
          answer:
            'Le crypto-shredding rend la définition physique : l’anonymisation détruit le matériel des clés, et le ciphertext restant est du bruit pour quiconque, pour toujours. L’enregistrement ne disparaît pas de la table — la possibilité de le lire disparaît de l’univers.',
        },
        {
          ref: 'Copies, réplicas, sauvegardes',
          title: 'L’effacement qui atteint là où les opérations ne peuvent pas',
          demand:
            'La ligne directrice est explicite sur les copies : un effacement qui s’arrête à la base de production n’est pas un effacement. Réplicas, exports et sauvegardes doivent suivre — chacun d’eux.',
          answer:
            'C’est là que le chiffrement par enregistrement paie son dividende le plus profond : les sauvegardes ne contiennent que du ciphertext, donc détruire les clés efface chaque copie en un seul coup — y compris les fichiers de sauvegarde que personne n’aurait pu atteindre à temps. La construction atteint là où les opérations ne peuvent pas.',
        },
        {
          ref: 'Effacement documenté',
          title: 'La preuve fait partie de l’effacement',
          demand:
            'La ligne directrice fait de la documentation une partie de l’acte lui-même : quoi a été effacé, quand, comment, avec l’autorité de qui. Un effacement non documenté est un effacement que tu ne peux pas défendre.',
          answer:
            'L’action d’anonymisation écrit sa propre évidence : une entrée d’audit write-once, le timestamp scellé au moment de l’écriture, l’acteur figé. La preuve existe avant que quiconque la demande — le seul moment où une preuve vaut quelque chose.',
        },
      ],
      scopeNote:
        'ISO/IEC 27555:2021 est le vocabulaire de référence — la deuxième édition était en FDIS fin 2026 : la terminologie est stable, le design la suit.',
    },
    'eu-data-act': {
      entries: [
        {
          ref: 'Règl. (UE) 2023/2854',
          title: 'L’accès à tes données est un droit',
          demand:
            'La loi rend l’accès structurel : qui utilise un produit ou un service peut obtenir les données qu’il génère — sous une forme structurée, couramment utilisée, lisible par machine, sans friction et sans gatekeeper.',
          answer:
            'L’export dans PrimeBrick est mécanique, pas une faveur : des bundles lisibles par machine construits par la même collecte cross-store qui répond aux demandes d’accès. Le format est ennuyeux exprès — il est fait pour être lu par ce qui vient ensuite.',
        },
        {
          ref: 'Changement de fournisseur',
          title: 'La sortie était ouverte avant que tu entres',
          demand:
            'Un chapitre entier attaque le lock-in : les fournisseurs doivent supprimer les obstacles — contractuels, techniques, économiques — qui rendent le changement impossible. La sortie devient une capacité conçue, pas un accident.',
          answer:
            'PrimeBrick est open source et self-hosted : la base de données est du PostgreSQL standard sur tes machines, le code est public, les exports sont lisibles par machine. Il n’y a rien dont il faille s’échapper — le lock-in exige une serrure.',
        },
        {
          ref: 'Interopérabilité',
          title: 'Intégrer n’est pas du reverse engineering',
          demand:
            'La loi pousse l’interopérabilité : les données doivent circuler entre services sans tout reconstruire de zéro — formats, interfaces et sémantique doivent voyager ensemble.',
          answer:
            'La plateforme est API-first avec un SDK public — les mêmes interfaces que le produit lui-même utilise, documentées et versionnées. Qui construit sur tes données part de la spécification, pas d’un hex dump.',
        },
      ],
    },
  },
};

const es: PrivacySectionsCopy = {
  whatLabel: 'Lo que exige la ley',
  howLabel: 'Cómo responde la plataforma',
  sections: {
    'ccpa-cpra': {
      entries: [
        {
          ref: '§1798.110–115',
          title: 'Saber y recibir',
          demand:
            'El consumidor puede exigir saber exactamente qué datos personales se han recopilado sobre él — y recibirlos en forma portátil y legible por máquina. El reloj es legal: 45 días, una prórroga, nada de silencio.',
          answer:
            'La misma maquinaria que describe la sección GDPR — intake, verificación de identidad, recolección cross-store, bundle de exportación. Una sola construcción sirve a ambas leyes: el acceso no es una funcionalidad por jurisdicción, es una propiedad de cómo se custodian los datos.',
        },
        {
          ref: '§1798.105',
          title: 'La eliminación a petición',
          demand:
            'El consumidor puede exigir la eliminación de sus datos personales, con excepciones limitadas. Y eliminado debe significar eliminado — no oculto, no archivado.',
          answer:
            'La misma orquestación de borrado del Art. 17 del GDPR — crypto-shredding en la costura de descifrado, cascada sobre los registros poseídos, evidencia escrita una sola vez. El mecanismo se repite no porque se haya copiado, sino porque el borrado es un único problema físico.',
        },
        {
          ref: '§1798.120/.135',
          title: 'La exclusión y la señal GPC',
          demand:
            'El consumidor puede negarse a la venta o cesión de sus datos — y la señal Global Privacy Control del navegador debe ser honrada automáticamente, sin un clic.',
          answer:
            'Vender datos es la decisión de negocio de quien despliega, nunca de la plataforma — pero honrar el rechazo es mecánica: registros de consentimiento que esquematizan la elección y un middleware que lee la señal en la entrada. La obligación se vuelve ejecutable en lugar de aspiracional.',
        },
        {
          ref: '§1798.121',
          title: 'Los datos sensibles, limitados por construcción',
          demand:
            'El CPRA añade una categoría más afilada — sensitive personal information: credenciales, ubicación precisa, identificadores gubernamentales. El consumidor puede exigir que su uso se limite a lo estrictamente necesario.',
          answer:
            'En PrimeBrick las columnas sensibles se declaran @FieldSecured: cifradas por registro, legibles solo tras grants por columna, excluidas de las exportaciones sin el derecho explícito. La limitación no es una política que alguien deba recordar — es la forma del propio dato.',
        },
      ],
    },
    'iso-27701': {
      entries: [
        {
          ref: 'ISO/IEC 27701',
          title: 'La privacidad como sistema, no como esfuerzo',
          demand:
            'La norma extiende el sistema de gestión de seguridad a la privacidad: todo tratamiento de datos personales debe vivir dentro de un sistema — roles, registros, evidencias — que un auditor pueda inspeccionar en cualquier momento. No documentos escritos una vez: evidencia producida en continuo.',
          answer:
            'PrimeBrick produce evidencia como subproducto de la operación: cada acceso registrado en una estela write-once, cada cambio con su antes y su después, cada borrado con su timestamp sellado. La auditoría no empieza cuando llega el auditor — nunca se ha detenido.',
        },
        {
          ref: 'Anexo A · responsable / Anexo B · encargado',
          title: 'Dos roles, una mecánica',
          demand:
            'Los anexos dividen los controles por rol: lo que debes como responsable que decide por qué se tratan los datos, lo que debes como encargado que ejecuta las instrucciones de otro.',
          answer:
            'Sea cual sea el rol de quien despliega, los controles esperan mecanismos — cifrado, borrado, exportación, registro de accesos — y esos mecanismos están dentro de la plataforma. El rol es un contrato; la mecánica es construcción.',
        },
      ],
      scopeNote:
        'ISO/IEC 27701 certifica organizaciones, no productos. Ningún software puede estar «certificado 27701» — quien lo promete vende humo. Lo que una plataforma puede hacer es volver ejecutable cada control. Eso es lo que hay aquí.',
    },
    'iso-27018': {
      entries: [
        {
          ref: 'ISO/IEC 27018',
          title: 'Tus datos nunca son el producto',
          demand:
            'El código de conducta vincula al proveedor cloud: los datos personales se usan solo para el servicio acordado — nunca para publicidad, nunca para perfilado, nunca un modelo de negocio oculto detrás del servicio.',
          answer:
            'PrimeBrick corre sobre tu infraestructura: no hay una nube de terceros detrás del despliegue monetizando lo que hospeda. La prohibición no necesita una cláusula contractual — vale por dónde físicamente corre el software.',
        },
        {
          ref: 'Devolución y borrado al fin del contrato',
          title: 'Nada que devolver — nada salió jamás',
          demand:
            'Al final del contrato los datos deben ser devueltos y eliminados — todos, demostrablemente, incluidas las copias que el proveedor dispersó por su infraestructura.',
          answer:
            'La base de datos es tuya, los backups son tuyos, las claves son tuyas: la custodia nunca abandona tus máquinas. No hay nada que devolver porque nada salió jamás — y donde hace falta destruir, responde la maquinaria de borrado.',
        },
        {
          ref: 'Notificación de incidentes',
          title: 'La evidencia existe antes de la investigación',
          demand:
            'El proveedor debe notificar los incidentes sin demora y documentar qué ocurrió — qué se tocó, cuándo, por quién. El silencio es la violación.',
          answer:
            'Cada acceso ya vive en la estela de auditoría. Cuando algo sale mal la reconstrucción es una consulta, no una excavación — y la notificación trae hechos en lugar de disculpas.',
        },
      ],
    },
    'iso-27555': {
      entries: [
        {
          ref: 'ISO/IEC 27555',
          title: 'Borrar significa borrar',
          demand:
            'La guía armoniza el vocabulario: el borrado es la imposibilidad física de recuperación — no esconder una fila, no un flag en una columna. Y exige reglas: qué se borra, cuándo, con la autoridad de quién.',
          answer:
            'El crypto-shredding vuelve física la definición: la anonimización destruye el material de las claves, y el ciphertext que queda es ruido para cualquiera, para siempre. El registro no desaparece de la tabla — la posibilidad de leerlo desaparece del universo.',
        },
        {
          ref: 'Copias, réplicas, backups',
          title: 'El borrado que llega donde las operaciones no pueden',
          demand:
            'La guía es explícita sobre las copias: un borrado que se detiene en la base de producción no es borrado. Réplicas, exportaciones y backups deben seguir — todas y cada una.',
          answer:
            'Aquí es donde el cifrado por registro paga su dividendo más profundo: los backups contienen solo ciphertext, así que destruir las claves borra cada copia de un solo golpe — incluidos los archivos de backup que nadie habría podido alcanzar a tiempo. La construcción llega donde las operaciones no pueden.',
        },
        {
          ref: 'Borrado documentado',
          title: 'La prueba es parte del borrado',
          demand:
            'La guía hace de la documentación parte del acto mismo: qué se borró, cuándo, cómo, con la autoridad de quién. Un borrado sin documentar es un borrado que no puedes defender.',
          answer:
            'La acción de anonimización escribe su propia evidencia: una entrada de auditoría write-once, el timestamp sellado al escribir, el actor congelado. La prueba existe antes de que nadie la pida — el único momento en que una prueba vale algo.',
        },
      ],
      scopeNote:
        'ISO/IEC 27555:2021 es el vocabulario de referencia — la segunda edición estaba en FDIS a finales de 2026: la terminología es estable, el diseño la sigue.',
    },
    'eu-data-act': {
      entries: [
        {
          ref: 'Reg. (UE) 2023/2854',
          title: 'El acceso a tus datos es un derecho',
          demand:
            'La ley hace estructural el acceso: quien usa un producto o servicio puede obtener los datos que genera — en forma estructurada, de uso común, legible por máquina, sin fricción y sin gatekeepers.',
          answer:
            'La exportación en PrimeBrick es mecánica, no un favor: bundles legibles por máquina construidos por la misma recolección cross-store que responde a las peticiones de acceso. El formato es aburrido a propósito — está hecho para ser leído por lo que venga después.',
        },
        {
          ref: 'Cambio de proveedor',
          title: 'La salida estaba abierta antes de que entraras',
          demand:
            'Un capítulo entero ataca el lock-in: los proveedores deben eliminar los obstáculos — contractuales, técnicos, económicos — que hacen imposible cambiar. La salida se convierte en una capacidad diseñada, no en un accidente.',
          answer:
            'PrimeBrick es open source y self-hosted: la base de datos es PostgreSQL estándar en tus máquinas, el código es público, las exportaciones son legibles por máquina. No hay nada de lo que escapar — el lock-in requiere una cerradura.',
        },
        {
          ref: 'Interoperabilidad',
          title: 'Integrar no es ingeniería inversa',
          demand:
            'La ley empuja la interoperabilidad: los datos deben moverse entre servicios sin reconstruir todo desde cero — formatos, interfaces y semántica deben viajar juntos.',
          answer:
            'La plataforma es API-first con un SDK público — las mismas interfaces que el propio producto usa, documentadas y versionadas. Quien construye sobre tus datos parte de la especificación, no de un volcado hexadecimal.',
        },
      ],
    },
  },
};

const pt: PrivacySectionsCopy = {
  whatLabel: 'O que a lei exige',
  howLabel: 'Como a plataforma responde',
  sections: {
    'ccpa-cpra': {
      entries: [
        {
          ref: '§1798.110–115',
          title: 'Saber e receber',
          demand:
            'O consumidor pode exigir saber exatamente que dados pessoais foram recolhidos sobre si — e recebê-los em forma portátil e legível por máquina. O relógio é legal: 45 dias, uma extensão, nada de silêncio.',
          answer:
            'A mesma maquinaria que a secção GDPR descreve — intake, verificação de identidade, recolha cross-store, bundle de exportação. Uma única construção serve ambas as leis: o acesso não é uma funcionalidade por jurisdição, é uma propriedade de como os dados são guardados.',
        },
        {
          ref: '§1798.105',
          title: 'A eliminação a pedido',
          demand:
            'O consumidor pode exigir a eliminação dos seus dados pessoais, com exceções limitadas. E eliminado tem de significar eliminado — não escondido, não arquivado.',
          answer:
            'A mesma orquestração de eliminação do Art. 17 do GDPR — crypto-shredding na costura de decifração, cascata sobre os registos possuídos, evidência escrita uma única vez. O mecanismo repete-se não porque foi copiado, mas porque a eliminação é um único problema físico.',
        },
        {
          ref: '§1798.120/.135',
          title: 'O opt-out e o sinal GPC',
          demand:
            'O consumidor pode recusar a venda ou partilha dos seus dados — e o sinal Global Privacy Control do navegador deve ser honrado automaticamente, sem um clique.',
          answer:
            'Vender dados é a decisão de negócio de quem faz o deploy, nunca da plataforma — mas honrar a recusa é mecânica: registos de consentimento que esquematizam a escolha e um middleware que lê o sinal à entrada. A obrigação torna-se executável em vez de aspiracional.',
        },
        {
          ref: '§1798.121',
          title: 'Os dados sensíveis, limitados por construção',
          demand:
            'O CPRA adiciona uma categoria mais afiada — sensitive personal information: credenciais, localização precisa, identificadores governamentais. O consumidor pode exigir que o seu uso seja limitado ao estritamente necessário.',
          answer:
            'No PrimeBrick as colunas sensíveis são declaradas @FieldSecured: cifradas por registo, legíveis apenas atrás de grants por coluna, excluídas das exportações sem o direito explícito. A limitação não é uma política que alguém tenha de lembrar — é a forma do próprio dado.',
        },
      ],
    },
    'iso-27701': {
      entries: [
        {
          ref: 'ISO/IEC 27701',
          title: 'A privacidade como sistema, não como esforço',
          demand:
            'A norma estende o sistema de gestão de segurança à privacidade: todo o tratamento de dados pessoais deve viver dentro de um sistema — papéis, registos, evidências — que um auditor possa inspecionar a qualquer momento. Não documentos escritos uma vez: evidência produzida em contínuo.',
          answer:
            'O PrimeBrick produz evidência como subproduto da operação: cada acesso registado num rasto write-once, cada alteração com o seu antes e o seu depois, cada eliminação com o seu timestamp selado. A auditoria não começa quando o auditor chega — nunca parou.',
        },
        {
          ref: 'Anexo A · controlador / Anexo B · processador',
          title: 'Dois papéis, uma mecânica',
          demand:
            'Os anexos dividem os controlos por papel: o que deves como controlador que decide porque os dados são tratados, o que deves como processador que executa as instruções de outrem.',
          answer:
            'Seja qual for o papel de quem faz o deploy, os controlos esperam mecanismos — cifragem, eliminação, exportação, registo de acessos — e esses mecanismos estão dentro da plataforma. O papel é um contrato; a mecânica é construção.',
        },
      ],
      scopeNote:
        'ISO/IEC 27701 certifica organizações, não produtos. Nenhum software pode ser “certificado 27701” — quem o promete vende fumaça. O que uma plataforma pode fazer é tornar cada controlo executável. É o que está aqui.',
    },
    'iso-27018': {
      entries: [
        {
          ref: 'ISO/IEC 27018',
          title: 'Os teus dados nunca são o produto',
          demand:
            'O código de conduta vincula o fornecedor cloud: os dados pessoais são usados apenas para o serviço acordado — nunca para publicidade, nunca para profiling, nunca um modelo de negócio escondido atrás do serviço.',
          answer:
            'O PrimeBrick corre na tua infraestrutura: não há uma cloud de terceiros atrás do deployment a monetizar o que hospeda. A proibição não precisa de uma cláusula contratual — vale por onde o software fisicamente corre.',
        },
        {
          ref: 'Devolução e eliminação no fim do contrato',
          title: 'Nada a devolver — nada saiu jamais',
          demand:
            'No fim do contrato os dados devem ser devolvidos e eliminados — todos, demonstravelmente, incluindo as cópias que o fornecedor espalhou pela sua infraestrutura.',
          answer:
            'A base de dados é tua, os backups são teus, as chaves são tuas: a custódia nunca sai das tuas máquinas. Não há nada a devolver porque nada saiu jamais — e onde é preciso destruir, responde a maquinaria de eliminação.',
        },
        {
          ref: 'Notificação de incidentes',
          title: 'A evidência existe antes da investigação',
          demand:
            'O fornecedor deve notificar os incidentes sem demora e documentar o que aconteceu — o que foi tocado, quando, por quem. O silêncio é a violação.',
          answer:
            'Cada acesso já vive no rasto de auditoria. Quando algo corre mal a reconstrução é uma consulta, não uma escavação — e a notificação traz factos em vez de desculpas.',
        },
      ],
    },
    'iso-27555': {
      entries: [
        {
          ref: 'ISO/IEC 27555',
          title: 'Eliminar significa eliminar',
          demand:
            'A linha orientadora harmoniza o vocabulário: eliminação é a impossibilidade física de recuperação — não esconder uma linha, não um flag numa coluna. E exige regras: o que é eliminado, quando, com a autoridade de quem.',
          answer:
            'O crypto-shredding torna a definição física: a anonimização destrói o material das chaves, e o ciphertext que sobra é ruído para qualquer um, para sempre. O registo não desaparece da tabela — a possibilidade de o ler desaparece do universo.',
        },
        {
          ref: 'Cópias, réplicas, backups',
          title: 'A eliminação que chega onde as operações não podem',
          demand:
            'A linha orientadora é explícita sobre as cópias: uma eliminação que pára na base de produção não é eliminação. Réplicas, exportações e backups têm de seguir — todas e cada uma.',
          answer:
            'É aqui que a cifragem por registo paga o seu dividendo mais profundo: os backups contêm apenas ciphertext, logo destruir as chaves elimina cada cópia de uma só vez — incluindo os ficheiros de backup que ninguém poderia ter alcançado a tempo. A construção chega onde as operações não podem.',
        },
        {
          ref: 'Eliminação documentada',
          title: 'A prova faz parte da eliminação',
          demand:
            'A linha orientadora torna a documentação parte do próprio ato: o que foi eliminado, quando, como, com a autoridade de quem. Uma eliminação não documentada é uma eliminação que não podes defender.',
          answer:
            'A ação de anonimização escreve a sua própria evidência: uma entrada de auditoria write-once, o timestamp selado no momento da escrita, o ator congelado. A prova existe antes de alguém a pedir — o único momento em que uma prova vale alguma coisa.',
        },
      ],
      scopeNote:
        'ISO/IEC 27555:2021 é o vocabulário de referência — a segunda edição estava em FDIS no final de 2026: a terminologia é estável, o design segue-a.',
    },
    'eu-data-act': {
      entries: [
        {
          ref: 'Reg. (UE) 2023/2854',
          title: 'O acesso aos teus dados é um direito',
          demand:
            'A lei torna o acesso estrutural: quem usa um produto ou serviço pode obter os dados que gera — em forma estruturada, de uso comum, legível por máquina, sem fricção e sem gatekeepers.',
          answer:
            'A exportação no PrimeBrick é mecânica, não um favor: bundles legíveis por máquina construídos pela mesma recolha cross-store que responde aos pedidos de acesso. O formato é aborrecido de propósito — é feito para ser lido pelo que vier a seguir.',
        },
        {
          ref: 'Mudança de fornecedor',
          title: 'A saída estava aberta antes de entrares',
          demand:
            'Um capítulo inteiro ataca o lock-in: os fornecedores devem remover os obstáculos — contratuais, técnicos, económicos — que tornam impossível mudar. A saída torna-se uma capacidade desenhada, não um acidente.',
          answer:
            'O PrimeBrick é open source e self-hosted: a base de dados é PostgreSQL standard nas tuas máquinas, o código é público, as exportações são legíveis por máquina. Não há nada de onde fugir — o lock-in exige uma fechadura.',
        },
        {
          ref: 'Interoperabilidade',
          title: 'Integrar não é engenharia reversa',
          demand:
            'A lei empurra a interoperabilidade: os dados devem mover-se entre serviços sem reconstruir tudo do zero — formatos, interfaces e semântica devem viajar juntos.',
          answer:
            'A plataforma é API-first com um SDK público — as mesmas interfaces que o próprio produto usa, documentadas e versionadas. Quem constrói sobre os teus dados parte da especificação, não de um hex dump.',
        },
      ],
    },
  },
};

const COPY: Record<LangCode, PrivacySectionsCopy | undefined> = {
  en,
  it,
  de,
  fr,
  es,
  pt,
};

export function getPrivacySectionsCopy(lang: LangCode): PrivacySectionsCopy {
  return COPY[lang] ?? en;
}
