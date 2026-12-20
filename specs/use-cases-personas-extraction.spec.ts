/**
 * R3-T2 — persona pages EN extraction end-user contract (live HTTP, dev server).
 *
 * The six persona pages must become data-driven (copy in per-persona modules)
 * without changing what English visitors read by a single fragment. This is
 * the invisible-refactor turn of the use-cases i18n campaign: EN byte-exact
 * invariance IS the end-user contract, structure rows prove the extraction.
 *
 * Requires the dev server on http://localhost:4321 (override with BASE_URL).
 */
import { describe, test, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { extractVisibleText } from './support/html-text.mjs';
import { resolveBase } from './support/base-url.mjs';

const BASE = resolveBase();

async function getHtml(path: string): Promise<{ status: number; html: string }> {
  const res = await fetch(`${BASE}${path}`);
  return { status: res.status, html: await res.text() };
}

const personas: Array<{ key: string; quoteProbe: string }> = [
  { key: 'visionary-entrepreneur', quoteProbe: 'You need to validate fast and scale faster' },
  { key: 'cto', quoteProbe: 'You own speed, cost, and risk' },
  { key: 'solution-architect', quoteProbe: 'You design systems that last' },
  { key: 'tech-leader', quoteProbe: 'You own standards, onboarding, and code quality' },
  { key: 'developer', quoteProbe: 'Write one class. Everything else derives.' },
  { key: 'soc-team', quoteProbe: 'You watch the system, investigate incidents' },
];

const sharedTaglines = [
  'Turn ideas into infrastructure.',
  'Speed without lock-in.',
  'Architecture that survives.',
  'Conventions, not meetings.',
  'Ship code, not ceremony.',
  'Evidence, not promises.',
];

describe('EN invariance — extraction must not change what English visitors read', () => {
  // developer is deliberately absent: the dev-c canonization (2026-12-17) rewrote
  // its content by ratified copy mandate — invariance against the pre-canonization
  // rendering is meaningless by design. Byte-exactness of the canonized page is
  // owned by use-cases-developer-canonization.spec.ts (approved-baseline fixtures).
  // soc-team is likewise absent since 2026-12-19: the deep-treatment canonization
  // merged the seven proof sections into the page (feature-website-soc-deep-treatment)
  // — byte-exactness is owned by soc-team-canonical.spec.ts. The other four personas
  // visionary-entrepreneur is likewise absent since 2026-12-20: the deep-treatment
  // canonization merged the six proof sections into the page and cured the
  // fabrications (feature-website-visionary-deep-treatment) — byte-exactness is
  // owned by visionary-canonical.spec.ts. The drift was accounted
  // fragment-by-fragment before withdrawal: +6 proof sections (ratified preview
  // merge, user binding "senza perdere niente"), the scaffold/generate myth
  // corrected to the honest boot sequence ×6, present-tense tenant claims
  // corrected to roadmap-honest ×6, flip-a-config removed ×6, time-to-market
  // estimate label made symmetric ×6. The cto baseline was re-captured the same
  // day after its own accounting: 2 fragments, the VPAT self-scan truth frame
  // (compliance lane commit e32cc72) — zero unexplained drift. The other three
  // cto is likewise absent since 2026-12-20: the deep-treatment canonization
  // merged the seven proof sections into the page and cured the fabrications
  // (feature-website-cto-deep-treatment) — byte-exactness is owned by
  // cto-canonical.spec.ts. The drift was accounted fragment-by-fragment before
  // withdrawal: +248 fragments for the seven ratified proof sections (user
  // binding "senza perdere niente"), -36 removed and every one a ratified truth
  // cure: the invented ROI table dies whole (year-1 savings $212k–$520k
  // fabricated, compliance-prep-zero overclaim, asymmetric unlabeled
  // time-to-market — replaced by the honest sourced math of proof 7), the
  // industry-avg-6-weeks benchmark dies ×1 metric, the present-tense
  // multi-tenancy card claim rewritten to capability-today/enforcement-planned
  // per user doctrine 2026-12-20, multi-region and K8s claims limed to
  // anywhere-Docker-runs ×3, onboarding-in-hours replaced by the honest
  // conventions argument ×2, the fabricated community beneficiaries killed ×2,
  // the generator myth in FAQ F2 corrected ×1, multi-cloud-deploy and ADRs
  // chips killed (unverifiable) — the multi-tenancy chip STAYS because the
  // capability is production truth per the same doctrine. Zero unexplained drift.
  // keep full invariance; their baselines were deliberately re-captured after the
  // drift was accounted fragment-by-fragment: +16 compliance megamenu nav entries
  // (committed lane work), -2 quote fragments per page (invented testimonial —
  // user decision 2026-12-19, scope all-5). Zero unexplained drift.
  // The tech-leader baseline was re-captured on 2026-12-20 after the TL3
  // canonical merge (feature-website-tech-leader-deep-treatment), drift accounted
  // fragment-by-fragment before capture: +190 fragments for the seven ratified
  // proof sections and the cured copy (user binding "senza perdere niente"),
  // -44 removed and every one a ratified truth cure: the fake metrics dashboard
  // dies whole (12 fragments — '2 hours'/'100%'/'12+' fabrications and the panel
  // format itself), generate-crud CLI references die ×3, '@RBAC'/'@Auditable'
  // imprecise forms corrected to router-enforcement/'@AuditTrail' ×4, public-ADRs
  // chip and mentions die ×2, codemods die ×1, passkey overclaim dies ×1,
  // agentic-GUI present-tense cured to roadmap-honest ×5, 'Day 1 · Hour N'
  // fabricated timeboxes corrected to honest step labels ×4, 'onboarding in
  // hours' precision dies ×2, the bottomCta personal-onboarding promise dies ×1,
  // 'on every build' compliance cadence dies ×1, 'CRUD UI' corrected to 'CRUD
  // API' ×2. Zero unexplained drift. Byte-exactness of the merged page is
  // equally owned by tl-canonical.spec.ts.
  for (const { key } of personas.filter((p) => p.key !== 'developer' && p.key !== 'soc-team' && p.key !== 'visionary-entrepreneur' && p.key !== 'cto')) {
    test(`/en/use-cases/${key}/ visible text identical to pre-extraction baseline`, async () => {
      const baseline = JSON.parse(readFileSync(`specs/fixtures/persona-${key}-en-baseline.json`, 'utf8')) as {
        fragments: string[];
      };
      const { status, html } = await getHtml(`/en/use-cases/${key}/`);
      expect(status).toBe(200);
      expect(extractVisibleText(html)).toEqual(baseline.fragments);
    });
  }
});

describe('structure — persona copy lives in per-page modules, not hardcoded in templates', () => {
  for (const { key, quoteProbe } of personas) {
    test(`${key}: module exists with en entry, page no longer hardcodes copy`, () => {
      const modulePath = `src/i18n/use-cases/pages/${key}.ts`;
      expect(existsSync(modulePath)).toBe(true);
      const moduleSrc = readFileSync(modulePath, 'utf8');
      expect(moduleSrc).toMatch(/\ben\s*:/);
      expect(moduleSrc).toContain(quoteProbe);

      const pageSrc = readFileSync(`src/pages/[lang]/use-cases/${key}.astro`, 'utf8');
      expect(pageSrc).not.toContain(quoteProbe);
    });

    test(`${key}: sibling persona nav copy is not hardcoded in the page`, () => {
      const pageSrc = readFileSync(`src/pages/[lang]/use-cases/${key}.astro`, 'utf8');
      for (const tagline of sharedTaglines) {
        expect(pageSrc).not.toContain(`'${tagline}'`);
        expect(pageSrc).not.toContain(`>${tagline}<`);
      }
    });
  }
});
