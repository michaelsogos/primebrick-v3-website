/**
 * Polyglot comparison — seven-language browser contract on the real docker-dev stack.
 *
 * The tab strip is dead. TypeScript is always visible as the canonical
 * reference pane; the comparison language is chosen through a dropdown,
 * default Python. Side-by-side only where the width allows it with real
 * word-wrap; otherwise stacked. Java and Kotlin are real only for the S3
 * vendor consumer against the Primebrick perimeter — everything else is the
 * designed localized Coming soon state.
 */
import { expect, test, type Locator, type Page } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const PAGE = (lang: string) => `${BASE}/${lang}/use-cases/developer/`;

const ALL_SLUGS = [
  'hero-entity',
  'zero-gen',
  'entity-fe',
  'relatability',
  'ref-display',
  'cascade',
  'data-protection',
  'iana-write-once',
  'behaviors',
  'caching',
  'openapi-source',
  'events-config',
  'sse-route',
  'typed-errors',
  'mfa-delete-hook',
  'writemode',
  's3-client',
];

const DROPDOWN: Array<{ key: string; label: string; brand: string }> = [
  { key: 'py', label: 'Python', brand: '#3776AB' },
  { key: 'cs', label: 'C#', brand: '#390091' },
  { key: 'rs', label: 'Rust', brand: '#DEA584' },
  { key: 'go', label: 'Go', brand: '#00ADD8' },
  { key: 'java', label: 'Java', brand: '#ED8B00' },
  { key: 'kt', label: 'Kotlin', brand: '#7F52FF' },
];

function root(page: Page, slug: string): Locator {
  return page.locator(`[data-polyglot-example="${slug}"]`);
}

function dropdownTrigger(page: Page, slug: string): Locator {
  return root(page, slug).locator('[data-language-dropdown]').first();
}

async function selectLanguage(page: Page, slug: string, label: string) {
  await dropdownTrigger(page, slug).click();
  const listbox = root(page, slug).locator('[role="listbox"]');
  await expect(listbox).toBeVisible();
  await listbox.locator('[role="option"]', { hasText: label }).first().click();
}

async function expectMarkers(loc: Locator, markers: string[]) {
  for (const marker of markers) {
    await expect(loc, `panel must contain ${marker}`).toContainText(marker);
  }
}

test('every TypeScript preview renders the comparison: canonical TypeScript pane and default Python pane simultaneously visible', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  for (const slug of ALL_SLUGS) {
    const block = root(page, slug);
    await expect(block, `${slug} comparison root must exist`).toBeAttached();
    const tsPane = block.locator('[data-pane="ts"]');
    const otherPane = block.locator('[data-pane="other"]');
    await expect(tsPane, `${slug} TypeScript pane must be visible`).toBeVisible();
    await expect(otherPane, `${slug} comparison pane must be visible`).toBeVisible();
    await expect(tsPane.locator('[data-example-lang="ts"]'), `${slug} TypeScript pane must carry real code`).toBeVisible();
    await expect(dropdownTrigger(page, slug), `${slug} dropdown trigger must exist`).toBeVisible();
    await expect(dropdownTrigger(page, slug), `${slug} dropdown must default to Python`).toContainText('Python');
    const badge = tsPane.locator('[data-pane-badge]');
    await expect(badge, `${slug} TypeScript pane must be labeled`).toContainText('TypeScript');
  }
});

test('the tab strip is dead: no tab or tablist role survives in the browser', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  await expect(page.locator('[role="tablist"]')).toHaveCount(0);
  await expect(page.locator('[role="tab"]')).toHaveCount(0);
});

test('the dropdown lists exactly six non-TypeScript languages in the ratified order with labels and brand colors', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  await dropdownTrigger(page, 'hero-entity').click();
  const listbox = root(page, 'hero-entity').locator('[role="listbox"]');
  await expect(listbox).toBeVisible();
  const options = listbox.locator('[role="option"]');
  await expect(options).toHaveCount(6);
  for (const [index, language] of DROPDOWN.entries()) {
    const option = options.nth(index);
    await expect(option).toContainText(language.label);
    await expect(option).toHaveAttribute('data-language', language.key);
    await expect(option).toHaveAttribute('data-brand-color', language.brand);
  }
});

test('selecting a language swaps the comparison pane while TypeScript stays visible — the pedagogical contract', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  await selectLanguage(page, 's3-client', 'Rust');
  const block = root(page, 's3-client');
  await expect(block.locator('[data-pane="ts"]'), 'TypeScript must stay visible beside the selection').toBeVisible();
  await expectMarkers(block.locator('[data-pane="ts"]'), ['PutObjectCommand']);
  await expectMarkers(block.locator('[data-pane="other"]'), ['aws_sdk_s3', 'force_path_style']);
  await expect(dropdownTrigger(page, 's3-client')).toContainText('Rust');
});

test('Java and Kotlin S3 consumers activate with real vendor markers against the platform perimeter', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  await selectLanguage(page, 's3-client', 'Java');
  const javaPane = root(page, 's3-client').locator('[data-pane="other"]');
  await expectMarkers(javaPane, ['endpointOverride', 'forcePathStyle', 'AwsBasicCredentials', '/svc/storage/s3']);

  await selectLanguage(page, 's3-client', 'Kotlin');
  const kotlinPane = root(page, 's3-client').locator('[data-pane="other"]');
  await expectMarkers(kotlinPane, ['aws.sdk.kotlin', 'forcePathStyle', 'Url.parse', 'ByteStream.fromBytes', '/svc/storage/s3']);
});

test('missing language surfaces show the designed Coming soon state beside TypeScript instead of fabricated code', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  for (const [slug, label] of [
    ['hero-entity', 'Java'],
    ['caching', 'Kotlin'],
    ['behaviors', 'Go'],
  ] as const) {
    await selectLanguage(page, slug, label);
    const pane = root(page, slug).locator('[data-pane="other"]');
    await expect(pane.locator('[data-coming-soon]'), `${slug} ${label} must be the designed placeholder`).toBeVisible();
    await expect(pane, `${slug} placeholder must name ${label}`).toContainText(label);
    await expect(pane, `${slug} placeholder must say Coming soon`).toContainText('Coming soon');
    await expect(pane, `${slug} placeholder must not fabricate entity code`).not.toContainText('@entity');
    await expect(root(page, slug).locator('[data-pane="ts"]'), `${slug} TypeScript must stay visible`).toBeVisible();
  }
});

test('dropdown keyboard contract: open, navigate, select, escape', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  const trigger = dropdownTrigger(page, 'hero-entity');
  await trigger.focus();
  await page.keyboard.press('Enter');
  const listbox = root(page, 'hero-entity').locator('[role="listbox"]');
  await expect(listbox).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(trigger).toContainText('C#');
  await expect(listbox).toBeHidden();

  await trigger.click();
  await expect(root(page, 'hero-entity').locator('[role="listbox"]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(root(page, 'hero-entity').locator('[role="listbox"]')).toBeHidden();
});

test('mobile width keeps every example inside the viewport with panes stacked and word-wrap instead of horizontal scroll', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  for (const slug of ALL_SLUGS) {
    const metrics = await root(page, slug).evaluate((el) => {
      const tsPane = el.querySelector<HTMLElement>('[data-pane="ts"]');
      const otherPane = el.querySelector<HTMLElement>('[data-pane="other"]');
      if (!tsPane || !otherPane) return null;
      const tsRect = tsPane.getBoundingClientRect();
      const otherRect = otherPane.getBoundingClientRect();
      let maxCodeOverflow = 0;
      for (const pre of Array.from(el.querySelectorAll('pre'))) {
        maxCodeOverflow = Math.max(maxCodeOverflow, pre.scrollWidth - pre.clientWidth);
      }
      return {
        right: el.getBoundingClientRect().right,
        viewport: window.innerWidth,
        rootScrollWidth: el.scrollWidth,
        rootClientWidth: el.clientWidth,
        stacked: tsRect.bottom <= otherRect.top + 2,
        maxCodeOverflow,
      };
    });
    expect(metrics, `${slug} mobile geometry must exist`).not.toBeNull();
    expect(metrics!.right, `${slug} must not escape the 390px viewport`).toBeLessThanOrEqual(metrics!.viewport + 1);
    expect(metrics!.rootScrollWidth, `${slug} must not overflow its own mobile box`).toBeLessThanOrEqual(metrics!.rootClientWidth + 1);
    expect(metrics!.stacked, `${slug} panes must stack vertically at 390px — TypeScript above the comparison`).toBe(true);
    expect(metrics!.maxCodeOverflow, `${slug} code must word-wrap instead of scrolling horizontally`).toBeLessThanOrEqual(1);
  }
});

test('Italian page localizes the dropdown contract and keeps the Python default', async ({ page }) => {
  await page.goto(PAGE('it'), { waitUntil: 'networkidle' });
  const trigger = dropdownTrigger(page, 'hero-entity');
  await expect(trigger).toContainText('Python');
  await selectLanguage(page, 'hero-entity', 'Rust');
  const pane = root(page, 'hero-entity').locator('[data-pane="other"]');
  await expect(pane).toContainText('Coming soon');
  await expect(pane).toContainText('in arrivo');
});

test('zero-gen trial: the section is full-width — copy above, the comparison below spanning the section, the effect below that', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  const geometry = await page.locator('[data-zero-gen-proof]').evaluate((section) => {
    const facts = section.querySelector('dl');
    const codeWindow = section.querySelector('[data-polyglot-example="zero-gen"]')?.closest('.overflow-hidden');
    const comeChip = section.querySelector('.come-chip');
    const effettoChip = section.querySelector('.effetto-chip');
    const flow = section.querySelector('[data-zero-gen-flow]');
    if (!facts || !codeWindow || !comeChip || !effettoChip || !flow) return null;
    const sectionRect = section.querySelector('.mx-auto')!.getBoundingClientRect();
    return {
      sectionWidth: sectionRect.width,
      factsWidth: facts.getBoundingClientRect().width,
      factsBottom: facts.getBoundingClientRect().bottom,
      codeWidth: codeWindow.getBoundingClientRect().width,
      codeTop: codeWindow.getBoundingClientRect().top,
      flowWidth: flow.getBoundingClientRect().width,
      flowTop: flow.getBoundingClientRect().top,
      codeBottom: codeWindow.getBoundingClientRect().bottom,
    };
  });
  expect(geometry, 'zero-gen trial geometry must exist').not.toBeNull();
  expect(geometry!.factsWidth / geometry!.sectionWidth, 'copy must span the full section width').toBeGreaterThan(0.85);
  expect(geometry!.codeWidth / geometry!.sectionWidth, 'the comparison window must span the full section width').toBeGreaterThan(0.9);
  expect(geometry!.codeTop, 'the comparison must sit below the copy, never beside it').toBeGreaterThanOrEqual(geometry!.factsBottom - 2);
  expect(geometry!.flowWidth / geometry!.sectionWidth, 'the effect zone must span the full width too').toBeGreaterThan(0.85);
  expect(geometry!.flowTop, 'the effect zone must sit below the comparison').toBeGreaterThanOrEqual(geometry!.codeBottom - 2);
});

test('zero-gen trial: desktop always shows the comparison side by side 50/50 — never stacked', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  const metrics = await root(page, 'zero-gen').evaluate((el) => {
    const tsPane = el.querySelector<HTMLElement>('[data-pane="ts"]')!;
    const otherPane = el.querySelector<HTMLElement>('[data-pane="other"]')!;
    const ts = tsPane.getBoundingClientRect();
    const other = otherPane.getBoundingClientRect();
    const window = el.getBoundingClientRect();
    return { tsLeft: ts.left, tsRight: ts.right, tsTop: ts.top, otherLeft: other.left, otherTop: other.top, windowWidth: window.width, tsWidth: ts.width, otherWidth: other.width };
  });
  const sameRow = Math.abs(metrics.tsTop - metrics.otherTop) < 4;
  expect(sameRow, 'TypeScript and the comparison language must share the same row on desktop — SX/DX sempre').toBe(true);
  expect(metrics.tsRight, 'TypeScript must be the left pane').toBeLessThanOrEqual(metrics.otherLeft + 2);
  expect(metrics.tsWidth / metrics.windowWidth, 'TypeScript pane must be half the window').toBeGreaterThan(0.44);
  expect(metrics.otherWidth / metrics.windowWidth, 'comparison pane must be half the window').toBeGreaterThan(0.44);
});

test('no brand underline survives anywhere — badge, trigger and dropdown options are icon plus label only', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  const shadows = await page.evaluate(() => {
    const root = document.querySelector('[data-polyglot-example="hero-entity"]')!;
    const badge = root.querySelector('[data-pane-badge]')!;
    const trigger = root.querySelector('[data-language-dropdown]')!;
    return {
      badge: getComputedStyle(badge).boxShadow,
      trigger: getComputedStyle(trigger).boxShadow,
    };
  });
  expect(shadows.badge, 'the TypeScript badge must not carry the brand underline').toBe('none');
  expect(shadows.trigger, 'the dropdown trigger must not carry the brand underline').toBe('none');

  await dropdownTrigger(page, 'hero-entity').click();
  const optionShadows = await root(page, 'hero-entity').locator('[role="option"]').evaluateAll((options) =>
    options.map((option) => getComputedStyle(option).boxShadow),
  );
  for (const shadow of optionShadows) {
    expect(shadow, 'dropdown options must not carry the brand side-bar').toBe('none');
  }
});

test('language icons are visibly large — badge, trigger and every dropdown option render them at least 17px', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  const measure = async (scope: ReturnType<typeof root>) => {
    const badgeIcon = scope.locator('[data-pane-badge] svg').first();
    const triggerIcon = scope.locator('[data-language-dropdown] svg').first();
    const badgeBox = await badgeIcon.boundingBox();
    const triggerBox = await triggerIcon.boundingBox();
    return { badgeBox, triggerBox };
  };
  const { badgeBox, triggerBox } = await measure(root(page, 'hero-entity'));
  expect(badgeBox?.width ?? 0, 'TypeScript badge icon must be visibly large').toBeGreaterThanOrEqual(17);
  expect(badgeBox?.height ?? 0, 'TypeScript badge icon must be visibly large').toBeGreaterThanOrEqual(17);
  expect(triggerBox?.width ?? 0, 'dropdown trigger icon must be visibly large').toBeGreaterThanOrEqual(17);

  await dropdownTrigger(page, 'hero-entity').click();
  const optionIcons = root(page, 'hero-entity').locator('[role="option"] svg');
  const count = await optionIcons.count();
  expect(count, 'every option carries an icon').toBeGreaterThanOrEqual(6);
  for (let i = 0; i < count; i += 1) {
    const box = await optionIcons.nth(i).boundingBox();
    expect(box?.width ?? 0, `option icon ${i} must be visibly large`).toBeGreaterThanOrEqual(17);
    expect(box?.height ?? 0, `option icon ${i} must be visibly large`).toBeGreaterThanOrEqual(17);
  }
});
