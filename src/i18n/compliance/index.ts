import type { LangCode } from '../translations';
import type { ComplianceCopy } from './types';
import { en, it } from './copy-en-it';
import { de, es, pt, fr } from './copy-rest';

const all: Record<LangCode, ComplianceCopy> = { en, it, de, es, pt, fr };

export function getComplianceCopy(lang: LangCode): ComplianceCopy {
  return all[lang] ?? en;
}

export type { ComplianceKey, SectorKey, TileCopy, SectorCopy, ComplianceCopy } from './types';
