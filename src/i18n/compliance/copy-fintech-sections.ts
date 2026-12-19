/**
 * Fintech sections deep content — the fintech sector page full stamp (user
 * 2026-12-19: "carina, avanti il prossimo"). Three acronyms, three entries
 * each. BINDING TRUTH FRAMES (plan P23, lines 454/456/466/375): GLBA partial
 * (MFA/RBAC/audit/FLE exist; assurance floor, disposal, inventory, anomaly
 * monitoring, tenant isolation missing); PCI DSS partial (applies only when
 * cardholder data in scope, no assessment); DORA ABSENT — entries answer with
 * architectural facts only, scopeNote claims no alignment. Answers in present
 * tense only where mechanisms exist; honest scope notes refuse the compliance
 * badges verbatim. All six languages.
 */
import type { LangCode } from '../translations';
import type { MechanismEntry } from './copy-privacy-sections';

export type FintechSectionKey = 'glba' | 'pci-dss' | 'dora';

export interface FintechSectionContent {
  entries: MechanismEntry[];
  scopeNote?: string;
}

export interface FintechSectionsCopy {
  whatLabel: string;
  howLabel: string;
  sections: Record<FintechSectionKey, FintechSectionContent>;
}

const en: FintechSectionsCopy = {
  whatLabel: 'What the law demands',
  howLabel: 'What exists in the platform',
  sections: {
    glba: {
      entries: [
        {
          ref: '16 CFR §314.4(c)(1)',
          title: 'Access control per action on customer information',
          demand:
            'The Safeguards Rule requires access controls on customer information: authenticate users, limit access to what each one needs, review it periodically. Not a role label on a login screen — control over who reaches what, every time.',
          answer:
            'Every call in PrimeBrick passes the grant gate — permission for that action on that entity, checked every time. Access is attributed, never ambient: the actor is frozen into the record of every event at the moment it happens.',
        },
        {
          ref: '16 CFR §314.4(c)(1)(ii)',
          title: 'Multi-factor authentication as a real mechanism',
          demand:
            'Multi-factor authentication for any individual accessing customer information, unless the qualified individual approves equivalent controls in writing. The rule names the mechanism, not the intention.',
          answer:
            'Passkeys and MFA step-up are platform mechanisms in production: phishing-resistant WebAuthn at the identity layer, step-up challenges before sensitive operations, brute-force progressive lockout. The mechanisms are real — the honest note below names what is still missing.',
        },
        {
          ref: '16 CFR §314.4(c)(3)',
          title: 'Encryption of customer information, at rest and in transit',
          demand:
            'Encrypt customer information wherever it lives — at rest and in transmission — or document equivalent measures approved in writing. The information must be unreadable to anyone without the key.',
          answer:
            'PrimeBrick encrypts field by field inside the database itself: the columns carrying customer financial information are ciphertext envelopes, keys live in the vault. Encryption is not a perimeter you configure — it is the shape of the data.',
        },
      ],
      scopeNote:
        'GLBA readiness is not a badge a product can carry — the Safeguards Rule binds financial institutions and their service providers as organizations, with their risk assessments, training and incident plans. What exists here is the technical half. What is still missing from the platform — the declarative MFA-assurance floor (today enforcement is per-route opt-in), disposal enforcement within two years, inventory machinery, anomaly monitoring, tenant isolation — is being built in the open, and until it exists we do not use the words “GLBA compliant”. Neither should anyone selling you software.',
    },
    'pci-dss': {
      entries: [
        {
          ref: 'Req. 3.4',
          title: 'Cardholder data unreadable wherever it is stored',
          demand:
            'Render the PAN unreadable anywhere it is stored — truncation, tokenization or strong cryptography with key management. The requirement assumes the card data is there, and it must be defensible when the assessor arrives.',
          answer:
            'Field-level encryption is the construction: declare a column secured and what the database holds is a ciphertext envelope — the PAN never rests in plaintext. A dump of the cardholder table without the vault is noise, in the assessor’s hands as in the attacker’s.',
        },
        {
          ref: 'Req. 3.5 · 3.6',
          title: 'Keys in their own custody, separated from the data',
          demand:
            'Cryptographic keys must be protected: stored in the fewest possible locations, separated from the data they encrypt, managed with documented procedures. The key must not travel with the ciphertext it unlocks.',
          answer:
            'Keys live in the vault — a separate custody with its own rotation versions — while ciphertext lives in the database. Neither half alone reveals anything: the database without the vault is noise, the vault without the data unlocks nothing. Separation is the architecture, not a procedure.',
        },
        {
          ref: 'Req. 7 · 8',
          title: 'Need-to-know access, identity that cannot be borrowed',
          demand:
            'Restrict access by need-to-know (Req. 7) and identify every user uniquely with strong authentication — MFA into the cardholder data environment (Req. 8).',
          answer:
            'The grant gate checks permission for that action on that entity on every call — need-to-know expressed as a mechanism. Identity is phishing-resistant passkeys with MFA step-up: every access is attributable to a person at the moment it happens, and the attribution is sealed write-once.',
        },
      ],
      scopeNote:
        'PCI DSS is a contractual industry standard, not a law — and it applies only when cardholder data is actually in scope for your system. No PCI assessment of PrimeBrick exists, because assessments audit environments, not products. What exists here is the technical half relevant to some requirements. Nobody can sell you “PCI compliant” in a box; anyone who does is selling smoke.',
    },
    dora: {
      entries: [
        {
          ref: 'Art. 28 — exit strategies',
          title: 'The exit is structural, not contractual',
          demand:
            'Financial entities must maintain exit strategies for critical ICT providers: substitutability, documented plans, no unbreakable dependency. The law assumes lock-in is the default and regulates against it.',
          answer:
            'There is nothing to escape from: PrimeBrick is MIT open source, the database is standard PostgreSQL, everything runs on infrastructure you chose. The substitutability the law asks you to document is not a clause you negotiate — it is the material the system is built from.',
        },
        {
          ref: 'Art. 6–9 — resilience',
          title: 'No runtime dependency on the vendor',
          demand:
            'Digital operational resilience: the entity must keep operating through ICT disruption, including the disruption of its providers. Dependency chains are examined link by link.',
          answer:
            'The platform vendor is absent from the runtime path: no vendor cloud in the data path, no proprietary runtime to rent, no telemetry callback. If PrimeBrick-the-company disappeared tonight, your deployment tomorrow morning would be exactly what it is today. One link fewer in the chain — by architecture.',
        },
        {
          ref: 'Art. 10–11 — detection',
          title: 'The facts for the investigation already exist',
          demand:
            'Detect anomalous activities, record ICT incidents, classify and report them within tight deadlines. An investigation under pressure needs facts, not reconstruction.',
          answer:
            'The write-once audit stream seals every event with frozen attribution as it happens — actor, action, timestamp. When an investigation starts the facts are already there; nobody reconstructs anything under pressure. What watches the stream for anomalies is still being built; what cannot be retrofitted — the recording — already exists.',
        },
      ],
      scopeNote:
        'DORA binds financial entities and regulates their ICT third-party risk — no software product is “DORA compliant”, and no readiness mapping of PrimeBrick exists today. What you read above are architectural facts, honestly stated: they matter to the obligations because they remove dependency instead of managing it. Everything else — the registers, the testing programme, the reporting workflows — belongs to the entity that deploys, and we say so before anyone asks.',
    },
  },
};

const it: FintechSectionsCopy = {
  whatLabel: 'Cosa chiede la legge',
  howLabel: 'Cosa esiste nella piattaforma',
  sections: {
    glba: {
      entries: [
        {
          ref: '16 CFR §314.4(c)(1)',
          title: 'Controllo accessi per azione sulle informazioni dei clienti',
          demand:
            'La Safeguards Rule richiede controlli di accesso sulle informazioni dei clienti: autenticare gli utenti, limitare l’accesso a ciò che serve a ciascuno, riesaminarlo periodicamente. Non un’etichetta di ruolo su una schermata di login — controllo su chi raggiunge cosa, ogni volta.',
          answer:
            'Ogni chiamata in PrimeBrick passa il cancello dei grant — permesso per quell’azione su quell’entità, controllato ogni volta. L’accesso è attribuito, mai ambientale: l’attore è congelato nella registrazione di ogni evento nel momento in cui accade.',
        },
        {
          ref: '16 CFR §314.4(c)(1)(ii)',
          title: 'Autenticazione a più fattori come meccanismo reale',
          demand:
            'Autenticazione a più fattori per chiunque acceda alle informazioni dei clienti, salvo controlli equivalenti approvati per iscritto dal qualified individual. La regola nomina il meccanismo, non l’intenzione.',
          answer:
            'Passkey e step-up MFA sono meccanismi di piattaforma in produzione: WebAuthn phishing-resistant allo strato di identità, sfide step-up prima delle operazioni sensibili, lockout progressivo sul brute force. I meccanismi sono reali — la nota onesta qui sotto nomina ciò che ancora manca.',
        },
        {
          ref: '16 CFR §314.4(c)(3)',
          title: 'Cifratura delle informazioni dei clienti, a riposo e in transito',
          demand:
            'Cifrare le informazioni dei clienti ovunque vivano — a riposo e in trasmissione — o documentare misure equivalenti approvate per iscritto. Le informazioni devono essere illeggibili per chiunque non abbia la chiave.',
          answer:
            'PrimeBrick cifra campo per campo dentro il database stesso: le colonne che portano informazioni finanziarie dei clienti sono buste di ciphertext, le chiavi vivono nel vault. La cifratura non è un perimetro che configuri — è la forma dei dati.',
        },
      ],
      scopeNote:
        'La conformità GLBA non è un badge che un prodotto può portare — la Safeguards Rule vincola le istituzioni finanziarie e i loro fornitori come organizzazioni, con le loro valutazioni del rischio, formazione e piani di incidente. Quello che esiste qui è la metà tecnica. Quello che ancora manca alla piattaforma — il pavimento dichiarativo di garanzia MFA (oggi l’enforcement è opt-in per rotta), l’enforcement della distruzione entro due anni, il machinery di inventario, il monitoraggio delle anomalie, l’isolamento dei tenant — è in costruzione alla luce del sole, e finché non esiste noi non usiamo le parole «GLBA compliant». E non dovrebbe farlo nessuno che ti vende software.',
    },
    'pci-dss': {
      entries: [
        {
          ref: 'Req. 3.4',
          title: 'I dati delle carte illeggibili ovunque siano archiviati',
          demand:
            'Rendere il PAN illeggibile ovunque sia archiviato — troncamento, tokenizzazione o crittografia forte con gestione delle chiavi. Il requisito assume che i dati delle carte ci siano, e devono essere difendibili quando arriva l’assessor.',
          answer:
            'La cifratura a livello di campo è la costruzione: dichiara una colonna secured e ciò che il database contiene è una busta di ciphertext — il PAN non riposa mai in chiaro. Un dump della tabella delle carte senza il vault è rumore, nelle mani dell’assessor come in quelle dell’attaccante.',
        },
        {
          ref: 'Req. 3.5 · 3.6',
          title: 'Chiavi in custodia propria, separate dai dati',
          demand:
            'Le chiavi crittografiche devono essere protette: archiviate nel minor numero di posizioni possibile, separate dai dati che cifrano, gestite con procedure documentate. La chiave non deve viaggiare col ciphertext che sblocca.',
          answer:
            'Le chiavi vivono nel vault — una custodia separata con le sue versioni di rotazione — mentre il ciphertext vive nel database. Nessuna delle due metà da sola rivela nulla: il database senza il vault è rumore, il vault senza i dati non sblocca niente. La separazione è l’architettura, non una procedura.',
        },
        {
          ref: 'Req. 7 · 8',
          title: 'Accesso need-to-know, identità che non si presta',
          demand:
            'Limitare l’accesso per need-to-know (Req. 7) e identificare ogni utente univocamente con autenticazione forte — MFA per l’accesso all’ambiente dei dati delle carte (Req. 8).',
          answer:
            'Il cancello dei grant controlla il permesso per quell’azione su quell’entità a ogni chiamata — il need-to-know espresso come meccanismo. L’identità è passkey phishing-resistant con step-up MFA: ogni accesso è attribuibile a una persona nel momento in cui avviene, e l’attribuzione è sigillata write-once.',
        },
      ],
      scopeNote:
        'PCI DSS è uno standard industriale contrattuale, non una legge — e si applica solo quando i dati delle carte sono effettivamente in scope per il tuo sistema. Nessun assessment PCI di PrimeBrick esiste, perché gli assessment auditano ambienti, non prodotti. Quello che esiste qui è la metà tecnica rilevante per alcuni requisiti. Nessuno può venderti «PCI compliant» in scatola; chi lo fa vende fumo.',
    },
    dora: {
      entries: [
        {
          ref: 'Art. 28 — strategie di uscita',
          title: 'L’uscita è strutturale, non contrattuale',
          demand:
            'Le entità finanziarie devono mantenere strategie di uscita dai fornitori ICT critici: sostituibilità, piani documentati, nessuna dipendenza indissolubile. La legge assume che il lock-in sia il default e regola contro di esso.',
          answer:
            'Non c’è niente da cui scappare: PrimeBrick è open source MIT, il database è PostgreSQL standard, tutto gira su infrastruttura che hai scelto tu. La sostituibilità che la legge ti chiede di documentare non è una clausola che negozi — è il materiale di cui il sistema è fatto.',
        },
        {
          ref: 'Art. 6–9 — resilienza',
          title: 'Nessuna dipendenza runtime dal fornitore',
          demand:
            'Resilienza operativa digitale: l’entità deve continuare a operare attraverso i disservizi ICT, incluso il disservizio dei suoi fornitori. Le catene di dipendenza sono esaminate anello per anello.',
          answer:
            'Il fornitore della piattaforma è assente dal cammino runtime: nessun cloud del fornitore nel cammino dei dati, nessun runtime proprietario da affittare, nessuna callback di telemetria. Se PrimeBrick-azienda sparisse stanotte, il tuo deployment domani mattina sarebbe esattamente quello che è oggi. Un anello in meno nella catena — per architettura.',
        },
        {
          ref: 'Art. 10–11 — rilevamento',
          title: 'I fatti per l’indagine esistono già',
          demand:
            'Rilevare attività anomale, registrare gli incidenti ICT, classificarli e riportarli entro scadenze strette. Un’indagine sotto pressione ha bisogno di fatti, non di ricostruzione.',
          answer:
            'La scia di audit write-once sigilla ogni evento con attribuzione congelata mentre accade — attore, azione, timestamp. Quando un’indagine inizia i fatti sono già lì; nessuno ricostruisce niente sotto pressione. Ciò che osserva la scia in cerca di anomalie è ancora in costruzione; ciò che non si può ricostruire a posteriori — la registrazione — esiste già.',
        },
      ],
      scopeNote:
        'DORA vincola le entità finanziarie e regola il loro rischio ICT da terze parti — nessun prodotto software è «DORA compliant», e nessuna mappatura di readiness di PrimeBrick esiste oggi. Quello che hai letto sopra sono fatti architetturali, dichiarati onestamente: contano per gli obblighi perché rimuovono dipendenza invece di gestirla. Tutto il resto — i registri, il programma di testing, i workflow di reporting — appartiene all’entità che fa deployment, e lo diciamo prima che qualcuno lo chieda.',
    },
  },
};

const de: FintechSectionsCopy = {
  whatLabel: 'Was das Gesetz verlangt',
  howLabel: 'Was in der Plattform existiert',
  sections: {
    glba: {
      entries: [
        {
          ref: '16 CFR §314.4(c)(1)',
          title: 'Zugriffskontrolle pro Aktion auf Kundeninformationen',
          demand:
            'Die Safeguards Rule verlangt Zugriffskontrollen auf Kundeninformationen: Nutzer authentifizieren, Zugriff auf das für jeden Nötige begrenzen, regelmäßig überprüfen. Kein Rollenetikett auf einem Login-Bildschirm — Kontrolle darüber, wer was erreicht, jedes Mal.',
          answer:
            'Jeder Aufruf in PrimeBrick passiert das Grant-Gate — Berechtigung für jene Aktion auf jener Entität, jedes Mal geprüft. Der Zugriff ist zugeordnet, nie umgebend: Der Akteur wird im Moment des Geschehens in die Aufzeichnung jedes Ereignisses eingefroren.',
        },
        {
          ref: '16 CFR §314.4(c)(1)(ii)',
          title: 'Multi-Faktor-Authentifizierung als reeller Mechanismus',
          demand:
            'Multi-Faktor-Authentifizierung für jede Person, die auf Kundeninformationen zugreift, es sei denn, der Qualified Individual genehmigt gleichwertige Kontrollen schriftlich. Die Regel nennt den Mechanismus, nicht die Absicht.',
          answer:
            'Passkeys und MFA-Step-up sind Plattformmechanismen in Produktion: phishing-resistentes WebAuthn auf der Identitätsschicht, Step-up-Challenges vor sensiblen Operationen, progressiver Lockout bei Brute Force. Die Mechanismen sind real — die ehrliche Notiz unten benennt, was noch fehlt.',
        },
        {
          ref: '16 CFR §314.4(c)(3)',
          title: 'Verschlüsselung der Kundeninformationen, im Ruhezustand und in der Übertragung',
          demand:
            'Kundeninformationen verschlüsseln, wo immer sie sich befinden — im Ruhezustand und in der Übertragung — oder gleichwertige, schriftlich genehmigte Maßnahmen dokumentieren. Die Informationen müssen für jeden ohne Schlüssel unlesbar sein.',
          answer:
            'PrimeBrick verschlüsselt Feld für Feld in der Datenbank selbst: Die Spalten mit finanziellen Kundeninformationen sind Chiffretext-Umschläge, die Schlüssel leben im Vault. Verschlüsselung ist kein Perimeter, den du konfigurierst — sie ist die Form der Daten.',
        },
      ],
      scopeNote:
        'GLBA-Bereitschaft ist kein Abzeichen, das ein Produkt tragen kann — die Safeguards Rule bindet Finanzinstitute und ihre Dienstleister als Organisationen, mit ihren Risikobewertungen, Schulungen und Incident-Plänen. Was hier existiert, ist die technische Hälfte. Was der Plattform noch fehlt — die deklarative MFA-Mindestgarantie (heute ist die Durchsetzung per Route opt-in), die Durchsetzung der Vernichtung innerhalb von zwei Jahren, das Inventar-Machinery, die Anomalie-Überwachung, die Mandantentrennung — wird offen gebaut, und bis es existiert, benutzen wir die Worte „GLBA compliant“ nicht. Und niemand sollte es tun, der dir Software verkauft.',
    },
    'pci-dss': {
      entries: [
        {
          ref: 'Req. 3.4',
          title: 'Kartendaten unlesbar, wo immer sie gespeichert sind',
          demand:
            'Die PAN überall unlesbar machen, wo sie gespeichert ist — Trunkierung, Tokenisierung oder starke Kryptographie mit Schlüsselmanagement. Die Anforderung setzt voraus, dass die Kartendaten da sind, und sie müssen verteidigbar sein, wenn der Assessor kommt.',
          answer:
            'Die Feldverschlüsselung ist die Konstruktion: Deklariere eine Spalte als gesichert und was die Datenbank hält, ist ein Chiffretext-Umschlag — die PAN ruht nie im Klartext. Ein Dump der Karteninhaber-Tabelle ohne den Vault ist Rauschen, in den Händen des Assessors wie in denen des Angreifers.',
        },
        {
          ref: 'Req. 3.5 · 3.6',
          title: 'Schlüssel in eigener Verwahrung, getrennt von den Daten',
          demand:
            'Kryptographische Schlüssel müssen geschützt werden: an den wenigsten möglichen Orten gespeichert, getrennt von den Daten, die sie verschlüsseln, mit dokumentierten Verfahren verwaltet. Der Schlüssel darf nicht mit dem Chiffretext reisen, den er entsperrt.',
          answer:
            'Die Schlüssel leben im Vault — einer separaten Verwahrung mit eigenen Rotationsversionen — während der Chiffretext in der Datenbank lebt. Keine Hälfte allein offenbart etwas: Die Datenbank ohne den Vault ist Rauschen, der Vault ohne die Daten entsperrt nichts. Die Trennung ist die Architektur, nicht ein Verfahren.',
        },
        {
          ref: 'Req. 7 · 8',
          title: 'Need-to-know-Zugriff, Identität, die man nicht leihen kann',
          demand:
            'Zugriff nach dem Need-to-know-Prinzip beschränken (Req. 7) und jeden Nutzer eindeutig mit starker Authentifizierung identifizieren — MFA für den Zugriff auf die Karteninhaber-Datenumgebung (Req. 8).',
          answer:
            'Das Grant-Gate prüft die Berechtigung für jene Aktion auf jener Entität bei jedem Aufruf — Need-to-know als Mechanismus ausgedrückt. Die Identität sind phishing-resistente Passkeys mit MFA-Step-up: Jeder Zugriff ist einer Person im Moment seines Geschehens zurechenbar, und die Zurechnung wird write-once versiegelt.',
        },
      ],
      scopeNote:
        'PCI DSS ist ein vertraglicher Industriestandard, kein Gesetz — und gilt nur, wenn Kartendaten tatsächlich im Scope deines Systems sind. Kein PCI-Assessment von PrimeBrick existiert, weil Assessments Umgebungen auditieren, nicht Produkte. Was hier existiert, ist die technische Hälfte, die für einige Anforderungen relevant ist. Niemand kann dir „PCI compliant“ in einer Schachtel verkaufen; wer es tut, verkauft Rauch.',
    },
    dora: {
      entries: [
        {
          ref: 'Art. 28 — Ausstiegsstrategien',
          title: 'Der Ausstieg ist strukturell, nicht vertraglich',
          demand:
            'Finanzunternehmen müssen Ausstiegsstrategien für kritische IKT-Anbieter vorhalten: Substituierbarkeit, dokumentierte Pläne, keine unlösbare Abhängigkeit. Das Gesetz nimmt an, dass Lock-in der Standard ist, und reguliert dagegen.',
          answer:
            'Es gibt nichts, vor dem man fliehen müsste: PrimeBrick ist MIT-Open-Source, die Datenbank ist Standard-PostgreSQL, alles läuft auf Infrastruktur, die du gewählt hast. Die Substituierbarkeit, die das Gesetz dokumentiert haben will, ist keine Klausel, die du verhandelst — sie ist das Material, aus dem das System gebaut ist.',
        },
        {
          ref: 'Art. 6–9 — Resilienz',
          title: 'Keine Laufzeitabhängigkeit vom Hersteller',
          demand:
            'Digitale operationelle Resilienz: Das Unternehmen muss durch IKT-Störungen hindurch weiterarbeiten, einschließlich der Störung seiner Anbieter. Abhängigkeitsketten werden Glied für Glied untersucht.',
          answer:
            'Der Plattformhersteller fehlt im Laufzeitpfad: keine Hersteller-Cloud im Datenpfad, keine proprietäre Laufzeit zu mieten, kein Telemetrie-Callback. Würde PrimeBrick-die-Firma heute Nacht verschwinden, wäre dein Deployment morgen früh exakt das, was es heute ist. Ein Glied weniger in der Kette — per Architektur.',
        },
        {
          ref: 'Art. 10–11 — Erkennung',
          title: 'Die Fakten für die Untersuchung existieren bereits',
          demand:
            'Anomale Aktivitäten erkennen, IKT-Vorfälle aufzeichnen, klassifizieren und innerhalb enger Fristen melden. Eine Untersuchung unter Druck braucht Fakten, keine Rekonstruktion.',
          answer:
            'Der Write-once-Audit-Stream versiegelt jedes Ereignis mit eingefrorener Attribution, während es geschieht — Akteur, Aktion, Zeitstempel. Wenn eine Untersuchung beginnt, sind die Fakten bereits da; niemand rekonstruiert etwas unter Druck. Was den Stream auf Anomalien beobachtet, wird noch gebaut; was sich nicht nachträglich rekonstruieren lässt — die Aufzeichnung — existiert bereits.',
        },
      ],
      scopeNote:
        'DORA bindet Finanzunternehmen und reguliert ihr IKT-Drittanbieter-Risiko — kein Softwareprodukt ist „DORA compliant“, und keine Readiness-Mapping von PrimeBrick existiert heute. Was du oben gelesen hast, sind architektonische Fakten, ehrlich benannt: Sie zählen für die Verpflichtungen, weil sie Abhängigkeit beseitigen statt sie zu verwalten. Alles andere — die Register, das Testprogramm, die Reporting-Workflows — gehört dem Unternehmen, das betreibt, und wir sagen das, bevor jemand fragt.',
    },
  },
};

const fr: FintechSectionsCopy = {
  whatLabel: 'Ce que la loi exige',
  howLabel: 'Ce qui existe dans la plateforme',
  sections: {
    glba: {
      entries: [
        {
          ref: '16 CFR §314.4(c)(1)',
          title: 'Contrôle d’accès par action sur les informations clients',
          demand:
            'La Safeguards Rule exige des contrôles d’accès sur les informations clients : authentifier les utilisateurs, limiter l’accès à ce dont chacun a besoin, le réexaminer périodiquement. Pas une étiquette de rôle sur un écran de login — un contrôle sur qui atteint quoi, à chaque fois.',
          answer:
            'Chaque appel dans PrimeBrick passe la barrière des grants — permission pour cette action sur cette entité, vérifiée à chaque fois. L’accès est attribué, jamais ambiant : l’acteur est figé dans l’enregistrement de chaque événement au moment où il se produit.',
        },
        {
          ref: '16 CFR §314.4(c)(1)(ii)',
          title: 'L’authentification multifacteur comme mécanisme réel',
          demand:
            'Authentification multifacteur pour toute personne accédant aux informations clients, sauf contrôles équivalents approuvés par écrit par le qualified individual. La règle nomme le mécanisme, pas l’intention.',
          answer:
            'Les passkeys et le step-up MFA sont des mécanismes de plateforme en production : WebAuthn résistant au phishing à la couche identité, défis step-up avant les opérations sensibles, verrouillage progressif sur la force brute. Les mécanismes sont réels — la note honnête ci-dessous nomme ce qui manque encore.',
        },
        {
          ref: '16 CFR §314.4(c)(3)',
          title: 'Chiffrement des informations clients, au repos et en transit',
          demand:
            'Chiffrer les informations clients partout où elles vivent — au repos et en transmission — ou documenter des mesures équivalentes approuvées par écrit. Les informations doivent être illisibles pour quiconque n’a pas la clé.',
          answer:
            'PrimeBrick chiffre champ par champ dans la base de données elle-même : les colonnes portant les informations financières des clients sont des enveloppes de ciphertext, les clés vivent dans le vault. Le chiffrement n’est pas un périmètre que tu configures — c’est la forme des données.',
        },
      ],
      scopeNote:
        'La conformité GLBA n’est pas un badge qu’un produit peut porter — la Safeguards Rule lie les institutions financières et leurs prestataires comme organisations, avec leurs évaluations de risque, formations et plans d’incident. Ce qui existe ici est la moitié technique. Ce qui manque encore à la plateforme — le plancher déclaratif de garantie MFA (aujourd’hui l’enforcement est opt-in par route), l’enforcement de la destruction sous deux ans, le machinery d’inventaire, la surveillance des anomalies, l’isolation des tenants — est en construction au grand jour, et tant qu’il n’existe pas nous n’utilisons pas les mots « GLBA compliant ». Et personne ne devrait le faire en te vendant du logiciel.',
    },
    'pci-dss': {
      entries: [
        {
          ref: 'Req. 3.4',
          title: 'Les données de cartes illisibles partout où elles sont stockées',
          demand:
            'Rendre le PAN illisible partout où il est stocké — troncature, tokenisation ou cryptographie forte avec gestion des clés. L’exigence suppose que les données de cartes sont là, et elles doivent être défendables quand l’assesseur arrive.',
          answer:
            'Le chiffrement au niveau champ est la construction : déclare une colonne sécurisée et ce que la base de données détient est une enveloppe de ciphertext — le PAN ne repose jamais en clair. Un dump de la table des cartes sans le vault est du bruit, dans les mains de l’assesseur comme dans celles de l’attaquant.',
        },
        {
          ref: 'Req. 3.5 · 3.6',
          title: 'Des clés dans leur propre garde, séparées des données',
          demand:
            'Les clés cryptographiques doivent être protégées : stockées dans le moins d’endroits possible, séparées des données qu’elles chiffrent, gérées avec des procédures documentées. La clé ne doit pas voyager avec le ciphertext qu’elle déverrouille.',
          answer:
            'Les clés vivent dans le vault — une garde séparée avec ses propres versions de rotation — tandis que le ciphertext vit dans la base de données. Aucune moitié seule ne révèle rien : la base sans le vault est du bruit, le vault sans les données ne déverrouille rien. La séparation est l’architecture, pas une procédure.',
        },
        {
          ref: 'Req. 7 · 8',
          title: 'Accès need-to-know, identité qui ne se prête pas',
          demand:
            'Restreindre l’accès selon le besoin d’en connaître (Req. 7) et identifier chaque utilisateur de façon unique avec une authentification forte — MFA pour l’accès à l’environnement des données de cartes (Req. 8).',
          answer:
            'La barrière des grants vérifie la permission pour cette action sur cette entité à chaque appel — le need-to-know exprimé comme mécanisme. L’identité est passkey résistante au phishing avec step-up MFA : chaque accès est attribuable à une personne au moment où il se produit, et l’attribution est scellée write-once.',
        },
      ],
      scopeNote:
        'PCI DSS est un standard industriel contractuel, pas une loi — et il ne s’applique que lorsque les données de cartes sont réellement dans le scope de ton système. Aucun assessment PCI de PrimeBrick n’existe, parce que les assessments auditent des environnements, pas des produits. Ce qui existe ici est la moitié technique pertinente pour certaines exigences. Personne ne peut te vendre « PCI compliant » en boîte ; qui le fait vend du vent.',
    },
    dora: {
      entries: [
        {
          ref: 'Art. 28 — stratégies de sortie',
          title: 'La sortie est structurelle, pas contractuelle',
          demand:
            'Les entités financières doivent maintenir des stratégies de sortie des fournisseurs TIC critiques : substituabilité, plans documentés, aucune dépendance indissoluble. La loi suppose que le lock-in est le défaut et régule contre lui.',
          answer:
            'Il n’y a rien à fuir : PrimeBrick est open source MIT, la base de données est PostgreSQL standard, tout tourne sur une infrastructure que tu as choisie. La substituabilité que la loi te demande de documenter n’est pas une clause que tu négocies — c’est le matériau dont le système est fait.',
        },
        {
          ref: 'Art. 6–9 — résilience',
          title: 'Aucune dépendance runtime envers le fournisseur',
          demand:
            'Résilience opérationnelle numérique : l’entité doit continuer à opérer à travers les perturbations TIC, y compris la perturbation de ses fournisseurs. Les chaînes de dépendance sont examinées maillon par maillon.',
          answer:
            'Le fournisseur de la plateforme est absent du chemin runtime : pas de cloud du fournisseur dans le chemin des données, pas de runtime propriétaire à louer, pas de callback de télémétrie. Si PrimeBrick-l’entreprise disparaissait cette nuit, ton déploiement demain matin serait exactement ce qu’il est aujourd’hui. Un maillon de moins dans la chaîne — par architecture.',
        },
        {
          ref: 'Art. 10–11 — détection',
          title: 'Les faits pour l’enquête existent déjà',
          demand:
            'Détecter les activités anormales, enregistrer les incidents TIC, les classifier et les rapporter dans des délais serrés. Une enquête sous pression a besoin de faits, pas de reconstruction.',
          answer:
            'La piste d’audit write-once scelle chaque événement avec attribution figée pendant qu’il se produit — acteur, action, horodatage. Quand une enquête commence, les faits sont déjà là ; personne ne reconstruit rien sous pression. Ce qui observe la piste à la recherche d’anomalies est encore en construction ; ce qui ne peut pas être reconstruit après coup — l’enregistrement — existe déjà.',
        },
      ],
      scopeNote:
        'DORA lie les entités financières et régule leur risque TIC vis-à-vis des tiers — aucun produit logiciel n’est « DORA compliant », et aucune cartographie de readiness de PrimeBrick n’existe aujourd’hui. Ce que tu as lu ci-dessus sont des faits architecturaux, honnêtement déclarés : ils comptent pour les obligations parce qu’ils suppriment la dépendance au lieu de la gérer. Tout le reste — les registres, le programme de tests, les workflows de reporting — appartient à l’entité qui déploie, et nous le disons avant que quiconque le demande.',
    },
  },
};

const es: FintechSectionsCopy = {
  whatLabel: 'Lo que exige la ley',
  howLabel: 'Lo que existe en la plataforma',
  sections: {
    glba: {
      entries: [
        {
          ref: '16 CFR §314.4(c)(1)',
          title: 'Control de acceso por acción sobre la información de clientes',
          demand:
            'La Safeguards Rule exige controles de acceso sobre la información de clientes: autenticar usuarios, limitar el acceso a lo que cada uno necesita, revisarlo periódicamente. No una etiqueta de rol en una pantalla de login — control sobre quién alcanza qué, cada vez.',
          answer:
            'Cada llamada en PrimeBrick pasa la puerta de grants — permiso para esa acción sobre esa entidad, verificado cada vez. El acceso es atribuido, nunca ambiental: el actor queda congelado en el registro de cada evento en el momento en que ocurre.',
        },
        {
          ref: '16 CFR §314.4(c)(1)(ii)',
          title: 'Autenticación multifactor como mecanismo real',
          demand:
            'Autenticación multifactor para cualquier persona que acceda a la información de clientes, salvo controles equivalentes aprobados por escrito por el qualified individual. La regla nombra el mecanismo, no la intención.',
          answer:
            'Las passkeys y el MFA step-up son mecanismos de plataforma en producción: WebAuthn resistente al phishing en la capa de identidad, desafíos step-up antes de operaciones sensibles, bloqueo progresivo ante fuerza bruta. Los mecanismos son reales — la nota honesta de abajo nombra lo que aún falta.',
        },
        {
          ref: '16 CFR §314.4(c)(3)',
          title: 'Cifrado de la información de clientes, en reposo y en tránsito',
          demand:
            'Cifrar la información de clientes dondequiera que viva — en reposo y en transmisión — o documentar medidas equivalentes aprobadas por escrito. La información debe ser ilegible para cualquiera sin la clave.',
          answer:
            'PrimeBrick cifra campo por campo dentro de la propia base de datos: las columnas que llevan información financiera de clientes son sobres de ciphertext, las claves viven en el vault. El cifrado no es un perímetro que configuras — es la forma de los datos.',
        },
      ],
      scopeNote:
        'La conformidad GLBA no es una insignia que un producto pueda llevar — la Safeguards Rule vincula a las instituciones financieras y sus proveedores como organizaciones, con sus evaluaciones de riesgo, formación y planes de incidente. Lo que existe aquí es la mitad técnica. Lo que aún falta en la plataforma — el suelo declarativo de garantía MFA (hoy el enforcement es opt-in por ruta), el enforcement de destrucción en dos años, el machinery de inventario, la monitorización de anomalías, el aislamiento de tenants — se está construyendo a la luz del día, y hasta que no exista nosotros no usamos las palabras «GLBA compliant». Y nadie que te venda software debería hacerlo.',
    },
    'pci-dss': {
      entries: [
        {
          ref: 'Req. 3.4',
          title: 'Los datos de tarjetas ilegibles dondequiera que se almacenen',
          demand:
            'Hacer el PAN ilegible dondequiera que se almacene — truncamiento, tokenización o criptografía fuerte con gestión de claves. El requisito asume que los datos de tarjetas están ahí, y deben ser defendibles cuando llegue el asesor.',
          answer:
            'El cifrado a nivel de campo es la construcción: declara una columna como secured y lo que la base de datos contiene es un sobre de ciphertext — el PAN nunca reposa en claro. Un volcado de la tabla de tarjetas sin el vault es ruido, en manos del asesor como en las del atacante.',
        },
        {
          ref: 'Req. 3.5 · 3.6',
          title: 'Claves en custodia propia, separadas de los datos',
          demand:
            'Las claves criptográficas deben protegerse: almacenadas en el menor número de ubicaciones posible, separadas de los datos que cifran, gestionadas con procedimientos documentados. La clave no debe viajar con el ciphertext que desbloquea.',
          answer:
            'Las claves viven en el vault — una custodia separada con sus propias versiones de rotación — mientras el ciphertext vive en la base de datos. Ninguna mitad por sí sola revela nada: la base de datos sin el vault es ruido, el vault sin los datos no desbloquea nada. La separación es la arquitectura, no un procedimiento.',
        },
        {
          ref: 'Req. 7 · 8',
          title: 'Acceso need-to-know, identidad que no se presta',
          demand:
            'Restringir el acceso por need-to-know (Req. 7) e identificar a cada usuario unívocamente con autenticación fuerte — MFA para el acceso al entorno de datos de tarjetas (Req. 8).',
          answer:
            'La puerta de grants verifica el permiso para esa acción sobre esa entidad en cada llamada — el need-to-know expresado como mecanismo. La identidad es passkey resistente al phishing con MFA step-up: cada acceso es atribuible a una persona en el momento en que ocurre, y la atribución se sella write-once.',
        },
      ],
      scopeNote:
        'PCI DSS es un estándar industrial contractual, no una ley — y se aplica solo cuando los datos de tarjetas están realmente en scope para tu sistema. Ningún assessment PCI de PrimeBrick existe, porque los assessments auditan entornos, no productos. Lo que existe aquí es la mitad técnica relevante para algunos requisitos. Nadie puede venderte «PCI compliant» en caja; quien lo hace vende humo.',
    },
    dora: {
      entries: [
        {
          ref: 'Art. 28 — estrategias de salida',
          title: 'La salida es estructural, no contractual',
          demand:
            'Las entidades financieras deben mantener estrategias de salida de los proveedores TIC críticos: sustituibilidad, planes documentados, ninguna dependencia indisoluble. La ley asume que el lock-in es el defecto y regula contra él.',
          answer:
            'No hay nada de lo que escapar: PrimeBrick es open source MIT, la base de datos es PostgreSQL estándar, todo funciona sobre infraestructura que elegiste tú. La sustituibilidad que la ley te pide documentar no es una cláusula que negocias — es el material del que el sistema está hecho.',
        },
        {
          ref: 'Art. 6–9 — resiliencia',
          title: 'Ninguna dependencia runtime del proveedor',
          demand:
            'Resiliencia operativa digital: la entidad debe seguir operando a través de las disrupciones TIC, incluida la disrupción de sus proveedores. Las cadenas de dependencia se examinan eslabón por eslabón.',
          answer:
            'El proveedor de la plataforma está ausente del camino runtime: ninguna nube del proveedor en el camino de los datos, ningún runtime propietario que alquilar, ningún callback de telemetría. Si PrimeBrick-la-empresa desapareciera esta noche, tu despliegue mañana por la mañana sería exactamente el que es hoy. Un eslabón menos en la cadena — por arquitectura.',
        },
        {
          ref: 'Art. 10–11 — detección',
          title: 'Los hechos para la investigación ya existen',
          demand:
            'Detectar actividades anómalas, registrar los incidentes TIC, clasificarlos y reportarlos en plazos ajustados. Una investigación bajo presión necesita hechos, no reconstrucción.',
          answer:
            'La traza de auditoría write-once sella cada evento con atribución congelada mientras ocurre — actor, acción, timestamp. Cuando una investigación comienza los hechos ya están ahí; nadie reconstruye nada bajo presión. Lo que observa la traza en busca de anomalías aún se está construyendo; lo que no se puede reconstruir a posteriori — el registro — ya existe.',
        },
      ],
      scopeNote:
        'DORA vincula a las entidades financieras y regula su riesgo TIC de terceros — ningún producto software es «DORA compliant», y ninguna cartografía de readiness de PrimeBrick existe hoy. Lo que has leído arriba son hechos arquitectónicos, honestamente declarados: cuentan para las obligaciones porque eliminan dependencia en lugar de gestionarla. Todo lo demás — los registros, el programa de pruebas, los workflows de reporting — pertenece a la entidad que despliega, y lo decimos antes de que nadie lo pregunte.',
    },
  },
};

const pt: FintechSectionsCopy = {
  whatLabel: 'O que a lei exige',
  howLabel: 'O que existe na plataforma',
  sections: {
    glba: {
      entries: [
        {
          ref: '16 CFR §314.4(c)(1)',
          title: 'Controlo de acesso por ação sobre a informação de clientes',
          demand:
            'A Safeguards Rule exige controlos de acesso sobre a informação de clientes: autenticar utilizadores, limitar o acesso ao que cada um precisa, revê-lo periodicamente. Não uma etiqueta de papel num ecrã de login — controlo sobre quem alcança o quê, de cada vez.',
          answer:
            'Cada chamada no PrimeBrick passa o portão de grants — permissão para aquela ação naquela entidade, verificada de cada vez. O acesso é atribuído, nunca ambiente: o ator fica congelado no registo de cada evento no momento em que acontece.',
        },
        {
          ref: '16 CFR §314.4(c)(1)(ii)',
          title: 'Autenticação multifator como mecanismo real',
          demand:
            'Autenticação multifator para qualquer pessoa que aceda à informação de clientes, salvo controlos equivalentes aprovados por escrito pelo qualified individual. A regra nomeia o mecanismo, não a intenção.',
          answer:
            'As passkeys e o MFA step-up são mecanismos de plataforma em produção: WebAuthn resistente a phishing na camada de identidade, desafios step-up antes de operações sensíveis, bloqueio progressivo perante força bruta. Os mecanismos são reais — a nota honesta abaixo nomeia o que ainda falta.',
        },
        {
          ref: '16 CFR §314.4(c)(3)',
          title: 'Cifragem da informação de clientes, em repouso e em trânsito',
          demand:
            'Cifrar a informação de clientes onde quer que viva — em repouso e em transmissão — ou documentar medidas equivalentes aprovadas por escrito. A informação deve ser ilegível para quem não tem a chave.',
          answer:
            'O PrimeBrick cifra campo por campo dentro da própria base de dados: as colunas que transportam informação financeira de clientes são envelopes de ciphertext, as chaves vivem no vault. A cifragem não é um perímetro que configuraste — é a forma dos dados.',
        },
      ],
      scopeNote:
        'A conformidade GLBA não é um distintivo que um produto possa carregar — a Safeguards Rule vincula as instituições financeiras e os seus fornecedores como organizações, com as suas avaliações de risco, formação e planos de incidente. O que existe aqui é a metade técnica. O que ainda falta na plataforma — o piso declarativo de garantia MFA (hoje o enforcement é opt-in por rota), o enforcement de destruição em dois anos, o machinery de inventário, a monitorização de anomalias, o isolamento de tenants — está a ser construído à luz do dia, e até que exista nós não usamos as palavras «GLBA compliant». E ninguém que te venda software o deveria fazer.',
    },
    'pci-dss': {
      entries: [
        {
          ref: 'Req. 3.4',
          title: 'Os dados de cartões ilegíveis onde quer que sejam armazenados',
          demand:
            'Tornar o PAN ilegível onde quer que seja armazenado — truncagem, tokenização ou criptografia forte com gestão de chaves. O requisito assume que os dados de cartões estão lá, e têm de ser defensáveis quando o avaliador chegar.',
          answer:
            'A cifragem ao nível do campo é a construção: declara uma coluna como secured e o que a base de dados contém é um envelope de ciphertext — o PAN nunca repousa em claro. Um dump da tabela de cartões sem o vault é ruído, nas mãos do avaliador como nas do atacante.',
        },
        {
          ref: 'Req. 3.5 · 3.6',
          title: 'Chaves em custódia própria, separadas dos dados',
          demand:
            'As chaves criptográficas devem ser protegidas: armazenadas no menor número de localizações possível, separadas dos dados que cifram, geridas com procedimentos documentados. A chave não deve viajar com o ciphertext que desbloqueia.',
          answer:
            'As chaves vivem no vault — uma custódia separada com as suas próprias versões de rotação — enquanto o ciphertext vive na base de dados. Nenhuma metade sozinha revela nada: a base de dados sem o vault é ruído, o vault sem os dados não desbloqueia nada. A separação é a arquitetura, não um procedimento.',
        },
        {
          ref: 'Req. 7 · 8',
          title: 'Acesso need-to-know, identidade que não se empresta',
          demand:
            'Restringir o acesso por need-to-know (Req. 7) e identificar cada utilizador univocamente com autenticação forte — MFA para o acesso ao ambiente de dados de cartões (Req. 8).',
          answer:
            'O portão de grants verifica a permissão para aquela ação naquela entidade em cada chamada — o need-to-know expresso como mecanismo. A identidade é passkey resistente a phishing com MFA step-up: cada acesso é atribuível a uma pessoa no momento em que acontece, e a atribuição é selada write-once.',
        },
      ],
      scopeNote:
        'PCI DSS é um padrão industrial contratual, não uma lei — e aplica-se apenas quando os dados de cartões estão realmente em scope no teu sistema. Nenhuma avaliação PCI do PrimeBrick existe, porque as avaliações auditam ambientes, não produtos. O que existe aqui é a metade técnica relevante para alguns requisitos. Ninguém te pode vender «PCI compliant» numa caixa; quem o faz vende fumo.',
    },
    dora: {
      entries: [
        {
          ref: 'Art. 28 — estratégias de saída',
          title: 'A saída é estrutural, não contratual',
          demand:
            'As entidades financeiras devem manter estratégias de saída dos fornecedores TIC críticos: substituibilidade, planos documentados, nenhuma dependência indissolúvel. A lei assume que o lock-in é o defeito e regula contra ele.',
          answer:
            'Não há nada de onde fugir: o PrimeBrick é open source MIT, a base de dados é PostgreSQL standard, tudo corre sobre infraestrutura que escolheste. A substituibilidade que a lei te pede para documentar não é uma cláusula que negocias — é o material de que o sistema é feito.',
        },
        {
          ref: 'Art. 6–9 — resiliência',
          title: 'Nenhuma dependência runtime do fornecedor',
          demand:
            'Resiliência operacional digital: a entidade deve continuar a operar através das disrupções TIC, incluindo a disrupção dos seus fornecedores. As cadeias de dependência são examinadas elo por elo.',
          answer:
            'O fornecedor da plataforma está ausente do caminho runtime: nenhuma nuvem do fornecedor no caminho dos dados, nenhum runtime proprietário para alugar, nenhum callback de telemetria. Se a PrimeBrick-empresa desaparecesse esta noite, o teu deployment amanhã de manhã seria exatamente o que é hoje. Um elo a menos na cadeia — por arquitetura.',
        },
        {
          ref: 'Art. 10–11 — deteção',
          title: 'Os factos para a investigação já existem',
          demand:
            'Detetar atividades anómalas, registar os incidentes TIC, classificá-los e reportá-los em prazos apertados. Uma investigação sob pressão precisa de factos, não de reconstrução.',
          answer:
            'O rasto de auditoria write-once sela cada evento com atribuição congelada enquanto acontece — ator, ação, timestamp. Quando uma investigação começa os factos já lá estão; ninguém reconstrói nada sob pressão. O que observa o rasto à procura de anomalias ainda está a ser construído; o que não se pode reconstruir a posteriori — o registo — já existe.',
        },
      ],
      scopeNote:
        'DORA vincula as entidades financeiras e regula o seu risco TIC de terceiros — nenhum produto software é «DORA compliant», e nenhuma cartografia de readiness do PrimeBrick existe hoje. O que leste acima são factos arquiteturais, honestamente declarados: contam para as obrigações porque removem dependência em vez de a gerir. Todo o resto — os registos, o programa de testes, os workflows de reporting — pertence à entidade que faz deployment, e dizemo-lo antes que alguém o pergunte.',
    },
  },
};

const MAP: Record<LangCode, FintechSectionsCopy> = { en, it, de, fr, es, pt };

export function getFintechSectionsCopy(lang: LangCode): FintechSectionsCopy {
  return MAP[lang] ?? en;
}
