import type { LangCode } from '../translations';

export type PersonaKey =
  | 'visionary-entrepreneur'
  | 'cto'
  | 'solution-architect'
  | 'tech-leader'
  | 'developer'
  | 'soc-team';

export interface PersonaCopy {
  name: string;
  tagline: string;
  description: string;
}

export type PersonasCopy = Record<PersonaKey, PersonaCopy>;

export interface HubCopy {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
  explore: string;
  howItWorksTitle: string;
  steps: Array<{ title: string; body: string }>;
  ctaTitle: string;
  ctaBody: string;
  ctaPrimary: string;
  ctaContact: string;
}

export interface MenuCopy {
  allUseCases: string;
}

// EN is the canonical mandatory language; every other language is added
// by its own campaign wave and falls back to EN until it lands.
export type LangCopy<T> = { en: T } & Partial<Record<Exclude<LangCode, 'en'>, T>>;
