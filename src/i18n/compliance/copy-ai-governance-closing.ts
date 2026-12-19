/**
 * AI-governance closing copy — the closing thesis block of the
 * ai-governance sector page (plan P25). The partial-strong frame captured:
 * the laws are young, the control is built — and the support text carries
 * the honesty about what belongs to organizations. ×6 languages.
 */
import type { LangCode } from '../translations';

export interface AiGovernanceClosingCopy {
  line1: string;
  line2: string;
  support: string;
}

const en: AiGovernanceClosingCopy = {
  line1: 'The laws are young.',
  line2: 'The control is already built.',
  support:
    'You have seen the same architecture answer five frameworks: a confirmation gate the action can never bypass, a loop bounded by construction, conversations with an owner and an end, evidence written as it happens, inference inside your own boundary. What the laws demand beyond this — roles, procedures, assessments, competence — belongs to organizations, and no software can perform it for them. The next AI law will ask for exactly this architecture — and it is already running.',
};

const it: AiGovernanceClosingCopy = {
  line1: 'Le leggi sono giovani.',
  line2: 'Il controllo è già costruito.',
  support:
    'Hai visto la stessa architettura rispondere a cinque framework: un cancello di conferma che l’azione non scavalca mai, un loop limitato per costruzione, conversazioni con un proprietario e una fine, evidenza scritta mentre accade, inferenza dentro il tuo stesso confine. Ciò che le leggi chiedono oltre a questo — ruoli, procedure, valutazioni, competenza — appartiene alle organizzazioni, e nessun software può farlo al posto loro. La prossima legge sull’AI chiederà esattamente questa architettura — e sta già girando.',
};

const de: AiGovernanceClosingCopy = {
  line1: 'Die Gesetze sind jung.',
  line2: 'Die Kontrolle ist bereits gebaut.',
  support:
    'Du hast dieselbe Architektur auf fünf Frameworks antworten sehen: ein Bestätigungstor, das die Aktion nie umgeht, eine durch Konstruktion begrenzte Schleife, Konversationen mit einem Eigentümer und einem Ende, Evidenz geschrieben, während sie geschieht, Inferenz innerhalb deiner eigenen Grenze. Was die Gesetze darüber hinaus verlangen — Rollen, Verfahren, Bewertungen, Kompetenz — gehört Organisationen, und keine Software kann es für sie leisten. Das nächste KI-Gesetz wird genau diese Architektur verlangen — und sie läuft bereits.',
};

const fr: AiGovernanceClosingCopy = {
  line1: 'Les lois sont jeunes.',
  line2: 'Le contrôle est déjà construit.',
  support:
    'Tu as vu la même architecture répondre à cinq frameworks : une porte de confirmation que l’action ne contourne jamais, une boucle bornée par construction, des conversations avec un propriétaire et une fin, des preuves écrites pendant qu’elles arrivent, l’inférence à l’intérieur de ta propre frontière. Ce que les lois exigent au-delà — rôles, procédures, évaluations, compétence — appartient aux organisations, et aucun logiciel ne peut le faire à leur place. La prochaine loi sur l’IA demandera exactement cette architecture — et elle tourne déjà.',
};

const es: AiGovernanceClosingCopy = {
  line1: 'Las leyes son jóvenes.',
  line2: 'El control ya está construido.',
  support:
    'Has visto la misma arquitectura responder a cinco frameworks: una puerta de confirmación que la acción nunca salta, un bucle limitado por construcción, conversaciones con un propietario y un fin, evidencia escrita mientras ocurre, inferencia dentro de tu propia frontera. Lo que las leyes exigen más allá de esto — roles, procedimientos, evaluaciones, competencia — pertenece a las organizaciones, y ningún software puede hacerlo en su lugar. La próxima ley de IA pedirá exactamente esta arquitectura — y ya está corriendo.',
};

const pt: AiGovernanceClosingCopy = {
  line1: 'As leis são jovens.',
  line2: 'O controlo já está construído.',
  support:
    'Viste a mesma arquitetura responder a cinco frameworks: um portão de confirmação que a ação nunca salta, um loop limitado por construção, conversas com um proprietário e um fim, evidência escrita enquanto acontece, inferência dentro da tua própria fronteira. O que as leis exigem para além disto — papéis, procedimentos, avaliações, competência — pertence às organizações, e nenhum software pode fazê-lo no lugar delas. A próxima lei de IA vai pedir exatamente esta arquitetura — e já está a correr.',
};

const MAP: Record<LangCode, AiGovernanceClosingCopy> = { en, it, de, fr, es, pt };

export function getAiGovernanceClosingCopy(lang: LangCode): AiGovernanceClosingCopy {
  return MAP[lang] ?? en;
}
