/**
 * Privacy page closing copy — the thesis collected at the bottom (user
 * 2026-12-19: "facciamo il blocco finale e chiudiamo la pagina"). The
 * super-hero opens the argument; the six sections demonstrate it; this
 * block lands it — in the home thesis canon (centered gradient two-liner).
 * All six languages, definitive.
 */
import type { LangCode } from '../translations';

export interface PrivacyClosingCopy {
  line1: string;
  line2: string;
  support: string;
}

const COPY: Record<LangCode, PrivacyClosingCopy> = {
  en: {
    line1: 'The laws change.',
    line2: 'The physics of data does not.',
    support:
      'You have seen the same construction answer six different laws: encrypt field by field, log every access, erase into the backups, prove before being asked. The next law this family adds will demand the same physical things — and the answer is already built.',
  },
  it: {
    line1: 'Le leggi cambiano.',
    line2: 'La fisica dei dati no.',
    support:
      'Hai visto la stessa costruzione rispondere a sei leggi diverse: cifrare campo per campo, registrare ogni accesso, cancellare fin dentro i backup, provare prima di essere interrogati. La prossima legge di questa famiglia chiederà le stesse cose fisiche — e la risposta è già costruita.',
  },
  de: {
    line1: 'Die Gesetze ändern sich.',
    line2: 'Die Physik der Daten nicht.',
    support:
      'Du hast dieselbe Konstruktion auf sechs verschiedene Gesetze antworten sehen: Feld für Feld verschlüsseln, jeden Zugriff protokollieren, bis in die Backups hinein löschen, beweisen bevor man fragt. Das nächste Gesetz dieser Familie wird dieselben physischen Dinge verlangen — und die Antwort ist bereits gebaut.',
  },
  fr: {
    line1: 'Les lois changent.',
    line2: 'La physique des données, non.',
    support:
      'Tu as vu la même construction répondre à six lois différentes : chiffrer champ par champ, journaliser chaque accès, effacer jusque dans les sauvegardes, prouver avant d’être interrogé. La prochaine loi de cette famille demandera les mêmes choses physiques — et la réponse est déjà construite.',
  },
  es: {
    line1: 'Las leyes cambian.',
    line2: 'La física de los datos no.',
    support:
      'Has visto la misma construcción responder a seis leyes distintas: cifrar campo a campo, registrar cada acceso, borrar hasta dentro de los backups, probar antes de ser preguntado. La próxima ley de esta familia pedirá las mismas cosas físicas — y la respuesta ya está construida.',
  },
  pt: {
    line1: 'As leis mudam.',
    line2: 'A física dos dados não.',
    support:
      'Viste a mesma construção responder a seis leis diferentes: cifrar campo a campo, registar cada acesso, eliminar até dentro dos backups, provar antes de ser perguntado. A próxima lei desta família vai pedir as mesmas coisas físicas — e a resposta já está construída.',
  },
};

export function getPrivacyClosingCopy(lang: LangCode): PrivacyClosingCopy {
  return COPY[lang] ?? COPY.en;
}
