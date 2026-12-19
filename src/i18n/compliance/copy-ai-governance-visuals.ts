/**
 * AI-governance proof-visual copy — the five skeleton visuals of the
 * ai-governance sector page (plan P25). Every string the visuals render,
 * ×6 languages. The confirmation-gate visual is the flagship: the action
 * never executes itself.
 */
import type { LangCode } from '../translations';

export interface ConfirmationGateVisualCopy {
  frameTitle: string;
  actionLabel: string;
  actionDetail: string;
  statusPending: string;
  confirmLabel: string;
  declineLabel: string;
  verdictLine: string;
  caption: string;
}

export interface OwnershipVisualCopy {
  frameTitle: string;
  aliceLabel: string;
  bobLabel: string;
  aliceRows: string;
  bobRows: string;
  deniedNote: string;
  caption: string;
}

export interface BoundedLoopVisualCopy {
  frameTitle: string;
  stepLabel: string;
  wallLabel: string;
  wallNote: string;
  caption: string;
}

export interface TelemetryVisualCopy {
  frameTitle: string;
  colModel: string;
  colTokens: string;
  colSteps: string;
  colLatency: string;
  caption: string;
}

export interface LocalInferenceVisualCopy {
  boundaryLabel: string;
  inferenceLabel: string;
  inferenceNote: string;
  dataLabel: string;
  externalLabel: string;
  externalNote: string;
  caption: string;
}

export interface AiGovernanceVisualsCopy {
  confirmationGate: ConfirmationGateVisualCopy;
  ownership: OwnershipVisualCopy;
  boundedLoop: BoundedLoopVisualCopy;
  telemetry: TelemetryVisualCopy;
  localInference: LocalInferenceVisualCopy;
}

const en: AiGovernanceVisualsCopy = {
  confirmationGate: {
    frameTitle: 'write action — the gate',
    actionLabel: 'create invoice — customer 4521, €12.400',
    actionDetail: 'prepared by the assistant, never executed by the assistant',
    statusPending: 'awaiting human confirmation',
    confirmLabel: 'confirm',
    declineLabel: 'decline',
    verdictLine: 'the action never executes itself — declining is a first-class outcome',
    caption:
      'Every write the assistant prepares stops at this gate. The model proposes; the human disposes. This is not a policy paragraph — it is the wire protocol, enforced by a persistent browser contract that fails the build the day it breaks.',
  },
  ownership: {
    frameTitle: 'conversations — ownership scope',
    aliceLabel: 'alice — her rows',
    bobLabel: 'bob — his rows',
    aliceRows: 'visible to alice',
    bobRows: 'invisible to alice',
    deniedNote: 'every operation reaches only the owner’s rows — unless an escalation grant exists',
    caption:
      'Conversations are ownership-scoped by construction: created_by is the owner, and no query crosses into someone else’s rows. Deletion is physical — messages and conversation cascade out of existence in a single transaction.',
  },
  boundedLoop: {
    frameTitle: 'the agentic loop — bounded',
    stepLabel: 'step',
    wallLabel: 'the wall: step 8',
    wallNote: 'the continuation cannot run away — the bound is in the protocol, not in a config',
    caption:
      'An unbounded loop is not a feature; it is an incident waiting for a date. The agentic loop is hard-bounded at eight steps — the model proposes, the caller disposes, and there is no configuration a tired administrator could disable to change that.',
  },
  telemetry: {
    frameTitle: 'telemetry — written per request',
    colModel: 'model',
    colTokens: 'tokens',
    colSteps: 'tool steps',
    colLatency: 'latency',
    caption:
      'Every request is recorded as it happens — model, token counts, tool steps, retrieval hits, latency, errors. The evidence exists before the assessor arrives. Honest boundary: the retention lifecycle of this stream is not yet enforced — written, yes; governed to the end, not yet.',
  },
  localInference: {
    boundaryLabel: 'your deployment',
    inferenceLabel: 'inference — mistral.rs, local',
    inferenceNote: 'the default model never leaves this boundary',
    dataLabel: 'your data — same boundary',
    externalLabel: 'cloud LLM api',
    externalNote: 'absent by default — only if you choose it',
    caption:
      'The default model is a self-hosted inference container inside your own deployment. Prompts never cross into a vendor cloud unless you deliberately configure an external endpoint — sovereignty over inference is the platform default, not an enterprise tier.',
  },
};

const it: AiGovernanceVisualsCopy = {
  confirmationGate: {
    frameTitle: 'azione di scrittura — il cancello',
    actionLabel: 'crea fattura — cliente 4521, €12.400',
    actionDetail: 'preparata dall’assistente, mai eseguita dall’assistente',
    statusPending: 'in attesa di conferma umana',
    confirmLabel: 'conferma',
    declineLabel: 'rifiuta',
    verdictLine: 'l’azione non si esegue mai da sola — rifiutare è un risultato di prima classe',
    caption:
      'Ogni scrittura che l’assistente prepara si ferma a questo cancello. Il modello propone; l’umano dispone. Non è un paragrafo di policy — è il protocollo sul filo, enforced da un contratto browser persistente che fa fallire la build il giorno in cui si rompe.',
  },
  ownership: {
    frameTitle: 'conversazioni — perimetro di proprietà',
    aliceLabel: 'alice — le sue righe',
    bobLabel: 'bob — le sue righe',
    aliceRows: 'visibili ad alice',
    bobRows: 'invisibili ad alice',
    deniedNote: 'ogni operazione raggiunge solo le righe del proprietario — salvo grant di escalation',
    caption:
      'Le conversazioni sono perimetrali alla proprietà per costruzione: created_by è il proprietario, e nessuna query entra nelle righe di qualcun altro. La cancellazione è fisica — messaggi e conversazione escono di scena in cascata in una singola transazione.',
  },
  boundedLoop: {
    frameTitle: 'il loop agentico — limitato',
    stepLabel: 'passo',
    wallLabel: 'il muro: passo 8',
    wallNote: 'la continuazione non può scappare — il limite è nel protocollo, non in una config',
    caption:
      'Un loop senza limiti non è una feature; è un incidente in attesa di una data. Il loop agentico ha un limite rigido di otto passi — il modello propone, il chiamante dispone, e non esiste configurazione che un amministratore stanco possa disattivare per cambiarlo.',
  },
  telemetry: {
    frameTitle: 'telemetria — scritta per richiesta',
    colModel: 'modello',
    colTokens: 'token',
    colSteps: 'passi strumenti',
    colLatency: 'latenza',
    caption:
      'Ogni richiesta è registrata mentre accade — modello, conteggio token, passi degli strumenti, hit di retrieval, latenza, errori. L’evidenza esiste prima che il valutatore arrivi. Confine onesto: il ciclo di vita della retention di questa scia non è ancora enforced — scritta, sì; governata fino in fondo, non ancora.',
  },
  localInference: {
    boundaryLabel: 'il tuo deployment',
    inferenceLabel: 'inferenza — mistral.rs, locale',
    inferenceNote: 'il modello di default non esce mai da questo confine',
    dataLabel: 'i tuoi dati — stesso confine',
    externalLabel: 'api LLM cloud',
    externalNote: 'assente di default — solo se la scegli tu',
    caption:
      'Il modello di default è un container di inferenza self-hosted dentro il tuo stesso deployment. I prompt non entrano mai in un cloud del fornitore a meno che tu non configuri deliberatamente un endpoint esterno — la sovranità sull’inferenza è il default della piattaforma, non un tier enterprise.',
  },
};

const de: AiGovernanceVisualsCopy = {
  confirmationGate: {
    frameTitle: 'schreibaktion — das tor',
    actionLabel: 'rechnung erstellen — kunde 4521, €12.400',
    actionDetail: 'vom assistenten vorbereitet, nie vom assistenten ausgeführt',
    statusPending: 'wartet auf menschliche bestätigung',
    confirmLabel: 'bestätigen',
    declineLabel: 'ablehnen',
    verdictLine: 'die aktion führt sich nie selbst aus — ablehnen ist ein erstklassiges ergebnis',
    caption:
      'Jede Schreibaktion, die der Assistent vorbereitet, stoppt an diesem Tor. Das Modell schlägt vor; der Mensch verfügt. Das ist kein Policy-Absatz — es ist das Wire-Protokoll, enforced durch einen persistenten Browser-Vertrag, der den Build an dem Tag scheitern lässt, an dem er bricht.',
  },
  ownership: {
    frameTitle: 'konversationen — eigentums-scope',
    aliceLabel: 'alice — ihre zeilen',
    bobLabel: 'bob — seine zeilen',
    aliceRows: 'sichtbar für alice',
    bobRows: 'unsichtbar für alice',
    deniedNote: 'jede operation erreicht nur die zeilen des eigentümers — es sei denn, ein eskalations-grant existiert',
    caption:
      'Konversationen sind durch Konstruktion eigentums-scoped: created_by ist der Eigentümer, und keine Query betritt die Zeilen von jemand anderem. Löschung ist physisch — Nachrichten und Konversation kaskadieren in einer einzigen Transaktion aus der Existenz.',
  },
  boundedLoop: {
    frameTitle: 'die agentische schleife — begrenzt',
    stepLabel: 'schritt',
    wallLabel: 'die mauer: schritt 8',
    wallNote: 'die fortsetzung kann nicht davonlaufen — die grenze liegt im protokoll, nicht in einer config',
    caption:
      'Eine unbegrenzte Schleife ist kein Feature; sie ist ein Vorfall, der auf ein Datum wartet. Die agentische Schleife ist hart auf acht Schritte begrenzt — das Modell schlägt vor, der Aufrufer verfügt, und es gibt keine Konfiguration, die ein müder Administrator deaktivieren könnte.',
  },
  telemetry: {
    frameTitle: 'telemetrie — pro anfrage geschrieben',
    colModel: 'modell',
    colTokens: 'tokens',
    colSteps: 'werkzeugschritte',
    colLatency: 'latenz',
    caption:
      'Jede Anfrage wird aufgezeichnet, während sie geschieht — Modell, Token-Anzahl, Werkzeugschritte, Retrieval-Treffer, Latenz, Fehler. Die Evidenz existiert, bevor der Bewerter ankommt. Ehrliche Grenze: Der Retention-Lebenszyklus dieses Streams ist noch nicht enforced — geschrieben, ja; bis zum Ende governet, noch nicht.',
  },
  localInference: {
    boundaryLabel: 'dein deployment',
    inferenceLabel: 'inferenz — mistral.rs, lokal',
    inferenceNote: 'das standardmodell verlässt diese grenze nie',
    dataLabel: 'deine daten — dieselbe grenze',
    externalLabel: 'cloud-llm-api',
    externalNote: 'standardmäßig abwesend — nur wenn du sie wählst',
    caption:
      'Das Standardmodell ist ein self-hosted Inferenz-Container in deinem eigenen Deployment. Prompts betreten nie eine Hersteller-Cloud, es sei denn, du konfigurierst bewusst einen externen Endpoint — Souveränität über Inferenz ist der Plattform-Default, kein Enterprise-Tier.',
  },
};

const fr: AiGovernanceVisualsCopy = {
  confirmationGate: {
    frameTitle: 'action d’écriture — la porte',
    actionLabel: 'créer facture — client 4521, 12 400 €',
    actionDetail: 'préparée par l’assistant, jamais exécutée par l’assistant',
    statusPending: 'en attente de confirmation humaine',
    confirmLabel: 'confirmer',
    declineLabel: 'refuser',
    verdictLine: 'l’action ne s’exécute jamais seule — refuser est un résultat de première classe',
    caption:
      'Chaque écriture que l’assistant prépare s’arrête à cette porte. Le modèle propose ; l’humain dispose. Ce n’est pas un paragraphe de policy — c’est le protocole sur le fil, enforced par un contrat navigateur persistant qui fait échouer le build le jour où il se brise.',
  },
  ownership: {
    frameTitle: 'conversations — périmètre de propriété',
    aliceLabel: 'alice — ses lignes',
    bobLabel: 'bob — ses lignes',
    aliceRows: 'visibles pour alice',
    bobRows: 'invisibles pour alice',
    deniedNote: 'chaque opération n’atteint que les lignes du propriétaire — sauf grant d’escalade',
    caption:
      'Les conversations sont scopées à la propriété par construction : created_by est le propriétaire, et aucune query n’entre dans les lignes de quelqu’un d’autre. La suppression est physique — messages et conversation sortent de l’existence en cascade dans une seule transaction.',
  },
  boundedLoop: {
    frameTitle: 'la boucle agentique — bornée',
    stepLabel: 'étape',
    wallLabel: 'le mur : étape 8',
    wallNote: 'la continuation ne peut pas s’enfuir — la borne est dans le protocole, pas dans une config',
    caption:
      'Une boucle sans limites n’est pas une feature ; c’est un incident qui attend une date. La boucle agentique est bornée durement à huit étapes — le modèle propose, l’appelant dispose, et il n’existe aucune configuration qu’un administrateur fatigué pourrait désactiver pour changer cela.',
  },
  telemetry: {
    frameTitle: 'télémétrie — écrite par requête',
    colModel: 'modèle',
    colTokens: 'tokens',
    colSteps: 'étapes d’outils',
    colLatency: 'latence',
    caption:
      'Chaque requête est enregistrée pendant qu’elle arrive — modèle, nombre de tokens, étapes d’outils, hits de retrieval, latence, erreurs. La preuve existe avant que l’évaluateur n’arrive. Frontière honnête : le cycle de vie de rétention de ce flux n’est pas encore enforced — écrit, oui ; gouverné jusqu’au bout, pas encore.',
  },
  localInference: {
    boundaryLabel: 'ton déploiement',
    inferenceLabel: 'inférence — mistral.rs, locale',
    inferenceNote: 'le modèle par défaut ne quitte jamais cette frontière',
    dataLabel: 'tes données — même frontière',
    externalLabel: 'api llm cloud',
    externalNote: 'absente par défaut — seulement si tu la choisis',
    caption:
      'Le modèle par défaut est un conteneur d’inférence self-hosted dans ton propre déploiement. Les prompts n’entrent jamais dans un cloud du fournisseur sauf si tu configures délibérément un endpoint externe — la souveraineté sur l’inférence est le défaut de la plateforme, pas un tier enterprise.',
  },
};

const es: AiGovernanceVisualsCopy = {
  confirmationGate: {
    frameTitle: 'acción de escritura — la puerta',
    actionLabel: 'crear factura — cliente 4521, 12.400 €',
    actionDetail: 'preparada por el asistente, nunca ejecutada por el asistente',
    statusPending: 'esperando confirmación humana',
    confirmLabel: 'confirmar',
    declineLabel: 'rechazar',
    verdictLine: 'la acción nunca se ejecuta sola — rechazar es un resultado de primera clase',
    caption:
      'Toda escritura que el asistente prepara se detiene en esta puerta. El modelo propone; el humano dispone. No es un párrafo de policy — es el protocolo del cable, enforced por un contrato de navegador persistente que hace fallar la build el día en que se rompe.',
  },
  ownership: {
    frameTitle: 'conversaciones — perímetro de propiedad',
    aliceLabel: 'alice — sus filas',
    bobLabel: 'bob — sus filas',
    aliceRows: 'visibles para alice',
    bobRows: 'invisibles para alice',
    deniedNote: 'cada operación alcanza solo las filas del propietario — salvo grant de escalación',
    caption:
      'Las conversaciones están perimetradas a la propiedad por construcción: created_by es el propietario, y ninguna query entra en las filas de otro. El borrado es físico — mensajes y conversación salen de la existencia en cascada en una sola transacción.',
  },
  boundedLoop: {
    frameTitle: 'el bucle agéntico — limitado',
    stepLabel: 'paso',
    wallLabel: 'el muro: paso 8',
    wallNote: 'la continuación no puede escapar — el límite está en el protocolo, no en una config',
    caption:
      'Un bucle sin límites no es una feature; es un incidente esperando una fecha. El bucle agéntico tiene un límite duro de ocho pasos — el modelo propone, el llamante dispone, y no existe configuración que un administrador cansado pudiera desactivar para cambiarlo.',
  },
  telemetry: {
    frameTitle: 'telemetría — escrita por petición',
    colModel: 'modelo',
    colTokens: 'tokens',
    colSteps: 'pasos de herramientas',
    colLatency: 'latencia',
    caption:
      'Cada petición se registra mientras ocurre — modelo, conteo de tokens, pasos de herramientas, hits de retrieval, latencia, errores. La evidencia existe antes de que el evaluador llegue. Frontera honesta: el ciclo de vida de retención de esta traza aún no está enforced — escrita, sí; gobernada hasta el final, aún no.',
  },
  localInference: {
    boundaryLabel: 'tu deployment',
    inferenceLabel: 'inferencia — mistral.rs, local',
    inferenceNote: 'el modelo por defecto nunca sale de esta frontera',
    dataLabel: 'tus datos — misma frontera',
    externalLabel: 'api llm cloud',
    externalNote: 'ausente por defecto — solo si la eliges tú',
    caption:
      'El modelo por defecto es un contenedor de inferencia self-hosted dentro de tu propio deployment. Los prompts nunca entran en una nube del proveedor a menos que configures deliberadamente un endpoint externo — la soberanía sobre la inferencia es el default de la plataforma, no un tier enterprise.',
  },
};

const pt: AiGovernanceVisualsCopy = {
  confirmationGate: {
    frameTitle: 'ação de escrita — o portão',
    actionLabel: 'criar fatura — cliente 4521, 12.400 €',
    actionDetail: 'preparada pelo assistente, nunca executada pelo assistente',
    statusPending: 'à espera de confirmação humana',
    confirmLabel: 'confirmar',
    declineLabel: 'recusar',
    verdictLine: 'a ação nunca se executa sozinha — recusar é um resultado de primeira classe',
    caption:
      'Toda a escrita que o assistente prepara pára neste portão. O modelo propõe; o humano dispõe. Não é um parágrafo de policy — é o protocolo do fio, enforced por um contrato de browser persistente que faz falhar a build no dia em que se parte.',
  },
  ownership: {
    frameTitle: 'conversas — perímetro de propriedade',
    aliceLabel: 'alice — as suas linhas',
    bobLabel: 'bob — as suas linhas',
    aliceRows: 'visíveis para alice',
    bobRows: 'invisíveis para alice',
    deniedNote: 'cada operação alcança apenas as linhas do proprietário — salvo grant de escalada',
    caption:
      'As conversas são perimetradas à propriedade por construção: created_by é o proprietário, e nenhuma query entra nas linhas de outro. O apagamento é físico — mensagens e conversa saem da existência em cascata numa única transação.',
  },
  boundedLoop: {
    frameTitle: 'o loop agêntico — limitado',
    stepLabel: 'passo',
    wallLabel: 'o muro: passo 8',
    wallNote: 'a continuação não pode fugir — o limite está no protocolo, não numa config',
    caption:
      'Um loop sem limites não é uma feature; é um incidente à espera de uma data. O loop agêntico tem um limite rígido de oito passos — o modelo propõe, o chamador dispõe, e não existe configuração que um administrador cansado pudesse desativar para o mudar.',
  },
  telemetry: {
    frameTitle: 'telemetria — escrita por pedido',
    colModel: 'modelo',
    colTokens: 'tokens',
    colSteps: 'passos de ferramentas',
    colLatency: 'latência',
    caption:
      'Cada pedido é registado enquanto acontece — modelo, contagem de tokens, passos de ferramentas, hits de retrieval, latência, erros. A evidência existe antes de o avaliador chegar. Fronteira honesta: o ciclo de vida de retenção deste rasto ainda não está enforced — escrita, sim; governada até ao fim, ainda não.',
  },
  localInference: {
    boundaryLabel: 'o teu deployment',
    inferenceLabel: 'inferência — mistral.rs, local',
    inferenceNote: 'o modelo por omissão nunca sai desta fronteira',
    dataLabel: 'os teus dados — mesma fronteira',
    externalLabel: 'api llm cloud',
    externalNote: 'ausente por omissão — só se a escolheres tu',
    caption:
      'O modelo por omissão é um contentor de inferência self-hosted dentro do teu próprio deployment. Os prompts nunca entram numa nuvem do fornecedor a menos que configures deliberadamente um endpoint externo — a soberania sobre a inferência é o default da plataforma, não um tier enterprise.',
  },
};

const MAP: Record<LangCode, AiGovernanceVisualsCopy> = { en, it, de, fr, es, pt };

export function getAiGovernanceVisualsCopy(lang: LangCode): AiGovernanceVisualsCopy {
  return MAP[lang] ?? en;
}
