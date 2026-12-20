/**
 * AI-governance sections deep content — the ai-governance sector page full
 * stamp (user 2026-12-20: "fallo partire"). Five acronyms, PARTIAL-STRONG
 * truth frame (plan P25): real technical seeds exist — the confirmation
 * gate, the 8-step bound, ownership isolation, write-once audit, local
 * inference default, redaction option, telemetry — but NO framework is
 * presented as supported: no applicability analysis, no risk classification,
 * no Art.50 audit, no assessment machinery. Answers only on present-tense
 * architecture; the redaction entry states live-census truth (opt-in, census
 * off); the scopeNotes refuse «AI Act compliant» and the organizational
 * overclaim. All six languages.
 */
import type { LangCode } from '../translations';
import type { MechanismEntry } from './copy-privacy-sections';

export type AiGovernanceSectionKey = 'ai-act' | 'iso-42001' | 'iso-23894' | 'iso-42005' | 'nist-ai-rmf';

export interface AiGovernanceSectionContent {
  entries: MechanismEntry[];
  scopeNote?: string;
}

export interface AiGovernanceSectionsCopy {
  whatLabel: string;
  howLabel: string;
  sections: Record<AiGovernanceSectionKey, AiGovernanceSectionContent>;
}

const en: AiGovernanceSectionsCopy = {
  whatLabel: 'What the law demands',
  howLabel: 'What exists in the platform',
  sections: {
    'ai-act': {
      entries: [
        {
          ref: 'Art. 14',
          title: 'Human oversight is a gate, not a promise',
          demand:
            'The Act requires that AI systems be designed so humans can effectively oversee them — including the ability to intervene, override or interrupt the system’s operation. Oversight cannot be a policy statement; it must be a capability the machine physically grants.',
          answer:
            'Every write action the assistant prepares passes through an explicit human confirmation: the action never executes itself, declining is a first-class outcome, and a hard eight-step bound prevents runaway continuations. This is enforced by a persistent browser contract, not asserted in a whitepaper — the architecture is where oversight physically lives.',
        },
        {
          ref: 'Art. 12',
          title: 'Record-keeping: the machine writes its own evidence',
          demand:
            'The Act requires automatic recording of events over the system’s lifetime — logs that let a supervisor reconstruct what happened, when and why. Evidence produced after the fact is not evidence; it is narrative.',
          answer:
            'Every request is recorded with model, token counts, tool steps, retrieval hits, latency and errors; every write action lands in the same write-once audit stream as human actions. Honest boundary: retention enforcement for this telemetry does not exist yet — the evidence is written, its lifecycle governance is not finished.',
        },
        {
          ref: 'sovereignty of inference',
          title: 'Where inference happens is a choice you hold',
          demand:
            'The Act does not dictate where models must run — but every obligation it creates presumes you control the system: its data paths, its dependencies, its failure modes. Control over an AI you merely rent is control exercised by someone else.',
          answer:
            'The default model is local — a self-hosted inference container inside your own deployment; prompts never cross into a vendor cloud unless you deliberately configure an external endpoint. Sovereignty over inference is the platform default, not an enterprise tier.',
        },
        {
          ref: 'accountability',
          title: 'AI actions are audited exactly like human actions',
          demand:
            'Accountability means every consequential act can be attributed — to a person, or to a system acting under a person’s authority. An action that cannot be attributed cannot be governed, investigated or answered for.',
          answer:
            'When the assistant writes, it writes inside the user’s own permissions and the event is sealed with the same attribution as if the user had acted directly — actor, action, entity, moment. There is no anonymous machine lane in the audit stream.',
        },
      ],
      scopeNote:
        'No AI Act applicability analysis, risk classification, provider/deployer role analysis, Article 50 transparency audit or impact assessment exists today — we say so before anyone asks. What exists is architecture: oversight as a physical gate, evidence written by construction, inference you control. The confirmation design is strong technical evidence of human control, but the law also demands roles, procedures, competence and deployment context — and those belong to organizations, not to software. Until that machinery exists, nobody should sell you «AI Act compliant» — us included.',
    },
    'iso-42001': {
      entries: [
        {
          ref: 'lifecycle',
          title: 'AI conversations have an owner — and an end',
          demand:
            'A management system for AI presumes assets with owners and lifecycles: who is responsible for this interaction, what happens to its data, when it ceases to exist. Orphan data is ungoverned data.',
          answer:
            'Every conversation belongs to its creator and every operation reaches only that owner’s rows. Deletion is physical, not cosmetic — messages and conversation cascade out of existence in a single transaction.',
        },
        {
          ref: 'operation',
          title: 'Autonomy is bounded by construction',
          demand:
            'Operating an AI system within a management system means knowing its operating envelope — what it may do, how far it may go, what stops it. An unbounded loop is not a feature; it is an incident waiting for a date.',
          answer:
            'The agentic loop is hard-bounded at eight steps: the model proposes, the human or the calling system disposes, and the continuation cannot run away. The bound lives in the wire protocol itself, not in a configuration a tired administrator might disable.',
        },
        {
          ref: 'improvement',
          title: 'Feedback exists as data, not as a hope',
          demand:
            'Continual improvement — the heart of every ISO management system — requires structured signals about how the system actually performs. Without feedback as data, improvement is a slogan.',
          answer:
            'Feedback rows exist per response, next to the telemetry stream: model, tokens, steps, latency, errors. The raw material of a management review is produced by construction — the review itself belongs to your organization, and no software can hold it for you.',
        },
      ],
      scopeNote:
        'ISO/IEC 42001 certifies organizations, not products — nobody can ship you a management system in a box, and whoever claims otherwise is selling smoke. What a platform can do is make the organization’s work possible: owned lifecycles, bounded autonomy, feedback as data. That part exists here.',
    },
    'iso-23894': {
      entries: [
        {
          ref: 'architecture',
          title: 'The first risk control is architectural: the model never acts',
          demand:
            'Risk management guidance starts from a simple question: what can the system actually do? The risk surface of an AI that can only speak is categorically different from one that can act.',
          answer:
            'The AI service is inference-only: it does not execute application tools itself — it proposes, and the caller drives the loop. Every consequential capability passes through the platform’s ordinary gates, so the model’s worst hallucination is a wrong sentence, never a wrong write.',
        },
        {
          ref: 'operational limits',
          title: 'Blast radius is bounded per actor',
          demand:
            'Managing AI risk operationally means bounding what any single interaction can consume or affect — before abuse, before malfunction, before cost spirals.',
          answer:
            'Rate limiting exists per user, optionally distributed through Redis across replicas. The boundary is enforced in the service path itself, not delegated to a firewall nobody configured.',
        },
      ],
      scopeNote:
        'ISO/IEC 23894 is guidance for building your risk management — it certifies nothing, and no risk artifacts exist here today: no dataset governance, no bias or robustness evaluation program, no formal risk register. What exists are architectural facts that shrink the surface your risk assessment will have to cover. That matters — and it is not the assessment.',
    },
    'iso-42005': {
      entries: [
        {
          ref: 'evidence',
          title: 'The assessment is written from evidence the system already produces',
          demand:
            'An impact assessment of an AI system requires facts: what the system does, how often, with what resources, with what failures. An assessment written without operational data is fiction with a signature.',
          answer:
            'Per-request telemetry records model, token counts, tool steps, retrieval hits, latency and errors — the factual substrate an impact assessment is written from. The evidence exists before the assessor arrives; honest boundary: its retention lifecycle is not yet enforced.',
        },
        {
          ref: 'grounding',
          title: 'The knowledge has a stated source, not a vibe',
          demand:
            'Assessing an AI system’s impact means knowing what it knows — where its answers come from, and what happens outside that boundary. A system that answers from everything it has ever read cannot be scoped.',
          answer:
            'Retrieval is grounded in the product’s own documentation through a vector index and a local search tool — the assistant answers from a corpus you control and can inspect. When the answer is not there, the honest outcome is visible, not confabulated.',
        },
      ],
      scopeNote:
        'ISO/IEC 42005 is a 2025 standard, and no assessment machinery or artifact exists here today — no impact-assessment template, no review workflow, nothing. What exists is the evidence pipeline assessments are built on, produced by construction. Writing the assessment itself belongs to the organization deploying the system — as it should: impact is context, and context is yours.',
    },
    'nist-ai-rmf': {
      entries: [
        {
          ref: 'privacy-enhanced',
          title: 'PII can be stripped before it ever reaches a cloud model',
          demand:
            'The framework’s trustworthy-AI vocabulary calls for privacy-enhanced systems — minimizing what personal data reaches what processing. The strongest privacy control is the data that never leaves.',
          answer:
            'Optional redaction replaces emails, phone numbers and card numbers before any cloud model call — the model never sees what it does not need. Full honesty: this is an available control, not an enforced default — the live configuration census shows it off. It exists, it is real, and turning it on is your decision.',
        },
        {
          ref: 'secure and resilient',
          title: 'The AI inherits the platform’s gates — it does not bypass them',
          demand:
            'Secure and resilient AI means the system’s actions are subject to the same controls as everything else in the environment — not a side channel with a friendly voice.',
          answer:
            'The assistant acts inside the user’s own permissions, on infrastructure you own, with every action sealed into the same write-once audit as human work. There is no privileged machine lane — the AI lives under the same control plane as everyone else.',
        },
        {
          ref: 'transparent',
          title: 'The contract with the user is published, not implied',
          demand:
            'Transparency in the framework’s sense means the people interacting with the system can know what it does and on what authority — before they depend on it, not after something breaks.',
          answer:
            'The user-facing contract is written in the public documentation: write actions are confirmed by a human, audited like the user’s own, and bounded by the user’s permissions. What the assistant may do is a documented fact, not a marketing implication.',
        },
      ],
      scopeNote:
        'NIST AI RMF is a voluntary framework — a vocabulary for trustworthy AI, not a certification anyone can hold. No formal profile exists here today. What exists is a set of honest mappings into its vocabulary — privacy-enhanced, secure, transparent — each backed by architecture you can verify, each with its boundaries stated in the open.',
    },
  },
};

const it: AiGovernanceSectionsCopy = {
  whatLabel: 'Cosa chiede la legge',
  howLabel: 'Cosa esiste nella piattaforma',
  sections: {
    'ai-act': {
      entries: [
        {
          ref: 'Art. 14',
          title: 'La supervisione umana è un cancello, non una promessa',
          demand:
            'L’Act richiede che i sistemi di AI siano progettati perché gli esseri umani possano supervisionarli efficacemente — inclusa la capacità di intervenire, annullare o interrompere l’operazione del sistema. La supervisione non può essere una dichiarazione di policy; deve essere una capacità che la macchina concede fisicamente.',
          answer:
            'Ogni azione di scrittura che l’assistente prepara passa per una conferma umana esplicita: l’azione non si esegue mai da sola, rifiutare è un risultato di prima classe, e un limite rigido di otto passi impedisce continuazioni in fuga. È enforced da un contratto browser persistente, non asserito in un whitepaper — l’architettura è il luogo dove la supervisione vive fisicamente.',
        },
        {
          ref: 'Art. 12',
          title: 'La registrazione: la macchina scrive la propria evidenza',
          demand:
            'L’Act richiede la registrazione automatica degli eventi lungo la vita del sistema — log che permettono a un supervisore di ricostruire cosa è successo, quando e perché. L’evidenza prodotta dopo i fatti non è evidenza; è narrativa.',
          answer:
            'Ogni richiesta è registrata con modello, conteggio token, passi degli strumenti, hit di retrieval, latenza ed errori; ogni azione di scrittura atterra nella stessa scia di audit write-once delle azioni umane. Confine onesto: l’enforcement della retention per questa telemetria non esiste ancora — l’evidenza è scritta, la governance del suo ciclo di vita non è finita.',
        },
        {
          ref: 'sovranità dell’inferenza',
          title: 'Dove avviene l’inferenza è una scelta che tieni tu',
          demand:
            'L’Act non detta dove i modelli debbano girare — ma ogni obbligo che crea presume che tu controlli il sistema: i suoi percorsi dati, le sue dipendenze, i suoi modi di fallimento. Il controllo su un’AI che hai solo in affitto è controllo esercitato da qualcun altro.',
          answer:
            'Il modello di default è locale — un container di inferenza self-hosted dentro il tuo stesso deployment; i prompt non entrano mai in un cloud del fornitore a meno che tu non configuri deliberatamente un endpoint esterno. La sovranità sull’inferenza è il default della piattaforma, non un tier enterprise.',
        },
        {
          ref: 'accountability',
          title: 'Le azioni dell’AI sono auditate esattamente come quelle umane',
          demand:
            'Accountability significa che ogni atto consequenziale può essere attribuito — a una persona, o a un sistema che agisce sotto l’autorità di una persona. Un’azione che non può essere attribuita non può essere governata, investigata o spiegata.',
          answer:
            'Quando l’assistente scrive, scrive dentro i permessi dell’utente stesso e l’evento è sigillato con la stessa attribuzione di un’azione umana diretta — attore, azione, entità, momento. Non esiste una corsia macchina anonima nella scia di audit.',
        },
      ],
      scopeNote:
        'Nessuna analisi di applicabilità AI Act, classificazione del rischio, analisi dei ruoli provider/deployer, audit di trasparenza Articolo 50 o valutazione d’impatto esiste oggi — lo diciamo prima che qualcuno lo chieda. Ciò che esiste è architettura: la supervisione come cancello fisico, l’evidenza scritta per costruzione, l’inferenza che controlli tu. Il design di conferma è forte evidenza tecnica di controllo umano, ma la legge chiede anche ruoli, procedure, competenza e contesto di deployment — e quelli appartengono alle organizzazioni, non al software. Finché quel machinery non esiste, nessuno dovrebbe venderti «AI Act compliant» — noi inclusi.',
    },
    'iso-42001': {
      entries: [
        {
          ref: 'ciclo di vita',
          title: 'Le conversazioni AI hanno un proprietario — e una fine',
          demand:
            'Un sistema di gestione per l’AI presume asset con proprietari e cicli di vita: chi è responsabile di questa interazione, cosa succede ai suoi dati, quando cessano di esistere. Il dato orfano è dato non governato.',
          answer:
            'Ogni conversazione appartiene al suo creatore e ogni operazione raggiunge solo le righe di quel proprietario. La cancellazione è fisica, non cosmetica — messaggi e conversazione escono di scena in cascata dentro una singola transazione.',
        },
        {
          ref: 'operazione',
          title: 'L’autonomia è limitata per costruzione',
          demand:
            'Operare un sistema AI dentro un sistema di gestione significa conoscere la sua busta operativa — cosa può fare, fin dove può arrivare, cosa lo ferma. Un loop senza limiti non è una feature; è un incidente in attesa di una data.',
          answer:
            'Il loop agentico ha un limite rigido di otto passi: il modello propone, l’umano o il sistema chiamante dispone, e la continuazione non può scappare. Il limite vive nel protocollo sul filo stesso, non in una configurazione che un amministratore stanco potrebbe disattivare.',
        },
        {
          ref: 'miglioramento',
          title: 'Il feedback esiste come dato, non come speranza',
          demand:
            'Il miglioramento continuo — il cuore di ogni management system ISO — richiede segnali strutturati su come il sistema performa davvero. Senza feedback come dato, il miglioramento è uno slogan.',
          answer:
            'Le righe di feedback esistono per ogni risposta, accanto alla scia di telemetria: modello, token, passi, latenza, errori. La materia prima di un riesame di direzione è prodotta per costruzione — il riesame stesso appartiene alla tua organizzazione, e nessun software può tenerlo al posto tuo.',
        },
      ],
      scopeNote:
        'ISO/IEC 42001 certifica le organizzazioni, non i prodotti — nessuno può spedirti un management system in scatola, e chi sostiene il contrario vende fumo. Ciò che una piattaforma può fare è rendere possibile il lavoro dell’organizzazione: cicli di vita con proprietario, autonomia limitata, feedback come dato. Quella parte qui esiste.',
    },
    'iso-23894': {
      entries: [
        {
          ref: 'architettura',
          title: 'Il primo controllo del rischio è architetturale: il modello non agisce mai',
          demand:
            'La guida alla gestione del rischio parte da una domanda semplice: cosa può fare davvero il sistema? La superficie di rischio di un’AI che può solo parlare è categoricamente diversa da una che può agire.',
          answer:
            'Il servizio AI è solo inferenza: non esegue gli strumenti applicativi da solo — propone, e il chiamante guida il loop. Ogni capacità consequenziale passa per i cancelli ordinari della piattaforma, così la peggior allucinazione del modello è una frase sbagliata, mai una scrittura sbagliata.',
        },
        {
          ref: 'limiti operativi',
          title: 'Il raggio di esplosione è limitato per attore',
          demand:
            'Gestire il rischio AI operativamente significa limitare ciò che ogni singola interazione può consumare o toccare — prima dell’abuso, prima del malfunzionamento, prima della spirale dei costi.',
          answer:
            'Il rate limiting esiste per utente, opzionalmente distribuito attraverso Redis tra le repliche. Il confine è enforced nel cammino del servizio stesso, non delegato a un firewall che nessuno ha configurato.',
        },
      ],
      scopeNote:
        'ISO/IEC 23894 è guida per costruire la tua gestione del rischio — non certifica niente, e nessun artefatto di rischio esiste qui oggi: niente governance dei dataset, niente programma di valutazione di bias o robustezza, nessun registro del rischio formale. Ciò che esiste sono fatti architetturali che restringono la superficie che la tua valutazione del rischio dovrà coprire. Conta — e non è la valutazione.',
    },
    'iso-42005': {
      entries: [
        {
          ref: 'evidenza',
          title: 'La valutazione si scrive da evidenza che il sistema già produce',
          demand:
            'Una valutazione d’impatto di un sistema AI richiede fatti: cosa fa il sistema, quanto spesso, con quali risorse, con quali fallimenti. Una valutazione scritta senza dati operativi è finzione con una firma.',
          answer:
            'La telemetria per richiesta registra modello, conteggio token, passi degli strumenti, hit di retrieval, latenza ed errori — il substrato fattuale da cui una valutazione d’impatto si scrive. L’evidenza esiste prima che il valutatore arrivi; confine onesto: il ciclo di vita della sua retention non è ancora enforced.',
        },
        {
          ref: 'grounding',
          title: 'La conoscenza ha una fonte dichiarata, non una vibrazione',
          demand:
            'Valutare l’impatto di un sistema AI significa sapere cosa sa — da dove vengono le sue risposte, e cosa succede fuori da quel confine. Un sistema che risponde da tutto ciò che ha mai letto non può essere delimitato.',
          answer:
            'Il retrieval è ancorato alla documentazione del prodotto stesso attraverso un indice vettoriale e uno strumento di ricerca locale — l’assistente risponde da un corpus che controlli e puoi ispezionare. Quando la risposta non c’è, l’esito onesto è visibile, non confabulato.',
        },
      ],
      scopeNote:
        'ISO/IEC 42005 è uno standard del 2025, e nessun machinery o artefatto di valutazione esiste qui oggi — nessun template di valutazione d’impatto, nessun workflow di riesame, niente. Ciò che esiste è la pipeline di evidenza su cui le valutazioni si costruiscono, prodotta per costruzione. Scrivere la valutazione stessa appartiene all’organizzazione che fa deployment — com’è giusto: l’impatto è contesto, e il contesto è tuo.',
    },
    'nist-ai-rmf': {
      entries: [
        {
          ref: 'privacy-enhanced',
          title: 'I PII possono essere spogliati prima di raggiungere un modello cloud',
          demand:
            'Il vocabolario trustworthy-AI del framework chiede sistemi privacy-enhanced — minimizzare quali dati personali raggiungono quale elaborazione. Il controllo privacy più forte è il dato che non parte mai.',
          answer:
            'La redaction opzionale sostituisce email, numeri di telefono e numeri di carta prima di ogni chiamata a un modello cloud — il modello non vede mai ciò di cui non ha bisogno. Onestà piena: è un controllo disponibile, non un default enforced — il censimento della configurazione live lo mostra spento. Esiste, è reale, e attivarlo è una tua decisione.',
        },
        {
          ref: 'secure and resilient',
          title: 'L’AI eredita i cancelli della piattaforma — non li scavalca',
          demand:
            'AI sicura e resiliente significa che le azioni del sistema sono soggette agli stessi controlli di tutto il resto dell’ambiente — non un canale laterale con una voce amichevole.',
          answer:
            'L’assistente agisce dentro i permessi dell’utente stesso, su infrastruttura che possiedi, con ogni azione sigillata nello stesso audit write-once del lavoro umano. Non esiste una corsia macchina privilegiata — l’AI vive sotto lo stesso piano di controllo di chiunque altro.',
        },
        {
          ref: 'transparent',
          title: 'Il contratto con l’utente è pubblicato, non implicito',
          demand:
            'La trasparenza nel senso del framework significa che le persone che interagiscono col sistema possono sapere cosa fa e con quale autorità — prima di dipenderne, non dopo che qualcosa si è rotto.',
          answer:
            'Il contratto user-facing è scritto nella documentazione pubblica: le azioni di scrittura sono confermate da un umano, auditate come quelle dell’utente, e limitate dai permessi dell’utente. Ciò che l’assistente può fare è un fatto documentato, non un’implicazione di marketing.',
        },
      ],
      scopeNote:
        'NIST AI RMF è un framework volontario — un vocabolario per l’AI affidabile, non una certificazione che qualcuno possa tenere. Nessun profilo formale esiste qui oggi. Ciò che esiste è un insieme di mappature oneste nel suo vocabolario — privacy-enhanced, secure, transparent — ognuna sorretta da architettura che puoi verificare, ognuna coi suoi confini dichiarati alla luce del sole.',
    },
  },
};

const de: AiGovernanceSectionsCopy = {
  whatLabel: 'Was das Gesetz verlangt',
  howLabel: 'Was in der Plattform existiert',
  sections: {
    'ai-act': {
      entries: [
        {
          ref: 'Art. 14',
          title: 'Menschliche Aufsicht ist ein Tor, kein Versprechen',
          demand:
            'Der Act verlangt, dass KI-Systeme so entworfen werden, dass Menschen sie wirksam beaufsichtigen können — einschließlich der Fähigkeit, einzugreifen, zu übersteuern oder den Betrieb des Systems zu unterbrechen. Aufsicht kann keine Policy-Erklärung sein; sie muss eine Fähigkeit sein, die die Maschine physisch gewährt.',
          answer:
            'Jede Schreibaktion, die der Assistent vorbereitet, durchläuft eine explizite menschliche Bestätigung: Die Aktion führt sich nie selbst aus, Ablehnen ist ein erstklassiges Ergebnis, und eine harte Acht-Schritte-Grenze verhindert außer Kontrolle geratene Fortsetzungen. Dies wird durch einen persistenten Browser-Vertrag enforced, nicht in einem Whitepaper behauptet — die Architektur ist der Ort, an dem Aufsicht physisch lebt.',
        },
        {
          ref: 'Art. 12',
          title: 'Aufzeichnung: Die Maschine schreibt ihre eigene Evidenz',
          demand:
            'Der Act verlangt die automatische Aufzeichnung von Ereignissen über die Lebensdauer des Systems — Logs, die einen Aufseher rekonstruieren lassen, was wann und warum geschah. Evidenz, die nach den Fakten produziert wird, ist keine Evidenz; sie ist Erzählung.',
          answer:
            'Jede Anfrage wird mit Modell, Token-Anzahl, Werkzeugschritten, Retrieval-Treffern, Latenz und Fehlern aufgezeichnet; jede Schreibaktion landet im selben Write-once-Audit-Stream wie menschliche Aktionen. Ehrliche Grenze: Die Retention-Enforcement für diese Telemetrie existiert noch nicht — die Evidenz wird geschrieben, die Governance ihres Lebenszyklus ist nicht fertig.',
        },
        {
          ref: 'Souveränität der Inferenz',
          title: 'Wo Inferenz stattfindet, ist eine Wahl in deiner Hand',
          demand:
            'Der Act schreibt nicht vor, wo Modelle laufen müssen — aber jede Verpflichtung, die er schafft, setzt voraus, dass du das System kontrollierst: seine Datenpfade, seine Abhängigkeiten, seine Fehlermodi. Kontrolle über eine KI, die du nur mietest, ist Kontrolle, die jemand anderes ausübt.',
          answer:
            'Das Standardmodell ist lokal — ein self-hosted Inferenz-Container in deinem eigenen Deployment; Prompts betreten nie eine Hersteller-Cloud, es sei denn, du konfigurierst bewusst einen externen Endpoint. Souveränität über Inferenz ist der Plattform-Default, kein Enterprise-Tier.',
        },
        {
          ref: 'accountability',
          title: 'KI-Aktionen werden exakt wie menschliche Aktionen auditiert',
          demand:
            'Accountability bedeutet, dass jede folgenreiche Handlung zugeschrieben werden kann — einer Person oder einem System, das unter der Autorität einer Person handelt. Eine Handlung, die nicht zugeschrieben werden kann, kann nicht gesteuert, untersucht oder verantwortet werden.',
          answer:
            'Wenn der Assistent schreibt, schreibt er innerhalb der Berechtigungen des Benutzers selbst, und das Ereignis wird mit derselben Zuschreibung versiegelt wie eine direkte menschliche Handlung — Akteur, Aktion, Entität, Moment. Es gibt keine anonyme Maschinenspur im Audit-Stream.',
        },
      ],
      scopeNote:
        'Keine AI-Act-Anwendbarkeitsanalyse, Risikoklassifizierung, Provider/Deployer-Rollenanalyse, Artikel-50-Transparenz-Audit oder Folgenabschätzung existiert heute — wir sagen es, bevor jemand fragt. Was existiert, ist Architektur: Aufsicht als physisches Tor, Evidenz durch Konstruktion geschrieben, Inferenz unter deiner Kontrolle. Das Bestätigungsdesign ist starke technische Evidenz menschlicher Kontrolle, aber das Gesetz verlangt auch Rollen, Verfahren, Kompetenz und Deployment-Kontext — und die gehören Organisationen, nicht Software. Bis dieses Machinery existiert, sollte dir niemand „AI Act compliant" verkaufen — wir eingeschlossen.',
    },
    'iso-42001': {
      entries: [
        {
          ref: 'lebenszyklus',
          title: 'KI-Konversationen haben einen Eigentümer — und ein Ende',
          demand:
            'Ein Managementsystem für KI setzt Assets mit Eigentümern und Lebenszyklen voraus: wer für diese Interaktion verantwortlich ist, was mit ihren Daten geschieht, wann sie aufhören zu existieren. Verwaiste Daten sind ungoverned Daten.',
          answer:
            'Jede Konversation gehört ihrem Ersteller, und jede Operation erreicht nur die Zeilen dieses Eigentümers. Löschung ist physisch, nicht kosmetisch — Nachrichten und Konversation kaskadieren in einer einzigen Transaktion aus der Existenz.',
        },
        {
          ref: 'betrieb',
          title: 'Autonomie ist durch Konstruktion begrenzt',
          demand:
            'Ein KI-System innerhalb eines Managementsystems zu betreiben bedeutet, seine Betriebshülle zu kennen — was es tun darf, wie weit es gehen darf, was es stoppt. Eine unbegrenzte Schleife ist kein Feature; sie ist ein Vorfall, der auf ein Datum wartet.',
          answer:
            'Die agentische Schleife ist hart auf acht Schritte begrenzt: Das Modell schlägt vor, der Mensch oder das aufrufende System verfügt, und die Fortsetzung kann nicht davonlaufen. Die Grenze lebt im Wire-Protokoll selbst, nicht in einer Konfiguration, die ein müder Administrator deaktivieren könnte.',
        },
        {
          ref: 'verbesserung',
          title: 'Feedback existiert als Daten, nicht als Hoffnung',
          demand:
            'Kontinuierliche Verbesserung — das Herz jedes ISO-Managementsystems — erfordert strukturierte Signale darüber, wie das System tatsächlich performt. Ohne Feedback als Daten ist Verbesserung ein Slogan.',
          answer:
            'Feedback-Zeilen existieren pro Antwort, neben dem Telemetrie-Stream: Modell, Tokens, Schritte, Latenz, Fehler. Das Rohmaterial einer Management-Review wird durch Konstruktion produziert — die Review selbst gehört deiner Organisation, und keine Software kann sie für dich abhalten.',
        },
      ],
      scopeNote:
        'ISO/IEC 42001 zertifiziert Organisationen, nicht Produkte — niemand kann dir ein Managementsystem in der Schachtel liefern, und wer das Gegenteil behauptet, verkauft Rauch. Was eine Plattform tun kann, ist die Arbeit der Organisation möglich zu machen: Lebenszyklen mit Eigentümer, begrenzte Autonomie, Feedback als Daten. Dieser Teil existiert hier.',
    },
    'iso-23894': {
      entries: [
        {
          ref: 'architektur',
          title: 'Die erste Risikokontrolle ist architektonisch: Das Modell handelt nie',
          demand:
            'Risikomanagement-Leitlinien beginnen mit einer einfachen Frage: Was kann das System tatsächlich tun? Die Risikooberfläche einer KI, die nur sprechen kann, ist kategorisch anders als die einer, die handeln kann.',
          answer:
            'Der KI-Service ist nur Inferenz: Er führt Anwendungswerkzeuge nicht selbst aus — er schlägt vor, und der Aufrufer führt die Schleife. Jede folgenreiche Fähigkeit durchläuft die gewöhnlichen Tore der Plattform, sodass die schlimmste Halluzination des Modells ein falscher Satz ist, nie ein falscher Schreibvorgang.',
        },
        {
          ref: 'betriebsgrenzen',
          title: 'Der Explosionsradius ist pro Akteur begrenzt',
          demand:
            'KI-Risiko operativ zu managen bedeutet zu begrenzen, was jede einzelne Interaktion verbrauchen oder berühren kann — vor Missbrauch, vor Fehlfunktion, vor der Kostenspirale.',
          answer:
            'Rate-Limiting existiert pro Benutzer, optional über Redis über Replikas verteilt. Die Grenze wird im Service-Pfad selbst enforced, nicht an eine Firewall delegiert, die niemand konfiguriert hat.',
        },
      ],
      scopeNote:
        'ISO/IEC 23894 ist Leitlinie zum Aufbau deines Risikomanagements — es zertifiziert nichts, und keine Risikoartefakte existieren hier heute: keine Dataset-Governance, kein Bias- oder Robustheits-Evaluierungsprogramm, kein formales Risikoregister. Was existiert, sind architektonische Fakten, die die Oberfläche verkleinern, die deine Risikobewertung abdecken muss. Das zählt — und es ist nicht die Bewertung.',
    },
    'iso-42005': {
      entries: [
        {
          ref: 'evidenz',
          title: 'Die Bewertung wird aus Evidenz geschrieben, die das System bereits produziert',
          demand:
            'Eine Folgenabschätzung eines KI-Systems erfordert Fakten: was das System tut, wie oft, mit welchen Ressourcen, mit welchen Fehlschlägen. Eine Bewertung ohne operative Daten ist Fiktion mit einer Unterschrift.',
          answer:
            'Die Telemetrie pro Anfrage zeichnet Modell, Token-Anzahl, Werkzeugschritte, Retrieval-Treffer, Latenz und Fehler auf — das faktische Substrat, aus dem eine Folgenabschätzung geschrieben wird. Die Evidenz existiert, bevor der Bewerter ankommt; ehrliche Grenze: Ihr Retention-Lebenszyklus ist noch nicht enforced.',
        },
        {
          ref: 'grounding',
          title: 'Das Wissen hat eine deklarierte Quelle, keine Schwingung',
          demand:
            'Die Wirkung eines KI-Systems zu bewerten bedeutet zu wissen, was es weiß — woher seine Antworten kommen und was außerhalb dieser Grenze geschieht. Ein System, das aus allem antwortet, was es je gelesen hat, kann nicht abgegrenzt werden.',
          answer:
            'Das Retrieval ist in der eigenen Produktdokumentation verankert — über einen Vektorindex und ein lokales Suchwerkzeug: Der Assistent antwortet aus einem Korpus, den du kontrollierst und inspizieren kannst. Wenn die Antwort nicht dort ist, ist das ehrliche Ergebnis sichtbar, nicht konfabuliert.',
        },
      ],
      scopeNote:
        'ISO/IEC 42005 ist ein Standard von 2025, und kein Bewertungsmachinery oder -artefakt existiert hier heute — kein Folgenabschätzungs-Template, kein Review-Workflow, nichts. Was existiert, ist die Evidenzpipeline, auf der Bewertungen aufbauen, durch Konstruktion produziert. Die Bewertung selbst zu schreiben gehört der Organisation, die das Deployment macht — wie es sein sollte: Wirkung ist Kontext, und Kontext gehört dir.',
    },
    'nist-ai-rmf': {
      entries: [
        {
          ref: 'privacy-enhanced',
          title: 'PII können entfernt werden, bevor sie je ein Cloud-Modell erreichen',
          demand:
            'Das Trustworthy-AI-Vokabular des Frameworks verlangt privacy-enhanced Systeme — minimieren, welche personenbezogenen Daten welche Verarbeitung erreichen. Die stärkste Privacy-Kontrolle sind die Daten, die nie abgehen.',
          answer:
            'Optionale Redaction ersetzt E-Mails, Telefonnummern und Kartennummern vor jedem Cloud-Modell-Aufruf — das Modell sieht nie, was es nicht braucht. Volle Ehrlichkeit: Dies ist eine verfügbare Kontrolle, kein enforced Default — der Live-Konfigurationszensus zeigt sie ausgeschaltet. Sie existiert, sie ist real, und sie einzuschalten ist deine Entscheidung.',
        },
        {
          ref: 'secure and resilient',
          title: 'Die KI erbt die Tore der Plattform — sie umgeht sie nicht',
          demand:
            'Sichere und resiliente KI bedeutet, dass die Aktionen des Systems denselben Kontrollen unterliegen wie alles andere in der Umgebung — kein Seitenkanal mit freundlicher Stimme.',
          answer:
            'Der Assistent handelt innerhalb der Berechtigungen des Benutzers selbst, auf Infrastruktur, die du besitzt, mit jeder Aktion in denselben Write-once-Audit versiegelt wie menschliche Arbeit. Es gibt keine privilegierte Maschinenspur — die KI lebt unter derselben Kontrollebene wie alle anderen.',
        },
        {
          ref: 'transparent',
          title: 'Der Vertrag mit dem Benutzer ist veröffentlicht, nicht impliziert',
          demand:
            'Transparenz im Sinne des Frameworks bedeutet, dass die Menschen, die mit dem System interagieren, wissen können, was es tut und mit welcher Autorität — bevor sie sich darauf verlassen, nicht nachdem etwas gebrochen ist.',
          answer:
            'Der User-facing-Vertrag steht in der öffentlichen Dokumentation: Schreibaktionen werden von einem Menschen bestätigt, wie die des Benutzers auditiert und durch die Berechtigungen des Benutzers begrenzt. Was der Assistent tun darf, ist ein dokumentierter Fakt, keine Marketing-Implikation.',
        },
      ],
      scopeNote:
        'NIST AI RMF ist ein freiwilliges Framework — ein Vokabular für vertrauenswürdige KI, keine Zertifizierung, die jemand halten kann. Kein formales Profil existiert hier heute. Was existiert, ist eine Menge ehrlicher Mappings in sein Vokabular — privacy-enhanced, secure, transparent — jede gestützt durch Architektur, die du verifizieren kannst, jede mit ihren Grenzen offen deklariert.',
    },
  },
};

const fr: AiGovernanceSectionsCopy = {
  whatLabel: 'Ce que la loi exige',
  howLabel: 'Ce qui existe dans la plateforme',
  sections: {
    'ai-act': {
      entries: [
        {
          ref: 'Art. 14',
          title: 'La supervision humaine est une porte, pas une promesse',
          demand:
            'L’Act exige que les systèmes d’IA soient conçus pour que les humains puissent les superviser efficacement — y compris la capacité d’intervenir, d’annuler ou d’interrompre le fonctionnement du système. La supervision ne peut pas être une déclaration de policy ; elle doit être une capacité que la machine accorde physiquement.',
          answer:
            'Chaque action d’écriture que l’assistant prépare passe par une confirmation humaine explicite : l’action ne s’exécute jamais seule, refuser est un résultat de première classe, et une limite dure de huit étapes empêche les continuations incontrôlées. C’est enforced par un contrat navigateur persistant, pas affirmé dans un livre blanc — l’architecture est le lieu où la supervision vit physiquement.',
        },
        {
          ref: 'Art. 12',
          title: 'L’enregistrement : la machine écrit sa propre preuve',
          demand:
            'L’Act exige l’enregistrement automatique des événements pendant la durée de vie du système — des logs qui permettent à un superviseur de reconstruire ce qui s’est passé, quand et pourquoi. La preuve produite après les faits n’est pas une preuve ; c’est un récit.',
          answer:
            'Chaque requête est enregistrée avec modèle, nombre de tokens, étapes d’outils, hits de retrieval, latence et erreurs ; chaque action d’écriture atterrit dans la même piste d’audit write-once que les actions humaines. Frontière honnête : l’enforcement de la rétention pour cette télémétrie n’existe pas encore — la preuve est écrite, la gouvernance de son cycle de vie n’est pas finie.',
        },
        {
          ref: 'souveraineté de l’inférence',
          title: 'Où l’inférence a lieu est un choix que tu détiens',
          demand:
            'L’Act ne dicte pas où les modèles doivent tourner — mais chaque obligation qu’il crée présuppose que tu contrôles le système : ses chemins de données, ses dépendances, ses modes de défaillance. Le contrôle sur une IA que tu loues simplement est un contrôle exercé par quelqu’un d’autre.',
          answer:
            'Le modèle par défaut est local — un conteneur d’inférence self-hosted dans ton propre déploiement ; les prompts n’entrent jamais dans un cloud du fournisseur sauf si tu configures délibérément un endpoint externe. La souveraineté sur l’inférence est le défaut de la plateforme, pas un tier enterprise.',
        },
        {
          ref: 'accountability',
          title: 'Les actions de l’IA sont auditées exactement comme les actions humaines',
          demand:
            'L’accountability signifie que tout acte conséquentiel peut être attribué — à une personne, ou à un système agissant sous l’autorité d’une personne. Une action qui ne peut pas être attribuée ne peut pas être gouvernée, investiguée ou justifiée.',
          answer:
            'Quand l’assistant écrit, il écrit dans les permissions de l’utilisateur lui-même et l’événement est scellé avec la même attribution qu’une action humaine directe — acteur, action, entité, moment. Il n’existe pas de voie machine anonyme dans la piste d’audit.',
        },
      ],
      scopeNote:
        'Aucune analyse d’applicabilité de l’AI Act, classification de risque, analyse des rôles provider/deployer, audit de transparence Article 50 ou évaluation d’impact n’existe aujourd’hui — nous le disons avant que quiconque le demande. Ce qui existe est l’architecture : la supervision comme porte physique, la preuve écrite par construction, l’inférence que tu contrôles. Le design de confirmation est une forte preuve technique de contrôle humain, mais la loi exige aussi des rôles, des procédures, de la compétence et un contexte de déploiement — et ceux-là appartiennent aux organisations, pas au logiciel. Tant que ce machinery n’existe pas, personne ne devrait te vendre « AI Act compliant » — nous inclus.',
    },
    'iso-42001': {
      entries: [
        {
          ref: 'cycle de vie',
          title: 'Les conversations IA ont un propriétaire — et une fin',
          demand:
            'Un système de management pour l’IA présuppose des actifs avec propriétaires et cycles de vie : qui est responsable de cette interaction, qu’advient-il de ses données, quand cessent-elles d’exister. La donnée orpheline est une donnée non gouvernée.',
          answer:
            'Chaque conversation appartient à son créateur et chaque opération n’atteint que les lignes de ce propriétaire. La suppression est physique, pas cosmétique — messages et conversation sortent de l’existence en cascade dans une seule transaction.',
        },
        {
          ref: 'opération',
          title: 'L’autonomie est bornée par construction',
          demand:
            'Opérer un système d’IA dans un système de management signifie connaître son enveloppe opérationnelle — ce qu’il peut faire, jusqu’où il peut aller, ce qui l’arrête. Une boucle sans limites n’est pas une feature ; c’est un incident qui attend une date.',
          answer:
            'La boucle agentique est bornée durement à huit étapes : le modèle propose, l’humain ou le système appelant dispose, et la continuation ne peut pas s’enfuir. La borne vit dans le protocole sur le fil lui-même, pas dans une configuration qu’un administrateur fatigué pourrait désactiver.',
        },
        {
          ref: 'amélioration',
          title: 'Le feedback existe comme donnée, pas comme espoir',
          demand:
            'L’amélioration continue — le cœur de tout système de management ISO — exige des signaux structurés sur la performance réelle du système. Sans feedback comme donnée, l’amélioration est un slogan.',
          answer:
            'Les lignes de feedback existent par réponse, à côté du flux de télémétrie : modèle, tokens, étapes, latence, erreurs. La matière première d’une revue de direction est produite par construction — la revue elle-même appartient à ton organisation, et aucun logiciel ne peut la tenir à ta place.',
        },
      ],
      scopeNote:
        'ISO/IEC 42001 certifie les organisations, pas les produits — personne ne peut te livrer un système de management en boîte, et qui prétend le contraire vend de la fumée. Ce qu’une plateforme peut faire est rendre possible le travail de l’organisation : cycles de vie avec propriétaire, autonomie bornée, feedback comme donnée. Cette partie existe ici.',
    },
    'iso-23894': {
      entries: [
        {
          ref: 'architecture',
          title: 'Le premier contrôle du risque est architectural : le modèle n’agit jamais',
          demand:
            'Le guide de gestion du risque part d’une question simple : que peut réellement faire le système ? La surface de risque d’une IA qui ne peut que parler est catégoriquement différente de celle qui peut agir.',
          answer:
            'Le service IA est seulement inférence : il n’exécute pas les outils applicatifs lui-même — il propose, et l’appelant conduit la boucle. Chaque capacité conséquentielle passe par les portes ordinaires de la plateforme, donc la pire hallucination du modèle est une phrase fausse, jamais une écriture fausse.',
        },
        {
          ref: 'limites opérationnelles',
          title: 'Le rayon de souffle est borné par acteur',
          demand:
            'Gérer le risque IA opérationnellement signifie borner ce que chaque interaction unique peut consommer ou toucher — avant l’abus, avant le dysfonctionnement, avant la spirale des coûts.',
          answer:
            'Le rate limiting existe par utilisateur, optionnellement distribué via Redis entre les réplicas. La frontière est enforced dans le chemin du service lui-même, pas déléguée à un pare-feu que personne n’a configuré.',
        },
      ],
      scopeNote:
        'ISO/IEC 23894 est un guide pour construire ta gestion du risque — il ne certifie rien, et aucun artefact de risque n’existe ici aujourd’hui : pas de gouvernance des datasets, pas de programme d’évaluation du biais ou de la robustesse, pas de registre de risque formel. Ce qui existe sont des faits architecturaux qui rétrécissent la surface que ton évaluation du risque devra couvrir. Cela compte — et ce n’est pas l’évaluation.',
    },
    'iso-42005': {
      entries: [
        {
          ref: 'preuve',
          title: 'L’évaluation s’écrit à partir de preuves que le système produit déjà',
          demand:
            'Une évaluation d’impact d’un système d’IA exige des faits : ce que fait le système, à quelle fréquence, avec quelles ressources, avec quels échecs. Une évaluation écrite sans données opérationnelles est une fiction avec une signature.',
          answer:
            'La télémétrie par requête enregistre modèle, nombre de tokens, étapes d’outils, hits de retrieval, latence et erreurs — le substrat factuel à partir duquel une évaluation d’impact s’écrit. La preuve existe avant que l’évaluateur n’arrive ; frontière honnête : son cycle de vie de rétention n’est pas encore enforced.',
        },
        {
          ref: 'grounding',
          title: 'La connaissance a une source déclarée, pas une vibration',
          demand:
            'Évaluer l’impact d’un système d’IA signifie savoir ce qu’il sait — d’où viennent ses réponses, et ce qui se passe en dehors de cette frontière. Un système qui répond à partir de tout ce qu’il a jamais lu ne peut pas être délimité.',
          answer:
            'Le retrieval est ancré dans la documentation du produit lui-même via un index vectoriel et un outil de recherche local — l’assistant répond à partir d’un corpus que tu contrôles et peux inspecter. Quand la réponse n’y est pas, le résultat honnête est visible, pas confabulé.',
        },
      ],
      scopeNote:
        'ISO/IEC 42005 est un standard de 2025, et aucun machinery ou artefact d’évaluation n’existe ici aujourd’hui — pas de template d’évaluation d’impact, pas de workflow de revue, rien. Ce qui existe est la pipeline de preuves sur laquelle les évaluations se construisent, produite par construction. Écrire l’évaluation elle-même appartient à l’organisation qui fait le déploiement — comme il se doit : l’impact est contexte, et le contexte est à toi.',
    },
    'nist-ai-rmf': {
      entries: [
        {
          ref: 'privacy-enhanced',
          title: 'Les PII peuvent être retirées avant de jamais atteindre un modèle cloud',
          demand:
            'Le vocabulaire trustworthy-AI du framework appelle des systèmes privacy-enhanced — minimiser quelles données personnelles atteignent quel traitement. Le contrôle privacy le plus fort est la donnée qui ne part jamais.',
          answer:
            'La redaction optionnelle remplace emails, numéros de téléphone et numéros de carte avant tout appel à un modèle cloud — le modèle ne voit jamais ce dont il n’a pas besoin. Honnêteté complète : c’est un contrôle disponible, pas un défaut enforced — le recensement de configuration live le montre éteint. Il existe, il est réel, et l’activer est ta décision.',
        },
        {
          ref: 'secure and resilient',
          title: 'L’IA hérite des portes de la plateforme — elle ne les contourne pas',
          demand:
            'Une IA sûre et résiliente signifie que les actions du système sont soumises aux mêmes contrôles que tout le reste de l’environnement — pas un canal latéral avec une voix amicale.',
          answer:
            'L’assistant agit dans les permissions de l’utilisateur lui-même, sur une infrastructure que tu possèdes, avec chaque action scellée dans le même audit write-once que le travail humain. Il n’existe pas de voie machine privilégiée — l’IA vit sous le même plan de contrôle que tout le monde.',
        },
        {
          ref: 'transparent',
          title: 'Le contrat avec l’utilisateur est publié, pas implicite',
          demand:
            'La transparence au sens du framework signifie que les personnes qui interagissent avec le système peuvent savoir ce qu’il fait et avec quelle autorité — avant d’en dépendre, pas après que quelque chose s’est brisé.',
          answer:
            'Le contrat user-facing est écrit dans la documentation publique : les actions d’écriture sont confirmées par un humain, auditées comme celles de l’utilisateur, et bornées par les permissions de l’utilisateur. Ce que l’assistant peut faire est un fait documenté, pas une implication marketing.',
        },
      ],
      scopeNote:
        'NIST AI RMF est un framework volontaire — un vocabulaire pour l’IA digne de confiance, pas une certification que quiconque puisse détenir. Aucun profil formel n’existe ici aujourd’hui. Ce qui existe est un ensemble de mappings honnêtes dans son vocabulaire — privacy-enhanced, secure, transparent — chacun soutenu par une architecture que tu peux vérifier, chacun avec ses frontières déclarées au grand jour.',
    },
  },
};

const es: AiGovernanceSectionsCopy = {
  whatLabel: 'Lo que exige la ley',
  howLabel: 'Lo que existe en la plataforma',
  sections: {
    'ai-act': {
      entries: [
        {
          ref: 'Art. 14',
          title: 'La supervisión humana es una puerta, no una promesa',
          demand:
            'El Act exige que los sistemas de IA se diseñen para que los humanos puedan supervisarlos eficazmente — incluida la capacidad de intervenir, anular o interrumpir la operación del sistema. La supervisión no puede ser una declaración de policy; debe ser una capacidad que la máquina concede físicamente.',
          answer:
            'Toda acción de escritura que el asistente prepara pasa por una confirmación humana explícita: la acción nunca se ejecuta sola, rechazar es un resultado de primera clase, y un límite duro de ocho pasos impide continuaciones desbocadas. Está enforced por un contrato de navegador persistente, no afirmado en un whitepaper — la arquitectura es el lugar donde la supervisión vive físicamente.',
        },
        {
          ref: 'Art. 12',
          title: 'El registro: la máquina escribe su propia evidencia',
          demand:
            'El Act exige el registro automático de eventos durante la vida del sistema — logs que permiten a un supervisor reconstruir qué pasó, cuándo y por qué. La evidencia producida después de los hechos no es evidencia; es narrativa.',
          answer:
            'Cada petición se registra con modelo, conteo de tokens, pasos de herramientas, hits de retrieval, latencia y errores; cada acción de escritura aterriza en la misma traza de auditoría write-once que las acciones humanas. Frontera honesta: el enforcement de la retención para esta telemetría no existe aún — la evidencia se escribe, la gobernanza de su ciclo de vida no está terminada.',
        },
        {
          ref: 'soberanía de la inferencia',
          title: 'Dónde ocurre la inferencia es una elección que tú tienes',
          demand:
            'El Act no dicta dónde deben correr los modelos — pero cada obligación que crea presume que controlas el sistema: sus rutas de datos, sus dependencias, sus modos de fallo. El control sobre una IA que solo alquilas es control ejercido por otro.',
          answer:
            'El modelo por defecto es local — un contenedor de inferencia self-hosted dentro de tu propio deployment; los prompts nunca entran en una nube del proveedor a menos que configures deliberadamente un endpoint externo. La soberanía sobre la inferencia es el default de la plataforma, no un tier enterprise.',
        },
        {
          ref: 'accountability',
          title: 'Las acciones de la IA se auditan exactamente como las humanas',
          demand:
            'Accountability significa que todo acto consecuencial puede atribuirse — a una persona, o a un sistema que actúa bajo la autoridad de una persona. Una acción que no puede atribuirse no puede gobernarse, investigarse ni responderse.',
          answer:
            'Cuando el asistente escribe, escribe dentro de los permisos del propio usuario y el evento se sella con la misma atribución que una acción humana directa — actor, acción, entidad, momento. No existe un carril máquina anónimo en la traza de auditoría.',
        },
      ],
      scopeNote:
        'Ningún análisis de aplicabilidad del AI Act, clasificación de riesgo, análisis de roles provider/deployer, auditoría de transparencia del Artículo 50 o evaluación de impacto existe hoy — lo decimos antes de que alguien lo pregunte. Lo que existe es arquitectura: la supervisión como puerta física, la evidencia escrita por construcción, la inferencia que controlas tú. El diseño de confirmación es fuerte evidencia técnica de control humano, pero la ley exige también roles, procedimientos, competencia y contexto de deployment — y esos pertenecen a las organizaciones, no al software. Hasta que ese machinery exista, nadie debería venderte «AI Act compliant» — nosotros incluidos.',
    },
    'iso-42001': {
      entries: [
        {
          ref: 'ciclo de vida',
          title: 'Las conversaciones de IA tienen un propietario — y un fin',
          demand:
            'Un sistema de gestión para la IA presume activos con propietarios y ciclos de vida: quién es responsable de esta interacción, qué pasa con sus datos, cuándo dejan de existir. El dato huérfano es dato no gobernado.',
          answer:
            'Cada conversación pertenece a su creador y cada operación alcanza solo las filas de ese propietario. El borrado es físico, no cosmético — mensajes y conversación salen de la existencia en cascada dentro de una sola transacción.',
        },
        {
          ref: 'operación',
          title: 'La autonomía está limitada por construcción',
          demand:
            'Operar un sistema de IA dentro de un sistema de gestión significa conocer su envolvente operativa — qué puede hacer, hasta dónde puede llegar, qué lo detiene. Un bucle sin límites no es una feature; es un incidente esperando una fecha.',
          answer:
            'El bucle agéntico tiene un límite duro de ocho pasos: el modelo propone, el humano o el sistema llamante dispone, y la continuación no puede escapar. El límite vive en el propio protocolo del cable, no en una configuración que un administrador cansado podría desactivar.',
        },
        {
          ref: 'mejora',
          title: 'El feedback existe como dato, no como esperanza',
          demand:
            'La mejora continua — el corazón de todo sistema de gestión ISO — requiere señales estructuradas sobre cómo el sistema rinde de verdad. Sin feedback como dato, la mejora es un eslogan.',
          answer:
            'Las filas de feedback existen por respuesta, junto a la traza de telemetría: modelo, tokens, pasos, latencia, errores. La materia prima de una revisión de dirección se produce por construcción — la revisión misma pertenece a tu organización, y ningún software puede celebrarla en tu lugar.',
        },
      ],
      scopeNote:
        'ISO/IEC 42001 certifica organizaciones, no productos — nadie puede enviarte un sistema de gestión en caja, y quien afirma lo contrario vende humo. Lo que una plataforma puede hacer es hacer posible el trabajo de la organización: ciclos de vida con propietario, autonomía limitada, feedback como dato. Esa parte aquí existe.',
    },
    'iso-23894': {
      entries: [
        {
          ref: 'arquitectura',
          title: 'El primer control del riesgo es arquitectónico: el modelo nunca actúa',
          demand:
            'La guía de gestión del riesgo parte de una pregunta simple: ¿qué puede hacer realmente el sistema? La superficie de riesgo de una IA que solo puede hablar es categóricamente distinta de una que puede actuar.',
          answer:
            'El servicio de IA es solo inferencia: no ejecuta las herramientas aplicativas por sí mismo — propone, y el llamante conduce el bucle. Toda capacidad consecuencial pasa por las puertas ordinarias de la plataforma, así que la peor alucinación del modelo es una frase equivocada, nunca una escritura equivocada.',
        },
        {
          ref: 'límites operativos',
          title: 'El radio de explosión está limitado por actor',
          demand:
            'Gestionar el riesgo de IA operativamente significa limitar lo que cada interacción única puede consumir o tocar — antes del abuso, antes del mal funcionamiento, antes de la espiral de costes.',
          answer:
            'El rate limiting existe por usuario, opcionalmente distribuido a través de Redis entre las réplicas. La frontera está enforced en el propio camino del servicio, no delegada a un firewall que nadie configuró.',
        },
      ],
      scopeNote:
        'ISO/IEC 23894 es guía para construir tu gestión del riesgo — no certifica nada, y ningún artefacto de riesgo existe aquí hoy: ni gobernanza de datasets, ni programa de evaluación de sesgo o robustez, ni registro de riesgo formal. Lo que existe son hechos arquitectónicos que estrechan la superficie que tu evaluación de riesgo tendrá que cubrir. Cuenta — y no es la evaluación.',
    },
    'iso-42005': {
      entries: [
        {
          ref: 'evidencia',
          title: 'La evaluación se escribe desde evidencia que el sistema ya produce',
          demand:
            'Una evaluación de impacto de un sistema de IA requiere hechos: qué hace el sistema, con qué frecuencia, con qué recursos, con qué fallos. Una evaluación escrita sin datos operativos es ficción con una firma.',
          answer:
            'La telemetría por petición registra modelo, conteo de tokens, pasos de herramientas, hits de retrieval, latencia y errores — el sustrato factual desde el que se escribe una evaluación de impacto. La evidencia existe antes de que el evaluador llegue; frontera honesta: el ciclo de vida de su retención aún no está enforced.',
        },
        {
          ref: 'grounding',
          title: 'El conocimiento tiene una fuente declarada, no una vibración',
          demand:
            'Evaluar el impacto de un sistema de IA significa saber qué sabe — de dónde vienen sus respuestas y qué pasa fuera de esa frontera. Un sistema que responde desde todo lo que ha leído jamás no puede delimitarse.',
          answer:
            'El retrieval está anclado a la documentación del propio producto a través de un índice vectorial y una herramienta de búsqueda local — el asistente responde desde un corpus que controlas y puedes inspeccionar. Cuando la respuesta no está ahí, el resultado honesto es visible, no confabulado.',
        },
      ],
      scopeNote:
        'ISO/IEC 42005 es un estándar de 2025, y ningún machinery o artefacto de evaluación existe aquí hoy — ni template de evaluación de impacto, ni workflow de revisión, nada. Lo que existe es la pipeline de evidencia sobre la que se construyen las evaluaciones, producida por construcción. Escribir la evaluación misma pertenece a la organización que hace deployment — como debe ser: el impacto es contexto, y el contexto es tuyo.',
    },
    'nist-ai-rmf': {
      entries: [
        {
          ref: 'privacy-enhanced',
          title: 'Los PII pueden despojarse antes de alcanzar jamás un modelo cloud',
          demand:
            'El vocabulario trustworthy-AI del framework pide sistemas privacy-enhanced — minimizar qué datos personales alcanzan qué procesamiento. El control de privacidad más fuerte es el dato que nunca sale.',
          answer:
            'La redacción opcional reemplaza emails, números de teléfono y números de tarjeta antes de cualquier llamada a un modelo cloud — el modelo nunca ve lo que no necesita. Honestidad plena: es un control disponible, no un default enforced — el censo de configuración en vivo lo muestra apagado. Existe, es real, y activarlo es tu decisión.',
        },
        {
          ref: 'secure and resilient',
          title: 'La IA hereda las puertas de la plataforma — no las salta',
          demand:
            'IA segura y resiliente significa que las acciones del sistema están sujetas a los mismos controles que todo lo demás del entorno — no un canal lateral con voz amigable.',
          answer:
            'El asistente actúa dentro de los permisos del propio usuario, sobre infraestructura que posees, con cada acción sellada en el mismo audit write-once del trabajo humano. No existe un carril máquina privilegiado — la IA vive bajo el mismo plano de control que cualquier otro.',
        },
        {
          ref: 'transparent',
          title: 'El contrato con el usuario está publicado, no implícito',
          demand:
            'La transparencia en el sentido del framework significa que las personas que interactúan con el sistema pueden saber qué hace y con qué autoridad — antes de depender de él, no después de que algo se rompa.',
          answer:
            'El contrato user-facing está escrito en la documentación pública: las acciones de escritura son confirmadas por un humano, auditadas como las del usuario, y limitadas por los permisos del usuario. Lo que el asistente puede hacer es un hecho documentado, no una implicación de marketing.',
        },
      ],
      scopeNote:
        'NIST AI RMF es un framework voluntario — un vocabulario para IA confiable, no una certificación que alguien pueda tener. Ningún perfil formal existe aquí hoy. Lo que existe es un conjunto de mapeos honestos en su vocabulario — privacy-enhanced, secure, transparent — cada uno sostenido por arquitectura que puedes verificar, cada uno con sus fronteras declaradas a la luz del día.',
    },
  },
};

const pt: AiGovernanceSectionsCopy = {
  whatLabel: 'O que a lei exige',
  howLabel: 'O que existe na plataforma',
  sections: {
    'ai-act': {
      entries: [
        {
          ref: 'Art. 14',
          title: 'A supervisão humana é um portão, não uma promessa',
          demand:
            'O Act exige que os sistemas de IA sejam desenhados para que os humanos possam supervisioná-los eficazmente — incluindo a capacidade de intervir, anular ou interromper a operação do sistema. A supervisão não pode ser uma declaração de policy; tem de ser uma capacidade que a máquina concede fisicamente.',
          answer:
            'Cada ação de escrita que o assistente prepara passa por uma confirmação humana explícita: a ação nunca se executa sozinha, recusar é um resultado de primeira classe, e um limite rígido de oito passos impede continuações descontroladas. É enforced por um contrato de browser persistente, não afirmado num whitepaper — a arquitetura é o lugar onde a supervisão vive fisicamente.',
        },
        {
          ref: 'Art. 12',
          title: 'O registo: a máquina escreve a sua própria evidência',
          demand:
            'O Act exige o registo automático de eventos ao longo da vida do sistema — logs que permitem a um supervisor reconstruir o que aconteceu, quando e porquê. A evidência produzida depois dos factos não é evidência; é narrativa.',
          answer:
            'Cada pedido é registado com modelo, contagem de tokens, passos de ferramentas, hits de retrieval, latência e erros; cada ação de escrita aterra no mesmo rasto de auditoria write-once das ações humanas. Fronteira honesta: o enforcement da retenção para esta telemetria ainda não existe — a evidência é escrita, a governação do seu ciclo de vida não está terminada.',
        },
        {
          ref: 'soberania da inferência',
          title: 'Onde a inferência acontece é uma escolha que tu tens',
          demand:
            'O Act não dita onde os modelos devem correr — mas cada obrigação que cria presume que controlas o sistema: os seus caminhos de dados, as suas dependências, os seus modos de falha. O controlo sobre uma IA que apenas alugas é controlo exercido por outro.',
          answer:
            'O modelo por omissão é local — um contentor de inferência self-hosted dentro do teu próprio deployment; os prompts nunca entram numa nuvem do fornecedor a menos que configures deliberadamente um endpoint externo. A soberania sobre a inferência é o default da plataforma, não um tier enterprise.',
        },
        {
          ref: 'accountability',
          title: 'As ações da IA são auditadas exatamente como as humanas',
          demand:
            'Accountability significa que todo o ato consequencial pode ser atribuído — a uma pessoa, ou a um sistema que age sob a autoridade de uma pessoa. Uma ação que não pode ser atribuída não pode ser governada, investigada ou respondida.',
          answer:
            'Quando o assistente escreve, escreve dentro das permissões do próprio utilizador e o evento é selado com a mesma atribuição de uma ação humana direta — ator, ação, entidade, momento. Não existe uma faixa máquina anónima no rasto de auditoria.',
        },
      ],
      scopeNote:
        'Nenhuma análise de aplicabilidade do AI Act, classificação de risco, análise de papéis provider/deployer, auditoria de transparência do Artigo 50 ou avaliação de impacto existe hoje — dizemo-lo antes que alguém o pergunte. O que existe é arquitetura: a supervisão como portão físico, a evidência escrita por construção, a inferência que controlas tu. O design de confirmação é forte evidência técnica de controlo humano, mas a lei exige também papéis, procedimentos, competência e contexto de deployment — e esses pertencem às organizações, não ao software. Até que esse machinery exista, ninguém te deveria vender «AI Act compliant» — nós incluídos.',
    },
    'iso-42001': {
      entries: [
        {
          ref: 'ciclo de vida',
          title: 'As conversas de IA têm um proprietário — e um fim',
          demand:
            'Um sistema de gestão para a IA presume ativos com proprietários e ciclos de vida: quem é responsável por esta interação, o que acontece aos seus dados, quando deixam de existir. O dado órfão é dado não governado.',
          answer:
            'Cada conversa pertence ao seu criador e cada operação alcança apenas as linhas desse proprietário. O apagamento é físico, não cosmético — mensagens e conversa saem da existência em cascata dentro de uma única transação.',
        },
        {
          ref: 'operação',
          title: 'A autonomia é limitada por construção',
          demand:
            'Operar um sistema de IA dentro de um sistema de gestão significa conhecer o seu envelope operacional — o que pode fazer, até onde pode ir, o que o pára. Um loop sem limites não é uma feature; é um incidente à espera de uma data.',
          answer:
            'O loop agêntico tem um limite rígido de oito passos: o modelo propõe, o humano ou o sistema chamador dispõe, e a continuação não pode fugir. O limite vive no próprio protocolo do fio, não numa configuração que um administrador cansado poderia desativar.',
        },
        {
          ref: 'melhoria',
          title: 'O feedback existe como dado, não como esperança',
          demand:
            'A melhoria contínua — o coração de todo o sistema de gestão ISO — exige sinais estruturados sobre como o sistema realmente performa. Sem feedback como dado, a melhoria é um slogan.',
          answer:
            'As linhas de feedback existem por resposta, ao lado do rasto de telemetria: modelo, tokens, passos, latência, erros. A matéria-prima de uma revisão de direção é produzida por construção — a revisão em si pertence à tua organização, e nenhum software pode realizá-la no teu lugar.',
        },
      ],
      scopeNote:
        'ISO/IEC 42001 certifica organizações, não produtos — ninguém te pode enviar um sistema de gestão numa caixa, e quem afirma o contrário vende fumo. O que uma plataforma pode fazer é tornar possível o trabalho da organização: ciclos de vida com proprietário, autonomia limitada, feedback como dado. Essa parte aqui existe.',
    },
    'iso-23894': {
      entries: [
        {
          ref: 'arquitetura',
          title: 'O primeiro controlo do risco é arquitetural: o modelo nunca age',
          demand:
            'A orientação de gestão do risco parte de uma pergunta simples: o que pode o sistema realmente fazer? A superfície de risco de uma IA que só pode falar é categoricamente diferente de uma que pode agir.',
          answer:
            'O serviço de IA é só inferência: não executa as ferramentas aplicativas sozinho — propõe, e o chamador conduz o loop. Toda a capacidade consequencial passa pelos portões ordinários da plataforma, por isso a pior alucinação do modelo é uma frase errada, nunca uma escrita errada.',
        },
        {
          ref: 'limites operacionais',
          title: 'O raio de explosão é limitado por ator',
          demand:
            'Gerir o risco de IA operacionalmente significa limitar o que cada interação única pode consumir ou tocar — antes do abuso, antes do mau funcionamento, antes da espiral de custos.',
          answer:
            'O rate limiting existe por utilizador, opcionalmente distribuído através de Redis entre as réplicas. A fronteira é enforced no próprio caminho do serviço, não delegada a uma firewall que ninguém configurou.',
        },
      ],
      scopeNote:
        'ISO/IEC 23894 é orientação para construir a tua gestão do risco — não certifica nada, e nenhum artefacto de risco existe aqui hoje: nem governação de datasets, nem programa de avaliação de viés ou robustez, nem registo de risco formal. O que existe são factos arquiteturais que estreitam a superfície que a tua avaliação de risco terá de cobrir. Conta — e não é a avaliação.',
    },
    'iso-42005': {
      entries: [
        {
          ref: 'evidência',
          title: 'A avaliação escreve-se a partir de evidência que o sistema já produz',
          demand:
            'Uma avaliação de impacto de um sistema de IA exige factos: o que o sistema faz, com que frequência, com que recursos, com que falhas. Uma avaliação escrita sem dados operacionais é ficção com uma assinatura.',
          answer:
            'A telemetria por pedido regista modelo, contagem de tokens, passos de ferramentas, hits de retrieval, latência e erros — o substrato factual a partir do qual uma avaliação de impacto se escreve. A evidência existe antes de o avaliador chegar; fronteira honesta: o ciclo de vida da sua retenção ainda não está enforced.',
        },
        {
          ref: 'grounding',
          title: 'O conhecimento tem uma fonte declarada, não uma vibração',
          demand:
            'Avaliar o impacto de um sistema de IA significa saber o que ele sabe — de onde vêm as suas respostas e o que acontece fora dessa fronteira. Um sistema que responde a partir de tudo o que alguma vez leu não pode ser delimitado.',
          answer:
            'O retrieval está ancorado na documentação do próprio produto através de um índice vetorial e uma ferramenta de pesquisa local — o assistente responde a partir de um corpus que controlas e podes inspecionar. Quando a resposta não está lá, o resultado honesto é visível, não confabulado.',
        },
      ],
      scopeNote:
        'ISO/IEC 42005 é um standard de 2025, e nenhum machinery ou artefacto de avaliação existe aqui hoje — nem template de avaliação de impacto, nem workflow de revisão, nada. O que existe é a pipeline de evidência sobre a qual as avaliações se constroem, produzida por construção. Escrever a avaliação em si pertence à organização que faz deployment — como deve ser: o impacto é contexto, e o contexto é teu.',
    },
    'nist-ai-rmf': {
      entries: [
        {
          ref: 'privacy-enhanced',
          title: 'Os PII podem ser despojados antes de alguma vez alcançarem um modelo cloud',
          demand:
            'O vocabulário trustworthy-AI do framework pede sistemas privacy-enhanced — minimizar que dados pessoais alcançam que processamento. O controlo de privacidade mais forte é o dado que nunca sai.',
          answer:
            'A redação opcional substitui emails, números de telefone e números de cartão antes de qualquer chamada a um modelo cloud — o modelo nunca vê o que não precisa. Honestidade plena: é um controlo disponível, não um default enforced — o censo de configuração em vivo mostra-o desligado. Existe, é real, e ativá-lo é uma decisão tua.',
        },
        {
          ref: 'secure and resilient',
          title: 'A IA herda os portões da plataforma — não os salta',
          demand:
            'IA segura e resiliente significa que as ações do sistema estão sujeitas aos mesmos controlos de todo o resto do ambiente — não um canal lateral com voz amigável.',
          answer:
            'O assistente age dentro das permissões do próprio utilizador, sobre infraestrutura que possuis, com cada ação selada no mesmo audit write-once do trabalho humano. Não existe uma faixa máquina privilegiada — a IA vive sob o mesmo plano de controlo que qualquer outro.',
        },
        {
          ref: 'transparent',
          title: 'O contrato com o utilizador está publicado, não implícito',
          demand:
            'A transparência no sentido do framework significa que as pessoas que interagem com o sistema podem saber o que ele faz e com que autoridade — antes de depender dele, não depois de algo se partir.',
          answer:
            'O contrato user-facing está escrito na documentação pública: as ações de escrita são confirmadas por um humano, auditadas como as do utilizador, e limitadas pelas permissões do utilizador. O que o assistente pode fazer é um facto documentado, não uma implicação de marketing.',
        },
      ],
      scopeNote:
        'NIST AI RMF é um framework voluntário — um vocabulário para IA confiável, não uma certificação que alguém possa ter. Nenhum perfil formal existe aqui hoje. O que existe é um conjunto de mapeamentos honestos no seu vocabulário — privacy-enhanced, secure, transparent — cada um sustentado por arquitetura que podes verificar, cada um com as suas fronteiras declaradas à luz do dia.',
    },
  },
};

const MAP: Record<LangCode, AiGovernanceSectionsCopy> = { en, it, de, fr, es, pt };

export function getAiGovernanceSectionsCopy(lang: LangCode): AiGovernanceSectionsCopy {
  return MAP[lang] ?? en;
}


