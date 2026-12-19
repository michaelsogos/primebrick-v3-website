/**
 * Fintech skeleton visual copy — captions and frame labels for the three
 * per-section proof visuals (same stamp as privacy/security/health). Rows
 * carry mechanism-shaped data (enum-invariant, never prose); only captions
 * and semantic labels are translated. All six languages, definitive.
 */
import type { LangCode } from '../translations';
import type { FintechSectionKey } from './copy-fintech-sections';

export interface FintechVisualCopy {
  caption: string;
  labels: Record<string, string>;
}

const en: Record<FintechSectionKey, FintechVisualCopy> = {
  glba: {
    caption: 'The mechanism exists in production: the password opens nothing by itself — the sensitive operation asks for the second factor, and the passkey answers. What is still missing is the floor that makes it mandatory everywhere, and we say so in the open.',
    labels: { signin: 'sign-in', challenge: 'step-up challenge — sensitive operation', verified: 'verified — operation executes', password: 'password', passkey: 'passkey — phishing-resistant' },
  },
  'pci-dss': {
    caption: 'Neither half alone reveals anything. The database without the vault is noise; the vault without the data unlocks nothing. Separation is the architecture, not a procedure someone can forget.',
    labels: { db: 'database — cardholder table', vault: 'vault — key custody', pan: 'pan', key: 'key version' },
  },
  dora: {
    caption: 'Every layer can be substituted without asking anyone. The exit strategy the law asks you to document is not a clause — it is the material the system is built from.',
    labels: { frame: 'the stack — every layer substitutable', replaceable: 'substitutable', absent: 'absent by construction' },
  },
};

const it: Record<FintechSectionKey, FintechVisualCopy> = {
  glba: {
    caption: 'Il meccanismo esiste in produzione: la password da sola non apre niente — l’operazione sensibile chiede il secondo fattore, e la passkey risponde. Ciò che ancora manca è il pavimento che lo rende obbligatorio ovunque, e lo diciamo alla luce del sole.',
    labels: { signin: 'accesso', challenge: 'sfida step-up — operazione sensibile', verified: 'verificato — l’operazione si esegue', password: 'password', passkey: 'passkey — phishing-resistant' },
  },
  'pci-dss': {
    caption: 'Nessuna delle due metà da sola rivela nulla. Il database senza il vault è rumore; il vault senza i dati non sblocca niente. La separazione è l’architettura, non una procedura che qualcuno può dimenticare.',
    labels: { db: 'database — tabella delle carte', vault: 'vault — custodia delle chiavi', pan: 'pan', key: 'versione chiave' },
  },
  dora: {
    caption: 'Ogni strato si può sostituire senza chiedere a nessuno. La strategia di uscita che la legge ti chiede di documentare non è una clausola — è il materiale di cui il sistema è fatto.',
    labels: { frame: 'lo stack — ogni strato sostituibile', replaceable: 'sostituibile', absent: 'assente per costruzione' },
  },
};

const de: Record<FintechSectionKey, FintechVisualCopy> = {
  glba: {
    caption: 'Der Mechanismus existiert in Produktion: Das Passwort allein öffnet nichts — die sensible Operation verlangt den zweiten Faktor, und der Passkey antwortet. Was noch fehlt, ist die Untergrenze, die ihn überall verpflichtend macht, und wir sagen es offen.',
    labels: { signin: 'anmeldung', challenge: 'step-up-challenge — sensible operation', verified: 'verifiziert — operation läuft', password: 'passwort', passkey: 'passkey — phishing-resistent' },
  },
  'pci-dss': {
    caption: 'Keine Hälfte allein offenbart etwas. Die Datenbank ohne den Vault ist Rauschen; der Vault ohne die Daten entsperrt nichts. Die Trennung ist die Architektur, nicht ein Verfahren, das jemand vergessen kann.',
    labels: { db: 'datenbank — karteninhaber-tabelle', vault: 'vault — schlüsselverwahrung', pan: 'pan', key: 'schlüsselversion' },
  },
  dora: {
    caption: 'Jede Schicht ist ersetzbar, ohne irgendjemanden zu fragen. Die Ausstiegsstrategie, die das Gesetz dokumentiert haben will, ist keine Klausel — sie ist das Material, aus dem das System gebaut ist.',
    labels: { frame: 'der stack — jede schicht substituierbar', replaceable: 'substituierbar', absent: 'konstruktionsbedingt abwesend' },
  },
};

const fr: Record<FintechSectionKey, FintechVisualCopy> = {
  glba: {
    caption: 'Le mécanisme existe en production : le mot de passe seul n’ouvre rien — l’opération sensible demande le second facteur, et la passkey répond. Ce qui manque encore est le plancher qui le rend obligatoire partout, et nous le disons au grand jour.',
    labels: { signin: 'connexion', challenge: 'défi step-up — opération sensible', verified: 'vérifié — l’opération s’exécute', password: 'mot de passe', passkey: 'passkey — résistante au phishing' },
  },
  'pci-dss': {
    caption: 'Aucune moitié seule ne révèle rien. La base sans le vault est du bruit ; le vault sans les données ne déverrouille rien. La séparation est l’architecture, pas une procédure que quelqu’un peut oublier.',
    labels: { db: 'base de données — table des cartes', vault: 'vault — garde des clés', pan: 'pan', key: 'version de clé' },
  },
  dora: {
    caption: 'Chaque couche se substitue sans demander à personne. La stratégie de sortie que la loi te demande de documenter n’est pas une clause — c’est le matériau dont le système est fait.',
    labels: { frame: 'le stack — chaque couche substituable', replaceable: 'substituable', absent: 'absent par construction' },
  },
};

const es: Record<FintechSectionKey, FintechVisualCopy> = {
  glba: {
    caption: 'El mecanismo existe en producción: la contraseña sola no abre nada — la operación sensible pide el segundo factor, y la passkey responde. Lo que aún falta es el suelo que lo hace obligatorio en todas partes, y lo decimos a la luz del día.',
    labels: { signin: 'acceso', challenge: 'desafío step-up — operación sensible', verified: 'verificado — la operación se ejecuta', password: 'contraseña', passkey: 'passkey — resistente al phishing' },
  },
  'pci-dss': {
    caption: 'Ninguna mitad por sí sola revela nada. La base de datos sin el vault es ruido; el vault sin los datos no desbloquea nada. La separación es la arquitectura, no un procedimiento que alguien pueda olvidar.',
    labels: { db: 'base de datos — tabla de tarjetas', vault: 'vault — custodia de claves', pan: 'pan', key: 'versión de clave' },
  },
  dora: {
    caption: 'Cada capa se puede sustituir sin pedir permiso a nadie. La estrategia de salida que la ley te pide documentar no es una cláusula — es el material del que el sistema está hecho.',
    labels: { frame: 'el stack — cada capa sustituible', replaceable: 'sustituible', absent: 'ausente por construcción' },
  },
};

const pt: Record<FintechSectionKey, FintechVisualCopy> = {
  glba: {
    caption: 'O mecanismo existe em produção: a password sozinha não abre nada — a operação sensível pede o segundo fator, e a passkey responde. O que ainda falta é o piso que o torna obrigatório em todo o lado, e dizemo-lo à luz do dia.',
    labels: { signin: 'início de sessão', challenge: 'desafio step-up — operação sensível', verified: 'verificado — a operação executa', password: 'password', passkey: 'passkey — resistente a phishing' },
  },
  'pci-dss': {
    caption: 'Nenhuma metade sozinha revela nada. A base de dados sem o vault é ruído; o vault sem os dados não desbloqueia nada. A separação é a arquitetura, não um procedimento que alguém possa esquecer.',
    labels: { db: 'base de dados — tabela de cartões', vault: 'vault — custódia de chaves', pan: 'pan', key: 'versão de chave' },
  },
  dora: {
    caption: 'Cada camada se pode substituir sem pedir a ninguém. A estratégia de saída que a lei te pede para documentar não é uma cláusula — é o material de que o sistema é feito.',
    labels: { frame: 'o stack — cada camada substituível', replaceable: 'substituível', absent: 'ausente por construção' },
  },
};

const MAP: Record<LangCode, Record<FintechSectionKey, FintechVisualCopy>> = { en, it, de, fr, es, pt };

export function getFintechVisualCopy(lang: LangCode, key: FintechSectionKey): FintechVisualCopy {
  return (MAP[lang] ?? en)[key];
}
