/**
 * The investor document catalog — the manifest contract between W3 (library
 * page renders this) and W4 (R2 objects must exist under these exact keys,
 * plus the pre-built `primebrick-investor-pack.zip` bundle).
 *
 * `VC - AIC.pdf` is deliberately EXCLUDED (user-ratified Q1/Q5): internal
 * target-VC material, not part of the shared pack.
 * Titles stay in the original English (they are the documents' own titles);
 * descriptions are localized ×6 in the translations file.
 */

export interface CatalogEntry {
  /** R2 object key — also the download endpoint segment. */
  key: string;
  /** Display title — the document's own title. */
  title: string;
  /** i18n lookup key inside the translations library namespace. */
  descKey: string;
}

export const INVESTOR_CATALOG: CatalogEntry[] = [
  { key: 'PrimeBrick_OnePager-v8.pdf', title: 'One-Pager', descKey: 'onepager' },
  { key: 'Visionary-Entrepreneur-v2_2.pdf', title: 'Visionary Entrepreneur', descKey: 'visionary' },
  { key: 'Why-Brick-Builders-Win-v1_2.pdf', title: 'Why Brick Builders Win', descKey: 'builders' },
  { key: 'The-PrimeBrick-Economy-Business-Models-v1.pdf', title: 'The PrimeBrick Economy — Business Models', descKey: 'economy' },
  { key: 'PrimeBrick-Economy-Shorter-For-Investors-v2_2.pdf', title: 'The PrimeBrick Economy — Investor Summary', descKey: 'economyShort' },
  { key: 'Why-Now-v2.pdf', title: 'Why Now', descKey: 'whynow' },
  { key: 'The-Funding-Math-v2.pdf', title: 'The Funding Math', descKey: 'funding' },
  { key: 'Enterprise-Foundations-v1.pdf', title: 'Enterprise Foundations', descKey: 'enterprise' },
];

export const BUNDLE_KEY = 'primebrick-investor-pack.zip';
