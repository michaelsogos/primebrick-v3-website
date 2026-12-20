/**
 * Sector super-hero copy — the L2 page identity. The super-hero is sector-level,
 * never acronym-level (user directive 2026-12-18): it states what unites the
 * family members — different laws, the same machinery underneath — then the
 * page unfolds as a series of acronym section heroes. Entries are added as
 * sector pages canonize; a missing key means the page does not exist yet.
 */
import type { LangCode } from '../translations';
import type { SectorKey } from './types';

export interface SectorHeroCopy {
  /** eyebrow line above the title — the family breadcrumb */
  eyebrow: string;
  /** the shout — the sector thesis in one line */
  tagline: string;
  /** what unites the members and why the machinery repeats */
  intro: string;
}

const en: Partial<Record<SectorKey, SectorHeroCopy>> = {
  privacy: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Different laws in every country. The same machinery underneath.',
    intro:
      'PrimeBrick encrypts personal data field by field inside the database itself — not by configuration, by construction. Every access is already logged, every erasure reaches the backups, every proof exists before you are asked for it. The sections below walk each law and show the machinery that answers it.',
  },
  'sec-it': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'No framework prescribes a product. Every framework demands proof.',
    intro:
      'PrimeBrick encrypts field by field inside the database itself, verifies every actor on every call — human or service — and seals every event into a write-once audit stream. The nine frameworks below all ask for proof of this; the answers repeat because the proof is not assembled for the audit — it is produced by construction, every minute the system runs.',
  },
  health: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'The most protected data in America. Protected by construction, not by policy.',
    intro:
      'PrimeBrick encrypts field by field inside the database itself, verifies every access against a per-action grant, and seals every event into a write-once audit stream — on infrastructure that belongs to you, so patient data never crosses into a vendor cloud. This is the technical half of HIPAA: what the law demands beyond technology is honestly marked below, because health data deserves honesty before marketing.',
  },
  fintech: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Money data tolerates no improvisation. Neither does this construction.',
    intro:
      'PrimeBrick encrypts field by field inside the database itself with keys separated in their own custody, verifies every access against a per-action grant, and runs on infrastructure you chose — the vendor never sits in the runtime path of money data. Where the three frameworks below demand what no product can be, the honest notes say it out loud: money data deserves honesty before marketing.',
  },
  education: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Student records are not yours to lose. The construction knows it.',
    intro:
      'PrimeBrick encrypts student records field by field inside the database itself, verifies every access against a per-action grant, and seals every event into a write-once audit stream — on infrastructure the institution chose, so records never cross into a vendor cloud. These are honest primitives, not FERPA support: what the law demands beyond them is written in the open below, because student records deserve honesty before marketing.',
  },
  'ai-governance': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Even AI, the new world, already has its own laws.',
    intro:
      'PrimeBrick’s assistant never executes an action by itself — every write passes through an explicit human confirmation, inside a loop hard-bounded at eight steps, and every event lands in a write-once audit stream. The default model infers locally, inside your own deployment. These are architectural facts with receipts, not AI Act compliance: what the five frameworks demand beyond architecture is written in the open below.',
  },
  accessibility: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Not a legal checkbox. The product itself, usable by everyone.',
    intro:
      'PrimeBrick scans its own rendered routes with axe-core against cumulative WCAG rule sets, generates the VPAT — the document buyers ask for — from the measurement itself, and publishes it where anyone can read the violations before the marketing. The current report is dated and carries 73 violations across 18 routes; the scans run manually today. That is the truth this page is built on: an instrument that measures the distance honestly is worth more than any badge. The sections below walk WCAG, the VPAT, Section 508 and EN 301 549 — one evidence chain, four frameworks.',
  },
};

const it: Partial<Record<SectorKey, SectorHeroCopy>> = {
  privacy: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Leggi diverse in ogni paese. La stessa meccanica sotto.',
    intro:
      "PrimeBrick cifra i dati personali campo per campo dentro il database stesso — non per configurazione, per costruzione. Ogni accesso è già registrato, ogni cancellazione raggiunge i backup, ogni prova esiste prima che ti venga chiesta. Le sezioni qui sotto percorrono ogni legge e mostrano la meccanica che le risponde.",
  },
  'sec-it': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Nessun framework prescrive un prodotto. Ogni framework chiede una prova.',
    intro:
      'PrimeBrick cifra campo per campo dentro il database stesso, verifica ogni attore a ogni chiamata — umano o servizio — e sigilla ogni evento in una scia di audit write-once. I nove framework qui sotto chiedono tutti prova di questo; le risposte si ripetono perché la prova non si assembla per l’audit — è prodotta per costruzione, ogni minuto che il sistema gira.',
  },
  health: {
    eyebrow: 'Compliances & Regulations',
    tagline: "I dati più protetti d'America. Protetti per costruzione, non per policy.",
    intro:
      "PrimeBrick cifra campo per campo dentro il database stesso, verifica ogni accesso contro un grant per azione e sigilla ogni evento in una scia di audit write-once — su infrastruttura che appartiene a te, così i dati dei pazienti non entrano mai in un cloud del fornitore. Questa è la metà tecnica di HIPAA: ciò che la legge chiede oltre la tecnologia è segnato onestamente qui sotto, perché i dati sanitari meritano onestà prima del marketing.",
  },
  fintech: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'I dati del denaro non tollerano improvvisazione. Neanche questa costruzione.',
    intro:
      "PrimeBrick cifra campo per campo dentro il database stesso con le chiavi separate in custodia propria, verifica ogni accesso contro un grant per azione e gira su infrastruttura che hai scelto tu — il fornitore non sta mai nel cammino runtime dei dati del denaro. Dove i tre framework qui sotto chiedono ciò che nessun prodotto può essere, le note oneste lo dicono alla luce del sole: i dati del denaro meritano onestà prima del marketing.",
  },
  education: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'I registri degli studenti non sono tuoi da perdere. La costruzione lo sa.',
    intro:
      "PrimeBrick cifra i registri degli studenti campo per campo dentro il database stesso, verifica ogni accesso contro un grant per azione e sigilla ogni evento in una scia di audit write-once — su infrastruttura che l’istituzione ha scelto, così i registri non entrano mai in un cloud del fornitore. Questi sono primitivi onesti, non supporto FERPA: ciò che la legge chiede oltre a essi è scritto alla luce del sole qui sotto, perché i registri degli studenti meritano onestà prima del marketing.",
  },
  'ai-governance': {
    eyebrow: 'Compliances & Regulations',
    tagline: "Anche l’AI, il nuovo mondo, ha già le proprie leggi.",
    intro:
      "L’assistente di PrimeBrick non esegue mai un’azione da solo — ogni scrittura passa per una conferma umana esplicita, dentro un loop con limite rigido di otto passi, e ogni evento atterra in una scia di audit write-once. Il modello di default inferisce in locale, dentro il tuo stesso deployment. Questi sono fatti architetturali con ricevute, non compliance AI Act: ciò che i cinque framework chiedono oltre all’architettura è scritto alla luce del sole qui sotto.",
  },
  accessibility: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Non una casella legale da spuntare. Il prodotto stesso, usabile da tutti.',
    intro:
      'PrimeBrick scansiona le proprie rotte renderizzate con axe-core contro i ruleset cumulativi delle WCAG, genera la VPAT — il documento che gli acquirenti chiedono — dalla misura stessa, e la pubblica dove chiunque può leggere le violazioni prima del marketing. Il report corrente è datato e porta 73 violazioni su 18 rotte; le scansioni girano manualmente oggi. Questa è la verità su cui è costruita questa pagina: uno strumento che misura la distanza onestamente vale più di qualsiasi medaglia. Le sezioni qui sotto percorrono WCAG, la VPAT, Section 508 ed EN 301 549 — una catena di evidenza, quattro framework.',
  },
};

const de: Partial<Record<SectorKey, SectorHeroCopy>> = {
  privacy: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Verschiedene Gesetze in jedem Land. Dieselbe Mechanik darunter.',
    intro:
      'PrimeBrick verschlüsselt personenbezogene Daten Feld für Feld direkt in der Datenbank — nicht per Konfiguration, per Konstruktion. Jeder Zugriff ist bereits protokolliert, jede Löschung erreicht die Backups, jeder Beweis existiert, bevor er angefordert wird. Die folgenden Abschnitte durchlaufen jedes Gesetz und zeigen die Mechanik, die ihm antwortet.',
  },
  'sec-it': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Kein Framework schreibt ein Produkt vor. Jedes Framework verlangt einen Beweis.',
    intro:
      'PrimeBrick verschlüsselt Feld für Feld in der Datenbank selbst, verifiziert jeden Akteur bei jedem Aufruf — Mensch oder Dienst — und versiegelt jedes Ereignis in einem Write-once-Audit-Stream. Die neun Frameworks unten verlangen alle Nachweis davon; die Antworten wiederholen sich, weil der Nachweis nicht für das Audit zusammengestellt wird — er entsteht konstruktionsbedingt, jede Minute, die das System läuft.',
  },
  health: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Die am stärksten geschützten Daten Amerikas. Geschützt durch Konstruktion, nicht durch Policy.',
    intro:
      "PrimeBrick verschlüsselt Feld für Feld in der Datenbank selbst, verifiziert jeden Zugriff gegen einen Grant pro Aktion und versiegelt jedes Ereignis in einem Write-once-Audit-Stream — auf Infrastruktur, die dir gehört, sodass Patientendaten nie eine Hersteller-Cloud betreten. Das ist die technische Hälfte von HIPAA: Was das Gesetz jenseits der Technik verlangt, ist unten ehrlich markiert, weil Gesundheitsdaten Ehrlichkeit vor Marketing verdienen.",
  },
  fintech: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Geld-Daten tolerieren keine Improvisation. Diese Konstruktion auch nicht.',
    intro:
      "PrimeBrick verschlüsselt Feld für Feld in der Datenbank selbst, die Schlüssel separat in eigener Verwahrung, verifiziert jeden Zugriff gegen einen Grant pro Aktion und läuft auf Infrastruktur, die du gewählt hast — der Hersteller steht nie im Laufzeitpfad der Geld-Daten. Wo die drei Frameworks unten verlangen, was kein Produkt sein kann, sagen es die ehrlichen Notizen offen: Geld-Daten verdienen Ehrlichkeit vor Marketing.",
  },
  education: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Schülerakten gehören dir nicht zum Verlieren. Die Konstruktion weiß das.',
    intro:
      "PrimeBrick verschlüsselt Schülerakten Feld für Feld in der Datenbank selbst, verifiziert jeden Zugriff gegen einen Grant pro Aktion und versiegelt jedes Ereignis in einem Write-once-Audit-Stream — auf Infrastruktur, die die Einrichtung gewählt hat, sodass Akten nie eine Hersteller-Cloud betreten. Dies sind ehrliche Primitive, keine FERPA-Unterstützung: Was das Gesetz darüber hinaus verlangt, steht unten offen geschrieben, weil Schülerakten Ehrlichkeit vor Marketing verdienen.",
  },
  'ai-governance': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Auch die KI, die neue Welt, hat bereits ihre eigenen Gesetze.',
    intro:
      "PrimeBricks Assistent führt nie eine Aktion von selbst aus — jeder Schreibvorgang durchläuft eine explizite menschliche Bestätigung, innerhalb einer hart auf acht Schritte begrenzten Schleife, und jedes Ereignis landet in einem Write-once-Audit-Stream. Das Standardmodell inferiert lokal, in deinem eigenen Deployment. Dies sind architektonische Fakten mit Belegen, keine AI-Act-Compliance: Was die fünf Frameworks über die Architektur hinaus verlangen, steht unten offen geschrieben.",
  },
  accessibility: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Kein legales Häkchen. Das Produkt selbst, für alle nutzbar.',
    intro:
      'PrimeBrick scannt seine eigenen gerenderten Routen mit axe-core gegen kumulative WCAG-Regelsets, generiert die VPAT — das Dokument, das Käufer verlangen — aus der Messung selbst und veröffentlicht sie dort, wo jeder die Verstöße vor dem Marketing lesen kann. Der aktuelle Report ist datiert und trägt 73 Verstöße auf 18 Routen; die Scans laufen heute manuell. Das ist die Wahrheit, auf der diese Seite gebaut ist: ein Instrument, das die Distanz ehrlich misst, ist mehr wert als jede Medaille. Die Abschnitte unten durchlaufen WCAG, die VPAT, Section 508 und EN 301 549 — eine Evidenzkette, vier Frameworks.',
  },
};

const fr: Partial<Record<SectorKey, SectorHeroCopy>> = {
  privacy: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Des lois différentes dans chaque pays. La même mécanique en dessous.',
    intro:
      'PrimeBrick chiffre les données personnelles champ par champ dans la base elle-même — pas par configuration, par construction. Chaque accès est déjà journalisé, chaque effacement atteint les sauvegardes, chaque preuve existe avant qu’on ne la demande. Les sections ci-dessous parcourent chaque loi et montrent la mécanique qui y répond.',
  },
  'sec-it': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Aucun framework ne prescrit un produit. Chaque framework exige une preuve.',
    intro:
      'PrimeBrick chiffre champ par champ dans la base de données elle-même, vérifie chaque acteur à chaque appel — humain ou service — et scelle chaque événement dans une piste d’audit write-once. Les neuf référentiels ci-dessous demandent tous la preuve de cela ; les réponses se répètent parce que la preuve ne s’assemble pas pour l’audit — elle est produite par construction, chaque minute où le système tourne.',
  },
  health: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Les données les plus protégées d’Amérique. Protégées par construction, pas par politique.',
    intro:
      "PrimeBrick chiffre champ par champ dans la base de données elle-même, vérifie chaque accès contre un grant par action et scelle chaque événement dans une piste d’audit write-once — sur une infrastructure qui t’appartient, pour que les données des patients n’entrent jamais dans un cloud du fournisseur. Voilà la moitié technique de HIPAA : ce que la loi exige au-delà de la technologie est honnêtement marqué ci-dessous, parce que les données de santé méritent l’honnêteté avant le marketing.",
  },
  fintech: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Les données de l’argent ne tolèrent aucune improvisation. Cette construction non plus.',
    intro:
      "PrimeBrick chiffre champ par champ dans la base de données elle-même, les clés séparées dans leur propre garde, vérifie chaque accès contre un grant par action et tourne sur une infrastructure que tu as choisie — le fournisseur ne se trouve jamais dans le chemin runtime des données de l’argent. Là où les trois référentiels ci-dessous exigent ce qu’aucun produit ne peut être, les notes honnêtes le disent au grand jour : les données de l’argent méritent l’honnêteté avant le marketing.",
  },
  education: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Les dossiers des étudiants ne sont pas à vous pour les perdre. La construction le sait.',
    intro:
      "PrimeBrick chiffre les dossiers des étudiants champ par champ dans la base de données elle-même, vérifie chaque accès contre un grant par action et scelle chaque événement dans une piste d’audit write-once — sur une infrastructure que l’établissement a choisie, pour que les dossiers n’entrent jamais dans un cloud du fournisseur. Ce sont des primitives honnêtes, pas un support FERPA : ce que la loi exige au-delà est écrit au grand jour ci-dessous, parce que les dossiers des étudiants méritent l’honnêteté avant le marketing.",
  },
  'ai-governance': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Même l’IA, le nouveau monde, a déjà ses propres lois.',
    intro:
      "L’assistant de PrimeBrick n’exécute jamais une action de lui-même — chaque écriture passe par une confirmation humaine explicite, dans une boucle bornée durement à huit étapes, et chaque événement atterrit dans une piste d’audit write-once. Le modèle par défaut infère localement, dans ton propre déploiement. Ce sont des faits architecturaux avec reçus, pas une conformité AI Act : ce que les cinq frameworks exigent au-delà de l’architecture est écrit au grand jour ci-dessous.",
  },
  accessibility: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Pas une case légale à cocher. Le produit lui-même, utilisable par tous.',
    intro:
      'PrimeBrick scanne ses propres routes rendues avec axe-core contre les ensembles de règles cumulatifs des WCAG, génère la VPAT — le document que les acheteurs exigent — à partir de la mesure elle-même, et la publie là où chacun peut lire les violations avant le marketing. Le rapport actuel est daté et porte 73 violations sur 18 routes ; les scans tournent manuellement aujourd’hui. C’est la vérité sur laquelle cette page est construite : un instrument qui mesure la distance honnêtement vaut plus que n’importe quelle médaille. Les sections ci-dessous parcourent les WCAG, la VPAT, Section 508 et EN 301 549 — une chaîne de preuve, quatre cadres.',
  },
};

const es: Partial<Record<SectorKey, SectorHeroCopy>> = {
  privacy: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Leyes diferentes en cada país. La misma mecánica debajo.',
    intro:
      'PrimeBrick cifra los datos personales campo por campo dentro de la propia base de datos — no por configuración, por construcción. Cada acceso ya está registrado, cada borrado alcanza los backups, cada prueba existe antes de que te la pidan. Las secciones siguientes recorren cada ley y muestran la mecánica que la responde.',
  },
  'sec-it': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Ningún framework prescribe un producto. Cada framework exige una prueba.',
    intro:
      'PrimeBrick cifra campo a campo dentro de la propia base de datos, verifica cada actor en cada llamada — humano o servicio — y sella cada evento en una estela de auditoría write-once. Los nueve marcos de abajo piden todos prueba de esto; las respuestas se repiten porque la prueba no se ensambla para la auditoría — se produce por construcción, cada minuto que el sistema corre.',
  },
  health: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Los datos más protegidos de América. Protegidos por construcción, no por política.',
    intro:
      "PrimeBrick cifra campo por campo dentro de la propia base de datos, verifica cada acceso contra un grant por acción y sella cada evento en una traza de auditoría write-once — sobre infraestructura que te pertenece, para que los datos de los pacientes nunca entren en una nube del proveedor. Esta es la mitad técnica de HIPAA: lo que la ley exige más allá de la tecnología está honestamente marcado abajo, porque los datos de salud merecen honestidad antes que marketing.",
  },
  fintech: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Los datos del dinero no toleran improvisación. Esta construcción tampoco.',
    intro:
      "PrimeBrick cifra campo por campo dentro de la propia base de datos con las claves separadas en custodia propia, verifica cada acceso contra un grant por acción y funciona sobre infraestructura que elegiste tú — el proveedor nunca está en el camino runtime de los datos del dinero. Donde los tres marcos de abajo exigen lo que ningún producto puede ser, las notas honestas lo dicen a la luz del día: los datos del dinero merecen honestidad antes que marketing.",
  },
  education: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Los registros de los estudiantes no son tuyos para perderlos. La construcción lo sabe.',
    intro:
      "PrimeBrick cifra los registros de los estudiantes campo por campo dentro de la propia base de datos, verifica cada acceso contra un grant por acción y sella cada evento en una traza de auditoría write-once — sobre infraestructura que la institución eligió, para que los registros nunca entren en una nube del proveedor. Estas son primitivas honestas, no soporte FERPA: lo que la ley exige más allá de ellas está escrito a la luz del día abajo, porque los registros de los estudiantes merecen honestidad antes que marketing.",
  },
  'ai-governance': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Incluso la IA, el nuevo mundo, ya tiene sus propias leyes.',
    intro:
      "El asistente de PrimeBrick nunca ejecuta una acción por sí solo — cada escritura pasa por una confirmación humana explícita, dentro de un bucle con límite duro de ocho pasos, y cada evento aterriza en una traza de auditoría write-once. El modelo por defecto infiere en local, dentro de tu propio deployment. Estos son hechos arquitectónicos con recibos, no cumplimiento del AI Act: lo que los cinco frameworks exigen más allá de la arquitectura está escrito a la luz del día abajo.",
  },
  accessibility: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'No una casilla legal que marcar. El producto mismo, usable por todos.',
    intro:
      'PrimeBrick escanea sus propias rutas renderizadas con axe-core contra los conjuntos de reglas acumulativos de las WCAG, genera la VPAT — el documento que los compradores piden — desde la propia medición, y la publica donde cualquiera puede leer las violaciones antes del marketing. El informe actual está fechado y lleva 73 violaciones en 18 rutas; los escaneos corren manualmente hoy. Esa es la verdad sobre la que está construida esta página: un instrumento que mide la distancia honestamente vale más que cualquier medalla. Las secciones de abajo recorren las WCAG, la VPAT, Section 508 y EN 301 549 — una cadena de evidencia, cuatro marcos.',
  },
};

const pt: Partial<Record<SectorKey, SectorHeroCopy>> = {
  privacy: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Leis diferentes em cada país. A mesma mecânica por baixo.',
    intro:
      'O PrimeBrick cifra os dados pessoais campo por campo dentro da própria base de dados — não por configuração, por construção. Cada acesso já está registado, cada apagamento alcança os backups, cada prova existe antes de ser pedida. As secções abaixo percorrem cada lei e mostram a mecânica que lhe responde.',
  },
  'sec-it': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Nenhum framework prescreve um produto. Cada framework exige uma prova.',
    intro:
      'O PrimeBrick cifra campo a campo dentro da própria base de dados, verifica cada ator em cada chamada — humano ou serviço — e sela cada evento num rasto de auditoria write-once. Os nove frameworks abaixo pedem todos prova disto; as respostas repetem-se porque a prova não se monta para a auditoria — é produzida por construção, a cada minuto que o sistema corre.',
  },
  health: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Os dados mais protegidos da América. Protegidos por construção, não por política.',
    intro:
      "O PrimeBrick cifra campo por campo dentro da própria base de dados, verifica cada acesso contra um grant por ação e sela cada evento num rasto de auditoria write-once — sobre infraestrutura que te pertence, para que os dados dos pacientes nunca entrem numa nuvem do fornecedor. Esta é a metade técnica de HIPAA: o que a lei exige para além da tecnologia está honestamente marcado abaixo, porque os dados de saúde merecem honestidade antes do marketing.",
  },
  fintech: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Os dados do dinheiro não toleram improvisação. Esta construção também não.',
    intro:
      "O PrimeBrick cifra campo por campo dentro da própria base de dados com as chaves separadas em custódia própria, verifica cada acesso contra um grant por ação e corre sobre infraestrutura que escolheste — o fornecedor nunca está no caminho runtime dos dados do dinheiro. Onde os três marcos abaixo exigem o que nenhum produto pode ser, as notas honestas dizem-no à luz do dia: os dados do dinheiro merecem honestidade antes do marketing.",
  },
  education: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Os registos dos estudantes não são teus para os perder. A construção sabe-o.',
    intro:
      "O PrimeBrick cifra os registos dos estudantes campo por campo dentro da própria base de dados, verifica cada acesso contra um grant por ação e sela cada evento num rasto de auditoria write-once — sobre infraestrutura que a instituição escolheu, para que os registos nunca entrem numa nuvem do fornecedor. Estas são primitivas honestas, não suporte FERPA: o que a lei exige para além delas está escrito à luz do dia abaixo, porque os registos dos estudantes merecem honestidade antes do marketing.",
  },
  'ai-governance': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Mesmo a IA, o novo mundo, já tem as suas próprias leis.',
    intro:
      "O assistente do PrimeBrick nunca executa uma ação sozinho — cada escrita passa por uma confirmação humana explícita, dentro de um loop com limite rígido de oito passos, e cada evento aterra num rasto de auditoria write-once. O modelo por omissão infere localmente, dentro do teu próprio deployment. Estes são factos arquiteturais com recibos, não conformidade AI Act: o que os cinco frameworks exigem para além da arquitetura está escrito à luz do dia abaixo.",
  },
  accessibility: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Não uma caixa legal para assinalar. O produto mesmo, utilizável por todos.',
    intro:
      'A PrimeBrick varre as suas próprias rotas renderizadas com axe-core contra os conjuntos de regras cumulativos das WCAG, gera a VPAT — o documento que os compradores exigem — a partir da própria medição, e publica-a onde qualquer pessoa pode ler as violações antes do marketing. O relatório atual é datado e carrega 73 violações em 18 rotas; as varreduras correm manualmente hoje. Essa é a verdade sobre a qual esta página está construída: um instrumento que mede a distância honestamente vale mais do que qualquer medalha. As secções abaixo percorrem as WCAG, a VPAT, a Section 508 e a EN 301 549 — uma cadeia de evidência, quatro quadros.',
  },
};

const all: Record<LangCode, Partial<Record<SectorKey, SectorHeroCopy>>> = { en, it, de, fr, es, pt };

export function getSectorHeroCopy(lang: LangCode, sector: SectorKey): SectorHeroCopy | undefined {
  return (all[lang] ?? en)[sector] ?? en[sector];
}
