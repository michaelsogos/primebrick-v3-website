/**
 * Health sections deep content — the health sector page full stamp (user
 * 2026-12-19: "perfetta, avanti il prossimo"). Single-acronym sector: depth
 * concentrated — five entries in the HIPAA section. BINDING TRUTH FRAME
 * (plan P22, analysis-hipaa-readiness.md): present-tense answers only where
 * mechanisms exist (grants, MFA/passkeys, brute-force lockout, write-once
 * audit, FLE, the self-hosted boundary); the honest scope note enumerates
 * what is missing (break-glass, idle logoff, purpose-disclosure log,
 * retention machinery) and refuses the words "HIPAA ready" — public framing
 * is technical-controls-that-help, never readiness. All six languages.
 */
import type { LangCode } from '../translations';
import type { MechanismEntry } from './copy-privacy-sections';

export type HealthSectionKey = 'hipaa';

export interface HealthSectionContent {
  entries: MechanismEntry[];
  scopeNote?: string;
}

export interface HealthSectionsCopy {
  whatLabel: string;
  howLabel: string;
  sections: Record<HealthSectionKey, HealthSectionContent>;
}

const en: HealthSectionsCopy = {
  whatLabel: 'What the law demands',
  howLabel: 'What exists in the platform',
  sections: {
    hipaa: {
      entries: [
        {
          ref: '§164.312(a)(1)',
          title: 'Access control per action, not per role label',
          demand:
            'The Security Rule requires technical access control: only authorized persons reach ePHI, with unique user identification — every access attributable to someone, never anonymous.',
          answer:
            'Every API call in PrimeBrick passes the grant gate — permission for that action on that entity, checked every time. Identity is strong: passkeys and MFA step-up, brute-force progressive lockout. An access is never ambient: it is attributed at the moment it happens.',
        },
        {
          ref: '§164.312(b)',
          title: 'Audit controls that write themselves',
          demand:
            'Audit controls: record and examine activity in systems that contain ePHI. Not a log someone enables for the audit — a continuous record of who touched what, when.',
          answer:
            'The audit stream is write-once and carries frozen attribution — actor, action, timestamp sealed when the event happens. Examining activity is a query over records that exist because the system produces them, not because compliance remembered to ask.',
        },
        {
          ref: '§164.312(a)(2)(iv) · (e)(2)(ii)',
          title: 'Encryption where the data actually rests',
          demand:
            'Encryption is addressable — implement it or document why not, and the documentation must defend itself to an investigator. ePHI unreadable to anyone without the key, at rest and in transmission.',
          answer:
            'PrimeBrick encrypts field by field inside the database itself: the columns that carry health information are ciphertext envelopes, keys live in the vault. A stolen backup, a database dump, a drive passed around — noise without the vault.',
        },
        {
          ref: 'Business associate boundary',
          title: 'The PHI never crosses into a vendor cloud',
          demand:
            'Every vendor touching ePHI becomes a business associate: contracts, obligations, one more link in the chain of custody you must defend. Each link is exposure.',
          answer:
            'PrimeBrick runs on infrastructure you chose — there is no PrimeBrick cloud holding your patients. The platform vendor never touches the data because the data never leaves your boundary. One link fewer in the chain — not by contract, by architecture.',
        },
        {
          ref: '§164.502(b)',
          title: 'Minimum necessary, enforced below the application',
          demand:
            'The minimum necessary standard: uses and disclosures limited to what the purpose requires — not the whole record because the whole record happens to be there.',
          answer:
            'Field security is declared per column: the wire carries ciphertext unless the caller holds the explicit field grant — and bare admin does not bypass it. The record can be wide; what leaves it is scoped by construction, not by the care of whoever wrote the query.',
        },
      ],
      scopeNote:
        'HIPAA readiness is not a label a product can carry. The law binds covered entities and business associates — organizations, with their risk analyses, procedures and training. What exists here is the technical half. What is still missing from the platform — break-glass emergency access, automatic idle logoff, purpose-tagged disclosure logging, configurable retention — is being built in the open, and until it exists we do not use the words “HIPAA ready”. Neither should anyone selling you software.',
    },
  },
};

const it: HealthSectionsCopy = {
  whatLabel: 'Cosa chiede la legge',
  howLabel: 'Cosa esiste nella piattaforma',
  sections: {
    hipaa: {
      entries: [
        {
          ref: '§164.312(a)(1)',
          title: 'Controllo accessi per azione, non per etichetta di ruolo',
          demand:
            'La Security Rule richiede controllo accessi tecnico: solo persone autorizzate raggiungono gli ePHI, con identificazione utente univoca — ogni accesso attribuibile a qualcuno, mai anonimo.',
          answer:
            'Ogni chiamata API in PrimeBrick passa il cancello dei grant — permesso per quell’azione su quell’entità, controllato ogni volta. L’identità è forte: passkey e step-up MFA, lockout progressivo sul brute force. Un accesso non è mai ambientale: è attribuito nel momento in cui avviene.',
        },
        {
          ref: '§164.312(b)',
          title: 'Controlli di audit che si scrivono da soli',
          demand:
            'Controlli di audit: registrare ed esaminare l’attività nei sistemi che contengono ePHI. Non un log che qualcuno attiva per l’audit — una registrazione continua di chi ha toccato cosa, quando.',
          answer:
            'La scia di audit è write-once e porta attribuzione congelata — attore, azione, timestamp sigillati quando l’evento accade. Esaminare l’attività è una query su registrazioni che esistono perché il sistema le produce, non perché la compliance si è ricordata di chiederle.',
        },
        {
          ref: '§164.312(a)(2)(iv) · (e)(2)(ii)',
          title: 'Cifratura dove i dati riposano davvero',
          demand:
            'La cifratura è addressable — implementala o documenta perché no, e la documentazione deve difendersi davanti a un investigatore. ePHI illeggibili per chiunque non abbia la chiave, a riposo e in trasmissione.',
          answer:
            'PrimeBrick cifra campo per campo dentro il database stesso: le colonne che portano informazioni sanitarie sono buste di ciphertext, le chiavi vivono nel vault. Un backup rubato, un dump del database, un disco passato di mano — rumore senza il vault.',
        },
        {
          ref: 'Confine del business associate',
          title: 'I PHI non entrano mai in un cloud del fornitore',
          demand:
            'Ogni fornitore che tocca ePHI diventa un business associate: contratti, obblighi, un anello in più nella catena di custodia che devi difendere. Ogni anello è esposizione.',
          answer:
            'PrimeBrick gira su infrastruttura che hai scelto tu — non esiste un cloud PrimeBrick che ospita i tuoi pazienti. Il fornitore della piattaforma non tocca mai i dati perché i dati non escono mai dal tuo confine. Un anello in meno nella catena — non per contratto, per architettura.',
        },
        {
          ref: '§164.502(b)',
          title: 'Il minimo necessario, imposto sotto l’applicazione',
          demand:
            'Lo standard del minimo necessario: usi e divulgazioni limitati a ciò che lo scopo richiede — non il record intero perché il record intero capita di essere lì.',
          answer:
            'La field security è dichiarata per colonna: il filo porta ciphertext a meno che il chiamante non abbia il grant esplicito del campo — e l’admin nudo non lo scavalca. Il record può essere largo; ciò che ne esce è delimitato per costruzione, non dalla cura di chi ha scritto la query.',
        },
      ],
      scopeNote:
        'La conformità HIPAA non è un’etichetta che un prodotto può portare. La legge vincola le covered entity e i business associate — organizzazioni, con le loro analisi del rischio, procedure e formazione. Quello che esiste qui è la metà tecnica. Quello che ancora manca alla piattaforma — accesso d’emergenza break-glass, logoff automatico per inattività, registro delle divulgazioni con scopo, retention configurabile — è in costruzione alla luce del sole, e finché non esiste noi non usiamo le parole «HIPAA ready». E non dovrebbe farlo nessuno che ti vende software.',
    },
  },
};

const de: HealthSectionsCopy = {
  whatLabel: 'Was das Gesetz verlangt',
  howLabel: 'Was in der Plattform existiert',
  sections: {
    hipaa: {
      entries: [
        {
          ref: '§164.312(a)(1)',
          title: 'Zugriffskontrolle pro Aktion, nicht pro Rollenetikett',
          demand:
            'Die Security Rule verlangt technische Zugriffskontrolle: Nur autorisierte Personen erreichen ePHI, mit eindeutiger Nutzeridentifikation — jeder Zugriff jemandem zurechenbar, nie anonym.',
          answer:
            'Jeder API-Aufruf in PrimeBrick passiert das Grant-Gate — Berechtigung für jene Aktion auf jener Entität, jedes Mal geprüft. Die Identität ist stark: Passkeys und MFA-Step-up, progressiver Lockout bei Brute Force. Ein Zugriff ist nie umgebend: Er wird im Moment seines Geschehens zugeordnet.',
        },
        {
          ref: '§164.312(b)',
          title: 'Audit-Kontrollen, die sich selbst schreiben',
          demand:
            'Audit-Kontrollen: Aktivitäten in Systemen aufzeichnen und untersuchen, die ePHI enthalten. Kein Log, das jemand fürs Audit aktiviert — eine kontinuierliche Aufzeichnung, wer was wann berührt hat.',
          answer:
            'Der Audit-Stream ist write-once und trägt eingefrorene Attribution — Akteur, Aktion, Zeitstempel werden im Moment des Ereignisses versiegelt. Aktivität zu untersuchen ist eine Abfrage über Aufzeichnungen, die existieren, weil das System sie erzeugt — nicht weil die Compliance daran dachte zu fragen.',
        },
        {
          ref: '§164.312(a)(2)(iv) · (e)(2)(ii)',
          title: 'Verschlüsselung dort, wo die Daten wirklich ruhen',
          demand:
            'Verschlüsselung ist addressable — implementieren oder dokumentieren warum nicht, und die Dokumentation muss sich vor einem Ermittler verteidigen. ePHI unlesbar für jeden ohne Schlüssel, im Ruhezustand und in der Übertragung.',
          answer:
            'PrimeBrick verschlüsselt Feld für Feld in der Datenbank selbst: Die Spalten, die Gesundheitsinformationen tragen, sind Chiffretext-Umschläge, die Schlüssel leben im Vault. Ein gestohlenes Backup, ein Datenbank-Dump, eine weitergereichte Platte — Rauschen ohne den Vault.',
        },
        {
          ref: 'Business-Associate-Grenze',
          title: 'Die PHI betreten nie eine Hersteller-Cloud',
          demand:
            'Jeder Anbieter, der ePHI berührt, wird Business Associate: Verträge, Verpflichtungen, ein Glied mehr in der Verwahrungskette, die du verteidigen musst. Jedes Glied ist Exposition.',
          answer:
            'PrimeBrick läuft auf Infrastruktur, die du gewählt hast — es gibt keine PrimeBrick-Cloud, die deine Patienten beherbergt. Der Plattformhersteller berührt die Daten nie, weil die Daten deine Grenze nie verlassen. Ein Glied weniger in der Kette — nicht per Vertrag, per Architektur.',
        },
        {
          ref: '§164.502(b)',
          title: 'Das notwendige Minimum, unterhalb der Anwendung durchgesetzt',
          demand:
            'Der Minimum-necessary-Standard: Nutzung und Offenlegung begrenzt auf das, was der Zweck erfordert — nicht der ganze Datensatz, weil der ganze Datensatz zufällig da ist.',
          answer:
            'Die Feldabsicherung wird pro Spalte deklariert: Die Leitung trägt Chiffretext, es sei denn, der Aufrufer hält den expliziten Feld-Grant — und der nackte Admin umgeht ihn nicht. Der Datensatz kann breit sein; was ihn verlässt, ist konstruktionsbedingt abgegrenzt, nicht von der Sorgfalt dessen, der die Abfrage schrieb.',
        },
      ],
      scopeNote:
        'HIPAA-Bereitschaft ist kein Etikett, das ein Produkt tragen kann. Das Gesetz bindet Covered Entities und Business Associates — Organisationen mit ihren Risikoanalysen, Verfahren und Schulungen. Was hier existiert, ist die technische Hälfte. Was der Plattform noch fehlt — Break-Glass-Notfallzugriff, automatischer Logoff bei Inaktivität, zweckmarkiertes Offenlegungsprotokoll, konfigurierbare Aufbewahrung — wird offen gebaut, und bis es existiert, benutzen wir die Worte „HIPAA ready“ nicht. Und niemand sollte es tun, der dir Software verkauft.',
    },
  },
};

const fr: HealthSectionsCopy = {
  whatLabel: 'Ce que la loi exige',
  howLabel: 'Ce qui existe dans la plateforme',
  sections: {
    hipaa: {
      entries: [
        {
          ref: '§164.312(a)(1)',
          title: 'Contrôle d’accès par action, pas par étiquette de rôle',
          demand:
            'La Security Rule exige un contrôle d’accès technique : seules les personnes autorisées atteignent les ePHI, avec identification unique de l’utilisateur — chaque accès attribuable à quelqu’un, jamais anonyme.',
          answer:
            'Chaque appel d’API dans PrimeBrick passe la barrière des grants — permission pour cette action sur cette entité, vérifiée à chaque fois. L’identité est forte : passkeys et step-up MFA, verrouillage progressif sur la force brute. Un accès n’est jamais ambiant : il est attribué au moment où il se produit.',
        },
        {
          ref: '§164.312(b)',
          title: 'Des contrôles d’audit qui s’écrivent tout seuls',
          demand:
            'Contrôles d’audit : enregistrer et examiner l’activité dans les systèmes contenant des ePHI. Pas un log que quelqu’un active pour l’audit — un enregistrement continu de qui a touché quoi, quand.',
          answer:
            'La piste d’audit est write-once et porte une attribution figée — acteur, action, horodatage scellés au moment de l’événement. Examiner l’activité est une requête sur des enregistrements qui existent parce que le système les produit, pas parce que la conformité a pensé à les demander.',
        },
        {
          ref: '§164.312(a)(2)(iv) · (e)(2)(ii)',
          title: 'Le chiffrement là où les données reposent vraiment',
          demand:
            'Le chiffrement est addressable — implémentez-le ou documentez pourquoi non, et la documentation doit se défendre devant un enquêteur. ePHI illisibles pour quiconque n’a pas la clé, au repos et en transmission.',
          answer:
            'PrimeBrick chiffre champ par champ dans la base de données elle-même : les colonnes qui portent les informations de santé sont des enveloppes de ciphertext, les clés vivent dans le vault. Une sauvegarde volée, un dump de base, un disque passé de main en main — du bruit sans le vault.',
        },
        {
          ref: 'Frontière du business associate',
          title: 'Les PHI n’entrent jamais dans un cloud du fournisseur',
          demand:
            'Tout fournisseur touchant des ePHI devient business associate : contrats, obligations, un maillon de plus dans la chaîne de conservation que tu dois défendre. Chaque maillon est une exposition.',
          answer:
            'PrimeBrick tourne sur l’infrastructure que tu as choisie — il n’existe pas de cloud PrimeBrick hébergeant tes patients. Le fournisseur de la plateforme ne touche jamais les données parce que les données ne sortent jamais de ta frontière. Un maillon de moins dans la chaîne — pas par contrat, par architecture.',
        },
        {
          ref: '§164.502(b)',
          title: 'Le minimum nécessaire, imposé sous l’application',
          demand:
            'Le standard du minimum nécessaire : usages et divulgations limités à ce que le but exige — pas le dossier entier parce que le dossier entier se trouve être là.',
          answer:
            'La sécurité des champs est déclarée par colonne : le fil porte du ciphertext sauf si l’appelant détient le grant explicite du champ — et l’admin nu ne le contourne pas. Le dossier peut être large ; ce qui en sort est délimité par construction, pas par le soin de qui a écrit la requête.',
        },
      ],
      scopeNote:
        'La conformité HIPAA n’est pas une étiquette qu’un produit peut porter. La loi lie les covered entities et les business associates — des organisations, avec leurs analyses de risque, procédures et formations. Ce qui existe ici est la moitié technique. Ce qui manque encore à la plateforme — accès d’urgence break-glass, déconnexion automatique d’inactivité, journal des divulgations avec but, conservation configurable — est en construction au grand jour, et tant qu’il n’existe pas nous n’utilisons pas les mots « HIPAA ready ». Et personne ne devrait le faire en te vendant du logiciel.',
    },
  },
};

const es: HealthSectionsCopy = {
  whatLabel: 'Lo que exige la ley',
  howLabel: 'Lo que existe en la plataforma',
  sections: {
    hipaa: {
      entries: [
        {
          ref: '§164.312(a)(1)',
          title: 'Control de acceso por acción, no por etiqueta de rol',
          demand:
            'La Security Rule exige control de acceso técnico: solo personas autorizadas alcanzan los ePHI, con identificación de usuario única — cada acceso atribuible a alguien, nunca anónimo.',
          answer:
            'Cada llamada API en PrimeBrick pasa la puerta de grants — permiso para esa acción sobre esa entidad, verificado cada vez. La identidad es fuerte: passkeys y MFA step-up, bloqueo progresivo ante fuerza bruta. Un acceso nunca es ambiental: se atribuye en el momento en que ocurre.',
        },
        {
          ref: '§164.312(b)',
          title: 'Controles de auditoría que se escriben solos',
          demand:
            'Controles de auditoría: registrar y examinar la actividad en sistemas que contienen ePHI. No un log que alguien activa para la auditoría — un registro continuo de quién tocó qué, cuándo.',
          answer:
            'La traza de auditoría es write-once y lleva atribución congelada — actor, acción, timestamp sellados cuando el evento ocurre. Examinar la actividad es una consulta sobre registros que existen porque el sistema los produce, no porque el compliance se acordó de pedirlos.',
        },
        {
          ref: '§164.312(a)(2)(iv) · (e)(2)(ii)',
          title: 'Cifrado donde los datos realmente reposan',
          demand:
            'El cifrado es addressable — impleméntalo o documenta por qué no, y la documentación debe defenderse ante un investigador. ePHI ilegibles para cualquiera sin la clave, en reposo y en transmisión.',
          answer:
            'PrimeBrick cifra campo por campo dentro de la propia base de datos: las columnas que llevan información de salud son sobres de ciphertext, las claves viven en el vault. Un backup robado, un volcado de base de datos, un disco que pasa de mano en mano — ruido sin el vault.',
        },
        {
          ref: 'Frontera del business associate',
          title: 'Los PHI nunca entran en una nube del proveedor',
          demand:
            'Todo proveedor que toca ePHI se convierte en business associate: contratos, obligaciones, un eslabón más en la cadena de custodia que debes defender. Cada eslabón es exposición.',
          answer:
            'PrimeBrick funciona sobre infraestructura que elegiste tú — no existe una nube PrimeBrick que aloje a tus pacientes. El proveedor de la plataforma nunca toca los datos porque los datos nunca salen de tu frontera. Un eslabón menos en la cadena — no por contrato, por arquitectura.',
        },
        {
          ref: '§164.502(b)',
          title: 'El mínimo necesario, impuesto bajo la aplicación',
          demand:
            'El estándar del mínimo necesario: usos y divulgaciones limitados a lo que el propósito requiere — no el registro entero porque el registro entero resulta estar ahí.',
          answer:
            'La seguridad de campos se declara por columna: el cable lleva ciphertext salvo que quien llama tenga el grant explícito del campo — y el admin desnudo no lo elude. El registro puede ser amplio; lo que sale de él está delimitado por construcción, no por el cuidado de quien escribió la consulta.',
        },
      ],
      scopeNote:
        'La conformidad HIPAA no es una etiqueta que un producto pueda llevar. La ley vincula a las covered entities y los business associates — organizaciones, con sus análisis de riesgo, procedimientos y formación. Lo que existe aquí es la mitad técnica. Lo que aún falta en la plataforma — acceso de emergencia break-glass, cierre de sesión automático por inactividad, registro de divulgaciones con propósito, retención configurable — se está construyendo a la luz del día, y hasta que no exista nosotros no usamos las palabras «HIPAA ready». Y nadie que te venda software debería hacerlo.',
    },
  },
};

const pt: HealthSectionsCopy = {
  whatLabel: 'O que a lei exige',
  howLabel: 'O que existe na plataforma',
  sections: {
    hipaa: {
      entries: [
        {
          ref: '§164.312(a)(1)',
          title: 'Controlo de acesso por ação, não por etiqueta de papel',
          demand:
            'A Security Rule exige controlo de acesso técnico: apenas pessoas autorizadas alcançam os ePHI, com identificação única de utilizador — cada acesso atribuível a alguém, nunca anónimo.',
          answer:
            'Cada chamada API no PrimeBrick passa o portão de grants — permissão para aquela ação naquela entidade, verificada de cada vez. A identidade é forte: passkeys e MFA step-up, bloqueio progressivo perante força bruta. Um acesso nunca é ambiente: é atribuído no momento em que acontece.',
        },
        {
          ref: '§164.312(b)',
          title: 'Controlos de auditoria que se escrevem sozinhos',
          demand:
            'Controlos de auditoria: registar e examinar a atividade em sistemas que contêm ePHI. Não um log que alguém ativa para a auditoria — um registo contínuo de quem tocou em quê, quando.',
          answer:
            'O rasto de auditoria é write-once e transporta atribuição congelada — ator, ação, timestamp selados quando o evento acontece. Examinar a atividade é uma consulta sobre registos que existem porque o sistema os produz, não porque a conformidade se lembrou de os pedir.',
        },
        {
          ref: '§164.312(a)(2)(iv) · (e)(2)(ii)',
          title: 'Cifragem onde os dados realmente repousam',
          demand:
            'A cifragem é addressable — implementa-a ou documenta por que não, e a documentação tem de se defender perante um investigador. ePHI ilegíveis para quem não tem a chave, em repouso e em transmissão.',
          answer:
            'O PrimeBrick cifra campo por campo dentro da própria base de dados: as colunas que transportam informação de saúde são envelopes de ciphertext, as chaves vivem no vault. Um backup roubado, um dump da base de dados, um disco passado de mão em mão — ruído sem o vault.',
        },
        {
          ref: 'Fronteira do business associate',
          title: 'Os PHI nunca entram numa nuvem do fornecedor',
          demand:
            'Todo o fornecedor que toca em ePHI torna-se business associate: contratos, obrigações, mais um elo na cadeia de custódia que tens de defender. Cada elo é exposição.',
          answer:
            'O PrimeBrick corre sobre infraestrutura que escolheste — não existe uma nuvem PrimeBrick que aloje os teus pacientes. O fornecedor da plataforma nunca toca nos dados porque os dados nunca saem da tua fronteira. Um elo a menos na cadeia — não por contrato, por arquitetura.',
        },
        {
          ref: '§164.502(b)',
          title: 'O mínimo necessário, imposto sob a aplicação',
          demand:
            'A norma do mínimo necessário: usos e divulgações limitados ao que o propósito exige — não o registo inteiro porque o registo inteiro calha de estar lá.',
          answer:
            'A segurança de campos é declarada por coluna: o fio transporta ciphertext salvo se quem chama tiver o grant explícito do campo — e o admin nu não o contorna. O registo pode ser largo; o que sai dele está delimitado por construção, não pelo cuidado de quem escreveu a consulta.',
        },
      ],
      scopeNote:
        'A conformidade HIPAA não é um rótulo que um produto possa carregar. A lei vincula as covered entities e os business associates — organizações, com as suas análises de risco, procedimentos e formação. O que existe aqui é a metade técnica. O que ainda falta na plataforma — acesso de emergência break-glass, logout automático por inatividade, registo de divulgações com propósito, retenção configurável — está a ser construído à luz do dia, e até que exista nós não usamos as palavras «HIPAA ready». E ninguém que te venda software o deveria fazer.',
    },
  },
};

const MAP: Record<LangCode, HealthSectionsCopy> = { en, it, de, fr, es, pt };

export function getHealthSectionsCopy(lang: LangCode): HealthSectionsCopy {
  return MAP[lang] ?? en;
}
