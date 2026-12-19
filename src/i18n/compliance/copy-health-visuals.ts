/**
 * Health skeleton visual copy — caption and frame labels for the HIPAA
 * minimum-necessary wire proof (same stamp as privacy/security, user
 * 2026-12-19). Rows carry mechanism-shaped data (enum-invariant, never
 * prose); only captions and semantic labels are translated. Six languages.
 */
import type { LangCode } from '../translations';

export interface HealthVisualCopy {
  caption: string;
  labels: Record<string, string>;
}

const en: HealthVisualCopy = {
  caption:
    'The record is wide. What leaves it is scoped by the grant — the wire carries ciphertext unless the explicit field grant exists, and bare admin does not bypass it.',
  labels: { frame: 'patient record — on the wire', plain: 'plaintext', cipher: 'ciphertext envelope' },
};

const it: HealthVisualCopy = {
  caption:
    'Il record è largo. Ciò che ne esce è delimitato dal grant — il filo porta ciphertext a meno che non esista il grant esplicito del campo, e l’admin nudo non lo scavalca.',
  labels: { frame: 'record paziente — sul filo', plain: 'plaintext', cipher: 'busta di ciphertext' },
};

const de: HealthVisualCopy = {
  caption:
    'Der Datensatz ist breit. Was ihn verlässt, ist durch den Grant abgegrenzt — die Leitung trägt Chiffretext, es sei denn, der explizite Feld-Grant existiert, und der nackte Admin umgeht ihn nicht.',
  labels: { frame: 'patientendatensatz — auf der leitung', plain: 'plaintext', cipher: 'chiffretext-umschlag' },
};

const fr: HealthVisualCopy = {
  caption:
    'Le dossier est large. Ce qui en sort est délimité par le grant — le fil porte du ciphertext sauf si le grant explicite du champ existe, et l’admin nu ne le contourne pas.',
  labels: { frame: 'dossier patient — sur le fil', plain: 'plaintext', cipher: 'enveloppe de ciphertext' },
};

const es: HealthVisualCopy = {
  caption:
    'El registro es amplio. Lo que sale de él está delimitado por el grant — el cable lleva ciphertext salvo que exista el grant explícito del campo, y el admin desnudo no lo elude.',
  labels: { frame: 'registro de paciente — en el cable', plain: 'plaintext', cipher: 'sobre de ciphertext' },
};

const pt: HealthVisualCopy = {
  caption:
    'O registo é largo. O que sai dele está delimitado pelo grant — o fio transporta ciphertext salvo se existir o grant explícito do campo, e o admin nu não o contorna.',
  labels: { frame: 'registo de paciente — no fio', plain: 'plaintext', cipher: 'envelope de ciphertext' },
};

const MAP: Record<LangCode, HealthVisualCopy> = { en, it, de, fr, es, pt };

export function getHealthVisualCopy(lang: LangCode): HealthVisualCopy {
  return MAP[lang] ?? en;
}
