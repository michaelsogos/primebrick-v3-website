/**
 * Education skeleton visual copy — caption and frame labels for the FERPA
 * student-record wire proof (same stamp as the other sector pages). The
 * visual shows the two-tier FERPA data model made physical: directory
 * information rows travel operational-plaintext, education-record rows are
 * ciphertext envelopes. Rows are enum-invariant; captions and labels only
 * are translated. All six languages.
 */
import type { LangCode } from '../translations';

export interface EducationVisualCopy {
  caption: string;
  labels: Record<string, string>;
}

const en: EducationVisualCopy = {
  caption:
    'One record, two tiers. Directory information travels as operational data; the education record itself — grades, discipline, identifiers — is a ciphertext envelope unless the grant exists. What the wire carries is decided below the application, not by the care of whoever wrote the query.',
  labels: { frame: 'student record — on the wire', plain: 'directory information', cipher: 'education record — ciphertext' },
};

const it: EducationVisualCopy = {
  caption:
    'Un record, due livelli. Le directory information viaggiano come dati operativi; il registro scolastico vero — voti, disciplina, identificativi — è una busta di ciphertext a meno che il grant non esista. Ciò che il filo porta è deciso sotto l’applicazione, non dalla cura di chi ha scritto la query.',
  labels: { frame: 'record studentesco — sul filo', plain: 'directory information', cipher: 'registro scolastico — ciphertext' },
};

const de: EducationVisualCopy = {
  caption:
    'Ein Datensatz, zwei Ebenen. Verzeichnisinformationen reisen als operative Daten; die eigentliche Schülerakte — Noten, Disziplinarisches, Kennungen — ist ein Chiffretext-Umschlag, es sei denn, der Grant existiert. Was die Leitung trägt, wird unterhalb der Anwendung entschieden, nicht von der Sorgfalt dessen, der die Abfrage schrieb.',
  labels: { frame: 'schülerakte — auf der leitung', plain: 'verzeichnisinformationen', cipher: 'schulakte — ciphertext' },
};

const fr: EducationVisualCopy = {
  caption:
    'Un dossier, deux niveaux. Les directory information voyagent comme données opérationnelles ; le dossier scolaire lui-même — notes, discipline, identifiants — est une enveloppe de ciphertext sauf si le grant existe. Ce que le fil transporte est décidé sous l’application, pas par le soin de qui a écrit la requête.',
  labels: { frame: 'dossier étudiant — sur le fil', plain: 'directory information', cipher: 'dossier scolaire — ciphertext' },
};

const es: EducationVisualCopy = {
  caption:
    'Un registro, dos niveles. La directory information viaja como datos operativos; el registro escolar propiamente dicho — notas, disciplina, identificadores — es un sobre de ciphertext salvo que el grant exista. Lo que el cable lleva se decide bajo la aplicación, no por el cuidado de quien escribió la consulta.',
  labels: { frame: 'registro de estudiante — en el cable', plain: 'directory information', cipher: 'registro escolar — ciphertext' },
};

const pt: EducationVisualCopy = {
  caption:
    'Um registo, dois níveis. A directory information viaja como dados operacionais; o registo escolar propriamente dito — notas, disciplina, identificadores — é um envelope de ciphertext salvo se o grant existir. O que o fio transporta é decidido sob a aplicação, não pelo cuidado de quem escreveu a consulta.',
  labels: { frame: 'registo de estudante — no fio', plain: 'directory information', cipher: 'registo escolar — ciphertext' },
};

const MAP: Record<LangCode, EducationVisualCopy> = { en, it, de, fr, es, pt };

export function getEducationVisualCopy(lang: LangCode): EducationVisualCopy {
  return MAP[lang] ?? en;
}
