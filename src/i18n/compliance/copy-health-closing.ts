/**
 * Health page closing copy — the sector thesis collected at the bottom
 * (same stamp as privacy/security). The super-hero opens the argument,
 * the HIPAA section demonstrates it within the truth frame, this block
 * lands it — with the enabler doctrine loud: the technical half is built,
 * the organizational half honestly belongs to whoever deploys. Six languages.
 */
import type { LangCode } from '../translations';

export interface HealthClosingCopy {
  line1: string;
  line2: string;
  support: string;
}

const COPY: Record<LangCode, HealthClosingCopy> = {
  en: {
    line1: 'Protection is not a policy.',
    line2: 'It is a construction.',
    support:
      'Encryption field by field, access verified per action, events sealed as they happen, data that never leaves your infrastructure: this is the technical half of HIPAA, already built. The organizational half — risk analysis, procedures, training — belongs to whoever deploys, and no product can do it for them. One half cannot replace the other. But this half is already here.',
  },
  it: {
    line1: 'La protezione non è una policy.',
    line2: 'È una costruzione.',
    support:
      'Cifratura campo per campo, accessi verificati per azione, eventi sigillati mentre accadono, dati che non escono mai dalla tua infrastruttura: questa è la metà tecnica di HIPAA, già costruita. La metà organizzativa — analisi del rischio, procedure, formazione — appartiene a chi fa deployment, e nessun prodotto può farla al suo posto. Una metà non può sostituire l’altra. Ma questa metà è già qui.',
  },
  de: {
    line1: 'Schutz ist keine Richtlinie.',
    line2: 'Er ist eine Konstruktion.',
    support:
      'Verschlüsselung Feld für Feld, Zugriffe pro Aktion verifiziert, Ereignisse versiegelt während sie geschehen, Daten, die deine Infrastruktur nie verlassen: Das ist die technische Hälfte von HIPAA, bereits gebaut. Die organisatorische Hälfte — Risikoanalyse, Verfahren, Schulung — gehört dem, der betreibt, und kein Produkt kann sie ihm abnehmen. Eine Hälfte kann die andere nicht ersetzen. Aber diese Hälfte ist bereits hier.',
  },
  fr: {
    line1: 'La protection n’est pas une politique.',
    line2: 'C’est une construction.',
    support:
      'Chiffrement champ par champ, accès vérifiés par action, événements scellés pendant qu’ils se produisent, données qui ne sortent jamais de ton infrastructure : voilà la moitié technique de HIPAA, déjà construite. La moitié organisationnelle — analyse de risque, procédures, formation — appartient à qui déploie, et aucun produit ne peut la faire à sa place. Une moitié ne peut pas remplacer l’autre. Mais cette moitié est déjà là.',
  },
  es: {
    line1: 'La protección no es una política.',
    line2: 'Es una construcción.',
    support:
      'Cifrado campo por campo, accesos verificados por acción, eventos sellados mientras ocurren, datos que nunca salen de tu infraestructura: esta es la mitad técnica de HIPAA, ya construida. La mitad organizativa — análisis de riesgo, procedimientos, formación — pertenece a quien despliega, y ningún producto puede hacerla en su lugar. Una mitad no puede reemplazar a la otra. Pero esta mitad ya está aquí.',
  },
  pt: {
    line1: 'A proteção não é uma política.',
    line2: 'É uma construção.',
    support:
      'Cifragem campo por campo, acessos verificados por ação, eventos selados enquanto acontecem, dados que nunca saem da tua infraestrutura: esta é a metade técnica de HIPAA, já construída. A metade organizacional — análise de risco, procedimentos, formação — pertence a quem faz deployment, e nenhum produto pode fazê-la no seu lugar. Uma metade não pode substituir a outra. Mas esta metade já está aqui.',
  },
};

export function getHealthClosingCopy(lang: LangCode): HealthClosingCopy {
  return COPY[lang] ?? COPY.en;
}
