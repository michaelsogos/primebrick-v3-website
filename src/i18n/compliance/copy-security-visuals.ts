/**
 * Security skeleton visual copy — captions and frame labels for the nine
 * per-section proof visuals (same stamp as privacy, user 2026-12-19).
 * The visuals are self-explaining by doctrine: rows carry mechanism-shaped
 * data (enum-invariant, never prose); only captions and the semantic frame
 * labels are translated. All six languages, definitive.
 */
import type { LangCode } from '../translations';
import type { SecuritySectionKey } from './copy-security-sections';

export interface SecurityVisualCopy {
  caption: string;
  labels: Record<string, string>;
}

const en: Record<SecuritySectionKey, SecurityVisualCopy> = {
  'iso-27001': {
    caption: 'Every call passes the gate. The policy is the code path — there is no document to frame.',
    labels: { request: 'api request', gate: 'grant gate', verdict: 'verdict' },
  },
  'iso-27002': {
    caption: 'Rotation is a platform operation, not a project. The ciphertext never moves — the key versions walk.',
    labels: { vault: 'key vault', table: 'sensitive table', active: 'active', retired: 'retired' },
  },
  'iso-27017': {
    caption: 'Three possible shapes of the same fact: everything lives inside a boundary you chose. Nothing leaves because there is nowhere else to be.',
    labels: { cloud: 'your cloud account', vps: 'your vps', room: 'your server room' },
  },
  'soc-2': {
    caption: 'Pick any window. The density of evidence is the same, because producing it is what the system does while it works.',
    labels: { frame: 'audit stream — write-once', window: 'auditor sample — any window' },
  },
  'nist-csf': {
    caption: 'The five functions are not five projects. They are five readings of the same construction.',
    labels: {},
  },
  'cisa-ztmm': {
    caption: 'Even on the same host, the call carries cryptographic identity or it does not execute. The network position buys nothing.',
    labels: { caller: 'service — caller', envelope: 'signed identity envelope', verifier: 'verify, then execute', callee: 'service — callee' },
  },
  nis2: {
    caption: 'The facts for the report exist before the incident. The clock starts on records already sealed — nobody reconstructs anything under pressure.',
    labels: { detection: 'detection', warning: 'early warning', notification: 'notification', facts: 'facts already in the stream' },
  },
  owasp: {
    caption: 'The input arrives as data and stays data. There is no path where it becomes executable — not because the developer was careful, because the path does not exist.',
    labels: { input: 'untrusted input', query: 'the query — parameterized', inert: 'inert string value' },
  },
  cra: {
    caption: 'The hardened state is not a destination you reach — it is the state the product is born in.',
    labels: { frame: 'fresh install — default state' },
  },
};

const it: Record<SecuritySectionKey, SecurityVisualCopy> = {
  'iso-27001': {
    caption: 'Ogni chiamata passa il cancello. La policy è il cammino del codice — non c’è nessun documento da incorniciare.',
    labels: { request: 'richiesta api', gate: 'grant gate', verdict: 'verdetto' },
  },
  'iso-27002': {
    caption: 'La rotazione è un’operazione della piattaforma, non un progetto. Il ciphertext non si muove — sono le versioni delle chiavi a camminare.',
    labels: { vault: 'key vault', table: 'tabella sensibile', active: 'attiva', retired: 'ritirata' },
  },
  'iso-27017': {
    caption: 'Tre forme possibili dello stesso fatto: tutto vive dentro un confine che hai scelto tu. Niente esce perché non c’è nessun altro posto dove stare.',
    labels: { cloud: 'il tuo account cloud', vps: 'il tuo vps', room: 'la tua server room' },
  },
  'soc-2': {
    caption: 'Scegli una finestra qualunque. La densità di evidenza è la stessa, perché produrla è ciò che il sistema fa mentre lavora.',
    labels: { frame: 'scia di audit — write-once', window: 'campione dell’auditor — qualsiasi finestra' },
  },
  'nist-csf': {
    caption: 'Le cinque funzioni non sono cinque progetti. Sono cinque letture della stessa costruzione.',
    labels: {},
  },
  'cisa-ztmm': {
    caption: 'Anche sullo stesso host, la chiamata porta identità crittografica o non si esegue. La posizione di rete non compra niente.',
    labels: { caller: 'servizio — chiamante', envelope: 'busta d’identità firmata', verifier: 'verifica, poi esegui', callee: 'servizio — chiamato' },
  },
  nis2: {
    caption: 'I fatti per il report esistono prima dell’incidente. L’orologio parte su registrazioni già sigillate — nessuno ricostruisce niente sotto pressione.',
    labels: { detection: 'rilevamento', warning: 'preallarme', notification: 'notifica', facts: 'fatti già nella scia' },
  },
  owasp: {
    caption: 'L’input arriva come dato e resta dato. Non esiste un cammino in cui diventa eseguibile — non perché lo sviluppatore è stato attento, perché il cammino non esiste.',
    labels: { input: 'input non fidato', query: 'la query — parametrizzata', inert: 'valore stringa inerte' },
  },
  cra: {
    caption: 'Lo stato indurito non è una destinazione che raggiungi — è lo stato in cui il prodotto nasce.',
    labels: { frame: 'installazione fresca — stato di default' },
  },
};

const de: Record<SecuritySectionKey, SecurityVisualCopy> = {
  'iso-27001': {
    caption: 'Jeder Aufruf passiert das Gate. Die Richtlinie ist der Codepfad — es gibt kein Dokument zum Einrahmen.',
    labels: { request: 'api-anfrage', gate: 'grant-gate', verdict: 'urteil' },
  },
  'iso-27002': {
    caption: 'Rotation ist eine Plattformoperation, kein Projekt. Der Chiffretext bewegt sich nie — die Schlüsselversionen wandern.',
    labels: { vault: 'key vault', table: 'sensible tabelle', active: 'aktiv', retired: 'zurückgezogen' },
  },
  'iso-27017': {
    caption: 'Drei mögliche Formen derselben Tatsache: Alles lebt innerhalb einer Grenze, die du gewählt hast. Nichts verlässt sie, weil es keinen anderen Ort gibt.',
    labels: { cloud: 'dein cloud-konto', vps: 'dein vps', room: 'dein serverraum' },
  },
  'soc-2': {
    caption: 'Wähl ein beliebiges Fenster. Die Nachweisdichte ist dieselbe, weil das Erzeugen von Nachweisen das ist, was das System beim Arbeiten tut.',
    labels: { frame: 'audit-stream — write-once', window: 'auditor-stichprobe — jedes fenster' },
  },
  'nist-csf': {
    caption: 'Die fünf Funktionen sind keine fünf Projekte. Sie sind fünf Lesarten derselben Konstruktion.',
    labels: {},
  },
  'cisa-ztmm': {
    caption: 'Selbst auf demselben Host trägt der Aufruf kryptographische Identität, oder er wird nicht ausgeführt. Die Netzposition kauft nichts.',
    labels: { caller: 'dienst — aufrufer', envelope: 'signierter identitätsumschlag', verifier: 'verifizieren, dann ausführen', callee: 'dienst — aufgerufener' },
  },
  nis2: {
    caption: 'Die Fakten für den Bericht existieren vor dem Vorfall. Die Uhr startet auf bereits versiegelten Aufzeichnungen — niemand rekonstruiert unter Druck.',
    labels: { detection: 'erkennung', warning: 'frühwarnung', notification: 'meldung', facts: 'fakten bereits im stream' },
  },
  owasp: {
    caption: 'Die Eingabe kommt als Datum an und bleibt Datum. Es gibt keinen Pfad, auf dem sie ausführbar wird — nicht weil der Entwickler vorsichtig war, weil der Pfad nicht existiert.',
    labels: { input: 'nicht vertrauenswürdige eingabe', query: 'die abfrage — parametrisiert', inert: 'inerte zeichenkette' },
  },
  cra: {
    caption: 'Der gehärtete Zustand ist kein Ziel, das du erreichst — er ist der Zustand, in dem das Produkt geboren wird.',
    labels: { frame: 'frische installation — auslieferungszustand' },
  },
};

const fr: Record<SecuritySectionKey, SecurityVisualCopy> = {
  'iso-27001': {
    caption: 'Chaque appel passe la barrière. La politique est le chemin du code — il n’y a aucun document à encadrer.',
    labels: { request: 'requête api', gate: 'barrière des grants', verdict: 'verdict' },
  },
  'iso-27002': {
    caption: 'La rotation est une opération de la plateforme, pas un projet. Le ciphertext ne bouge jamais — ce sont les versions des clés qui marchent.',
    labels: { vault: 'key vault', table: 'table sensible', active: 'active', retired: 'retirée' },
  },
  'iso-27017': {
    caption: 'Trois formes possibles du même fait : tout vit dans une frontière que tu as choisie. Rien ne sort parce qu’il n’y a nulle part ailleurs où être.',
    labels: { cloud: 'ton compte cloud', vps: 'ton vps', room: 'ta salle serveur' },
  },
  'soc-2': {
    caption: 'Choisis n’importe quelle fenêtre. La densité de preuves est la même, parce que les produire est ce que le système fait en travaillant.',
    labels: { frame: 'piste d’audit — write-once', window: 'échantillon de l’auditeur — toute fenêtre' },
  },
  'nist-csf': {
    caption: 'Les cinq fonctions ne sont pas cinq projets. Ce sont cinq lectures de la même construction.',
    labels: {},
  },
  'cisa-ztmm': {
    caption: 'Même sur le même hôte, l’appel porte une identité cryptographique ou il ne s’exécute pas. La position réseau n’achète rien.',
    labels: { caller: 'service — appelant', envelope: 'enveloppe d’identité signée', verifier: 'vérifier, puis exécuter', callee: 'service — appelé' },
  },
  nis2: {
    caption: 'Les faits pour le rapport existent avant l’incident. L’horloge démarre sur des enregistrements déjà scellés — personne ne reconstruit rien sous pression.',
    labels: { detection: 'détection', warning: 'alerte précoce', notification: 'notification', facts: 'faits déjà dans la piste' },
  },
  owasp: {
    caption: 'L’entrée arrive comme donnée et reste donnée. Il n’existe pas de chemin où elle devient exécutable — pas parce que le développeur a été prudent, parce que le chemin n’existe pas.',
    labels: { input: 'entrée non fiable', query: 'la requête — paramétrée', inert: 'valeur chaîne inerte' },
  },
  cra: {
    caption: 'L’état durci n’est pas une destination que tu atteins — c’est l’état dans lequel le produit naît.',
    labels: { frame: 'installation fraîche — état par défaut' },
  },
};

const es: Record<SecuritySectionKey, SecurityVisualCopy> = {
  'iso-27001': {
    caption: 'Cada llamada pasa la puerta. La política es el camino del código — no hay ningún documento que enmarcar.',
    labels: { request: 'petición api', gate: 'puerta de grants', verdict: 'veredicto' },
  },
  'iso-27002': {
    caption: 'La rotación es una operación de la plataforma, no un proyecto. El ciphertext nunca se mueve — son las versiones de las claves las que caminan.',
    labels: { vault: 'key vault', table: 'tabla sensible', active: 'activa', retired: 'retirada' },
  },
  'iso-27017': {
    caption: 'Tres formas posibles del mismo hecho: todo vive dentro de una frontera que elegiste tú. Nada sale porque no hay ningún otro lugar donde estar.',
    labels: { cloud: 'tu cuenta cloud', vps: 'tu vps', room: 'tu sala de servidores' },
  },
  'soc-2': {
    caption: 'Elige cualquier ventana. La densidad de evidencia es la misma, porque producirla es lo que el sistema hace mientras trabaja.',
    labels: { frame: 'estela de auditoría — write-once', window: 'muestra del auditor — cualquier ventana' },
  },
  'nist-csf': {
    caption: 'Las cinco funciones no son cinco proyectos. Son cinco lecturas de la misma construcción.',
    labels: {},
  },
  'cisa-ztmm': {
    caption: 'Incluso en el mismo host, la llamada lleva identidad criptográfica o no se ejecuta. La posición de red no compra nada.',
    labels: { caller: 'servicio — llamante', envelope: 'envoltorio de identidad firmado', verifier: 'verificar, luego ejecutar', callee: 'servicio — llamado' },
  },
  nis2: {
    caption: 'Los hechos para el informe existen antes del incidente. El reloj arranca sobre registros ya sellados — nadie reconstruye nada bajo presión.',
    labels: { detection: 'detección', warning: 'alerta temprana', notification: 'notificación', facts: 'hechos ya en la estela' },
  },
  owasp: {
    caption: 'La entrada llega como dato y queda como dato. No existe un camino en que se vuelva ejecutable — no porque el desarrollador fue cuidadoso, porque el camino no existe.',
    labels: { input: 'entrada no confiable', query: 'la consulta — parametrizada', inert: 'valor de cadena inerte' },
  },
  cra: {
    caption: 'El estado endurecido no es un destino que alcanzas — es el estado en que el producto nace.',
    labels: { frame: 'instalación fresca — estado por defecto' },
  },
};

const pt: Record<SecuritySectionKey, SecurityVisualCopy> = {
  'iso-27001': {
    caption: 'Cada chamada passa o portão. A política é o caminho do código — não há nenhum documento para emoldurar.',
    labels: { request: 'pedido api', gate: 'portão de grants', verdict: 'veredicto' },
  },
  'iso-27002': {
    caption: 'A rotação é uma operação da plataforma, não um projeto. O ciphertext nunca se move — são as versões das chaves que caminham.',
    labels: { vault: 'key vault', table: 'tabela sensível', active: 'ativa', retired: 'retirada' },
  },
  'iso-27017': {
    caption: 'Três formas possíveis do mesmo facto: tudo vive dentro de uma fronteira que escolheste tu. Nada sai porque não há nenhum outro lugar onde estar.',
    labels: { cloud: 'a tua conta cloud', vps: 'o teu vps', room: 'a tua sala de servidores' },
  },
  'soc-2': {
    caption: 'Escolhe qualquer janela. A densidade de evidência é a mesma, porque produzi-la é o que o sistema faz enquanto trabalha.',
    labels: { frame: 'rasto de auditoria — write-once', window: 'amostra do auditor — qualquer janela' },
  },
  'nist-csf': {
    caption: 'As cinco funções não são cinco projetos. São cinco leituras da mesma construção.',
    labels: {},
  },
  'cisa-ztmm': {
    caption: 'Mesmo no mesmo host, a chamada carrega identidade criptográfica ou não se executa. A posição de rede não compra nada.',
    labels: { caller: 'serviço — chamador', envelope: 'envelope de identidade assinado', verifier: 'verificar, depois executar', callee: 'serviço — chamado' },
  },
  nis2: {
    caption: 'Os factos para o relatório existem antes do incidente. O relógio arranca sobre registos já selados — ninguém reconstrói nada sob pressão.',
    labels: { detection: 'deteção', warning: 'alerta precoce', notification: 'notificação', facts: 'factos já no rasto' },
  },
  owasp: {
    caption: 'A entrada chega como dado e fica como dado. Não existe um caminho em que se torne executável — não porque o programador foi cuidadoso, porque o caminho não existe.',
    labels: { input: 'entrada não confiável', query: 'a consulta — parametrizada', inert: 'valor de cadeia inerte' },
  },
  cra: {
    caption: 'O estado endurecido não é um destino que alcanças — é o estado em que o produto nasce.',
    labels: { frame: 'instalação fresca — estado por defeito' },
  },
};

const COPY: Record<LangCode, Record<SecuritySectionKey, SecurityVisualCopy>> = { en, it, de, fr, es, pt };

export function getSecurityVisualCopy(lang: LangCode, section: SecuritySectionKey): SecurityVisualCopy {
  const table = COPY[lang] ?? COPY.en;
  return table[section] ?? COPY.en[section];
}
