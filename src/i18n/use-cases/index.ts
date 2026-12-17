import type { LangCode } from '../translations';
import type { HubCopy, MenuCopy, PersonasCopy, LangCopy } from './types';
import { personasCopy } from './personas';
import { hubCopy } from './hub';
import { menuCopy } from './menu';

export function pickLang<T>(copy: LangCopy<T>, lang: LangCode): T {
  return (copy as Partial<Record<LangCode, T>>)[lang] ?? copy.en;
}

export function getPersonasCopy(lang: LangCode): PersonasCopy {
  return pickLang(personasCopy, lang);
}

export function getHubCopy(lang: LangCode): HubCopy {
  return pickLang(hubCopy, lang);
}

export function getMenuCopy(lang: LangCode): MenuCopy {
  return pickLang(menuCopy, lang);
}

export type { PersonaKey, PersonaCopy, PersonasCopy, HubCopy, MenuCopy } from './types';
