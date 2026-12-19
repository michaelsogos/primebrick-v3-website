import type { LangCode } from '../translations';

/** Compliance family copy types — the scalable content asset shared by
 *  the megamenu tiles and the overview catalog (write once, use in both). */

export type ComplianceKey =
  // Privacy & Data Protection
  | 'gdpr' | 'ccpa-cpra' | 'iso-27701' | 'iso-27018' | 'iso-27555' | 'eu-data-act'
  // Sec IT — Security & Cyber Resilience
  | 'iso-27001' | 'iso-27002' | 'iso-27017' | 'soc-2' | 'nist-csf' | 'cisa-ztmm' | 'nis2' | 'owasp' | 'cra'
  // Health
  | 'hipaa'
  // FinTech
  | 'glba' | 'pci-dss' | 'dora'
  // Education
  | 'ferpa'
  // AI Governance
  | 'ai-act' | 'iso-42001' | 'iso-23894' | 'iso-42005' | 'nist-ai-rmf'
  // Accessibility
  | 'wcag' | 'vpat' | 'section-508' | 'en-301-549';

export type SectorKey = 'privacy' | 'sec-it' | 'health' | 'fintech' | 'education' | 'ai-governance' | 'accessibility';

export interface TileCopy {
  /** display name — proper noun, identical across languages but kept per-lang for flexibility */
  name: string;
  tagline: string;
  desc: string;
}

export interface SectorCopy {
  name: string;
  intro: string;
}

export interface MenuCopy {
  trigger: string;
  allCompliances: string;
  /** short menu taglines (3-6 words) — the megamenu tile descriptor, one per sector page */
  sectorTaglines: Record<SectorKey, string>;
}

export interface OverviewCopy {
  metaTitle: string;
  metaDescription: string;
  badge: string;
  heroTitle: string;
  heroSubtitle: string;
}

export interface ComplianceCopy {
  menu: MenuCopy;
  overview: OverviewCopy;
  sectors: Record<SectorKey, SectorCopy>;
  tiles: Record<ComplianceKey, TileCopy>;
}

export type LangCopy<T> = Record<LangCode, T> & { en: T };
