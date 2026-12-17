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
  de: {
    getInTouch: 'Kontaktiere uns',
    readDocs: 'Lies die Dokumentation',
    previousPersona: 'Vorheriges Profil',
    nextPersona: 'Nächstes Profil',
    whatChangesTitle: 'Was sich für dich ändert',
    capabilitiesTitle: 'Diese Funktionen wirst du nutzen',
  },
  es: {
    getInTouch: 'Contáctanos',
    readDocs: 'Lee la documentación',
    previousPersona: 'Perfil anterior',
    nextPersona: 'Perfil siguiente',
    whatChangesTitle: 'Qué cambia para ti',
    capabilitiesTitle: 'Las funcionalidades que usarás',
  },
  pt: {
    getInTouch: 'Contacta-nos',
    readDocs: 'Lê a documentação',
    previousPersona: 'Perfil anterior',
    nextPersona: 'Perfil seguinte',
    whatChangesTitle: 'O que muda para ti',
    capabilitiesTitle: 'As funcionalidades que vais usar',
  },
  fr: {
    getInTouch: 'Contacte-nous',
    readDocs: 'Lis la documentation',
    previousPersona: 'Profil précédent',
    nextPersona: 'Profil suivant',
    whatChangesTitle: 'Ce qui change pour toi',
    capabilitiesTitle: 'Les fonctionnalités que tu utiliseras',
  },
};
