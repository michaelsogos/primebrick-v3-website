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
    brickRole: ['Who you are, what you may do', 'Tables, forms, filters — generated', 'Agents that ask before they act', 'Every action leaves evidence', 'Your data, your PostgreSQL', 'Files behind the perimeter', 'Keys, encryption, erasure'],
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
    brickRole: ['Chi sei, cosa puoi fare', 'Tabelle, form, filtri — generati', 'Agenti che chiedono prima di agire', 'Ogni azione lascia evidenza', 'I tuoi dati, il tuo PostgreSQL', 'File dietro il perimetro', 'Chiavi, cifratura, cancellazione'],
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
    brickRole: ['Wer Sie sind, was Sie dürfen', 'Tabellen, Formulare, Filter — generiert', 'Agenten, die vor dem Handeln fragen', 'Jede Aktion hinterlässt Belege', 'Ihre Daten, Ihr PostgreSQL', 'Dateien hinter dem Perimeter', 'Schlüssel, Verschlüsselung, Löschung'],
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
    brickRole: ['Quién eres, qué puedes hacer', 'Tablas, formularios, filtros — generados', 'Agentes que preguntan antes de actuar', 'Cada acción deja evidencia', 'Tus datos, tu PostgreSQL', 'Archivos tras el perímetro', 'Claves, cifrado, borrado'],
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
    brickRole: ['Quem é, o que pode fazer', 'Tabelas, formulários, filtros — gerados', 'Agentes que perguntam antes de agir', 'Cada ação deixa evidência', 'Os seus dados, o seu PostgreSQL', 'Ficheiros atrás do perímetro', 'Chaves, cifragem, apagamento'],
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
    brickRole: ['Qui vous êtes, ce que vous pouvez faire', 'Tableaux, formulaires, filtres — générés', 'Des agents qui demandent avant d’agir', 'Chaque action laisse une preuve', 'Vos données, votre PostgreSQL', 'Fichiers derrière le périmètre', 'Clés, chiffrement, effacement'],
  },
};
