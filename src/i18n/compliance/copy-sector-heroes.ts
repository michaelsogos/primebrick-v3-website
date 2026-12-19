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
      'Personal data is the most regulated material on the planet — Europe, California and the international standards all legislate it, each with its own vocabulary. Yet every law in this family demands the same physical things: know where the data is, encrypt it, prove who touched it, erase it when asked. The sections below walk each law on its own terms; the mechanisms repeat because one construction serves them all.',
  },
  'sec-it': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'No framework prescribes a product. Every framework demands proof.',
    intro:
      'Nine frameworks, three continents, one question: can you prove your security? ISO certifies management systems, SOC 2 audits trust, NIS2 and the Cyber Resilience Act are European law, OWASP is the baseline everyone measures against. None of them tells you what to buy — all of them demand controls you can demonstrate. The sections below walk each framework on its own terms; the evidence repeats because construction is the control.',
  },
  health: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'The most protected data in America. Protected by construction, not by policy.',
    intro:
      'Health information is the most protected category of personal data in the United States. HIPAA answers with three kinds of safeguards — administrative, physical, technical — and the technical ones are where platforms live or die: encryption, access control, audit. The Security Rule names outcomes, never products. The section below walks what the law demands and what the construction puts in your hands.',
  },
  fintech: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Money data tolerates no improvisation. Neither does this construction.',
    intro:
      'Financial data is regulated from three directions at once: GLBA safeguards customer information in banking, PCI DSS prescribes twelve technical requirements for card data, DORA makes digital operational resilience European law for finance. Different angles, the same demand — provable control over the systems that touch money. The sections below walk each one.',
  },
  education: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Student records are not yours to lose. The construction knows it.',
    intro:
      'FERPA protects the privacy of student education records in the United States — one law with one non-negotiable demand: educational data is disclosed only under control, and every access is accountable. Schools and vendors share that obligation. The section below walks what it means when the platform underneath is built for exactly that.',
  },
  'ai-governance': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'The youngest laws on Earth. The oldest demand: evidence.',
    intro:
      'AI governance is being written right now — the EU AI Act is the first binding law on artificial intelligence, and the ISO and NIST frameworks build the management systems around it. They converge on one demand: know what your AI does, prove how it is controlled. Audit trails, versioning, evidence by construction — the substrate these laws assume — are how this platform already works. The sections below walk each framework.',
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
      "I dati personali sono il materiale più regolamentato del pianeta — Europa, California e gli standard internazionali li legiferano, ciascuno col proprio vocabolario. Eppure ogni legge di questa famiglia chiede le stesse cose fisiche: sapere dove sono i dati, cifrarli, provare chi li ha toccati, cancellarli quando richiesto. Le sezioni qui sotto percorrono ogni legge nei suoi termini; i meccanismi si ripetono perché una costruzione sola li serve tutti.",
  },
  'sec-it': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Nessun framework prescrive un prodotto. Ogni framework chiede una prova.',
    intro:
      "Nove framework, tre continenti, una domanda sola: sai provare la tua sicurezza? ISO certifica i sistemi di gestione, SOC 2 audita la fiducia, NIS2 e il Cyber Resilience Act sono legge europea, OWASP è la baseline con cui tutti si misurano. Nessuno ti dice cosa comprare — tutti chiedono controlli che puoi dimostrare. Le sezioni qui sotto percorrono ogni framework nei suoi termini; l'evidenza si ripete perché la costruzione è il controllo.",
  },
  health: {
    eyebrow: 'Compliances & Regulations',
    tagline: "I dati più protetti d'America. Protetti per costruzione, non per policy.",
    intro:
      "I dati sanitari sono la categoria di dati personali più protetta degli Stati Uniti. HIPAA risponde con tre tipi di salvaguardie — amministrative, fisiche, tecniche — e sono quelle tecniche a decidere la sorte delle piattaforme: cifratura, controllo degli accessi, audit. La Security Rule nomina risultati, mai prodotti. La sezione qui sotto percorre cosa la legge chiede e cosa la costruzione ti mette in mano.",
  },
  fintech: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'I dati del denaro non tollerano improvvisazione. Neanche questa costruzione.',
    intro:
      "I dati finanziari sono regolati da tre direzioni insieme: GLBA protegge le informazioni dei clienti in banca, PCI DSS prescrive dodici requisiti tecnici per i dati delle carte, DORA rende la resilienza operativa digitale legge europea per la finanza. Angoli diversi, la stessa richiesta — controllo dimostrabile sui sistemi che toccano il denaro. Le sezioni qui sotto li percorrono uno per uno.",
  },
  education: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'I registri degli studenti non sono tuoi da perdere. La costruzione lo sa.',
    intro:
      "FERPA protegge la privacy dei registri educativi degli studenti negli Stati Uniti — una legge sola con una richiesta non negoziabile: i dati educativi vengono comunicati solo sotto controllo, e ogni accesso è responsabilizzato. Scuole e fornitori condividono quell'obbligo. La sezione qui sotto percorre cosa significa quando la piattaforma sotto è costruita esattamente per quello.",
  },
  'ai-governance': {
    eyebrow: 'Compliances & Regulations',
    tagline: "Le leggi più giovani della Terra. La richiesta più vecchia: evidenza.",
    intro:
      "La governance dell'AI si sta scrivendo adesso — l'AI Act europeo è la prima legge vincolante sull'intelligenza artificiale, e i framework ISO e NIST costruiscono i sistemi di gestione intorno. Convergono su una richiesta sola: sapere cosa fa la tua AI, provare come la controlli. Audit trail, versionamento, evidenza per costruzione — il substrato che queste leggi assumono esistere — è già come questa piattaforma funziona. Le sezioni qui sotto percorrono ogni framework.",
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
      'Personenbezogene Daten sind das am stärksten regulierte Material des Planeten — Europa, Kalifornien und die internationalen Standards legislatieren sie, jede mit ihrem eigenen Vokabular. Doch jedes Gesetz dieser Familie verlangt dieselben physischen Dinge: wisse, wo die Daten sind, verschlüssele sie, beweise, wer sie berührt hat, lösche sie auf Anfrage. Die folgenden Abschnitte durchlaufen jedes Gesetz in seinen eigenen Begriffen; die Mechanismen wiederholen sich, weil eine einzige Konstruktion sie alle bedient.',
  },
  'sec-it': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Kein Framework schreibt ein Produkt vor. Jedes Framework verlangt einen Beweis.',
    intro:
      'Neun Frameworks, drei Kontinente, eine Frage: Kannst du deine Sicherheit beweisen? ISO zertifiziert Managementsysteme, SOC 2 auditiert Vertrauen, NIS2 und der Cyber Resilience Act sind europäisches Recht, OWASP ist die Baseline, an der sich alle messen. Keines sagt dir, was du kaufen sollst — alle verlangen Kontrollen, die du vorzeigen kannst. Die folgenden Abschnitte durchlaufen jedes Framework in seinen eigenen Begriffen; die Evidenz wiederholt sich, weil die Konstruktion die Kontrolle ist.',
  },
  health: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Die am stärksten geschützten Daten Amerikas. Geschützt durch Konstruktion, nicht durch Policy.',
    intro:
      'Gesundheitsdaten sind die am stärksten geschützte Kategorie personenbezogener Daten in den Vereinigten Staaten. HIPAA antwortet mit drei Arten von Safeguards — administrativ, physisch, technisch — und die technischen entscheiden über das Schicksal von Plattformen: Verschlüsselung, Zugriffskontrolle, Audit. Die Security Rule nennt Ergebnisse, niemals Produkte. Der folgende Abschnitt durchläuft, was das Gesetz verlangt und was die Konstruktion dir in die Hand gibt.',
  },
  fintech: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Geld-Daten tolerieren keine Improvisation. Diese Konstruktion auch nicht.',
    intro:
      'Finanzdaten werden aus drei Richtungen zugleich reguliert: GLBA schützt Kundeninformationen im Bankwesen, PCI DSS schreibt zwölf technische Anforderungen für Kartendaten vor, DORA macht digitale operative Resilienz zum europäischen Finanzrecht. Verschiedene Winkel, dieselbe Forderung — nachweisbare Kontrolle über die Systeme, die Geld berühren. Die folgenden Abschnitte durchlaufen sie eine nach der anderen.',
  },
  education: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Schülerakten gehören dir nicht zum Verlieren. Die Konstruktion weiß das.',
    intro:
      'FERPA schützt die Vertraulichkeit von Schülerakten in den Vereinigten Staaten — ein Gesetz mit einer nicht verhandelbaren Forderung: Bildungsdaten werden nur unter Kontrolle offengelegt, und jeder Zugriff ist rechenschaftspflichtig. Schulen und Anbieter teilen diese Pflicht. Der folgende Abschnitt durchläuft, was das bedeutet, wenn die Plattform darunter genau dafür gebaut ist.',
  },
  'ai-governance': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Die jüngsten Gesetze der Erde. Die älteste Forderung: Evidenz.',
    intro:
      'KI-Governance wird gerade jetzt geschrieben — der EU AI Act ist das erste verbindliche Gesetz über künstliche Intelligenz, und die ISO- und NIST-Frameworks bauen die Managementsysteme darum. Sie konvergieren auf eine Forderung: wisse, was deine KI tut, beweise, wie du sie kontrollierst. Audit-Trails, Versionierung, Evidenz durch Konstruktion — das Substrat, das diese Gesetze voraussetzen — ist bereits die Arbeitsweise dieser Plattform. Die folgenden Abschnitte durchlaufen jedes Framework.',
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
      'Les données personnelles sont le matériau le plus réglementé de la planète — l’Europe, la Californie et les standards internationaux les légifèrent, chacun avec son propre vocabulaire. Pourtant chaque loi de cette famille exige les mêmes choses physiques : savoir où sont les données, les chiffrer, prouver qui les a touchées, les effacer sur demande. Les sections ci-dessous parcourent chaque loi dans ses propres termes ; les mécanismes se répètent parce qu’une seule construction les sert toutes.',
  },
  'sec-it': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Aucun framework ne prescrit un produit. Chaque framework exige une preuve.',
    intro:
      'Neuf frameworks, trois continents, une seule question : savez-vous prouver votre sécurité ? ISO certifie les systèmes de management, SOC 2 audite la confiance, NIS2 et le Cyber Resilience Act sont la loi européenne, OWASP est la référence à laquelle tout le monde se mesure. Aucun ne vous dit quoi acheter — tous exigent des contrôles que vous pouvez démontrer. Les sections ci-dessous parcourent chaque framework dans ses propres termes ; la preuve se répète parce que la construction est le contrôle.',
  },
  health: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Les données les plus protégées d’Amérique. Protégées par construction, pas par politique.',
    intro:
      'Les données de santé sont la catégorie de données personnelles la plus protégée des États-Unis. HIPAA répond avec trois types de sauvegardes — administratives, physiques, techniques — et ce sont les techniques qui décident du sort des plateformes : chiffrement, contrôle d’accès, audit. La Security Rule nomme des résultats, jamais des produits. La section ci-dessous parcourt ce que la loi exige et ce que la construction met entre vos mains.',
  },
  fintech: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Les données de l’argent ne tolèrent aucune improvisation. Cette construction non plus.',
    intro:
      'Les données financières sont régulées depuis trois directions à la fois : GLBA protège les informations des clients en banque, PCI DSS prescrit douze exigences techniques pour les données de cartes, DORA fait de la résilience opérationnelle numérique la loi européenne de la finance. Angles différents, même exigence — le contrôle démontrable des systèmes qui touchent l’argent. Les sections ci-dessous les parcourent une par une.',
  },
  education: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Les dossiers des étudiants ne sont pas à vous pour les perdre. La construction le sait.',
    intro:
      'FERPA protège la confidentialité des dossiers éducatifs des étudiants aux États-Unis — une seule loi avec une exigence non négociable : les données éducatives ne sont divulguées que sous contrôle, et chaque accès est responsabilisé. Écoles et fournisseurs partagent cette obligation. La section ci-dessous parcourt ce que cela signifie quand la plateforme en dessous est construite exactement pour cela.',
  },
  'ai-governance': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Les lois les plus jeunes de la planète. La plus vieille exigence : la preuve.',
    intro:
      'La gouvernance de l’IA s’écrit en ce moment même — l’AI Act européen est la première loi contraignante sur l’intelligence artificielle, et les frameworks ISO et NIST construisent les systèmes de management autour. Ils convergent sur une seule exigence : savoir ce que fait votre IA, prouver comment vous la contrôlez. Audit trails, versioning, preuve par construction — le substrat que ces lois supposent exister — est déjà la façon dont cette plateforme fonctionne. Les sections ci-dessous parcourent chaque framework.',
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
      'Los datos personales son el material más regulado del planeta — Europa, California y los estándares internacionales los legislan, cada uno con su propio vocabulario. Sin embargo, cada ley de esta familia exige las mismas cosas físicas: saber dónde están los datos, cifrarlos, probar quién los tocó, borrarlos cuando se pida. Las secciones siguientes recorren cada ley en sus propios términos; los mecanismos se repiten porque una sola construcción las sirve todas.',
  },
  'sec-it': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Ningún framework prescribe un producto. Cada framework exige una prueba.',
    intro:
      'Nueve frameworks, tres continentes, una sola pregunta: ¿sabes probar tu seguridad? ISO certifica sistemas de gestión, SOC 2 audita la confianza, NIS2 y el Cyber Resilience Act son ley europea, OWASP es la base con la que todos se miden. Ninguno te dice qué comprar — todos exigen controles que puedas demostrar. Las secciones siguientes recorren cada framework en sus propios términos; la evidencia se repite porque la construcción es el control.',
  },
  health: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Los datos más protegidos de América. Protegidos por construcción, no por política.',
    intro:
      'Los datos de salud son la categoría de datos personales más protegida de Estados Unidos. HIPAA responde con tres tipos de salvaguardas — administrativas, físicas, técnicas — y son las técnicas las que deciden la suerte de las plataformas: cifrado, control de acceso, auditoría. La Security Rule nombra resultados, nunca productos. La sección siguiente recorre lo que la ley exige y lo que la construcción pone en tus manos.',
  },
  fintech: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Los datos del dinero no toleran improvisación. Esta construcción tampoco.',
    intro:
      'Los datos financieros están regulados desde tres direcciones a la vez: GLBA protege la información de los clientes en banca, PCI DSS prescribe doce requisitos técnicos para los datos de tarjetas, DORA convierte la resiliencia operativa digital en ley europea para las finanzas. Ángulos diferentes, la misma exigencia — control demostrable sobre los sistemas que tocan el dinero. Las secciones siguientes los recorren uno por uno.',
  },
  education: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Los registros de los estudiantes no son tuyos para perderlos. La construcción lo sabe.',
    intro:
      'FERPA protege la privacidad de los registros educativos de los estudiantes en Estados Unidos — una sola ley con una exigencia innegociable: los datos educativos solo se divulgan bajo control, y cada acceso es responsabilizado. Escuelas y proveedores comparten esa obligación. La sección siguiente recorre lo que significa cuando la plataforma debajo está construida exactamente para eso.',
  },
  'ai-governance': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Las leyes más jóvenes de la Tierra. La exigencia más vieja: evidencia.',
    intro:
      'La gobernanza de la IA se está escribiendo ahora mismo — el AI Act europeo es la primera ley vinculante sobre inteligencia artificial, y los frameworks ISO y NIST construyen los sistemas de gestión a su alrededor. Convergen en una sola exigencia: saber qué hace tu IA, probar cómo la controlas. Audit trails, versionado, evidencia por construcción — el sustrato que estas leyes asumen — ya es cómo funciona esta plataforma. Las secciones siguientes recorren cada framework.',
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
      'Os dados pessoais são o material mais regulamentado do planeta — a Europa, a Califórnia e os standards internacionais legislam-nos, cada um com o seu próprio vocabulário. No entanto, cada lei desta família exige as mesmas coisas físicas: saber onde estão os dados, cifrá-los, provar quem lhes tocou, apagá-los quando pedido. As secções abaixo percorrem cada lei nos seus próprios termos; os mecanismos repetem-se porque uma só construção as serve a todas.',
  },
  'sec-it': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Nenhum framework prescreve um produto. Cada framework exige uma prova.',
    intro:
      'Nove frameworks, três continentes, uma só pergunta: sabes provar a tua segurança? A ISO certifica sistemas de gestão, o SOC 2 audita a confiança, a NIS2 e o Cyber Resilience Act são lei europeia, o OWASP é a base com que todos se medem. Nenhum te diz o que comprar — todos exigem controlos que possas demonstrar. As secções abaixo percorrem cada framework nos seus próprios termos; a evidência repete-se porque a construção é o controlo.',
  },
  health: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Os dados mais protegidos da América. Protegidos por construção, não por política.',
    intro:
      'Os dados de saúde são a categoria de dados pessoais mais protegida dos Estados Unidos. A HIPAA responde com três tipos de salvaguardas — administrativas, físicas, técnicas — e são as técnicas que decidem o destino das plataformas: cifragem, controlo de acesso, auditoria. A Security Rule nomeia resultados, nunca produtos. A secção abaixo percorre o que a lei exige e o que a construção te entrega.',
  },
  fintech: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Os dados do dinheiro não toleram improvisação. Esta construção também não.',
    intro:
      'Os dados financeiros são regulados de três direções ao mesmo tempo: a GLBA protege a informação dos clientes na banca, o PCI DSS prescreve doze requisitos técnicos para dados de cartões, a DORA torna a resiliência operacional digital lei europeia para as finanças. Ângulos diferentes, a mesma exigência — controlo demonstrável sobre os sistemas que tocam no dinheiro. As secções abaixo percorrem-nas uma a uma.',
  },
  education: {
    eyebrow: 'Compliances & Regulations',
    tagline: 'Os registos dos estudantes não são teus para os perder. A construção sabe-o.',
    intro:
      'A FERPA protege a privacidade dos registos educativos dos estudantes nos Estados Unidos — uma só lei com uma exigência inegociável: os dados educativos só são divulgados sob controlo, e cada acesso é responsabilizado. Escolas e fornecedores partilham essa obrigação. A secção abaixo percorre o que isso significa quando a plataforma por baixo é construída exatamente para isso.',
  },
  'ai-governance': {
    eyebrow: 'Compliances & Regulations',
    tagline: 'As leis mais jovens da Terra. A exigência mais velha: evidência.',
    intro:
      'A governança da IA está a ser escrita agora mesmo — o AI Act europeu é a primeira lei vinculante sobre inteligência artificial, e os frameworks ISO e NIST constroem os sistemas de gestão à sua volta. Convergem numa só exigência: saber o que a tua IA faz, provar como a controlas. Audit trails, versionamento, evidência por construção — o substrato que estas leis assumem — já é como esta plataforma funciona. As secções abaixo percorrem cada framework.',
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
