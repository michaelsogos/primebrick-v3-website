/**
 * Business-email gate (L2) — curated datasets, no reinvented wheels:
 *   @visulima/free-email-domains       ~4.4k free providers (gmail, outlook, …)
 *   @visulima/disposable-email-domains throwaway providers (mailinator, …)
 *
 * The gate is deliberately server-side: the client island carries only a
 * small obvious subset for instant UX feedback.
 *
 * IMPORTS MUST use the `/edge` subpath: the main entry loads the dataset
 * through `node:fs`, which does not exist in workerd — the loader then
 * fails SILENTLY and detection disables itself (every address classifies
 * as business). The edge entry bundles the dataset as a JSON module and
 * works identically in node (vitest) and workerd (production). Live-spec
 * evidence: gmail.com passed the gate with the main entry (502 instead
 * of non_business_email) while unit tests were green in node.
 */
import { isFreeEmail } from '@visulima/free-email-domains/edge';
import { isDisposableEmail } from '@visulima/disposable-email-domains/edge';

export type EmailClass = 'business' | 'free' | 'disposable' | 'malformed';

export function classifyEmail(email: string): EmailClass {
  try {
    if (typeof email !== 'string') return 'malformed';
    const clean = email.trim().toLowerCase();
    const at = clean.lastIndexOf('@');
    if (at <= 0 || at === clean.length - 1) return 'malformed';
    const domain = clean.slice(at + 1);
    if (!domain.includes('.')) return 'malformed';

    if (isDisposableEmail(clean)) return 'disposable';
    if (isFreeEmail(clean)) return 'free';
    return 'business';
  } catch {
    return 'malformed';
  }
}

export function isBusinessEmail(email: string): boolean {
  return classifyEmail(email) === 'business';
}
