/**
 * Skeleton visual copy — captions and frame labels for the five per-section
 * proof visuals (user 2026-12-19: "esempi skeleton significativi come hai
 * fatto per GDPR"). The visuals are self-explaining by doctrine: rows carry
 * mechanism-shaped data (enum-invariant, never prose); only captions and the
 * semantic frame labels are translated. All six languages, definitive.
 */
import type { LangCode } from '../translations';
import type { PrivacySectionKey } from './copy-privacy-sections';

export interface VisualCopy {
  caption: string;
  labels: Record<string, string>;
}

const en: Record<PrivacySectionKey, VisualCopy> = {
  'ccpa-cpra': {
    caption: 'The signal is read at the door. The choice is honored before anyone asks — no banner, no click, no dark pattern.',
    labels: { browser: 'browser', record: 'consent record' },
  },
  'iso-27701': {
    caption: 'Not a feature someone enables: the trail is written because operations happen. The auditor’s evidence exists before the auditor.',
    labels: { frame: 'audit trail — write-once' },
  },
  'iso-27018': {
    caption: 'The custody question answers itself when everything physically lives inside the same boundary.',
    labels: { boundary: 'your infrastructure', app: 'application', database: 'database', backups: 'backups', keys: 'keys', outside: 'third-party cloud' },
  },
  'iso-27555': {
    caption: 'One key destroyed, three copies noise — at the same instant. The backup was never reached because it never needed reaching.',
    labels: { vault: 'key vault', destroyed: 'destroyed', noise: 'unreadable noise' },
  },
  'eu-data-act': {
    caption: 'The test of portability is not the promise — it is the arrow. Nothing stands in its way.',
    labels: { bundle: 'export bundle', target: 'whatever comes next' },
  },
};

const it: Record<PrivacySectionKey, VisualCopy> = {
  'ccpa-cpra': {
    caption: 'Il segnale è letto alla porta. La scelta è onorata prima ancora che qualcuno la chieda — niente banner, niente click, niente dark pattern.',
    labels: { browser: 'browser', record: 'record di consenso' },
  },
  'iso-27701': {
    caption: 'Non è una funzionalità che qualcuno attiva: la scia è scritta perché le operazioni accadono. L’evidenza dell’auditor esiste prima dell’auditor.',
    labels: { frame: 'scia di audit — write-once' },
  },
  'iso-27018': {
    caption: 'La domanda sulla custodia risponde da sé quando tutto vive fisicamente dentro lo stesso confine.',
    labels: { boundary: 'la tua infrastruttura', app: 'applicazione', database: 'database', backups: 'backup', keys: 'chiavi', outside: 'cloud di terzi' },
  },
  'iso-27555': {
    caption: 'Una chiave distrutta, tre copie rumore — nello stesso istante. Il backup non è stato raggiunto perché non aveva bisogno di esserlo.',
    labels: { vault: 'vault delle chiavi', destroyed: 'distrutta', noise: 'rumore illeggibile' },
  },
  'eu-data-act': {
    caption: 'La prova della portabilità non è la promessa — è la freccia. Niente le sta in mezzo.',
    labels: { bundle: 'bundle di export', target: 'quello che viene dopo' },
  },
};

const de: Record<PrivacySectionKey, VisualCopy> = {
  'ccpa-cpra': {
    caption: 'Das Signal wird an der Tür gelesen. Die Wahl wird honoriert, bevor sie überhaupt jemand verlangt — kein Banner, kein Klick, kein Dark Pattern.',
    labels: { browser: 'Browser', record: 'Consent-Datensatz' },
  },
  'iso-27701': {
    caption: 'Kein Feature, das jemand aktiviert: die Spur wird geschrieben, weil Operationen geschehen. Die Evidenz des Auditors existiert vor dem Auditor.',
    labels: { frame: 'Audit-Spur — write-once' },
  },
  'iso-27018': {
    caption: 'Die Verwahrungsfrage beantwortet sich selbst, wenn alles physisch innerhalb derselben Grenze lebt.',
    labels: { boundary: 'deine Infrastruktur', app: 'Anwendung', database: 'Datenbank', backups: 'Backups', keys: 'Schlüssel', outside: 'Drittanbieter-Cloud' },
  },
  'iso-27555': {
    caption: 'Ein Schlüssel zerstört, drei Kopien Rauschen — im selben Moment. Das Backup wurde nie erreicht, weil es das nie brauchte.',
    labels: { vault: 'Schlüssel-Vault', destroyed: 'zerstört', noise: 'unlesbares Rauschen' },
  },
  'eu-data-act': {
    caption: 'Der Test der Portabilität ist nicht das Versprechen — er ist der Pfeil. Nichts steht ihm im Weg.',
    labels: { bundle: 'Export-Bundle', target: 'was als Nächstes kommt' },
  },
};

const fr: Record<PrivacySectionKey, VisualCopy> = {
  'ccpa-cpra': {
    caption: 'Le signal est lu à la porte. Le choix est honoré avant même que quelqu’un le demande — pas de bannière, pas de clic, pas de dark pattern.',
    labels: { browser: 'navigateur', record: 'enregistrement de consentement' },
  },
  'iso-27701': {
    caption: 'Pas une fonctionnalité que quelqu’un active : la trace est écrite parce que les opérations arrivent. L’évidence de l’auditeur existe avant l’auditeur.',
    labels: { frame: 'trace d’audit — write-once' },
  },
  'iso-27018': {
    caption: 'La question de la garde se répond d’elle-même quand tout vit physiquement dans la même frontière.',
    labels: { boundary: 'ton infrastructure', app: 'application', database: 'base de données', backups: 'sauvegardes', keys: 'clés', outside: 'cloud tiers' },
  },
  'iso-27555': {
    caption: 'Une clé détruite, trois copies en bruit — au même instant. La sauvegarde n’a jamais été atteinte parce qu’elle n’en a jamais eu besoin.',
    labels: { vault: 'vault des clés', destroyed: 'détruite', noise: 'bruit illisible' },
  },
  'eu-data-act': {
    caption: 'Le test de la portabilité n’est pas la promesse — c’est la flèche. Rien ne se dresse sur son chemin.',
    labels: { bundle: 'bundle d’export', target: 'ce qui vient ensuite' },
  },
};

const es: Record<PrivacySectionKey, VisualCopy> = {
  'ccpa-cpra': {
    caption: 'La señal se lee en la puerta. La elección es honrada antes incluso de que nadie la pida — sin banner, sin clic, sin dark pattern.',
    labels: { browser: 'navegador', record: 'registro de consentimiento' },
  },
  'iso-27701': {
    caption: 'No es una funcionalidad que alguien activa: la estela se escribe porque las operaciones ocurren. La evidencia del auditor existe antes del auditor.',
    labels: { frame: 'estela de auditoría — write-once' },
  },
  'iso-27018': {
    caption: 'La pregunta de la custodia se responde sola cuando todo vive físicamente dentro del mismo límite.',
    labels: { boundary: 'tu infraestructura', app: 'aplicación', database: 'base de datos', backups: 'backups', keys: 'claves', outside: 'nube de terceros' },
  },
  'iso-27555': {
    caption: 'Una clave destruida, tres copias ruido — en el mismo instante. El backup nunca fue alcanzado porque nunca lo necesitó.',
    labels: { vault: 'vault de claves', destroyed: 'destruida', noise: 'ruido ilegible' },
  },
  'eu-data-act': {
    caption: 'La prueba de la portabilidad no es la promesa — es la flecha. Nada se interpone en su camino.',
    labels: { bundle: 'bundle de exportación', target: 'lo que viene después' },
  },
};

const pt: Record<PrivacySectionKey, VisualCopy> = {
  'ccpa-cpra': {
    caption: 'O sinal é lido à porta. A escolha é honrada antes mesmo de alguém a pedir — sem banner, sem clique, sem dark pattern.',
    labels: { browser: 'navegador', record: 'registo de consentimento' },
  },
  'iso-27701': {
    caption: 'Não é uma funcionalidade que alguém ativa: o rasto é escrito porque as operações acontecem. A evidência do auditor existe antes do auditor.',
    labels: { frame: 'rasto de auditoria — write-once' },
  },
  'iso-27018': {
    caption: 'A pergunta da custódia responde-se a si mesma quando tudo vive fisicamente dentro da mesma fronteira.',
    labels: { boundary: 'a tua infraestrutura', app: 'aplicação', database: 'base de dados', backups: 'backups', keys: 'chaves', outside: 'cloud de terceiros' },
  },
  'iso-27555': {
    caption: 'Uma chave destruída, três cópias ruído — no mesmo instante. O backup nunca foi alcançado porque nunca precisou de o ser.',
    labels: { vault: 'vault das chaves', destroyed: 'destruída', noise: 'ruído ilegível' },
  },
  'eu-data-act': {
    caption: 'A prova da portabilidade não é a promessa — é a seta. Nada se atravessa no seu caminho.',
    labels: { bundle: 'bundle de exportação', target: 'o que vem a seguir' },
  },
};

const COPY: Record<LangCode, Record<PrivacySectionKey, VisualCopy>> = { en, it, de, fr, es, pt };

export function getVisualCopy(lang: LangCode, section: PrivacySectionKey): VisualCopy {
  return (COPY[lang] ?? en)[section];
}
