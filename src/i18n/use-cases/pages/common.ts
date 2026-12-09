import type { LangCopy } from '../types';

// Chrome copy shared by all six persona pages — extracted once so the
// translations can never drift apart across pages.
export interface PersonaPageCommonCopy {
  getInTouch: string;
  readDocs: string;
  previousPersona: string;
  nextPersona: string;
  whatChangesTitle: string;
  capabilitiesTitle: string;
}

export const personaPageCommonCopy: LangCopy<PersonaPageCommonCopy> = {
  en: {
    getInTouch: 'Get in touch',
    readDocs: 'Read the docs',
    previousPersona: 'Previous persona',
    nextPersona: 'Next persona',
    whatChangesTitle: 'What changes for you',
    capabilitiesTitle: "Capabilities you'll use",
  },
  it: {
    getInTouch: 'Contattaci',
    readDocs: 'Leggi la documentazione',
    previousPersona: 'Profilo precedente',
    nextPersona: 'Profilo successivo',
    whatChangesTitle: 'Cosa cambia per te',
    capabilitiesTitle: 'Le funzionalità che userai',
  },
};
