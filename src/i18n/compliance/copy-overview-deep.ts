/**
 * Overview deep copy — the family stamp of `/[lang]/compliance/` (P29).
 * User verbatim 2026-12-20: "non presentarmi una pagina così vuota dopo che
 * hai visto come abbiamo fatto le altre" — the catalog entrance rises to the
 * sector stamp. The four pillars are verified TRUE platform machinery, each
 * proven in its sector round: custody (infrastructure boundary), memory
 * (write-once audit stream), ciphertext (field-level encryption), the gate
 * (per-action grants). The scopeNote is the family honest note: no page in
 * this catalog is a certificate — certifications belong to organizations.
 */
import type { LangCode } from '../translations';

export interface OverviewDeepCopy {
  heroTagline: string;
  familyTitle: string;
  familyIntro: string;
  whatLabel: string;
  howLabel: string;
  pillars: { ref: string; title: string; demand: string; answer: string }[];
  scopeNote: string;
  visual: {
    boundaryLabel: string;
    streamLabel: string;
    envelopeLabel: string;
    gateLabel: string;
    vendorCloud: string;
    allowLabel: string;
    denyLabel: string;
    verdict: string;
  };
  closing: { line1: string; line2: string; support: string };
}

const en: OverviewDeepCopy = {
  heroTagline: 'Twenty-nine frameworks. One construction. Zero adjectives.',
  familyTitle: 'One construction, twenty-nine verifications',
  familyIntro:
    'No one can sell you GDPR, ISO 27001 or HIPAA in a box — what a platform can do is carry the machinery those frameworks demand, and show it running. These four pillars answer every sector in this catalog; the sector pages prove them article by article.',
  whatLabel: 'What every framework demands',
  howLabel: 'What one construction carries',
  pillars: [
    {
      ref: 'P1',
      title: 'Custody never leaves',
      demand:
        'Every framework asks first where the data lives — GDPR in its transfer chapters, HIPAA in its safeguards, DORA in its resilience duties.',
      answer:
        'Everything the deployment owns stays inside one boundary: application, database, backups, keys. Nothing ever crosses into a vendor cloud — self-hosting is the default install, not an enterprise tier.',
    },
    {
      ref: 'P2',
      title: 'Memory that cannot be rewritten',
      demand: 'Every framework asks who did what — access logs, audit trails, accountability records.',
      answer:
        'Every action lands in a write-once stream as a byproduct of operating the platform — actor, action, entity, timestamp, sealed in order. The trail exists before anyone asks for it, and nobody can edit it after.',
    },
    {
      ref: 'P3',
      title: 'The backup is ciphertext',
      demand:
        'Every framework asks what happens when the backup is stolen — encryption at rest is the control they all share.',
      answer:
        'Fields are encrypted one by one, with keys custodied inside the boundary. The same record reads as plaintext through the application and as unreadable ciphertext in the database and in every backup copy.',
    },
    {
      ref: 'P4',
      title: 'Every action passes the gate',
      demand: 'Every framework asks who can do what — least privilege, authorization, access reviews.',
      answer:
        'The gate checks the grant for that actor, that action, that entity — humans and the AI assistant alike. No grant, no execution: the denial is a first-class outcome, recorded in the same stream.',
    },
  ],
  scopeNote:
    'None of these pages is a certificate, and none claims one: certifications are issued to organizations by auditors — never carried by software. What lives here is the machinery those audits examine, built and running. Where a framework demands something the platform does not do yet, the sector page says so in writing, inside the page itself.',
  visual: {
    boundaryLabel: 'the boundary',
    streamLabel: 'the stream',
    envelopeLabel: 'the envelope',
    gateLabel: 'the gate',
    vendorCloud: 'vendor cloud',
    allowLabel: 'allowed',
    denyLabel: 'denied',
    verdict: 'One construction — four answers every framework shares.',
  },
  closing: {
    line1: 'Certifications are not sold.',
    line2: 'Mechanisms are built.',
    support:
      'Every page in this catalog answers article by article with machinery you can verify — and where the machinery is missing, the page itself says so in writing. Enter the sector that concerns you and read the evidence, not the promise.',
  },
};

const it: OverviewDeepCopy = {
  heroTagline: 'Ventinove framework. Una costruzione sola. Zero aggettivi.',
  familyTitle: 'Una costruzione sola, ventinove verifiche',
  familyIntro:
    'Nessuno può venderti GDPR, ISO 27001 o HIPAA inscatolati — ciò che una piattaforma può fare è portare il machinery che quei framework chiedono, e mostrarlo in funzione. Questi quattro pilastri rispondono a ogni settore di questo catalogo; le pagine di settore li provano articolo per articolo.',
  whatLabel: 'Cosa chiede ogni framework',
  howLabel: 'Cosa porta una costruzione sola',
  pillars: [
    {
      ref: 'P1',
      title: 'La custodia non esce mai',
      demand:
        'Ogni framework chiede prima di tutto dove vivono i dati — il GDPR nei capitoli sui trasferimenti, HIPAA nelle sue salvaguardie, DORA nei suoi doveri di resilienza.',
      answer:
        'Tutto ciò che il deployment possiede resta dentro un unico confine: applicazione, database, backup, chiavi. Niente attraversa mai verso un cloud del fornitore — il self-hosting è l’installazione di default, non un tier enterprise.',
    },
    {
      ref: 'P2',
      title: 'Memoria che non si riscrive',
      demand: 'Ogni framework chiede chi ha fatto cosa — log di accesso, tracce di audit, registri di accountability.',
      answer:
        'Ogni azione atterra in uno stream write-once come sottoprodotto del funzionamento — attore, azione, entità, timestamp, sigillate in ordine. La traccia esiste prima che qualcuno la chieda, e nessuno può modificarla dopo.',
    },
    {
      ref: 'P3',
      title: 'Il backup è ciphertext',
      demand:
        'Ogni framework chiede cosa succede quando il backup viene rubato — la cifratura a riposo è il controllo che tutti condividono.',
      answer:
        'I campi sono cifrati uno per uno, con chiavi custodite dentro il confine. Lo stesso record si legge in chiaro attraverso l’applicazione e come ciphertext illeggibile nel database e in ogni copia di backup.',
    },
    {
      ref: 'P4',
      title: 'Ogni azione passa dal cancello',
      demand: 'Ogni framework chiede chi può fare cosa — privilegio minimo, autorizzazioni, revisioni degli accessi.',
      answer:
        'Il cancello controlla il grant per quell’attore, quell’azione, quella entità — umani e assistente AI allo stesso modo. Nessun grant, nessuna esecuzione: il rifiuto è un risultato di prima classe, registrato nello stesso stream.',
    },
  ],
  scopeNote:
    'Nessuna di queste pagine è un certificato, e nessuna ne dichiara uno: le certificazioni vengono emesse alle organizzazioni dagli auditor — mai portate dal software. Ciò che vive qui è il machinery che quegli audit esaminano, costruito e in funzione. Dove un framework chiede qualcosa che la piattaforma non fa ancora, la pagina di settore lo dice per iscritto, dentro la pagina stessa.',
  visual: {
    boundaryLabel: 'il confine',
    streamLabel: 'lo stream',
    envelopeLabel: 'la busta',
    gateLabel: 'il cancello',
    vendorCloud: 'cloud del fornitore',
    allowLabel: 'consentita',
    denyLabel: 'negata',
    verdict: 'Una costruzione sola — quattro risposte che ogni framework condivide.',
  },
  closing: {
    line1: 'Le certificazioni non si vendono.',
    line2: 'I meccanismi si costruiscono.',
    support:
      'Ogni pagina di questo catalogo risponde articolo per articolo con machinery che puoi verificare — e dove il machinery manca, la pagina stessa lo dice per iscritto. Entra nel settore che ti riguarda e leggi l’evidenza, non la promessa.',
  },
};

const de: OverviewDeepCopy = {
  heroTagline: 'Neunundzwanzig Frameworks. Eine Konstruktion. Null Adjektive.',
  familyTitle: 'Eine Konstruktion, neunundzwanzig Prüfungen',
  familyIntro:
    'Niemand kann Ihnen GDPR, ISO 27001 oder HIPAA in der Schachtel verkaufen — was eine Plattform tun kann, ist die Maschinerie zu tragen, die diese Frameworks verlangen, und sie laufend zu zeigen. Diese vier Säulen beantworten jeden Sektor dieses Katalogs; die Sektorseiten beweisen sie Artikel für Artikel.',
  whatLabel: 'Was jedes Framework verlangt',
  howLabel: 'Was eine Konstruktion trägt',
  pillars: [
    {
      ref: 'P1',
      title: 'Die Verwahrung geht nie hinaus',
      demand:
        'Jedes Framework fragt zuerst, wo die Daten leben — GDPR in seinen Transferkapiteln, HIPAA in seinen Safeguards, DORA in seinen Resilienzpflichten.',
      answer:
        'Alles, was das Deployment besitzt, bleibt innerhalb einer Grenze: Anwendung, Datenbank, Backups, Schlüssel. Nichts wechselt je in eine Anbieter-Cloud — Self-Hosting ist die Standardinstallation, nicht ein Enterprise-Tier.',
    },
    {
      ref: 'P2',
      title: 'Gedächtnis, das sich nicht umschreiben lässt',
      demand: 'Jedes Framework fragt, wer was getan hat — Zugriffslogs, Audit-Trails, Rechenschaftsaufzeichnungen.',
      answer:
        'Jede Aktion landet als Nebenprodukt des Betriebs in einem Write-once-Stream — Akteur, Aktion, Entität, Zeitstempel, der Reihe nach versiegelt. Die Spur existiert, bevor jemand sie anfragt, und niemand kann sie danach bearbeiten.',
    },
    {
      ref: 'P3',
      title: 'Das Backup ist Ciphertext',
      demand:
        'Jedes Framework fragt, was passiert, wenn das Backup gestohlen wird — Verschlüsselung im Ruhezustand ist die Kontrolle, die alle teilen.',
      answer:
        'Felder werden einzeln verschlüsselt, mit Schlüsseln innerhalb der Grenze verwahrt. Derselbe Datensatz liest sich durch die Anwendung als Klartext und in der Datenbank und in jeder Backup-Kopie als unlesbarer Ciphertext.',
    },
    {
      ref: 'P4',
      title: 'Jede Aktion geht durch das Tor',
      demand: 'Jedes Framework fragt, wer was tun darf — Least Privilege, Autorisierung, Zugriffsüberprüfungen.',
      answer:
        'Das Tor prüft das Grant für diesen Akteur, diese Aktion, diese Entität — Menschen und der KI-Assistent gleichermaßen. Kein Grant, keine Ausführung: die Verweigerung ist ein erstklassiges Ergebnis, im selben Stream aufgezeichnet.',
    },
  ],
  scopeNote:
    'Keine dieser Seiten ist ein Zertifikat, und keine behauptet eines: Zertifizierungen werden Organisationen von Auditoren ausgestellt — nie von Software getragen. Was hier lebt, ist die Maschinerie, die diese Audits untersuchen, gebaut und laufend. Wo ein Framework etwas verlangt, das die Plattform noch nicht tut, sagt es die Sektorseite schriftlich, auf der Seite selbst.',
  visual: {
    boundaryLabel: 'die Grenze',
    streamLabel: 'der Stream',
    envelopeLabel: 'der Umschlag',
    gateLabel: 'das Tor',
    vendorCloud: 'Anbieter-Cloud',
    allowLabel: 'erlaubt',
    denyLabel: 'verweigert',
    verdict: 'Eine Konstruktion — vier Antworten, die jedes Framework teilt.',
  },
  closing: {
    line1: 'Zertifizierungen werden nicht verkauft.',
    line2: 'Mechanismen werden gebaut.',
    support:
      'Jede Seite dieses Katalogs antwortet Artikel für Artikel mit Maschinerie, die Sie überprüfen können — und wo die Maschinerie fehlt, sagt es die Seite selbst schriftlich. Treten Sie in den Sektor ein, der Sie betrifft, und lesen Sie die Evidenz, nicht das Versprechen.',
  },
};

const fr: OverviewDeepCopy = {
  heroTagline: 'Vingt-neuf cadres. Une seule construction. Zéro adjectif.',
  familyTitle: 'Une seule construction, vingt-neuf vérifications',
  familyIntro:
    'Personne ne peut vous vendre GDPR, ISO 27001 ou HIPAA en boîte — ce qu’une plateforme peut faire, c’est porter la machinerie que ces cadres exigent, et la montrer en fonctionnement. Ces quatre piliers répondent à chaque secteur de ce catalogue ; les pages de secteur les prouvent article par article.',
  whatLabel: 'Ce que chaque cadre exige',
  howLabel: 'Ce qu’une seule construction porte',
  pillars: [
    {
      ref: 'P1',
      title: 'La garde ne sort jamais',
      demand:
        'Chaque cadre demande d’abord où vivent les données — le GDPR dans ses chapitres sur les transferts, HIPAA dans ses garanties, DORA dans ses devoirs de résilience.',
      answer:
        'Tout ce que le déploiement possède reste à l’intérieur d’une seule frontière : application, base de données, sauvegardes, clés. Rien ne passe jamais vers un cloud du fournisseur — le self-hosting est l’installation par défaut, pas un tier enterprise.',
    },
    {
      ref: 'P2',
      title: 'Une mémoire qui ne se réécrit pas',
      demand: 'Chaque cadre demande qui a fait quoi — journaux d’accès, pistes d’audit, registres de responsabilité.',
      answer:
        'Chaque action atterrit dans un flux write-once comme sous-produit du fonctionnement — acteur, action, entité, horodatage, scellées dans l’ordre. La trace existe avant que quiconque la demande, et personne ne peut la modifier après.',
    },
    {
      ref: 'P3',
      title: 'La sauvegarde est du ciphertext',
      demand:
        'Chaque cadre demande ce qui arrive quand la sauvegarde est volée — le chiffrement au repos est le contrôle que tous partagent.',
      answer:
        'Les champs sont chiffrés un par un, avec des clés gardées à l’intérieur de la frontière. Le même enregistrement se lit en clair à travers l’application et comme ciphertext illisible dans la base et dans chaque copie de sauvegarde.',
    },
    {
      ref: 'P4',
      title: 'Chaque action passe par la porte',
      demand: 'Chaque cadre demande qui peut faire quoi — moindre privilège, autorisation, revues d’accès.',
      answer:
        'La porte vérifie le grant pour cet acteur, cette action, cette entité — humains et assistant IA pareil. Pas de grant, pas d’exécution : le refus est un résultat de première classe, enregistré dans le même flux.',
    },
  ],
  scopeNote:
    'Aucune de ces pages n’est un certificat, et aucune n’en déclare un : les certifications sont délivrées aux organisations par des auditeurs — jamais portées par un logiciel. Ce qui vit ici est la machinerie que ces audits examinent, construite et en fonctionnement. Là où un cadre exige quelque chose que la plateforme ne fait pas encore, la page de secteur le dit par écrit, dans la page elle-même.',
  visual: {
    boundaryLabel: 'la frontière',
    streamLabel: 'le flux',
    envelopeLabel: 'l’enveloppe',
    gateLabel: 'la porte',
    vendorCloud: 'cloud du fournisseur',
    allowLabel: 'autorisée',
    denyLabel: 'refusée',
    verdict: 'Une seule construction — quatre réponses que chaque cadre partage.',
  },
  closing: {
    line1: 'Les certifications ne se vendent pas.',
    line2: 'Les mécanismes se construisent.',
    support:
      'Chaque page de ce catalogue répond article par article avec une machinerie que vous pouvez vérifier — et là où la machinerie manque, la page elle-même le dit par écrit. Entrez dans le secteur qui vous concerne et lisez l’évidence, pas la promesse.',
  },
};

const es: OverviewDeepCopy = {
  heroTagline: 'Veintinueve marcos. Una sola construcción. Cero adjetivos.',
  familyTitle: 'Una sola construcción, veintinueve verificaciones',
  familyIntro:
    'Nadie puede venderte GDPR, ISO 27001 o HIPAA en caja — lo que una plataforma puede hacer es portar la maquinaria que esos marcos exigen, y mostrarla en funcionamiento. Estos cuatro pilares responden a cada sector de este catálogo; las páginas de sector los prueban artículo por artículo.',
  whatLabel: 'Lo que exige cada marco',
  howLabel: 'Lo que porta una sola construcción',
  pillars: [
    {
      ref: 'P1',
      title: 'La custodia nunca sale',
      demand:
        'Cada marco pregunta primero dónde viven los datos — el GDPR en sus capítulos de transferencias, HIPAA en sus salvaguardas, DORA en sus deberes de resiliencia.',
      answer:
        'Todo lo que el despliegue posee permanece dentro de un único límite: aplicación, base de datos, backups, claves. Nada cruza jamás hacia una nube del proveedor — el self-hosting es la instalación por defecto, no un tier enterprise.',
    },
    {
      ref: 'P2',
      title: 'Memoria que no se reescribe',
      demand: 'Cada marco pregunta quién hizo qué — logs de acceso, pistas de auditoría, registros de responsabilidad.',
      answer:
        'Cada acción aterriza en un flujo write-once como subproducto del funcionamiento — actor, acción, entidad, timestamp, selladas en orden. La pista existe antes de que nadie la pida, y nadie puede editarla después.',
    },
    {
      ref: 'P3',
      title: 'El backup es ciphertext',
      demand:
        'Cada marco pregunta qué pasa cuando el backup es robado — el cifrado en reposo es el control que todos comparten.',
      answer:
        'Los campos se cifran uno a uno, con claves custodiadas dentro del límite. El mismo registro se lee en claro a través de la aplicación y como ciphertext ilegible en la base de datos y en cada copia de backup.',
    },
    {
      ref: 'P4',
      title: 'Cada acción pasa por la puerta',
      demand: 'Cada marco pregunta quién puede hacer qué — mínimo privilegio, autorización, revisiones de acceso.',
      answer:
        'La puerta comprueba el grant para ese actor, esa acción, esa entidad — humanos y asistente de IA por igual. Sin grant, sin ejecución: la denegación es un resultado de primera clase, registrado en el mismo flujo.',
    },
  ],
  scopeNote:
    'Ninguna de estas páginas es un certificado, y ninguna declara uno: las certificaciones las emiten los auditores para las organizaciones — nunca las porta el software. Lo que vive aquí es la maquinaria que esas auditorías examinan, construida y en funcionamiento. Donde un marco exige algo que la plataforma aún no hace, la página de sector lo dice por escrito, dentro de la propia página.',
  visual: {
    boundaryLabel: 'el límite',
    streamLabel: 'el flujo',
    envelopeLabel: 'el sobre',
    gateLabel: 'la puerta',
    vendorCloud: 'nube del proveedor',
    allowLabel: 'permitida',
    denyLabel: 'denegada',
    verdict: 'Una sola construcción — cuatro respuestas que cada marco comparte.',
  },
  closing: {
    line1: 'Las certificaciones no se venden.',
    line2: 'Los mecanismos se construyen.',
    support:
      'Cada página de este catálogo responde artículo por artículo con maquinaria que puedes verificar — y donde la maquinaria falta, la propia página lo dice por escrito. Entra en el sector que te concierne y lee la evidencia, no la promesa.',
  },
};

const pt: OverviewDeepCopy = {
  heroTagline: 'Vinte e nove frameworks. Uma só construção. Zero adjetivos.',
  familyTitle: 'Uma só construção, vinte e nove verificações',
  familyIntro:
    'Ninguém pode vender-lhe GDPR, ISO 27001 ou HIPAA embalados — o que uma plataforma pode fazer é carregar a maquinaria que esses frameworks exigem, e mostrá-la em funcionamento. Estes quatro pilares respondem a cada setor deste catálogo; as páginas de setor provam-nos artigo por artigo.',
  whatLabel: 'O que cada framework exige',
  howLabel: 'O que uma só construção carrega',
  pillars: [
    {
      ref: 'P1',
      title: 'A custódia nunca sai',
      demand:
        'Cada framework pergunta primeiro onde vivem os dados — o GDPR nos seus capítulos de transferência, HIPAA nas suas salvaguardas, DORA nos seus deveres de resiliência.',
      answer:
        'Tudo o que o deployment possui permanece dentro de um único limite: aplicação, base de dados, backups, chaves. Nada cruza jamais para uma nuvem do fornecedor — o self-hosting é a instalação por defeito, não um tier enterprise.',
    },
    {
      ref: 'P2',
      title: 'Memória que não se reescreve',
      demand: 'Cada framework pergunta quem fez o quê — logs de acesso, trilhas de auditoria, registos de responsabilidade.',
      answer:
        'Cada ação aterra num fluxo write-once como subproduto do funcionamento — ator, ação, entidade, timestamp, seladas por ordem. A trilha existe antes de alguém a pedir, e ninguém a pode editar depois.',
    },
    {
      ref: 'P3',
      title: 'O backup é ciphertext',
      demand:
        'Cada framework pergunta o que acontece quando o backup é roubado — a cifragem em repouso é o controlo que todos partilham.',
      answer:
        'Os campos são cifrados um a um, com chaves custodiadas dentro do limite. O mesmo registo lê-se em claro através da aplicação e como ciphertext ilegível na base de dados e em cada cópia de backup.',
    },
    {
      ref: 'P4',
      title: 'Cada ação passa pelo portão',
      demand: 'Cada framework pergunta quem pode fazer o quê — privilégio mínimo, autorização, revisões de acesso.',
      answer:
        'O portão verifica o grant para esse ator, essa ação, essa entidade — humanos e assistente de IA da mesma forma. Sem grant, sem execução: a recusa é um resultado de primeira classe, registado no mesmo fluxo.',
    },
  ],
  scopeNote:
    'Nenhuma destas páginas é um certificado, e nenhuma declara um: as certificações são emitidas para organizações por auditores — nunca carregadas pelo software. O que vive aqui é a maquinaria que essas auditorias examinam, construída e em funcionamento. Onde um framework exige algo que a plataforma ainda não faz, a página de setor diz por escrito, dentro da própria página.',
  visual: {
    boundaryLabel: 'o limite',
    streamLabel: 'o fluxo',
    envelopeLabel: 'o envelope',
    gateLabel: 'o portão',
    vendorCloud: 'nuvem do fornecedor',
    allowLabel: 'permitida',
    denyLabel: 'negada',
    verdict: 'Uma só construção — quatro respostas que cada framework partilha.',
  },
  closing: {
    line1: 'As certificações não se vendem.',
    line2: 'Os mecanismos constroem-se.',
    support:
      'Cada página deste catálogo responde artigo por artigo com maquinaria que pode verificar — e onde a maquinaria falta, a própria página o diz por escrito. Entre no setor que lhe diz respeito e leia a evidência, não a promessa.',
  },
};

const all: Record<LangCode, OverviewDeepCopy> = { en, it, de, fr, es, pt };

export function getOverviewDeepCopy(lang: LangCode): OverviewDeepCopy {
  return all[lang] ?? en;
}
