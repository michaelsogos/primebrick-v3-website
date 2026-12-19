/**
 * Security page closing copy — the sector thesis collected at the bottom
 * (same stamp as the privacy closing). The super-hero opens the argument,
 * the nine sections demonstrate it, this block lands it. All six languages.
 */
import type { LangCode } from '../translations';

export interface SecurityClosingCopy {
  line1: string;
  line2: string;
  support: string;
}

const COPY: Record<LangCode, SecurityClosingCopy> = {
  en: {
    line1: 'The frameworks change.',
    line2: 'The proof does not.',
    support:
      'You have seen the same construction answer nine different frameworks: encrypt field by field, verify every actor, log every event, prove before being asked. The next framework this family adds will demand the same physical things — and the answer is already built.',
  },
  it: {
    line1: 'I framework cambiano.',
    line2: 'Le prove no.',
    support:
      'Hai visto la stessa costruzione rispondere a nove framework diversi: cifrare campo per campo, verificare ogni attore, registrare ogni evento, provare prima di essere interrogati. Il prossimo framework che questa famiglia aggiungerà chiederà le stesse cose fisiche — e la risposta è già costruita.',
  },
  de: {
    line1: 'Die Frameworks ändern sich.',
    line2: 'Die Beweise nicht.',
    support:
      'Du hast dieselbe Konstruktion auf neun verschiedene Frameworks antworten sehen: Feld für Feld verschlüsseln, jeden Akteur verifizieren, jedes Ereignis protokollieren, beweisen bevor man fragt. Das nächste Framework dieser Familie wird dieselben physischen Dinge verlangen — und die Antwort ist bereits gebaut.',
  },
  fr: {
    line1: 'Les référentiels changent.',
    line2: 'Les preuves, non.',
    support:
      'Tu as vu la même construction répondre à neuf référentiels différents : chiffrer champ par champ, vérifier chaque acteur, journaliser chaque événement, prouver avant d’être interrogé. Le prochain référentiel de cette famille demandera les mêmes choses physiques — et la réponse est déjà construite.',
  },
  es: {
    line1: 'Los marcos cambian.',
    line2: 'Las pruebas no.',
    support:
      'Has visto la misma construcción responder a nueve marcos distintos: cifrar campo a campo, verificar cada actor, registrar cada evento, probar antes de ser preguntado. El próximo marco que esta familia añada pedirá las mismas cosas físicas — y la respuesta ya está construida.',
  },
  pt: {
    line1: 'Os frameworks mudam.',
    line2: 'As provas não.',
    support:
      'Viste a mesma construção responder a nove frameworks diferentes: cifrar campo a campo, verificar cada ator, registar cada evento, provar antes de ser perguntado. O próximo framework que esta família acrescentar vai pedir as mesmas coisas físicas — e a resposta já está construída.',
  },
};

export function getSecurityClosingCopy(lang: LangCode): SecurityClosingCopy {
  return COPY[lang] ?? COPY.en;
}
