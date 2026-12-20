/**
 * Accessibility sections deep content — the accessibility sector page full
 * stamp, the LAST sector page (user 2026-12-20: "perfetta avanti il
 * prossimo"). BINDING truth frame (plan P27 / I7): PARTIAL/STRONG-PIPELINE —
 * the axe-scan/VPAT machinery is real, ours and public, and precisely
 * because real it shows the warts: the committed report is dated 2026-09-27
 * with 73 violations / 676 passes across 18 curated routes; scans run
 * manually, not build-enforced; automation covers ~50/86 WCAG 2.2 criteria.
 * NEVER «WCAG compliant» — spec-pinned refusal ×6. The tightly aggregated
 * family rendered as ONE evidence chain: testable standard → automated
 * scan → public conformance report → procurement frameworks. All six
 * languages.
 */
import type { LangCode } from '../translations';
import type { MechanismEntry } from './copy-privacy-sections';

export type AccessibilitySectionKey = 'wcag' | 'vpat' | 'section-508' | 'en-301-549';

export interface AccessibilitySectionContent {
  entries: MechanismEntry[];
  scopeNote?: string;
}

export interface AccessibilitySectionsCopy {
  whatLabel: string;
  howLabel: string;
  sections: Record<AccessibilitySectionKey, AccessibilitySectionContent>;
}

const en: AccessibilitySectionsCopy = {
  whatLabel: 'What the standard demands',
  howLabel: 'What exists in the platform',
  sections: {
    wcag: {
      entries: [
        {
          ref: 'testable criteria',
          title: 'A standard you measure, not declare',
          demand:
            'WCAG is a list of testable success criteria — perceivable, operable, understandable, robust — each verifiable on the rendered product, criterion by criterion. A conformance claim without measurement is marketing, and the standard offers no certificate to buy.',
          answer:
            'The platform scans its own real rendered routes with axe-core — the industry-standard engine — against cumulative WCAG 2.0, 2.1 and 2.2 rule sets at levels A, AA and AAA. The output is measurement: passes, violations, incomplete checks, route by route.',
        },
        {
          ref: 'coverage honesty',
          title: 'Automation covers part of the standard — the report says which part',
          demand:
            'No automated tool can judge every criterion: roughly 50 of the 86 WCAG 2.2 criteria are automatable; the rest require human judgment. A scan that claims full coverage is lying by omission.',
          answer:
            'The pipeline documents its own coverage limit inside the report: criteria without automated coverage are marked “Not Evaluated”, never silently passed. What the instrument cannot see, the instrument says it cannot see.',
        },
        {
          ref: 'the current truth',
          title: 'The current report is public — violations included',
          demand:
            'Conformance is a state of the product now, not a medal earned once. The only honest report is one that can fail — and shows it.',
          answer:
            'The published report is dated and carries 73 violations across 18 scanned routes, next to 676 passes. They are not hidden: they are the work list. The scan runs manually today — enforcement in the build is the road ahead, and because the instrument is honest, you will watch the distance close in the open.',
        },
      ],
      scopeNote:
        '«WCAG compliant» is not a claim anyone can sell you — us included. WCAG is a measuring instrument, not a medal: conformance is per-criterion, per-version, per-moment. What exists here is the instrument and the discipline to publish what it says — the current report is dated and shows violations, the scans run manually today, and roughly half the standard is beyond any automation. The distance is measured in the open. Closing it is engineering, not marketing.',
    },
    vpat: {
      entries: [
        {
          ref: 'the artifact',
          title: 'The document exists, generated — never hand-written',
          demand:
            'The VPAT is the template procurement asks for: criterion by criterion, conformance level by conformance level. A hand-written VPAT is a claim; a generated one is evidence.',
          answer:
            'The pipeline renders the report from the scan data itself — JSON into HTML and PDF — so the document cannot drift from the measurement: it is the measurement, formatted.',
        },
        {
          ref: 'public',
          title: 'The report is public, not behind a sales call',
          demand:
            'Buyers should not need a demo call to learn whether a product is accessible. Evidence hidden behind a sales process is evidence that does not exist.',
          answer:
            'The VPAT lives on the public documentation site, downloadable as PDF, regenerated from the same source of truth. Anyone can read the violations before reading the marketing.',
        },
        {
          ref: 'VPAT 2.5 INT',
          title: 'One document, three frameworks’ vocabulary',
          demand:
            'Procurement expects the international edition: one document covering WCAG, Section 508 and EN 301 549 — not three disconnected claims that cannot be cross-examined.',
          answer:
            'The pipeline renders the INT edition: one measurement, three frameworks’ vocabularies, a single source of truth. Cross-examination is the point — the document survives it because it was never written by hand.',
        },
      ],
      scopeNote:
        'A VPAT is a reporting template, not a certification — filling one in proves nothing by itself. What makes this one evidence is that it is generated from the scan, dated, public, and honest about what it does not cover. It is also dated — literally: check the date before you trust it, here and everywhere else.',
    },
    'section-508': {
      entries: [
        {
          ref: 'WCAG 2.0 A/AA',
          title: 'The federal standard points at WCAG — one measurement serves it',
          demand:
            'Section 508 does not invent its own criteria: the revised standard incorporates WCAG 2.0 Level A and AA for federal ICT. Serving it means measuring against that exact snapshot, not the latest fashion.',
          answer:
            'The scan tags results against cumulative WCAG versions including the 2.0 A/AA snapshot 508 incorporates — the same measurement renders into the federal vocabulary without translation losses.',
        },
        {
          ref: 'beyond the web',
          title: 'Most of the law is beyond any scan — and we say so',
          demand:
            'Section 508 chapters reach beyond web pages — software, documentation, support services. No vendor automation can judge most of it, and a scan implying a wider net is a scan lying about its net.',
          answer:
            'What the pipeline covers is the web layer, measured. The rest is organizational evidence — yours to produce, impossible to automate honestly. The report’s own coverage section says exactly this, in the artifact itself.',
        },
      ],
      scopeNote:
        'Section 508 binds federal agencies and their suppliers — whether it binds your deployment depends on who you sell to, not on what software you run. What the platform provides is the measurement layer that conversation requires; the procurement answer is yours to write, with evidence that does not evaporate when examined.',
    },
    'en-301-549': {
      entries: [
        {
          ref: 'WCAG 2.1 A/AA',
          title: 'The European standard points at a different snapshot',
          demand:
            'EN 301 549 references WCAG 2.1 A/AA for web — a different snapshot than 508’s 2.0 and than today’s 2.2. Serving Europe means measuring against each snapshot honestly, not rounding to the nearest.',
          answer:
            'The cumulative tag sets include the 2.1 criteria the harmonised standard points at — one scan, each framework read against its own snapshot, no rounding.',
        },
        {
          ref: 'manual clauses',
          title: 'The manual chapters belong to organizations, not scanners',
          demand:
            'EN 301 549 chapters reach far beyond web content — documentation, support, procurement processes. Automated scans cover a fraction; the rest is human review or it is nothing.',
          answer:
            'The coverage limitation is documented inside the public report: what automation cannot judge is marked Not Evaluated, in writing. No vendor can scan his way around the manual chapters — the honest report says exactly that, and this one does.',
        },
      ],
      scopeNote:
        'EN 301 549 matters in European procurement. The European Accessibility Act is a separate, narrower law whose applicability must be assessed case by case — it does not automatically apply to every B2B product, so we do not use it as a headline. What exists here is the measurement layer both conversations draw from.',
    },
  },
};

const it: AccessibilitySectionsCopy = {
  whatLabel: 'Cosa chiede lo standard',
  howLabel: 'Cosa esiste nella piattaforma',
  sections: {
    wcag: {
      entries: [
        {
          ref: 'criteri testabili',
          title: 'Uno standard che si misura, non si dichiara',
          demand:
            'Le WCAG sono una lista di criteri di successo testabili — percepibile, operabile, comprensibile, robusto — ognuno verificabile sul prodotto renderizzato, criterio per criterio. Un claim di conformità senza misura è marketing, e lo standard non offre nessun certificato da comprare.',
          answer:
            'La piattaforma scansiona le proprie rotte reali renderizzate con axe-core — il motore standard dell’industria — contro i ruleset cumulativi WCAG 2.0, 2.1 e 2.2 ai livelli A, AA e AAA. L’output è misura: passaggi, violazioni, controlli incompleti, rotta per rotta.',
        },
        {
          ref: 'onestà di copertura',
          title: 'L’automazione copre parte dello standard — il report dice quale',
          demand:
            'Nessuno strumento automatico può giudicare ogni criterio: circa 50 degli 86 criteri WCAG 2.2 sono automatizzabili; il resto richiede giudizio umano. Una scansione che dichiara copertura piena mente per omissione.',
          answer:
            'La pipeline documenta il proprio limite di copertura dentro il report: i criteri senza copertura automatizzata sono marcati “Not Evaluated”, mai passati in silenzio. Ciò che lo strumento non può vedere, lo strumento dice di non poter vedere.',
        },
        {
          ref: 'la verità corrente',
          title: 'Il report corrente è pubblico — violazioni incluse',
          demand:
            'La conformità è uno stato del prodotto adesso, non una medaglia guadagnata una volta. L’unico report onesto è uno che può fallire — e lo mostra.',
          answer:
            'Il report pubblicato è datato e porta 73 violazioni sulle 18 rotte scansionate, accanto a 676 passaggi. Non sono nascoste: sono la lista di lavoro. La scansione gira manualmente oggi — l’enforcement nella build è la strada davanti, e siccome lo strumento è onesto, vedrete la distanza chiudersi alla luce del sole.',
        },
      ],
      scopeNote:
        '«WCAG compliant» non è un claim che qualcuno può venderti — noi inclusi. Le WCAG sono uno strumento di misura, non una medaglia: la conformità è per criterio, per versione, per momento. Ciò che esiste qui è lo strumento e la disciplina di pubblicare ciò che dice — il report corrente è datato e mostra violazioni, le scansioni girano manualmente oggi, e circa metà dello standard è oltre qualsiasi automazione. La distanza è misurata alla luce del sole. Chiuderla è ingegneria, non marketing.',
    },
    vpat: {
      entries: [
        {
          ref: 'l’artefatto',
          title: 'Il documento esiste, generato — mai scritto a mano',
          demand:
            'La VPAT è il template che il procurement chiede: criterio per criterio, livello di conformità per livello. Una VPAT scritta a mano è un claim; una generata è evidenza.',
          answer:
            'La pipeline renderizza il report dai dati di scansione stessi — JSON in HTML e PDF — così il documento non può scostarsi dalla misura: è la misura, formattata.',
        },
        {
          ref: 'pubblico',
          title: 'Il report è pubblico, non dietro una chiamata commerciale',
          demand:
            'Gli acquirenti non dovrebbero aver bisogno di una demo call per sapere se un prodotto è accessibile. Evidenza nascosta dietro un processo di vendita è evidenza che non esiste.',
          answer:
            'La VPAT vive sul sito pubblico di documentazione, scaricabile in PDF, rigenerata dalla stessa fonte di verità. Chiunque può leggere le violazioni prima di leggere il marketing.',
        },
        {
          ref: 'VPAT 2.5 INT',
          title: 'Un documento, il vocabolario di tre framework',
          demand:
            'Il procurement si aspetta l’edizione internazionale: un documento che copre WCAG, Section 508 ed EN 301 549 — non tre claim scollegati che non si possono controesaminare.',
          answer:
            'La pipeline renderizza l’edizione INT: una misura, i vocabolari di tre framework, una sola fonte di verità. Il controesame è il punto — il documento gli sopravvive perché non è mai stato scritto a mano.',
        },
      ],
      scopeNote:
        'Una VPAT è un template di report, non una certificazione — compilarne una non prova niente da sola. Ciò che rende questa evidenza è che è generata dalla scansione, datata, pubblica, e onesta su ciò che non copre. È anche datata — letteralmente: controlla la data prima di fidarti, qui e ovunque altro.',
    },
    'section-508': {
      entries: [
        {
          ref: 'WCAG 2.0 A/AA',
          title: 'Lo standard federale punta alle WCAG — una misura lo serve',
          demand:
            'Section 508 non inventa criteri propri: lo standard rivisto incorpora le WCAG 2.0 Livello A e AA per l’ICT federale. Servirlo significa misurare contro quella istantanea esatta, non contro l’ultima moda.',
          answer:
            'La scansione tagga i risultati contro le versioni cumulative delle WCAG inclusa l’istantanea 2.0 A/AA che 508 incorpora — la stessa misura si renderizza nel vocabolario federale senza perdite di traduzione.',
        },
        {
          ref: 'oltre il web',
          title: 'Gran parte della legge è oltre qualsiasi scansione — e lo diciamo',
          demand:
            'I capitoli di Section 508 vanno oltre le pagine web — software, documentazione, servizi di supporto. Nessuna automazione di un vendor può giudicarne gran parte, e una scansione che implica una rete più larga è una scansione che mente sulla propria rete.',
          answer:
            'Ciò che la pipeline copre è il layer web, misurato. Il resto è evidenza organizzativa — tua da produrre, impossibile da automatizzare onestamente. La sezione di copertura del report dice esattamente questo, dentro l’artefatto stesso.',
        },
      ],
      scopeNote:
        'Section 508 lega le agenzie federali e i loro fornitori — se lega il tuo deployment dipende a chi vendi, non da quale software giri. Ciò che la piattaforma fornisce è il layer di misura che quella conversazione richiede; la risposta al procurement è tua da scrivere, con evidenza che non evapora quando viene esaminata.',
    },
    'en-301-549': {
      entries: [
        {
          ref: 'WCAG 2.1 A/AA',
          title: 'Lo standard europeo punta a un’istantanea diversa',
          demand:
            'EN 301 549 referenzia le WCAG 2.1 A/AA per il web — un’istantanea diversa dalla 2.0 di 508 e dalla 2.2 di oggi. Servire l’Europa significa misurare contro ogni istantanea onestamente, non arrotondare alla più vicina.',
          answer:
            'I tagset cumulativi includono i criteri 2.1 a cui lo standard armonizzato punta — una scansione, ogni framework letto contro la propria istantanea, nessun arrotondamento.',
        },
        {
          ref: 'clausole manuali',
          title: 'I capitoli manuali appartengono alle organizzazioni, non agli scanner',
          demand:
            'I capitoli di EN 301 549 vanno ben oltre il contenuto web — documentazione, supporto, processi di procurement. Le scansioni automatizzate coprono una frazione; il resto è revisione umana o non è niente.',
          answer:
            'La limitazione di copertura è documentata dentro il report pubblico: ciò che l’automazione non può giudicare è marcato Not Evaluated, per iscritto. Nessun vendor può scansionare oltre i capitoli manuali — il report onesto dice esattamente questo, e questo lo fa.',
        },
      ],
      scopeNote:
        'EN 301 549 conta nel procurement europeo. L’European Accessibility Act è una legge separata e più stretta la cui applicabilità va valutata caso per caso — non si applica automaticamente a ogni prodotto B2B, quindi non la usiamo come titolo. Ciò che esiste qui è il layer di misura da cui entrambe le conversazioni attingono.',
    },
  },
};

const de: AccessibilitySectionsCopy = {
  whatLabel: 'Was der Standard verlangt',
  howLabel: 'Was in der Plattform existiert',
  sections: {
    wcag: {
      entries: [
        {
          ref: 'prüfbare Kriterien',
          title: 'Ein Standard, den man misst, nicht deklariert',
          demand:
            'WCAG ist eine Liste prüfbarer Erfolgskriterien — wahrnehmbar, bedienbar, verständlich, robust — jedes am gerenderten Produkt verifizierbar, Kriterium für Kriterium. Ein Konformitätsanspruch ohne Messung ist Marketing, und der Standard bietet kein Zertifikat zum Kaufen.',
          answer:
            'Die Plattform scannt ihre eigenen echten gerenderten Routen mit axe-core — der Industriestandard-Engine — gegen kumulative WCAG-2.0-, 2.1- und 2.2-Regelsets auf den Leveln A, AA und AAA. Die Ausgabe ist Messung: bestandene Prüfungen, Verstöße, unvollständige Checks, Route für Route.',
        },
        {
          ref: 'Abdeckungsehrlichkeit',
          title: 'Automatisierung deckt einen Teil des Standards ab — der Report sagt welchen',
          demand:
            'Kein automatisiertes Werkzeug kann jedes Kriterium beurteilen: ungefähr 50 der 86 WCAG-2.2-Kriterien sind automatisierbar; der Rest erfordert menschliches Urteil. Ein Scan, der volle Abdeckung behauptet, lügt durch Auslassung.',
          answer:
            'Die Pipeline dokumentiert ihr eigenes Abdeckungslimit im Report: Kriterien ohne automatisierte Abdeckung werden als „Not Evaluated" markiert, niemals stillschweigend bestanden. Was das Instrument nicht sehen kann, sagt das Instrument, dass es nicht sehen kann.',
        },
        {
          ref: 'die aktuelle Wahrheit',
          title: 'Der aktuelle Report ist öffentlich — Verstöße inklusive',
          demand:
            'Konformität ist ein Zustand des Produkts jetzt, keine einmal verdiente Medaille. Der einzige ehrliche Report ist einer, der scheitern kann — und es zeigt.',
          answer:
            'Der veröffentlichte Report ist datiert und trägt 73 Verstöße auf 18 gescannten Routen, neben 676 bestandenen Prüfungen. Sie sind nicht versteckt: sie sind die Arbeitsliste. Der Scan läuft heute manuell — die Durchsetzung im Build ist der Weg voraus, und weil das Instrument ehrlich ist, werden Sie die Distanz sich offen schließen sehen.',
        },
      ],
      scopeNote:
        '„WCAG compliant" ist kein Anspruch, den Ihnen jemand verkaufen kann — uns eingeschlossen. WCAG ist ein Messinstrument, keine Medaille: Konformität ist pro Kriterium, pro Version, pro Moment. Was hier existiert, ist das Instrument und die Disziplin zu veröffentlichen, was es sagt — der aktuelle Report ist datiert und zeigt Verstöße, die Scans laufen heute manuell, und ungefähr die Hälfte des Standards liegt jenseits jeder Automatisierung. Die Distanz wird offen gemessen. Sie zu schließen ist Ingenieurarbeit, nicht Marketing.',
    },
    vpat: {
      entries: [
        {
          ref: 'das Artefakt',
          title: 'Das Dokument existiert, generiert — nie handgeschrieben',
          demand:
            'Die VPAT ist die Vorlage, die das Procurement verlangt: Kriterium für Kriterium, Konformitätslevel für Konformitätslevel. Eine handgeschriebene VPAT ist ein Anspruch; eine generierte ist Evidenz.',
          answer:
            'Die Pipeline rendert den Report aus den Scandaten selbst — JSON in HTML und PDF — sodass das Dokument nicht von der Messung abdriften kann: es ist die Messung, formatiert.',
        },
        {
          ref: 'öffentlich',
          title: 'Der Report ist öffentlich, nicht hinter einem Verkaufsgespräch',
          demand:
            'Käufer sollten kein Demo-Gespräch brauchen, um zu erfahren, ob ein Produkt barrierefrei ist. Evidenz, die hinter einem Verkaufsprozess versteckt ist, ist Evidenz, die nicht existiert.',
          answer:
            'Die VPAT lebt auf der öffentlichen Dokumentationsseite, als PDF herunterladbar, regeneriert aus derselben Wahrheitsquelle. Jeder kann die Verstöße lesen, bevor er das Marketing liest.',
        },
        {
          ref: 'VPAT 2.5 INT',
          title: 'Ein Dokument, das Vokabular dreier Frameworks',
          demand:
            'Das Procurement erwartet die internationale Edition: ein Dokument, das WCAG, Section 508 und EN 301 549 abdeckt — nicht drei unverbundene Behauptungen, die man nicht gegenseitig prüfen kann.',
          answer:
            'Die Pipeline rendert die INT-Edition: eine Messung, die Vokabulare dreier Frameworks, eine einzige Wahrheitsquelle. Die Gegenprüfung ist der Punkt — das Dokument überlebt sie, weil es nie von Hand geschrieben wurde.',
        },
      ],
      scopeNote:
        'Eine VPAT ist eine Reporting-Vorlage, keine Zertifizierung — eine auszufüllen beweist nichts für sich. Was diese zur Evidenz macht, ist, dass sie aus dem Scan generiert, datiert, öffentlich und ehrlich über das ist, was sie nicht abdeckt. Sie ist auch datiert — wörtlich: prüfen Sie das Datum, bevor Sie vertrauen, hier und überall sonst.',
    },
    'section-508': {
      entries: [
        {
          ref: 'WCAG 2.0 A/AA',
          title: 'Der Bundesstandard zeigt auf WCAG — eine Messung bedient ihn',
          demand:
            'Section 508 erfindet keine eigenen Kriterien: der revidierte Standard inkorporiert WCAG 2.0 Level A und AA für bundesstaatliche ICT. Ihn zu bedienen heißt, gegen genau diese Momentaufnahme zu messen, nicht gegen die neueste Mode.',
          answer:
            'Der Scan versieht Ergebnisse mit Tags gegen kumulative WCAG-Versionen einschließlich der 2.0-A/AA-Momentaufnahme, die 508 inkorporiert — dieselbe Messung rendert ins Bundesvokabular ohne Übersetzungsverluste.',
        },
        {
          ref: 'jenseits des Webs',
          title: 'Der größte Teil des Gesetzes liegt jenseits jedes Scans — und wir sagen es',
          demand:
            'Die Kapitel von Section 508 reichen über Webseiten hinaus — Software, Dokumentation, Supportleistungen. Keine Herstellerautomatisierung kann das meiste davon beurteilen, und ein Scan, der ein weiteres Netz impliziert, ist ein Scan, der über sein Netz lügt.',
          answer:
            'Was die Pipeline abdeckt, ist die Webebene, gemessen. Der Rest ist organisatorische Evidenz — Ihre zu erbringen, unmöglich ehrlich zu automatisieren. Der Abdeckungsabschnitt des Reports sagt genau dies, im Artefakt selbst.',
        },
      ],
      scopeNote:
        'Section 508 bindet Bundesbehörden und ihre Lieferanten — ob es Ihr Deployment bindet, hängt davon ab, an wen Sie verkaufen, nicht davon, welche Software Sie betreiben. Was die Plattform bereitstellt, ist die Messebene, die dieses Gespräch erfordert; die Procurement-Antwort ist Ihre zu schreiben, mit Evidenz, die bei Prüfung nicht verdunstet.',
    },
    'en-301-549': {
      entries: [
        {
          ref: 'WCAG 2.1 A/AA',
          title: 'Der europäische Standard zeigt auf eine andere Momentaufnahme',
          demand:
            'EN 301 549 referenziert WCAG 2.1 A/AA für Web — eine andere Momentaufnahme als 508s 2.0 und als das heutige 2.2. Europa zu bedienen heißt, gegen jede Momentaufnahme ehrlich zu messen, nicht auf die nächste zu runden.',
          answer:
            'Die kumulativen Tagsets umfassen die 2.1-Kriterien, auf die der harmonisierte Standard zeigt — ein Scan, jedes Framework gegen seine eigene Momentaufnahme gelesen, kein Runden.',
        },
        {
          ref: 'manuelle Klauseln',
          title: 'Die manuellen Kapitel gehören Organisationen, nicht Scannern',
          demand:
            'EN-301-549-Kapitel reichen weit über Webinhalte hinaus — Dokumentation, Support, Beschaffungsprozesse. Automatisierte Scans decken einen Bruchteil ab; der Rest ist menschliche Prüfung oder er ist nichts.',
          answer:
            'Die Abdeckungsbeschränkung ist im öffentlichen Report dokumentiert: was Automatisierung nicht beurteilen kann, ist als Not Evaluated markiert, schriftlich. Kein Hersteller kann sich um die manuellen Kapitel herumscannen — der ehrliche Report sagt genau das, und dieser tut es.',
        },
      ],
      scopeNote:
        'EN 301 549 zählt im europäischen Procurement. Der European Accessibility Act ist ein separates, engeres Gesetz, dessen Anwendbarkeit von Fall zu Fall bewertet werden muss — es gilt nicht automatisch für jedes B2B-Produkt, also verwenden wir es nicht als Überschrift. Was hier existiert, ist die Messebene, aus der beide Gespräche schöpfen.',
    },
  },
};

const fr: AccessibilitySectionsCopy = {
  whatLabel: 'Ce que la norme exige',
  howLabel: 'Ce qui existe dans la plateforme',
  sections: {
    wcag: {
      entries: [
        {
          ref: 'critères testables',
          title: 'Une norme qui se mesure, ne se déclare pas',
          demand:
            'Les WCAG sont une liste de critères de succès testables — perceptible, utilisable, compréhensible, robuste — chacun vérifiable sur le produit rendu, critère par critère. Une affirmation de conformité sans mesure est du marketing, et la norme n’offre aucun certificat à acheter.',
          answer:
            'La plateforme scanne ses propres routes réelles rendues avec axe-core — le moteur standard de l’industrie — contre les ensembles de règles cumulatifs WCAG 2.0, 2.1 et 2.2 aux niveaux A, AA et AAA. La sortie est une mesure : réussites, violations, contrôles incomplets, route par route.',
        },
        {
          ref: 'honnêteté de couverture',
          title: 'L’automatisation couvre une partie de la norme — le rapport dit laquelle',
          demand:
            'Aucun outil automatisé ne peut juger chaque critère : environ 50 des 86 critères WCAG 2.2 sont automatisables ; le reste exige un jugement humain. Un scan qui prétend une couverture complète ment par omission.',
          answer:
            'Le pipeline documente sa propre limite de couverture dans le rapport : les critères sans couverture automatisée sont marqués « Not Evaluated », jamais passés en silence. Ce que l’instrument ne peut pas voir, l’instrument dit qu’il ne peut pas le voir.',
        },
        {
          ref: 'la vérité actuelle',
          title: 'Le rapport actuel est public — violations incluses',
          demand:
            'La conformité est un état du produit maintenant, pas une médaille gagnée une fois. Le seul rapport honnête est celui qui peut échouer — et le montre.',
          answer:
            'Le rapport publié est daté et porte 73 violations sur les 18 routes scannées, à côté de 676 réussites. Elles ne sont pas cachées : ce sont la liste de travail. Le scan tourne manuellement aujourd’hui — l’application dans le build est la route devant, et parce que l’instrument est honnête, vous verrez la distance se refermer au grand jour.',
        },
      ],
      scopeNote:
        '« WCAG compliant » n’est pas une affirmation que quelqu’un peut vous vendre — nous inclus. Les WCAG sont un instrument de mesure, pas une médaille : la conformité est par critère, par version, par moment. Ce qui existe ici est l’instrument et la discipline de publier ce qu’il dit — le rapport actuel est daté et montre des violations, les scans tournent manuellement aujourd’hui, et environ la moitié de la norme est au-delà de toute automatisation. La distance est mesurée au grand jour. La refermer est de l’ingénierie, pas du marketing.',
    },
    vpat: {
      entries: [
        {
          ref: 'l’artefact',
          title: 'Le document existe, généré — jamais écrit à la main',
          demand:
            'La VPAT est le modèle que le procurement demande : critère par critère, niveau de conformité par niveau. Une VPAT écrite à la main est une affirmation ; une générée est une preuve.',
          answer:
            'Le pipeline rend le rapport à partir des données de scan elles-mêmes — JSON en HTML et PDF — donc le document ne peut pas dériver de la mesure : c’est la mesure, formatée.',
        },
        {
          ref: 'public',
          title: 'Le rapport est public, pas derrière un appel commercial',
          demand:
            'Les acheteurs ne devraient pas avoir besoin d’un appel de démo pour savoir si un produit est accessible. Une preuve cachée derrière un processus de vente est une preuve qui n’existe pas.',
          answer:
            'La VPAT vit sur le site public de documentation, téléchargeable en PDF, régénérée depuis la même source de vérité. N’importe qui peut lire les violations avant de lire le marketing.',
        },
        {
          ref: 'VPAT 2.5 INT',
          title: 'Un document, le vocabulaire de trois cadres',
          demand:
            'Le procurement attend l’édition internationale : un document couvrant WCAG, Section 508 et EN 301 549 — pas trois affirmations déconnectées impossibles à contre-interroger.',
          answer:
            'Le pipeline rend l’édition INT : une mesure, les vocabulaires de trois cadres, une seule source de vérité. Le contre-interrogatoire est le but — le document y survit parce qu’il n’a jamais été écrit à la main.',
        },
      ],
      scopeNote:
        'Une VPAT est un modèle de rapport, pas une certification — en remplir une ne prouve rien en soi. Ce qui fait de celle-ci une preuve est qu’elle est générée depuis le scan, datée, publique, et honnête sur ce qu’elle ne couvre pas. Elle est aussi datée — littéralement : vérifiez la date avant d’y croire, ici et partout ailleurs.',
    },
    'section-508': {
      entries: [
        {
          ref: 'WCAG 2.0 A/AA',
          title: 'La norme fédérale pointe vers les WCAG — une mesure la sert',
          demand:
            'Section 508 n’invente pas ses propres critères : la norme révisée incorpore les WCAG 2.0 niveaux A et AA pour les TIC fédérales. La servir signifie mesurer contre cet instantané exact, pas contre la dernière mode.',
          answer:
            'Le scan étiquette les résultats contre les versions cumulatives des WCAG incluant l’instantané 2.0 A/AA que 508 incorpore — la même mesure se rend dans le vocabulaire fédéral sans pertes de traduction.',
        },
        {
          ref: 'au-delà du web',
          title: 'La majeure partie de la loi est au-delà de tout scan — et nous le disons',
          demand:
            'Les chapitres de Section 508 vont au-delà des pages web — logiciels, documentation, services de support. Aucune automatisation de vendeur ne peut en juger la majeure partie, et un scan impliquant un filet plus large est un scan qui ment sur son filet.',
          answer:
            'Ce que le pipeline couvre est la couche web, mesurée. Le reste est une preuve organisationnelle — à vous de la produire, impossible à automatiser honnêtement. La section de couverture du rapport dit exactement cela, dans l’artefact lui-même.',
        },
      ],
      scopeNote:
        'Section 508 lie les agences fédérales et leurs fournisseurs — qu’elle lie votre déploiement dépend de à qui vous vendez, pas de quel logiciel vous exécutez. Ce que la plateforme fournit est la couche de mesure que cette conversation exige ; la réponse au procurement est la vôtre à écrire, avec une preuve qui ne s’évapore pas quand on l’examine.',
    },
    'en-301-549': {
      entries: [
        {
          ref: 'WCAG 2.1 A/AA',
          title: 'La norme européenne pointe vers un instantané différent',
          demand:
            'EN 301 549 référence les WCAG 2.1 A/AA pour le web — un instantané différent du 2.0 de 508 et du 2.2 d’aujourd’hui. Servir l’Europe signifie mesurer contre chaque instantané honnêtement, pas arrondir au plus proche.',
          answer:
            'Les ensembles d’étiquettes cumulatifs incluent les critères 2.1 vers lesquels la norme harmonisée pointe — un scan, chaque cadre lu contre son propre instantané, aucun arrondi.',
        },
        {
          ref: 'clauses manuelles',
          title: 'Les chapitres manuels appartiennent aux organisations, pas aux scanners',
          demand:
            'Les chapitres d’EN 301 549 vont bien au-delà du contenu web — documentation, support, processus de procurement. Les scans automatisés couvrent une fraction ; le reste est une revue humaine ou il n’est rien.',
          answer:
            'La limitation de couverture est documentée dans le rapport public : ce que l’automatisation ne peut pas juger est marqué Not Evaluated, par écrit. Aucun vendeur ne peut scanner au-delà des chapitres manuels — le rapport honnête dit exactement cela, et celui-ci le fait.',
        },
      ],
      scopeNote:
        'EN 301 549 compte dans le procurement européen. L’European Accessibility Act est une loi séparée et plus étroite dont l’applicabilité doit être évaluée cas par cas — elle ne s’applique pas automatiquement à chaque produit B2B, donc nous ne l’utilisons pas comme titre. Ce qui existe ici est la couche de mesure dont les deux conversations tirent.',
    },
  },
};

const es: AccessibilitySectionsCopy = {
  whatLabel: 'Lo que exige la norma',
  howLabel: 'Lo que existe en la plataforma',
  sections: {
    wcag: {
      entries: [
        {
          ref: 'criterios comprobables',
          title: 'Una norma que se mide, no se declara',
          demand:
            'Las WCAG son una lista de criterios de éxito comprobables — perceptible, operable, comprensible, robusto — cada uno verificable sobre el producto renderizado, criterio por criterio. Una afirmación de conformidad sin medición es marketing, y la norma no ofrece ningún certificado que comprar.',
          answer:
            'La plataforma escanea sus propias rutas reales renderizadas con axe-core — el motor estándar de la industria — contra los conjuntos de reglas acumulativos WCAG 2.0, 2.1 y 2.2 en los niveles A, AA y AAA. La salida es medición: éxitos, violaciones, comprobaciones incompletas, ruta por ruta.',
        },
        {
          ref: 'honestidad de cobertura',
          title: 'La automatización cubre parte de la norma — el informe dice cuál',
          demand:
            'Ninguna herramienta automatizada puede juzgar cada criterio: aproximadamente 50 de los 86 criterios WCAG 2.2 son automatizables; el resto requiere juicio humano. Un escaneo que afirma cobertura completa miente por omisión.',
          answer:
            'El pipeline documenta su propio límite de cobertura dentro del informe: los criterios sin cobertura automatizada se marcan «Not Evaluated», nunca pasados en silencio. Lo que el instrumento no puede ver, el instrumento dice que no puede verlo.',
        },
        {
          ref: 'la verdad actual',
          title: 'El informe actual es público — violaciones incluidas',
          demand:
            'La conformidad es un estado del producto ahora, no una medalla ganada una vez. El único informe honesto es uno que puede fallar — y lo muestra.',
          answer:
            'El informe publicado está fechado y lleva 73 violaciones en las 18 rutas escaneadas, junto a 676 éxitos. No están ocultas: son la lista de trabajo. El escaneo corre manualmente hoy — la imposición en el build es el camino por delante, y porque el instrumento es honesto, verán la distancia cerrarse a la luz del día.',
        },
      ],
      scopeNote:
        '«WCAG compliant» no es una afirmación que alguien pueda venderte — nosotros incluidos. Las WCAG son un instrumento de medida, no una medalla: la conformidad es por criterio, por versión, por momento. Lo que existe aquí es el instrumento y la disciplina de publicar lo que dice — el informe actual está fechado y muestra violaciones, los escaneos corren manualmente hoy, y aproximadamente la mitad de la norma está más allá de cualquier automatización. La distancia se mide a la luz del día. Cerrarla es ingeniería, no marketing.',
    },
    vpat: {
      entries: [
        {
          ref: 'el artefacto',
          title: 'El documento existe, generado — nunca escrito a mano',
          demand:
            'La VPAT es la plantilla que procurement pide: criterio por criterio, nivel de conformidad por nivel. Una VPAT escrita a mano es una afirmación; una generada es evidencia.',
          answer:
            'El pipeline renderiza el informe desde los propios datos de escaneo — JSON a HTML y PDF — así que el documento no puede derivarse de la medición: es la medición, formateada.',
        },
        {
          ref: 'público',
          title: 'El informe es público, no detrás de una llamada comercial',
          demand:
            'Los compradores no deberían necesitar una llamada de demo para saber si un producto es accesible. Evidencia escondida detrás de un proceso de venta es evidencia que no existe.',
          answer:
            'La VPAT vive en el sitio público de documentación, descargable en PDF, regenerada desde la misma fuente de verdad. Cualquiera puede leer las violaciones antes de leer el marketing.',
        },
        {
          ref: 'VPAT 2.5 INT',
          title: 'Un documento, el vocabulario de tres marcos',
          demand:
            'Procurement espera la edición internacional: un documento que cubre WCAG, Section 508 y EN 301 549 — no tres afirmaciones desconectadas que no se pueden contrainterrogar.',
          answer:
            'El pipeline renderiza la edición INT: una medición, los vocabularios de tres marcos, una sola fuente de verdad. El contrainterrogatorio es el punto — el documento le sobrevive porque nunca fue escrito a mano.',
        },
      ],
      scopeNote:
        'Una VPAT es una plantilla de informe, no una certificación — rellenar una no prueba nada por sí sola. Lo que hace de esta una evidencia es que está generada desde el escaneo, fechada, pública, y honesta sobre lo que no cubre. También está fechada — literalmente: comprueba la fecha antes de confiar, aquí y en todas partes.',
    },
    'section-508': {
      entries: [
        {
          ref: 'WCAG 2.0 A/AA',
          title: 'La norma federal apunta a las WCAG — una medición la sirve',
          demand:
            'Section 508 no inventa criterios propios: la norma revisada incorpora las WCAG 2.0 niveles A y AA para las TIC federales. Servirla significa medir contra esa instantánea exacta, no contra la última moda.',
          answer:
            'El escaneo etiqueta resultados contra las versiones acumulativas de las WCAG incluida la instantánea 2.0 A/AA que 508 incorpora — la misma medición se renderiza en el vocabulario federal sin pérdidas de traducción.',
        },
        {
          ref: 'más allá de la web',
          title: 'La mayor parte de la ley está más allá de cualquier escaneo — y lo decimos',
          demand:
            'Los capítulos de Section 508 van más allá de las páginas web — software, documentación, servicios de soporte. Ninguna automatización de un vendedor puede juzgar la mayor parte, y un escaneo que implica una red más amplia es un escaneo que miente sobre su red.',
          answer:
            'Lo que el pipeline cubre es la capa web, medida. El resto es evidencia organizativa — tuya de producir, imposible de automatizar honestamente. La sección de cobertura del informe dice exactamente esto, dentro del propio artefacto.',
        },
      ],
      scopeNote:
        'Section 508 vincula a las agencias federales y a sus proveedores — si vincula tu despliegue depende de a quién vendes, no de qué software ejecutas. Lo que la plataforma provee es la capa de medición que esa conversación requiere; la respuesta al procurement es tuya de escribir, con evidencia que no se evapora cuando se examina.',
    },
    'en-301-549': {
      entries: [
        {
          ref: 'WCAG 2.1 A/AA',
          title: 'La norma europea apunta a una instantánea diferente',
          demand:
            'EN 301 549 referencia las WCAG 2.1 A/AA para web — una instantánea diferente de la 2.0 de 508 y de la 2.2 de hoy. Servir a Europa significa medir contra cada instantánea honestamente, no redondear a la más cercana.',
          answer:
            'Los conjuntos de etiquetas acumulativos incluyen los criterios 2.1 a los que apunta la norma armonizada — un escaneo, cada marco leído contra su propia instantánea, sin redondeo.',
        },
        {
          ref: 'cláusulas manuales',
          title: 'Los capítulos manuales pertenecen a las organizaciones, no a los escáneres',
          demand:
            'Los capítulos de EN 301 549 van mucho más allá del contenido web — documentación, soporte, procesos de procurement. Los escaneos automatizados cubren una fracción; el resto es revisión humana o no es nada.',
          answer:
            'La limitación de cobertura está documentada dentro del informe público: lo que la automatización no puede juzgar está marcado Not Evaluated, por escrito. Ningún vendedor puede escanear más allá de los capítulos manuales — el informe honesto dice exactamente eso, y este lo hace.',
        },
      ],
      scopeNote:
        'EN 301 549 cuenta en el procurement europeo. El European Accessibility Act es una ley separada y más estrecha cuya aplicabilidad debe evaluarse caso por caso — no se aplica automáticamente a cada producto B2B, así que no la usamos como titular. Lo que existe aquí es la capa de medición de la que ambas conversaciones beben.',
    },
  },
};

const pt: AccessibilitySectionsCopy = {
  whatLabel: 'O que a norma exige',
  howLabel: 'O que existe na plataforma',
  sections: {
    wcag: {
      entries: [
        {
          ref: 'critérios testáveis',
          title: 'Uma norma que se mede, não se declara',
          demand:
            'As WCAG são uma lista de critérios de sucesso testáveis — perceptível, operável, compreensível, robusto — cada um verificável no produto renderizado, critério por critério. Uma afirmação de conformidade sem medição é marketing, e a norma não oferece nenhum certificado para comprar.',
          answer:
            'A plataforma varre as suas próprias rotas reais renderizadas com axe-core — o motor padrão da indústria — contra os conjuntos de regras cumulativos WCAG 2.0, 2.1 e 2.2 nos níveis A, AA e AAA. A saída é medição: aprovações, violações, verificações incompletas, rota por rota.',
        },
        {
          ref: 'honestidade de cobertura',
          title: 'A automação cobre parte da norma — o relatório diz qual',
          demand:
            'Nenhuma ferramenta automatizada pode julgar cada critério: cerca de 50 dos 86 critérios WCAG 2.2 são automatizáveis; o resto requer julgamento humano. Uma varredura que afirma cobertura total mente por omissão.',
          answer:
            'O pipeline documenta o seu próprio limite de cobertura dentro do relatório: critérios sem cobertura automatizada são marcados «Not Evaluated», nunca passados em silêncio. O que o instrumento não pode ver, o instrumento diz que não pode ver.',
        },
        {
          ref: 'a verdade atual',
          title: 'O relatório atual é público — violações incluídas',
          demand:
            'Conformidade é um estado do produto agora, não uma medalha ganha uma vez. O único relatório honesto é um que pode falhar — e mostra.',
          answer:
            'O relatório publicado é datado e carrega 73 violações nas 18 rotas varridas, ao lado de 676 aprovações. Não estão escondidas: são a lista de trabalho. A varredura corre manualmente hoje — a imposição no build é o caminho à frente, e porque o instrumento é honesto, verá a distância fechar-se à luz do dia.',
        },
      ],
      scopeNote:
        '«WCAG compliant» não é uma afirmação que alguém possa vender-lhe — nós incluídos. As WCAG são um instrumento de medida, não uma medalha: conformidade é por critério, por versão, por momento. O que existe aqui é o instrumento e a disciplina de publicar o que ele diz — o relatório atual é datado e mostra violações, as varreduras correm manualmente hoje, e cerca de metade da norma está além de qualquer automação. A distância é medida à luz do dia. Fechá-la é engenharia, não marketing.',
    },
    vpat: {
      entries: [
        {
          ref: 'o artefacto',
          title: 'O documento existe, gerado — nunca escrito à mão',
          demand:
            'A VPAT é o modelo que o procurement pede: critério por critério, nível de conformidade por nível. Uma VPAT escrita à mão é uma afirmação; uma gerada é evidência.',
          answer:
            'O pipeline renderiza o relatório a partir dos próprios dados de varredura — JSON em HTML e PDF — por isso o documento não pode derivar da medição: é a medição, formatada.',
        },
        {
          ref: 'público',
          title: 'O relatório é público, não atrás de uma chamada comercial',
          demand:
            'Os compradores não deveriam precisar de uma chamada de demonstração para saber se um produto é acessível. Evidência escondida atrás de um processo de venda é evidência que não existe.',
          answer:
            'A VPAT vive no site público de documentação, descarregável em PDF, regenerada a partir da mesma fonte de verdade. Qualquer pessoa pode ler as violações antes de ler o marketing.',
        },
        {
          ref: 'VPAT 2.5 INT',
          title: 'Um documento, o vocabulário de três quadros',
          demand:
            'O procurement espera a edição internacional: um documento que cobre WCAG, Section 508 e EN 301 549 — não três afirmações desligadas que não se podem contraexaminar.',
          answer:
            'O pipeline renderiza a edição INT: uma medição, os vocabulários de três quadros, uma única fonte de verdade. O contraexame é o ponto — o documento sobrevive-lhe porque nunca foi escrito à mão.',
        },
      ],
      scopeNote:
        'Uma VPAT é um modelo de relatório, não uma certificação — preencher uma não prova nada por si só. O que faz desta uma evidência é que é gerada a partir da varredura, datada, pública, e honesta sobre o que não cobre. Também é datada — literalmente: verifique a data antes de confiar, aqui e em todo o lado.',
    },
    'section-508': {
      entries: [
        {
          ref: 'WCAG 2.0 A/AA',
          title: 'A norma federal aponta para as WCAG — uma medição serve-a',
          demand:
            'A Section 508 não inventa critérios próprios: a norma revista incorpora as WCAG 2.0 níveis A e AA para as TIC federais. Servi-la significa medir contra esse instantâneo exato, não contra a última moda.',
          answer:
            'A varredura etiqueta resultados contra as versões cumulativas das WCAG incluindo o instantâneo 2.0 A/AA que a 508 incorpora — a mesma medição renderiza-se no vocabulário federal sem perdas de tradução.',
        },
        {
          ref: 'além da web',
          title: 'A maior parte da lei está além de qualquer varredura — e dizemo-lo',
          demand:
            'Os capítulos da Section 508 vão além das páginas web — software, documentação, serviços de suporte. Nenhuma automação de um vendedor pode julgar a maior parte, e uma varredura que implica uma rede mais ampla é uma varredura que mente sobre a sua rede.',
          answer:
            'O que o pipeline cobre é a camada web, medida. O resto é evidência organizacional — sua de produzir, impossível de automatizar honestamente. A secção de cobertura do relatório diz exatamente isto, dentro do próprio artefacto.',
        },
      ],
      scopeNote:
        'A Section 508 vincula as agências federais e os seus fornecedores — se vincula o seu deployment depende de a quem vende, não de que software executa. O que a plataforma fornece é a camada de medição que essa conversação requer; a resposta ao procurement é sua de escrever, com evidência que não evapora quando examinada.',
    },
    'en-301-549': {
      entries: [
        {
          ref: 'WCAG 2.1 A/AA',
          title: 'A norma europeia aponta para um instantâneo diferente',
          demand:
            'A EN 301 549 referencia as WCAG 2.1 A/AA para web — um instantâneo diferente do 2.0 da 508 e do 2.2 de hoje. Servir a Europa significa medir contra cada instantâneo honestamente, não arredondar para o mais próximo.',
          answer:
            'Os conjuntos de etiquetas cumulativos incluem os critérios 2.1 para os quais a norma harmonizada aponta — uma varredura, cada quadro lido contra o seu próprio instantâneo, sem arredondamento.',
        },
        {
          ref: 'cláusulas manuais',
          title: 'Os capítulos manuais pertencem às organizações, não aos scanners',
          demand:
            'Os capítulos da EN 301 549 vão muito além do conteúdo web — documentação, suporte, processos de procurement. As varreduras automatizadas cobrem uma fração; o resto é revisão humana ou não é nada.',
          answer:
            'A limitação de cobertura está documentada dentro do relatório público: o que a automação não pode julgar está marcado Not Evaluated, por escrito. Nenhum vendedor pode varrer para além dos capítulos manuais — o relatório honesto diz exatamente isto, e este fá-lo.',
        },
      ],
      scopeNote:
        'A EN 301 549 conta no procurement europeu. O European Accessibility Act é uma lei separada e mais estreita cuja aplicabilidade deve ser avaliada caso a caso — não se aplica automaticamente a cada produto B2B, por isso não a usamos como título. O que existe aqui é a camada de medição da qual ambas as conversações bebem.',
    },
  },
};

const COPY: Record<LangCode, AccessibilitySectionsCopy> = { en, it, de, fr, es, pt };

export function getAccessibilitySectionsCopy(lang: LangCode): AccessibilitySectionsCopy {
  return COPY[lang] ?? en;
}


