/**
 * Education sections deep content — the education sector page full stamp
 * (user 2026-12-19: "perfetta" + protocol continuation). Single-acronym
 * sector, depth concentrated: four entries. BINDING TRUTH FRAME (plan P24,
 * lines 376/455): the weakest coverage — "FERPA cannot be presented as
 * supported today"; tenant isolation is the top blocker; disclosure
 * recordkeeping, consent write flows, anti-redisclosure metadata, certified
 * destruction all absent. Answers only on present-tense primitives (grant
 * gate, write-once audit, FLE, the self-hosted boundary); the scopeNote
 * opens with the binding verdict verbatim. All six languages.
 */
import type { LangCode } from '../translations';
import type { MechanismEntry } from './copy-privacy-sections';

export type EducationSectionKey = 'ferpa';

export interface EducationSectionContent {
  entries: MechanismEntry[];
  scopeNote?: string;
}

export interface EducationSectionsCopy {
  whatLabel: string;
  howLabel: string;
  sections: Record<EducationSectionKey, EducationSectionContent>;
}

const en: EducationSectionsCopy = {
  whatLabel: 'What the law demands',
  howLabel: 'What exists in the platform',
  sections: {
    ferpa: {
      entries: [
        {
          ref: '§99.31',
          title: 'Who reaches student records — per action, never ambient',
          demand:
            'Education records may be disclosed only under control: school officials with legitimate educational interest, or written consent. Every access path must be deliberate — there is no legitimate “ambient” access to a student record.',
          answer:
            'Every call in PrimeBrick passes the grant gate — permission for that action on that entity, checked every time. The teacher reading grades and the administrator operating the system walk through different gates, and every walk is attributed to someone.',
        },
        {
          ref: '§99.32',
          title: 'Every access recorded — and the recording write-once',
          demand:
            'The institution must record each request for access to, and each disclosure of, personally identifiable information — who, what, when, the legitimate interest. The record of disclosures must live as long as the education record itself.',
          answer:
            'The write-once audit stream seals every event with frozen attribution at the moment it happens — actor, action, timestamp. Nobody rewrites history after the fact, because history is written in a medium that does not accept corrections.',
        },
        {
          ref: 'The stolen-backup question',
          title: 'Records unreadable to anyone without the keys',
          demand:
            'FERPA names no technology — it names outcomes: education records protected from unauthorized disclosure. The practical question arrives with the first stolen backup or passed-around drive: what did the thief actually get?',
          answer:
            'Field-level encryption is the construction: declare the grades, the discipline notes, the financial columns secured and the database holds ciphertext envelopes — keys live in the vault. The stolen backup is noise; the disclosure incident never materializes because nothing readable left the building.',
        },
        {
          ref: '§99.31(a)(1)(i)(B) — the boundary',
          title: 'Student records never cross into a vendor cloud',
          demand:
            'When a school outsources a service, the vendor becomes a school official under the school’s direct control — contracts, redisclosure limits, obligations to manage. Every vendor in the data path is a disclosure to govern.',
          answer:
            'PrimeBrick runs on infrastructure the institution chose — there is no vendor cloud holding student records at all. The data never leaves the school’s boundary, so that entire category of disclosure does not arise: not by contract, by architecture.',
        },
      ],
      scopeNote:
        'FERPA cannot be presented as supported today — we say it before anyone asks. What exists here are honest primitives: access control, encryption, the recording stream, the boundary. What is missing is the law-shaped machinery: tenant isolation (the top blocker — one school’s records must never be technically reachable from another’s), disclosure recordkeeping that lives as long as the record itself, consent writing flows, anti-redisclosure metadata on exports, certified return and destruction. Until that machinery exists, nobody should sell you “FERPA compliant” — including us.',
    },
  },
};

const it: EducationSectionsCopy = {
  whatLabel: 'Cosa chiede la legge',
  howLabel: 'Cosa esiste nella piattaforma',
  sections: {
    ferpa: {
      entries: [
        {
          ref: '§99.31',
          title: 'Chi raggiunge i registri degli studenti — per azione, mai ambientale',
          demand:
            'I registri scolastici possono essere divulgati solo sotto controllo: personale scolastico con legittimo interesse educativo, o consenso scritto. Ogni cammino di accesso deve essere deliberato — non esiste un accesso «ambientale» legittimo a un registro studentesco.',
          answer:
            'Ogni chiamata in PrimeBrick passa il cancello dei grant — permesso per quell’azione su quell’entità, controllato ogni volta. L’insegnante che legge i voti e l’amministratore che opera il sistema passano per cancelli diversi, e ogni passaggio è attribuito a qualcuno.',
        },
        {
          ref: '§99.32',
          title: 'Ogni accesso registrato — e la registrazione write-once',
          demand:
            'L’istituzione deve registrare ogni richiesta di accesso e ogni divulgazione di informazioni personali identificabili — chi, cosa, quando, l’interesse legittimo. Il registro delle divulgazioni deve vivere quanto il registro studentesco stesso.',
          answer:
            'La scia di audit write-once sigilla ogni evento con attribuzione congelata nel momento in cui accade — attore, azione, timestamp. Nessuno riscrive la storia dopo il fatto, perché la storia è scritta su un supporto che non accetta correzioni.',
        },
        {
          ref: 'La domanda del backup rubato',
          title: 'Registri illeggibili per chiunque non abbia le chiavi',
          demand:
            'FERPA non nomina tecnologie — nomina risultati: registri scolastici protetti da divulgazione non autorizzata. La domanda pratica arriva col primo backup rubato o disco passato di mano: cosa ha ottenuto davvero il ladro?',
          answer:
            'La cifratura a livello di campo è la costruzione: dichiara i voti, le note disciplinari, le colonne finanziarie secured e il database contiene buste di ciphertext — le chiavi vivono nel vault. Il backup rubato è rumore; l’incidente di divulgazione non si materializza perché niente di leggibile è uscito dall’edificio.',
        },
        {
          ref: '§99.31(a)(1)(i)(B) — il confine',
          title: 'I registri degli studenti non entrano mai in un cloud del fornitore',
          demand:
            'Quando una scuola esternalizza un servizio, il fornitore diventa un official scolastico sotto il controllo diretto della scuola — contratti, limiti di ridivulgazione, obblighi da gestire. Ogni fornitore nel cammino dei dati è una divulgazione da governare.',
          answer:
            'PrimeBrick gira su infrastruttura che l’istituzione ha scelto — non esiste affatto un cloud del fornitore che ospita i registri degli studenti. I dati non escono mai dal confine della scuola, così quell’intera categoria di divulgazione non si pone: non per contratto, per architettura.',
        },
      ],
      scopeNote:
        'FERPA non può essere presentato come supportato oggi — lo diciamo prima che qualcuno lo chieda. Quello che esiste qui sono primitivi onesti: controllo accessi, cifratura, la scia di registrazione, il confine. Quello che manca è il machinery a forma di legge: l’isolamento dei tenant (il bloccante principale — i registri di una scuola non devono mai essere tecnicamente raggiungibili da un’altra), il registro delle divulgazioni che vive quanto il record stesso, i flussi di consenso scritto, i metadati anti-ridivulgazione sugli export, la restituzione e distruzione certificate. Finché quel machinery non esiste, nessuno dovrebbe venderti «FERPA compliant» — noi inclusi.',
    },
  },
};

const de: EducationSectionsCopy = {
  whatLabel: 'Was das Gesetz verlangt',
  howLabel: 'Was in der Plattform existiert',
  sections: {
    ferpa: {
      entries: [
        {
          ref: '§99.31',
          title: 'Wer Schülerakten erreicht — pro Aktion, nie umgebend',
          demand:
            'Schulische Aufzeichnungen dürfen nur unter Kontrolle offengelegt werden: Schulbedienstete mit berechtigtem Bildungsinteresse oder schriftliche Einwilligung. Jeder Zugriffspfad muss vorsätzlich sein — es gibt keinen legitimen „umgebenden“ Zugriff auf eine Schülerakte.',
          answer:
            'Jeder Aufruf in PrimeBrick passiert das Grant-Gate — Berechtigung für jene Aktion auf jener Entität, jedes Mal geprüft. Die Lehrkraft, die Noten liest, und der Administrator, der das System betreibt, gehen durch verschiedene Tore, und jeder Gang wird jemandem zugeordnet.',
        },
        {
          ref: '§99.32',
          title: 'Jeder Zugriff aufgezeichnet — und die Aufzeichnung write-once',
          demand:
            'Die Einrichtung muss jede Zugriffsanfrage und jede Offenlegung personenbezogener Daten aufzeichnen — wer, was, wann, das berechtigte Interesse. Das Offenlegungsregister muss so lange leben wie die Schülerakte selbst.',
          answer:
            'Der Write-once-Audit-Stream versiegelt jedes Ereignis mit eingefrorener Attribution im Moment seines Geschehens — Akteur, Aktion, Zeitstempel. Niemand schreibt die Geschichte nachträglich um, weil die Geschichte auf einem Medium geschrieben ist, das keine Korrekturen akzeptiert.',
        },
        {
          ref: 'Die Frage des gestohlenen Backups',
          title: 'Akten unlesbar für jeden ohne die Schlüssel',
          demand:
            'FERPA nennt keine Technologie — es nennt Ergebnisse: Schulakten geschützt vor unbefugter Offenlegung. Die praktische Frage kommt mit dem ersten gestohlenen Backup oder der weitergereichten Platte: Was hat der Dieb wirklich bekommen?',
          answer:
            'Die Feldverschlüsselung ist die Konstruktion: Deklariere die Noten, die Disziplinarvermerke, die Finanzspalten als gesichert und die Datenbank hält Chiffretext-Umschläge — die Schlüssel leben im Vault. Das gestohlene Backup ist Rauschen; der Offenlegungsvorfall materialisiert sich nie, weil nichts Lesbares das Gebäude verlassen hat.',
        },
        {
          ref: '§99.31(a)(1)(i)(B) — die Grenze',
          title: 'Schülerakten betreten nie eine Hersteller-Cloud',
          demand:
            'Wenn eine Schule einen Dienst auslagert, wird der Anbieter ein Schulbediensteter unter direkter Kontrolle der Schule — Verträge, Weitergabebeschränkungen, zu verwaltende Verpflichtungen. Jeder Anbieter im Datenpfad ist eine zu regelnde Offenlegung.',
          answer:
            'PrimeBrick läuft auf Infrastruktur, die die Einrichtung gewählt hat — es gibt schlicht keine Hersteller-Cloud, die Schülerakten beherbergt. Die Daten verlassen die Grenze der Schule nie, also stellt sich diese ganze Kategorie von Offenlegung nicht: nicht per Vertrag, per Architektur.',
        },
      ],
      scopeNote:
        'FERPA kann heute nicht als unterstützt dargestellt werden — wir sagen es, bevor jemand fragt. Was hier existiert, sind ehrliche Primitive: Zugriffskontrolle, Verschlüsselung, der Aufzeichnungsstrom, die Grenze. Was fehlt, ist das gesetzesförmige Machinery: die Mandantentrennung (der Hauptblocker — die Akten einer Schule dürfen von einer anderen nie technisch erreichbar sein), das Offenlegungsregister, das so lange lebt wie die Akte selbst, die Einwilligungs-Workflows, die Anti-Weitergabe-Metadaten auf Exporten, die zertifizierte Rückgabe und Vernichtung. Bis dieses Machinery existiert, sollte dir niemand „FERPA compliant“ verkaufen — uns eingeschlossen.',
    },
  },
};

const fr: EducationSectionsCopy = {
  whatLabel: 'Ce que la loi exige',
  howLabel: 'Ce qui existe dans la plateforme',
  sections: {
    ferpa: {
      entries: [
        {
          ref: '§99.31',
          title: 'Qui atteint les dossiers des étudiants — par action, jamais ambiant',
          demand:
            'Les dossiers scolaires ne peuvent être divulgués que sous contrôle : personnels scolaires avec intérêt éducatif légitime, ou consentement écrit. Chaque chemin d’accès doit être délibéré — il n’existe pas d’accès « ambiant » légitime à un dossier étudiant.',
          answer:
            'Chaque appel dans PrimeBrick passe la barrière des grants — permission pour cette action sur cette entité, vérifiée à chaque fois. L’enseignant qui lit les notes et l’administrateur qui opère le système passent par des barrières différentes, et chaque passage est attribué à quelqu’un.',
        },
        {
          ref: '§99.32',
          title: 'Chaque accès enregistré — et l’enregistrement write-once',
          demand:
            'L’établissement doit enregistrer chaque demande d’accès et chaque divulgation d’informations personnelles identifiables — qui, quoi, quand, l’intérêt légitime. Le registre des divulgations doit vivre aussi longtemps que le dossier scolaire lui-même.',
          answer:
            'La piste d’audit write-once scelle chaque événement avec attribution figée au moment où il se produit — acteur, action, horodatage. Personne ne réécrit l’histoire après coup, parce que l’histoire est écrite sur un support qui n’accepte pas les corrections.',
        },
        {
          ref: 'La question de la sauvegarde volée',
          title: 'Des dossiers illisibles pour quiconque n’a pas les clés',
          demand:
            'FERPA ne nomme aucune technologie — il nomme des résultats : des dossiers scolaires protégés de la divulgation non autorisée. La question pratique arrive avec la première sauvegarde volée ou le disque passé de main en main : qu’est-ce que le voleur a vraiment obtenu ?',
          answer:
            'Le chiffrement au niveau champ est la construction : déclare les notes, les mentions disciplinaires, les colonnes financières sécurisées et la base de données détient des enveloppes de ciphertext — les clés vivent dans le vault. La sauvegarde volée est du bruit ; l’incident de divulgation ne se matérialise jamais parce que rien de lisible n’a quitté le bâtiment.',
        },
        {
          ref: '§99.31(a)(1)(i)(B) — la frontière',
          title: 'Les dossiers des étudiants n’entrent jamais dans un cloud du fournisseur',
          demand:
            'Quand une école externalise un service, le fournisseur devient un official scolaire sous le contrôle direct de l’école — contrats, limites de redivulgation, obligations à gérer. Chaque fournisseur dans le chemin des données est une divulgation à gouverner.',
          answer:
            'PrimeBrick tourne sur l’infrastructure que l’établissement a choisie — il n’existe tout simplement pas de cloud du fournisseur hébergeant les dossiers des étudiants. Les données ne sortent jamais de la frontière de l’école, donc toute cette catégorie de divulgation ne se pose pas : pas par contrat, par architecture.',
        },
      ],
      scopeNote:
        'FERPA ne peut pas être présenté comme supporté aujourd’hui — nous le disons avant que quiconque le demande. Ce qui existe ici sont des primitives honnêtes : contrôle d’accès, chiffrement, la piste d’enregistrement, la frontière. Ce qui manque est le machinery en forme de loi : l’isolation des tenants (le bloqueur principal — les dossiers d’une école ne doivent jamais être techniquement atteignables depuis une autre), le registre des divulgations qui vit aussi longtemps que le dossier lui-même, les workflows de consentement écrit, les métadonnées anti-redivulgation sur les exports, la restitution et destruction certifiées. Tant que ce machinery n’existe pas, personne ne devrait te vendre « FERPA compliant » — nous y compris.',
    },
  },
};

const es: EducationSectionsCopy = {
  whatLabel: 'Lo que exige la ley',
  howLabel: 'Lo que existe en la plataforma',
  sections: {
    ferpa: {
      entries: [
        {
          ref: '§99.31',
          title: 'Quién alcanza los registros de los estudiantes — por acción, nunca ambiental',
          demand:
            'Los registros escolares solo pueden divulgarse bajo control: personal escolar con interés educativo legítimo, o consentimiento escrito. Cada camino de acceso debe ser deliberado — no existe un acceso «ambiental» legítimo a un registro estudiantil.',
          answer:
            'Cada llamada en PrimeBrick pasa la puerta de grants — permiso para esa acción sobre esa entidad, verificado cada vez. El profesor que lee las notas y el administrador que opera el sistema pasan por puertas diferentes, y cada paso se atribuye a alguien.',
        },
        {
          ref: '§99.32',
          title: 'Cada acceso registrado — y el registro write-once',
          demand:
            'La institución debe registrar cada solicitud de acceso y cada divulgación de información personal identificable — quién, qué, cuándo, el interés legítimo. El registro de divulgaciones debe vivir tanto como el propio registro estudiantil.',
          answer:
            'La traza de auditoría write-once sella cada evento con atribución congelada en el momento en que ocurre — actor, acción, timestamp. Nadie reescribe la historia después, porque la historia está escrita en un medio que no acepta correcciones.',
        },
        {
          ref: 'La cuestión del backup robado',
          title: 'Registros ilegibles para cualquiera sin las claves',
          demand:
            'FERPA no nombra tecnologías — nombra resultados: registros escolares protegidos de divulgación no autorizada. La cuestión práctica llega con el primer backup robado o disco pasado de mano en mano: ¿qué obtuvo realmente el ladrón?',
          answer:
            'El cifrado a nivel de campo es la construcción: declara las notas, las anotaciones disciplinarias, las columnas financieras como secured y la base de datos contiene sobres de ciphertext — las claves viven en el vault. El backup robado es ruido; el incidente de divulgación nunca se materializa porque nada legible salió del edificio.',
        },
        {
          ref: '§99.31(a)(1)(i)(B) — la frontera',
          title: 'Los registros de los estudiantes nunca entran en una nube del proveedor',
          demand:
            'Cuando una escuela externaliza un servicio, el proveedor se convierte en un official escolar bajo el control directo de la escuela — contratos, límites de redivulgación, obligaciones que gestionar. Cada proveedor en el camino de los datos es una divulgación que gobernar.',
          answer:
            'PrimeBrick funciona sobre infraestructura que la institución eligió — simplemente no existe una nube del proveedor que aloje los registros de los estudiantes. Los datos nunca salen de la frontera de la escuela, así que toda esa categoría de divulgación no se plantea: no por contrato, por arquitectura.',
        },
      ],
      scopeNote:
        'FERPA no puede presentarse como soportado hoy — lo decimos antes de que nadie lo pregunte. Lo que existe aquí son primitivas honestas: control de acceso, cifrado, la traza de registro, la frontera. Lo que falta es el machinery en forma de ley: el aislamiento de tenants (el bloqueante principal — los registros de una escuela nunca deben ser técnicamente alcanzables desde otra), el registro de divulgaciones que vive tanto como el propio registro, los flujos de consentimiento escrito, los metadatos anti-redivulgación en los exports, la devolución y destrucción certificadas. Hasta que ese machinery no exista, nadie debería venderte «FERPA compliant» — nosotros incluidos.',
    },
  },
};

const pt: EducationSectionsCopy = {
  whatLabel: 'O que a lei exige',
  howLabel: 'O que existe na plataforma',
  sections: {
    ferpa: {
      entries: [
        {
          ref: '§99.31',
          title: 'Quem alcança os registos dos estudantes — por ação, nunca ambiente',
          demand:
            'Os registos escolares só podem ser divulgados sob controlo: pessoal escolar com interesse educativo legítimo, ou consentimento escrito. Cada caminho de acesso deve ser deliberado — não existe um acesso «ambiente» legítimo a um registo estudantil.',
          answer:
            'Cada chamada no PrimeBrick passa o portão de grants — permissão para aquela ação naquela entidade, verificada de cada vez. O professor que lê as notas e o administrador que opera o sistema passam por portões diferentes, e cada passagem é atribuída a alguém.',
        },
        {
          ref: '§99.32',
          title: 'Cada acesso registado — e o registo write-once',
          demand:
            'A instituição deve registar cada pedido de acesso e cada divulgação de informação pessoal identificável — quem, o quê, quando, o interesse legítimo. O registo de divulgações deve viver tanto quanto o próprio registo estudantil.',
          answer:
            'O rasto de auditoria write-once sela cada evento com atribuição congelada no momento em que acontece — ator, ação, timestamp. Ninguém reescreve a história depois do facto, porque a história está escrita num suporte que não aceita correções.',
        },
        {
          ref: 'A questão do backup roubado',
          title: 'Registos ilegíveis para quem não tem as chaves',
          demand:
            'A FERPA não nomeia tecnologias — nomeia resultados: registos escolares protegidos de divulgação não autorizada. A questão prática chega com o primeiro backup roubado ou disco passado de mão em mão: o que obteve realmente o ladrão?',
          answer:
            'A cifragem ao nível do campo é a construção: declara as notas, as notas disciplinares, as colunas financeiras como secured e a base de dados contém envelopes de ciphertext — as chaves vivem no vault. O backup roubado é ruído; o incidente de divulgação nunca se materializa porque nada de legível saiu do edifício.',
        },
        {
          ref: '§99.31(a)(1)(i)(B) — a fronteira',
          title: 'Os registos dos estudantes nunca entram numa nuvem do fornecedor',
          demand:
            'Quando uma escola externaliza um serviço, o fornecedor torna-se um official escolar sob o controlo direto da escola — contratos, limites de redivulgação, obrigações a gerir. Cada fornecedor no caminho dos dados é uma divulgação a governar.',
          answer:
            'O PrimeBrick corre sobre infraestrutura que a instituição escolheu — simplesmente não existe uma nuvem do fornecedor que aloje os registos dos estudantes. Os dados nunca saem da fronteira da escola, por isso toda essa categoria de divulgação não se coloca: não por contrato, por arquitetura.',
        },
      ],
      scopeNote:
        'A FERPA não pode ser apresentada como suportada hoje — dizemo-lo antes que alguém o pergunte. O que existe aqui são primitivas honestas: controlo de acesso, cifragem, o rasto de registo, a fronteira. O que falta é o machinery em forma de lei: o isolamento de tenants (o bloqueador principal — os registos de uma escola nunca devem ser tecnicamente alcançáveis a partir de outra), o registo de divulgações que vive tanto quanto o próprio registo, os fluxos de consentimento escrito, os metadados anti-redivulgação nos exports, a devolução e destruição certificadas. Até que esse machinery exista, ninguém te deveria vender «FERPA compliant» — nós incluídos.',
    },
  },
};

const MAP: Record<LangCode, EducationSectionsCopy> = { en, it, de, fr, es, pt };

export function getEducationSectionsCopy(lang: LangCode): EducationSectionsCopy {
  return MAP[lang] ?? en;
}
