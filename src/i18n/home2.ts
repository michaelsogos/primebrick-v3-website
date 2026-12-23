// Copy for the hex-squad home (user mandate 2026-12-23: total home redo,
// bricks as hexagonal squad members, parallax acts). Kept in its own module
// so the classic home copy in translations.ts stays byte-stable for the
// backup page. Every locale is complete — no English fallback.
import type { LangCode } from './translations';

export interface Home2Copy {
  classicLabel: string;
  squadKicker: string;
  squadTitle: string;
  squadText: string;
  scrollHint: string;
  playgroundKicker: string;
  playgroundTitle: string;
  playgroundText: string;
  entityLabel: string;
  fieldsLabel: string;
  generatedLabel: string;
  doorsTitle: string;
  doorDev: string;
  doorCto: string;
  doorCompliance: string;
  evidenceTitle: string;
  evidenceText: string;
  brickRole: string[];
  bedivereTitle: string;
  bedivereText: string;
  blaiseTitle: string;
  blaiseText: string;
}

export const home2: Record<LangCode, Home2Copy> = {
  en: {
    classicLabel: 'Classic home',
    squadKicker: 'Meet the squad',
    squadTitle: 'One platform. A squad of bricks.',
    squadText: 'Hexagons are how nature builds strong, composable structures. PrimeBrick is built the same way: sovereign bricks, each with one honest job, locked together into a backoffice that resists change instead of breaking under it. Scroll — the squad separates, and each brick introduces itself.',
    scrollHint: 'Scroll to meet them',
    playgroundKicker: 'Try it here',
    playgroundTitle: 'Declare it. It is already a backoffice.',
    playgroundText: 'Name an entity, list its fields. This is the PrimeBrick contract in miniature: one declaration, and table, form and API already agree.',
    entityLabel: 'Entity',
    fieldsLabel: 'Fields (comma separated)',
    generatedLabel: 'Generated from your declaration',
    doorsTitle: 'Three doors. Pick yours.',
    doorDev: 'I build software',
    doorCto: 'I decide architecture',
    doorCompliance: 'I answer to auditors',
    evidenceTitle: 'Evidence, not adjectives.',
    evidenceText: 'Compliance scanned from source on every build. Accessibility measured on rendered routes, VPAT generated from scan data. Versioned, dated, public — including the violations.',
    brickRole: ['Server gate — the shell','Routing — every request governed','Data storage — your PostgreSQL','Neural network — governed AI','Event log — every action evidence','Broadcast — realtime collaboration','Webhook relay — integrations','Secure vault — keys and encryption', 'Constable — watches, verifies, reports','Scribe — documents from templates'],
    bedivereTitle: 'The constable of the court.',
    bedivereText: 'Bedivere watches inside the walls: states, anomalies, evidence — GDPR and VPAT exposed, never self-reported. He verifies and reports; he does not judge.',
    blaiseTitle: 'The scribe of the court.',
    blaiseText: 'Blaise turns data and events into official documents — CSV, XLSX, DOCX, PPTX, PDF, MJML, OpenDocument — from templates, delivered through Chancellor and kept by Avalon.',
  },
  it: {
    classicLabel: 'Home classica',
    squadKicker: 'Ti presentiamo la squadra',
    squadTitle: 'Una piattaforma. Una squadra di brick.',
    squadText: 'L’esagono è come la natura costruisce strutture forti e componibili. PrimeBrick è fatto così: brick sovrani, ognuno con un compito onesto, incastrati in un backoffice che resiste al cambiamento invece di rompersi. Scorri — la squadra si separa e ogni brick si presenta.',
    scrollHint: 'Scorri per conoscerli',
    playgroundKicker: 'Provalo qui',
    playgroundTitle: 'Dichiaralo. È già un backoffice.',
    playgroundText: 'Dai un nome a un’entità, elenca i campi. È il contratto PrimeBrick in miniatura: una dichiarazione, e tabella, form e API sono già d’accordo.',
    entityLabel: 'Entità',
    fieldsLabel: 'Campi (separati da virgola)',
    generatedLabel: 'Generato dalla tua dichiarazione',
    doorsTitle: 'Tre porte. Scegli la tua.',
    doorDev: 'Costruisco software',
    doorCto: 'Decido l’architettura',
    doorCompliance: 'Rispondo agli auditor',
    evidenceTitle: 'Evidenze, non aggettivi.',
    evidenceText: 'Compliance scansionata dal sorgente a ogni build. Accessibilità misurata sulle route renderizzate, VPAT generato dai dati di scan. Versionato, datato, pubblico — violazioni incluse.',
    brickRole: ['Server gate — la shell','Routing — ogni richiesta governata','Data storage — il tuo PostgreSQL','Rete neurale — AI governata','Event log — ogni azione è evidenza','Broadcast — collaborazione realtime','Webhook relay — integrazioni','Secure vault — chiavi e cifratura', 'Constable — sorveglia, verifica, riferisce','Scriba — documenti da template'],
    bedivereTitle: 'Il constable della corte.',
    bedivereText: 'Bedivere sorveglia dentro le mura: stati, anomalie, evidenze — GDPR e VPAT esposti, mai autodichiarati. Verifica e riferisce; non giudica.',
    blaiseTitle: 'Lo scriba della corte.',
    blaiseText: 'Blaise trasforma dati ed eventi in documenti ufficiali — CSV, XLSX, DOCX, PPTX, PDF, MJML, OpenDocument — da template, consegnati tramite Chancellor e custoditi da Avalon.',
  },
  de: {
    classicLabel: 'Klassische Startseite',
    squadKicker: 'Das Team',
    squadTitle: 'Eine Plattform. Ein Team aus Bricks.',
    squadText: 'Sechsecke sind die Bauweise der Natur für starke, komponierbare Strukturen. PrimeBrick folgt demselben Prinzip: souveräne Bricks, jeder mit einer ehrlichen Aufgabe, verriegelt zu einem Backoffice, das Veränderung standhält. Scrollen — das Team trennt sich, und jeder Brick stellt sich vor.',
    scrollHint: 'Scrollen zum Kennenlernen',
    playgroundKicker: 'Hier ausprobieren',
    playgroundTitle: 'Deklarieren. Es ist schon ein Backoffice.',
    playgroundText: 'Entität benennen, Felder auflisten. Der PrimeBrick-Vertrag in Miniatur: eine Deklaration, und Tabelle, Formular und API stimmen bereits überein.',
    entityLabel: 'Entität',
    fieldsLabel: 'Felder (kommagetrennt)',
    generatedLabel: 'Aus Ihrer Deklaration generiert',
    doorsTitle: 'Drei Türen. Wählen Sie Ihre.',
    doorDev: 'Ich baue Software',
    doorCto: 'Ich entscheide Architektur',
    doorCompliance: 'Ich antworte Auditoren',
    evidenceTitle: 'Belege, keine Adjektive.',
    evidenceText: 'Compliance bei jedem Build aus dem Quellcode gescannt. Barrierefreiheit auf gerenderten Routen gemessen, VPAT aus Scan-Daten generiert. Versioniert, datiert, öffentlich — inklusive Verstößen.',
    brickRole: ['Server Gate — die Shell','Routing — jede Anfrage regiert','Datenspeicher — Ihr PostgreSQL','Neuronales Netz — regierte KI','Event Log — jede Aktion ein Beleg','Broadcast — Echtzeit-Kollaboration','Webhook Relay — Integrationen','Secure Vault — Schlüssel und Verschlüsselung', 'Constable — wacht, prüft, berichtet','Schreiber — Dokumente aus Vorlagen'],
    bedivereTitle: 'Der Constable des Hofes.',
    bedivereText: 'Bedivere wacht innerhalb der Mauern: Zustände, Anomalien, Belege — GDPR und VPAT offengelegt, nie selbst berichtet. Er prüft und berichtet; er urteilt nicht.',
    blaiseTitle: 'Der Schreiber des Hofes.',
    blaiseText: 'Blaise macht aus Daten und Ereignissen offizielle Dokumente — CSV, XLSX, DOCX, PPTX, PDF, MJML, OpenDocument — aus Vorlagen, über Chancellor geliefert und von Avalon verwahrt.',
  },
  es: {
    classicLabel: 'Inicio clásico',
    squadKicker: 'Te presentamos el equipo',
    squadTitle: 'Una plataforma. Un equipo de bricks.',
    squadText: 'El hexágono es como la naturaleza construye estructuras fuertes y componibles. PrimeBrick sigue el mismo principio: bricks soberanos, cada uno con una tarea honesta, encajados en un backoffice que resiste el cambio. Desplázate: el equipo se separa y cada brick se presenta.',
    scrollHint: 'Desplázate para conocerlos',
    playgroundKicker: 'Pruébalo aquí',
    playgroundTitle: 'Decláralo. Ya es un backoffice.',
    playgroundText: 'Nombra una entidad, enumera sus campos. El contrato PrimeBrick en miniatura: una declaración, y tabla, formulario y API ya coinciden.',
    entityLabel: 'Entidad',
    fieldsLabel: 'Campos (separados por comas)',
    generatedLabel: 'Generado desde tu declaración',
    doorsTitle: 'Tres puertas. Elige la tuya.',
    doorDev: 'Construyo software',
    doorCto: 'Decido la arquitectura',
    doorCompliance: 'Respondo a auditores',
    evidenceTitle: 'Evidencia, no adjetivos.',
    evidenceText: 'Cumplimiento escaneado desde el código en cada build. Accesibilidad medida en rutas renderizadas, VPAT generado desde los datos. Versionado, fechado, público — violaciones incluidas.',
    brickRole: ['Server gate — la shell','Routing — cada petición gobernada','Almacenamiento — tu PostgreSQL','Red neuronal — IA gobernada','Event log — cada acción es evidencia','Broadcast — colaboración en tiempo real','Webhook relay — integraciones','Secure vault — claves y cifrado', 'Constable — vigila, verifica, informa','Escriba — documentos desde plantillas'],
    bedivereTitle: 'El constable de la corte.',
    bedivereText: 'Bedivere vigila dentro de los muros: estados, anomalías, evidencias — GDPR y VPAT expuestos, nunca autodeclarados. Verifica e informa; no juzga.',
    blaiseTitle: 'El escriba de la corte.',
    blaiseText: 'Blaise convierte datos y eventos en documentos oficiales — CSV, XLSX, DOCX, PPTX, PDF, MJML, OpenDocument — desde plantillas, entregados vía Chancellor y custodiados por Avalon.',
  },
  pt: {
    classicLabel: 'Página clássica',
    squadKicker: 'Conheça a equipa',
    squadTitle: 'Uma plataforma. Uma equipa de bricks.',
    squadText: 'O hexágono é como a natureza constrói estruturas fortes e componíveis. O PrimeBrick segue o mesmo princípio: bricks soberanos, cada um com uma tarefa honesta, encaixados num backoffice que resiste à mudança. Desloque-se: a equipa separa-se e cada brick apresenta-se.',
    scrollHint: 'Desloque-se para os conhecer',
    playgroundKicker: 'Experimente aqui',
    playgroundTitle: 'Declare-o. Já é um backoffice.',
    playgroundText: 'Nomeie uma entidade, liste os campos. O contrato PrimeBrick em miniatura: uma declaração, e tabela, formulário e API já concordam.',
    entityLabel: 'Entidade',
    fieldsLabel: 'Campos (separados por vírgulas)',
    generatedLabel: 'Gerado da sua declaração',
    doorsTitle: 'Três portas. Escolha a sua.',
    doorDev: 'Construo software',
    doorCto: 'Decido a arquitetura',
    doorCompliance: 'Respondo a auditores',
    evidenceTitle: 'Evidências, não adjetivos.',
    evidenceText: 'Conformidade digitalizada do código em cada build. Acessibilidade medida em rotas renderizadas, VPAT gerado dos dados. Versionado, datado, público — violações incluídas.',
    brickRole: ['Server gate — a shell','Routing — cada pedido governado','Armazenamento — o seu PostgreSQL','Rede neural — IA governada','Event log — cada ação é evidência','Broadcast — colaboração em tempo real','Webhook relay — integrações','Secure vault — chaves e cifragem', 'Constable — vigia, verifica, relata','Escriba — documentos a partir de modelos'],
    bedivereTitle: 'O constable da corte.',
    bedivereText: 'Bedivere vigia dentro das muralhas: estados, anomalias, evidências — GDPR e VPAT expostos, nunca autodeclarados. Verifica e relata; não julga.',
    blaiseTitle: 'O escriba da corte.',
    blaiseText: 'Blaise transforma dados e eventos em documentos oficiais — CSV, XLSX, DOCX, PPTX, PDF, MJML, OpenDocument — a partir de modelos, entregues via Chancellor e guardados por Avalon.',
  },
  fr: {
    classicLabel: 'Accueil classique',
    squadKicker: 'Voici l’équipe',
    squadTitle: 'Une plateforme. Une équipe de bricks.',
    squadText: 'L’hexagone est la façon dont la nature construit des structures fortes et composables. PrimeBrick suit le même principe : des bricks souverains, chacun avec une tâche honnête, emboîtés dans un backoffice qui résiste au changement. Faites défiler : l’équipe se sépare et chaque brick se présente.',
    scrollHint: 'Faites défiler pour les rencontrer',
    playgroundKicker: 'Essayez ici',
    playgroundTitle: 'Déclarez-le. C’est déjà un backoffice.',
    playgroundText: 'Nommez une entité, listez ses champs. Le contrat PrimeBrick en miniature : une déclaration, et tableau, formulaire et API sont déjà d’accord.',
    entityLabel: 'Entité',
    fieldsLabel: 'Champs (séparés par des virgules)',
    generatedLabel: 'Généré depuis votre déclaration',
    doorsTitle: 'Trois portes. Choisissez la vôtre.',
    doorDev: 'Je construis du logiciel',
    doorCto: 'Je décide l’architecture',
    doorCompliance: 'Je réponds aux auditeurs',
    evidenceTitle: 'Des preuves, pas des adjectifs.',
    evidenceText: 'Conformité scannée depuis le code à chaque build. Accessibilité mesurée sur les routes rendues, VPAT généré depuis les données. Versionné, daté, public — violations incluses.',
    brickRole: ['Server gate — la shell','Routing — chaque requête gouvernée','Stockage — votre PostgreSQL','Réseau neuronal — IA gouvernée','Event log — chaque action est une preuve','Broadcast — collaboration temps réel','Webhook relay — intégrations','Secure vault — clés et chiffrement', 'Constable — surveille, vérifie, rapporte','Scribe — documents depuis des modèles'],
    bedivereTitle: 'Le constable de la cour.',
    bedivereText: 'Bedivere surveille à l\'intérieur des murs : états, anomalies, preuves — GDPR et VPAT exposés, jamais autodéclarés. Il vérifie et rapporte ; il ne juge pas.',
    blaiseTitle: 'Le scribe de la cour.',
    blaiseText: 'Blaise transforme données et événements en documents officiels — CSV, XLSX, DOCX, PPTX, PDF, MJML, OpenDocument — depuis des modèles, livrés via Chancellor et conservés par Avalon.',
  },
};
