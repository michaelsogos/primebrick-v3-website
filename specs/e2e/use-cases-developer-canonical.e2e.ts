/**
 * CANONICAL developer page — END-USER truth contract (browser level).
 *
 * Born as the rewrite of use-cases-developer-variants.e2e.ts at the dev-c
 * canonization (2026-12-17): the preview pipeline ended — dev-c won by copy
 * mandate and IS now the canonical /use-cases/developer/ page; the variant
 * routes are dead. The variant-spine tests died with them. What survives is
 * the reason the file existed: the audit (plan: feature-website-content-review.md,
 * census WAVE 2 developer) condemned the pre-canonization page's central
 * mechanism as fabricated — `generate-crud` does not exist, `@RBAC` does not
 * exist, multi-tenancy does not exist, the agentic-GUI-codegen story does not
 * exist. The canonical page must carry ZERO of those markers forever, in a
 * real browser, and show the REAL API and the REAL workflow.
 *
 * Content byte-exactness is NOT pinned here — the static canonization spec
 * (specs/use-cases-developer-canonization.spec.ts) owns the 1463-fragment
 * byte-exact baseline per language. Browser-level layout breathing is owned
 * by dev-c-proof-spacing.e2e.ts. This file pins what neither static analysis
 * nor fragments can: what a real browser renders must never reintroduce an
 * invented mechanism.
 */
import { test, expect } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const LOCALES = ['en', 'it'] as const;
const CANONICAL = (lang: string) => `${BASE}/${lang}/use-cases/developer/`;

/** Fabrication stems — language-crossing. If any of these renders on the
 *  canonical page, an invented mechanism is being sold again. */
const FABRICATION_PATTERNS: Array<{ re: RegExp; label: string }> = [
  { re: /generate-crud/i, label: 'generate-crud CLI (does not exist)' },
  { re: /@RBAC/i, label: '@RBAC decorator (does not exist in the codebase)' },
  { re: /@Field\(/i, label: '@Field decorator (fabricated API — real is @Column)' },
  { re: /multi-tenancy|multitenancy|multi-tenant/i, label: 'multi-tenancy (documented as future-proofing only)' },
  { re: /tamper-evident|tamper evident/i, label: 'tamper-evident audit (overclaim — immutable by construction, not cryptographic)' },
  { re: /protected regions/i, label: 'protected regions in regeneration (no generator exists)' },
  { re: /14 files|14 file/i, label: '"14 files created" (fabricated specificity)' },
  { re: /12 scaffolded/i, label: '"12 scaffolded tests" (fabricated specificity)' },
  { re: /alibaba/i, label: 'Alibaba Cloud ACK (no docs evidence)' },
  // ECS/EKS are uppercase acronyms — case-sensitive word-boundary matching, or
  // "weeks" false-positives on /eks/i (probe lesson 2026-12-11).
  { re: /\bECS\b|\bEKS\b|\bCloud Run\b|\bContainer Apps\b/, label: 'cloud deploy target list (no docs evidence)' },
];

test('canonical page × locales render 200 with ZERO fabricated mechanisms', async ({ page }) => {
  for (const lang of LOCALES) {
    const res = await page.goto(CANONICAL(lang), { waitUntil: 'networkidle' });
    expect(res?.status(), `${lang} canonical route must render`).toBe(200);
    const body = await page.locator('body').innerText();
    for (const { re, label } of FABRICATION_PATTERNS) {
      expect(re.test(body), `fabrication on /${lang}/use-cases/developer/: ${label}`).toBe(false);
    }
  }
});

test('canonical page shows the REAL entity API — never the fabricated one', async ({ page }) => {
  await page.goto(CANONICAL('en'), { waitUntil: 'networkidle' });
  const html = await page.locator('body').innerHTML();
  // the real decorator vocabulary (verified: emailsender/email_template_entity.ts)
  expect(html).toContain('@Column');
  expect(html).toContain('EntityBase');
  expect(html).toContain('@Entity');
});

test('canonical page tells the REAL developer workflow — no generation step anywhere', async ({ page }) => {
  await page.goto(CANONICAL('en'), { waitUntil: 'networkidle' });
  const body = await page.locator('body').innerText();
  // the honest core: you write one entity class and the rest derives
  expect(body).toMatch(/deriv/i);
  // the real cache story appears somewhere (TTL in milliseconds, honest semantics)
  expect(body).toMatch(/@Cached\(300_000\)/);
});

test('canonical page carries the invented-quote-free contract — no persona testimonial fabrication', async ({ page }) => {
  for (const lang of LOCALES) {
    await page.goto(CANONICAL(lang), { waitUntil: 'networkidle' });
    const body = await page.locator('body').innerText();
    expect(body).not.toMatch(/Senior developer, SaaS startup/);
  }
});
