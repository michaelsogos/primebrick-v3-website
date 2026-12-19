import type { ComplianceKey, SectorKey } from './types';

/** Sector structure constants — the single source of truth for the 2-level IA
 *  (user-ratified Part P 2026-12-18): L1 overview, L2 the 7 sector pages.
 *  Consumed by the megamenu and the sector page template; the overview keeps
 *  its own frozen copy (user constraint: the reference aesthetic is untouchable). */

export const SECTOR_ORDER: SectorKey[] = ['privacy', 'sec-it', 'health', 'fintech', 'education', 'ai-governance', 'accessibility'];

/** sector key → URL slug: /[lang]/compliance/{slug}/ */
export const SECTOR_SLUG: Record<SectorKey, string> = {
  privacy: 'privacy',
  'sec-it': 'security',
  health: 'health',
  fintech: 'fintech',
  education: 'education',
  'ai-governance': 'ai-governance',
  accessibility: 'accessibility',
};

/** sector key → its acronym sections, in ratified inventory order — anchors
 *  are the ComplianceKey verbatim (/compliance/security/#iso-27001). */
export const SECTOR_MEMBERS: Record<SectorKey, ComplianceKey[]> = {
  privacy: ['gdpr', 'ccpa-cpra', 'iso-27701', 'iso-27018', 'iso-27555', 'eu-data-act'],
  'sec-it': ['iso-27001', 'iso-27002', 'iso-27017', 'soc-2', 'nist-csf', 'cisa-ztmm', 'nis2', 'owasp', 'cra'],
  health: ['hipaa'],
  fintech: ['glba', 'pci-dss', 'dora'],
  education: ['ferpa'],
  'ai-governance': ['ai-act', 'iso-42001', 'iso-23894', 'iso-42005', 'nist-ai-rmf'],
  accessibility: ['wcag', 'vpat', 'section-508', 'en-301-549'],
};

export const SECTOR_ACCENT: Record<SectorKey, string> = {
  privacy: 'blue',
  'sec-it': 'rose',
  health: 'emerald',
  fintech: 'amber',
  education: 'violet',
  'ai-governance': 'sky',
  accessibility: 'cyan',
};

/** lucide-style inner SVG content per sector — sector-level identity. */
export const SECTOR_ICON: Record<SectorKey, string> = {
  privacy: '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  'sec-it': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  health: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>',
  fintech: '<path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/>',
  education: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
  'ai-governance': '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2"/>',
  accessibility: '<circle cx="12" cy="4.5" r="2"/><path d="M12 7v6M12 13l-4 7M12 13l4 7M5 10h14"/>',
};
