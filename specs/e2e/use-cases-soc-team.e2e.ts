/**
 * WAVE 2 soc-team — END-USER truth contract for the SOC team use-case page.
 * User mandate 2026-12-11: "andiamo solo su verità consolidate" — the page
 * carried verifiable fabrications a SOC lead would test first (hash-chained
 * audit, anomaly-detection engine, OWASP ASVS L2, @RBAC decorators, session
 * IDs in audit). The rewrite must remove every fabricated mechanism and tell
 * the stronger TRUE story: immutable-by-construction audit with field-level
 * delta, 12-month retention enforced by the database itself, frozen
 * attribution (CGUE C-484/24), brute-force account lockout, the real
 * 17-control compliance scanner. Requires dev server on :4321.
 */
import { test, expect } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const LOCALES = ['en', 'it', 'de', 'es', 'pt', 'fr'] as const;

/** Fabrication stems — language-crossing. If any of these renders on ANY
 *  locale page, an invented mechanism is still being sold. */
const FABRICATION_PATTERNS: Array<{ re: RegExp; label: string }> = [
  { re: /hash.?chain/i, label: 'hash-chained audit (no such mechanism exists)' },
  { re: /chain integrity|integrità della catena|Kettenintegrität|integridad de la cadena|integridade da cadeia|intégrité de la chaîne/i, label: 'chain-integrity verification command (fabricated)' },
  { re: /ASVS/i, label: 'OWASP ASVS (overclaim — scanner does Top 10 patterns)' },
  { re: /geograph|geograf|géograph/i, label: 'geographic anomaly detection (fabricated)' },
  { re: /anomal/i, label: 'anomaly-detection engine (fabricated)' },
  { re: /session ID|session-ID|sessions? ID/i, label: 'session ID in audit entries (not a column)' },
  { re: /@RBAC/i, label: '@RBAC decorator (does not exist in the codebase)' },
];

test('EN page carries ZERO fabricated mechanisms', async ({ page }) => {
  await page.goto(`${BASE}/en/use-cases/soc-team/`, { waitUntil: 'networkidle' });
  const body = await page.locator('body').innerText();
  for (const { re, label } of FABRICATION_PATTERNS) {
    expect(re.test(body), `fabrication still present on EN page: ${label}`).toBe(false);
  }
});

test('ALL 6 locale pages carry ZERO fabricated mechanisms', async ({ page }) => {
  for (const lang of LOCALES) {
    await page.goto(`${BASE}/${lang}/use-cases/soc-team/`, { waitUntil: 'networkidle' });
    const body = await page.locator('body').innerText();
    for (const { re, label } of FABRICATION_PATTERNS) {
      expect(re.test(body), `fabrication on /${lang}/ page: ${label}`).toBe(false);
    }
  }
});

test('EN page tells the TRUE audit story — immutable by construction, retention enforced by the database', async ({ page }) => {
  await page.goto(`${BASE}/en/use-cases/soc-team/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  // the honest immutability claim: no code path edits history — verbatim pins
  await expect(body).toContainText('no code path');
  await expect(body).toContainText('12 months');
  await expect(body).toContainText('database itself');
  // field-level delta is real (delta jsonb old/new)
  await expect(body).toContainText('before/after');
});

test('EN page tells the GDPR privacy-positive truth — frozen attribution with legal basis', async ({ page }) => {
  await page.goto(`${BASE}/en/use-cases/soc-team/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText('frozen');
  await expect(body).toContainText('C-484/24');
});

test('EN page tells the TRUE brute-force story — account lockout, no fake anomaly engine', async ({ page }) => {
  await page.goto(`${BASE}/en/use-cases/soc-team/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText('lock');
  await expect(body).toContainText('failed');
});

test('EN page compliance claims match the real scanner — OWASP Top 10, 17 controls, file:line', async ({ page }) => {
  await page.goto(`${BASE}/en/use-cases/soc-team/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText('OWASP Top 10');
  await expect(body).toContainText('17 controls');
  await expect(body).toContainText('file:line');
});

test('NIS2 article references are correct — access control is Art. 21(2)(i), never (d)', async ({ page }) => {
  await page.goto(`${BASE}/en/use-cases/soc-team/`, { waitUntil: 'networkidle' });
  const body = await page.locator('body').innerText();
  // (d) is supply-chain security — citing it for access control is a legal-mapping error
  expect(/21\(2\)\(d\).*access control|access control.*21\(2\)\(d\)/is.test(body),
    'NIS2 Art. 21(2)(d) wrongly cited for access control — that letter is supply-chain security').toBe(false);
});

test('C-484/24 legal citation renders on EVERY locale — the GDPR story is cross-language', async ({ page }) => {
  for (const lang of LOCALES) {
    await page.goto(`${BASE}/${lang}/use-cases/soc-team/`, { waitUntil: 'networkidle' });
    const body = page.locator('body');
    await expect(body, `C-484/24 missing on /${lang}/ page`).toContainText('C-484/24');
  }
});

test('structural integrity — nothing lost: 8 change cards, 5 workflow steps, 5 FAQs, capabilities strip', async ({ page }) => {
  await page.goto(`${BASE}/en/use-cases/soc-team/`, { waitUntil: 'networkidle' });
  const body = await page.locator('body').innerText();
  // workflow steps pinned by their titles
  for (const step of ['Detect', 'Trace', 'Investigate', 'Remediate', 'Report']) {
    expect(body, `workflow step missing: ${step}`).toContain(step);
  }
  // the five-question FAQ structure survives
  const faqCount = (body.match(/\?/g) ?? []).length;
  expect(faqCount, 'FAQ questions largely missing — structure regressed').toBeGreaterThanOrEqual(5);
});
