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
    tagline: 'The youngest laws on Earth. The oldest demand: evidence.',
    intro:
      'PrimeBrick’s assistant never executes an action by itself — every write passes through an explicit human confirmation, inside a loop hard-bounded at eight steps, and every event lands in a write-once audit stream. The default model infers locally, inside your own deployment. These are architectural facts with receipts, not AI Act compliance: what the five frameworks demand beyond architecture is written in the open below.',
  },
  accessibility: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Not a legal checkbox. The product itself, usable by everyone.',
    intro:
      'Accessibility is the only family in this catalog that is not about data — it is about whether people can use the product at all. WCAG is the technical standard, the VPAT is the document buyers demand, Section 508 and EN 301 549 make it law in US federal procurement and across Europe. Uniquely in this catalog, the evidence is already public: our own conformance pipeline runs on every scan. The sections below walk each standard.',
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
    tagline: "Le leggi più giovani della Terra. La richiesta più vecchia: evidenza.",
    intro:
      "L’assistente di PrimeBrick non esegue mai un’azione da solo — ogni scrittura passa per una conferma umana esplicita, dentro un loop con limite rigido di otto passi, e ogni evento atterra in una scia di audit write-once. Il modello di default inferisce in locale, dentro il tuo stesso deployment. Questi sono fatti architetturali con ricevute, non compliance AI Act: ciò che i cinque framework chiedono oltre all’architettura è scritto alla luce del sole qui sotto.",
  },
  accessibility: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Non una casella legale da spuntare. Il prodotto stesso, usabile da tutti.',
    intro:
      "L'accessibilità è l'unica famiglia di questo catalogo che non riguarda i dati — riguarda se le persone possono usare il prodotto o no. WCAG è lo standard tecnico, la VPAT è il documento che gli acquirenti chiedono, Section 508 e EN 301 549 la rendono legge negli appalti federali americani e in Europa. Unico caso nel catalogo: l'evidenza è già pubblica — la nostra pipeline di conformità gira a ogni scansione. Le sezioni qui sotto percorrono ogni standard.",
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
    tagline: 'Die jüngsten Gesetze der Erde. Die älteste Forderung: Evidenz.',
    intro:
      "PrimeBricks Assistent führt nie eine Aktion von selbst aus — jeder Schreibvorgang durchläuft eine explizite menschliche Bestätigung, innerhalb einer hart auf acht Schritte begrenzten Schleife, und jedes Ereignis landet in einem Write-once-Audit-Stream. Das Standardmodell inferiert lokal, in deinem eigenen Deployment. Dies sind architektonische Fakten mit Belegen, keine AI-Act-Compliance: Was die fünf Frameworks über die Architektur hinaus verlangen, steht unten offen geschrieben.",
  },
  accessibility: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Kein legales Häkchen. Das Produkt selbst, für alle nutzbar.',
    intro:
      'Barrierefreiheit ist die einzige Familie in diesem Katalog, die nicht um Daten geht — es geht darum, ob Menschen das Produkt überhaupt benutzen können. WCAG ist der technische Standard, die VPAT ist das Dokument, das Käufer verlangen, Section 508 und EN 301 549 machen es im US-Bundesbeschaffungswesen und in Europa zum Gesetz. Einzigartig im Katalog: Die Evidenz ist bereits öffentlich — unsere eigene Konformitäts-Pipeline läuft bei jedem Scan. Die folgenden Abschnitte durchlaufen jeden Standard.',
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
    tagline: 'Les lois les plus jeunes de la planète. La plus vieille exigence : la preuve.',
    intro:
      "L’assistant de PrimeBrick n’exécute jamais une action de lui-même — chaque écriture passe par une confirmation humaine explicite, dans une boucle bornée durement à huit étapes, et chaque événement atterrit dans une piste d’audit write-once. Le modèle par défaut infère localement, dans ton propre déploiement. Ce sont des faits architecturaux avec reçus, pas une conformité AI Act : ce que les cinq frameworks exigent au-delà de l’architecture est écrit au grand jour ci-dessous.",
  },
  accessibility: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Pas une case légale à cocher. Le produit lui-même, utilisable par tous.',
    intro:
      'L’accessibilité est la seule famille de ce catalogue qui ne concerne pas les données — elle concerne la capacité des personnes à utiliser le produit, tout simplement. WCAG est le standard technique, la VPAT est le document que les acheteurs exigent, Section 508 et EN 301 549 en font la loi dans les marchés publics fédéraux américains et en Europe. Unique dans ce catalogue : la preuve est déjà publique — notre propre pipeline de conformité tourne à chaque scan. Les sections ci-dessous parcourent chaque standard.',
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
    tagline: 'Las leyes más jóvenes de la Tierra. La exigencia más vieja: evidencia.',
    intro:
      "El asistente de PrimeBrick nunca ejecuta una acción por sí solo — cada escritura pasa por una confirmación humana explícita, dentro de un bucle con límite duro de ocho pasos, y cada evento aterriza en una traza de auditoría write-once. El modelo por defecto infiere en local, dentro de tu propio deployment. Estos son hechos arquitectónicos con recibos, no cumplimiento del AI Act: lo que los cinco frameworks exigen más allá de la arquitectura está escrito a la luz del día abajo.",
  },
  accessibility: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'No una casilla legal que marcar. El producto mismo, usable por todos.',
    intro:
      'La accesibilidad es la única familia de este catálogo que no trata de datos — trata de si las personas pueden usar el producto o no. WCAG es el estándar técnico, la VPAT es el documento que los compradores piden, Section 508 y EN 301 549 lo convierten en ley en la contratación federal americana y en Europa. Único caso del catálogo: la evidencia ya es pública — nuestra propia pipeline de conformidad corre en cada escaneo. Las secciones siguientes recorren cada estándar.',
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
    tagline: 'As leis mais jovens da Terra. A exigência mais velha: evidência.',
    intro:
      "O assistente do PrimeBrick nunca executa uma ação sozinho — cada escrita passa por uma confirmação humana explícita, dentro de um loop com limite rígido de oito passos, e cada evento aterra num rasto de auditoria write-once. O modelo por omissão infere localmente, dentro do teu próprio deployment. Estes são factos arquiteturais com recibos, não conformidade AI Act: o que os cinco frameworks exigem para além da arquitetura está escrito à luz do dia abaixo.",
  },
  accessibility: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Não uma caixa legal para assinalar. O produto mesmo, utilizável por todos.',
    intro:
      'A acessibilidade é a única família deste catálogo que não é sobre dados — é sobre se as pessoas conseguem usar o produto ou não. A WCAG é o standard técnico, a VPAT é o documento que os compradores exigem, a Section 508 e a EN 301 549 tornam-na lei na contratação federal americana e na Europa. Caso único no catálogo: a evidência já é pública — a nossa própria pipeline de conformidade corre a cada scan. As secções abaixo percorrem cada standard.',
  },
};

const all: Record<LangCode, Partial<Record<SectorKey, SectorHeroCopy>>> = { en, it, de, fr, es, pt };

export function getSectorHeroCopy(lang: LangCode, sector: SectorKey): SectorHeroCopy | undefined {
  return (all[lang] ?? en)[sector] ?? en[sector];
}
