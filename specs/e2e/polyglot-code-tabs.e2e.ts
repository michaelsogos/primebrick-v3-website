/**
 * Polyglot code tabs — five-language browser end-user contract.
 *
 * The static spec owns SSR/provenance. This file owns what only a browser can
 * prove: the controls are visually real tabs attached to the code panel, brand
 * icons are rendered, activation swaps truthful examples/placeholders, focus
 * and keyboard behavior work, and no horizontal overflow is introduced.
 */
import { expect, test, type Page } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const PAGE = (lang: string) => `${BASE}/${lang}/use-cases/developer/`;

const LABELS = ['TypeScript', 'Python', 'C#', 'Rust', 'Go'] as const;
const BRANDS: Record<(typeof LABELS)[number], string> = {
  TypeScript: '#3178c6',
  Python: '#3776ab',
  'C#': '#390091'.toLowerCase(),
  Rust: '#dea584',
  Go: '#00add8',
};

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

function root(page: Page, slug: string) {
  return page.locator(`[data-polyglot-example="${slug}"]`);
}

function tab(page: Page, slug: string, label: string) {
  return root(page, slug).getByRole('tab', { name: label, exact: true });
}

async function expectMarkers(locator: ReturnType<typeof root>, markers: string[]) {
  for (const marker of markers) {
    await expect(locator, `missing rendered marker ${marker}`).toContainText(marker);
  }
}

test('every TypeScript preview exposes five branded full-label tabs attached to the code panel', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  for (const slug of ALL_SLUGS) {
    const exampleRoot = root(page, slug);
    await expect(exampleRoot, `${slug} missing`).toBeVisible();
    await expect(exampleRoot.getByRole('tablist')).toBeVisible();
    await expect(exampleRoot.getByRole('tab')).toHaveCount(5);
    await expect(exampleRoot.getByRole('tab')).toHaveText([...LABELS]);

    for (const label of LABELS) {
      const oneTab = tab(page, slug, label);
      await expect(oneTab.locator('svg'), `${slug}/${label} must render a language icon`).toHaveCount(1);
      await expect(oneTab, `${slug}/${label} carries its brand color`).toHaveAttribute('data-brand-color', new RegExp(BRANDS[label], 'i'));
      const iconMarkup = await oneTab.locator('svg').evaluate((el) => el.outerHTML.toLowerCase());
      expect(iconMarkup, `${slug}/${label} icon markup must use the brand color`).toContain(BRANDS[label]);
    }

    const ts = tab(page, slug, 'TypeScript');
    await expect(ts).toHaveAttribute('aria-selected', 'true');
    await expect(exampleRoot.locator('[data-example-lang="ts"]')).toHaveCount(1);
    await expect(exampleRoot.locator('[data-example-lang="py"]')).toHaveCount(0);

    const geometry = await exampleRoot.evaluate((el) => {
      const active = el.querySelector('[role="tab"][aria-selected="true"]');
      const panel = el.querySelector('[data-code-panel]');
      const tablist = el.querySelector<HTMLElement>('[role="tablist"]');
      if (!active || !panel || !tablist) return null;
      const a = active.getBoundingClientRect();
      const p = panel.getBoundingClientRect();
      const overflowY = getComputedStyle(tablist).overflowY;
      return {
        tabBottom: a.bottom,
        panelTop: p.top,
        right: el.getBoundingClientRect().right,
        viewport: window.innerWidth,
        scrollWidth: el.scrollWidth,
        clientWidth: el.clientWidth,
        hasVerticalScrollbar: tablist.scrollHeight > tablist.clientHeight && (overflowY === 'auto' || overflowY === 'scroll'),
      };
    });
    expect(geometry, `${slug} must expose the active tab and code panel geometry`).not.toBeNull();
    expect(Math.abs(geometry!.tabBottom - geometry!.panelTop), `${slug} active tab must visually touch the code panel`).toBeLessThanOrEqual(1.5);
    expect(geometry!.scrollWidth, `${slug} introduces horizontal overflow`).toBeLessThanOrEqual(geometry!.clientWidth + 1);
    expect(geometry!.right, `${slug} escapes the viewport`).toBeLessThanOrEqual(geometry!.viewport + 1);
    expect(geometry!.hasVerticalScrollbar, `${slug} tab strip must not grow a vertical scrollbar`).toBe(false);
  }
});

test('mobile width keeps every example inside the viewport while the five-tab strip scrolls internally', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  for (const slug of ALL_SLUGS) {
    const metrics = await root(page, slug).evaluate((el) => {
      const tablist = el.querySelector<HTMLElement>('[role="tablist"]');
      if (!tablist) return null;
      const overflowY = getComputedStyle(tablist).overflowY;
      return {
        right: el.getBoundingClientRect().right,
        viewport: window.innerWidth,
        rootScrollWidth: el.scrollWidth,
        rootClientWidth: el.clientWidth,
        tablistScrollWidth: tablist.scrollWidth,
        tablistClientWidth: tablist.clientWidth,
        horizontalScrollbarHeight: tablist.offsetHeight - tablist.clientHeight,
        hasVerticalScrollbar: tablist.scrollHeight > tablist.clientHeight && (overflowY === 'auto' || overflowY === 'scroll'),
      };
    });
    expect(metrics, `${slug} mobile geometry must exist`).not.toBeNull();
    expect(metrics!.right, `${slug} must not escape the 390px viewport`).toBeLessThanOrEqual(metrics!.viewport + 1);
    expect(metrics!.rootScrollWidth, `${slug} must not overflow its own mobile box`).toBeLessThanOrEqual(metrics!.rootClientWidth + 1);
    expect(metrics!.tablistScrollWidth, `${slug} five tabs must scroll inside the tab strip on mobile`).toBeGreaterThan(metrics!.tablistClientWidth);
    expect(metrics!.horizontalScrollbarHeight, `${slug} mobile tab strip must never show the native 16px horizontal scrollbar chrome`).toBeLessThanOrEqual(6);
    expect(metrics!.hasVerticalScrollbar, `${slug} mobile tab strip must not grow a vertical scrollbar`).toBe(false);
  }
});

test('real Python examples activate as decorated-class authoring where entity authoring is shown', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  for (const slug of ['hero-entity', 'zero-gen', 'openapi-source']) {
    await tab(page, slug, 'Python').click();
    const panel = root(page, slug).locator('[data-example-lang="py"]');
    await expect(panel).toBeVisible();
    await expectMarkers(root(page, slug), ['@entity', 'CustomerEntity']);
    await expect(panel).not.toContainText('EntityDecl');
  }

  await tab(page, 'iana-write-once', 'Python').click();
  await expectMarkers(root(page, 'iana-write-once'), ['js_type=', 'iana_of=', 'write_once=']);

  await tab(page, 'behaviors', 'Python').click();
  await expectMarkers(root(page, 'behaviors'), ['Auditable', 'Deletable', 'Clonable']);
});

test('real Python service examples and all five real S3 clients activate with truthful markers', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  await tab(page, 'sse-route', 'Python').click();
  await expectMarkers(root(page, 'sse-route'), ['RpcRoute', 'ctx[', 'streaming=']);

  await tab(page, 'typed-errors', 'Python').click();
  await expectMarkers(root(page, 'typed-errors'), ['raise', 'ValidationError', 'def recalculate_credit']);

  await tab(page, 's3-client', 'Python').click();
  await expectMarkers(root(page, 's3-client'), ['boto3.client', 'put_object']);

  await tab(page, 's3-client', 'C#').click();
  await expectMarkers(root(page, 's3-client'), ['AmazonS3Client', 'ForcePathStyle', 'PutObjectAsync']);

  await tab(page, 's3-client', 'Rust').click();
  await expectMarkers(root(page, 's3-client'), ['aws_sdk_s3', 'force_path_style', 'put_object']);

  await tab(page, 's3-client', 'Go').click();
  await expectMarkers(root(page, 's3-client'), ['s3.NewFromConfig', 'UsePathStyle', 'PutObject']);
});

test('missing language surfaces show the designed Coming soon state instead of fabricated code', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  for (const label of ['Python', 'C#', 'Rust', 'Go']) {
    await tab(page, 'caching', label).click();
    const panel = root(page, 'caching').locator('[data-coming-soon]');
    await expect(panel).toBeVisible();
    await expect(panel).toContainText('Coming soon');
    await expect(panel).toContainText(`Primebrick for ${label}`);
    await expect(panel.locator('pre')).toHaveCount(0);
  }

  for (const label of ['C#', 'Rust', 'Go']) {
    await tab(page, 'hero-entity', label).click();
    const panel = root(page, 'hero-entity').locator('[data-coming-soon]');
    await expect(panel).toBeVisible();
    await expect(panel).toContainText('Coming soon');
  }

  await tab(page, 'entity-fe', 'Python').click();
  await expect(root(page, 'entity-fe').locator('[data-coming-soon]')).toContainText('Coming soon');
});

test('ARIA keyboard tabs contract works across five languages', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  const ts = tab(page, 's3-client', 'TypeScript');
  const py = tab(page, 's3-client', 'Python');
  const cs = tab(page, 's3-client', 'C#');
  const rs = tab(page, 's3-client', 'Rust');
  const go = tab(page, 's3-client', 'Go');

  await ts.focus();
  await page.keyboard.press('ArrowRight');
  await expect(py).toBeFocused();
  await expect(py).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('ArrowRight');
  await expect(cs).toBeFocused();
  await expect(cs).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('ArrowRight');
  await expect(rs).toBeFocused();
  await expect(rs).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('ArrowLeft');
  await expect(cs).toBeFocused();
  await expect(cs).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('End');
  await expect(go).toBeFocused();
  await expect(go).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('Home');
  await expect(ts).toBeFocused();
  await expect(ts).toHaveAttribute('aria-selected', 'true');
});

test('Italian page localizes the placeholder explanation and keeps Python comment syntax', async ({ page }) => {
  await page.goto(PAGE('it'), { waitUntil: 'networkidle' });

  await tab(page, 'caching', 'Python').click();
  const placeholder = root(page, 'caching').locator('[data-coming-soon]');
  await expect(placeholder).toContainText('Coming soon');
  await expect(placeholder).toContainText('Primebrick per Python');

  await tab(page, 'openapi-source', 'Python').click();
  const panel = root(page, 'openapi-source').locator('[data-example-lang="py"]');
  await expect(panel).toContainText('@entity');
  const text = await panel.innerText();
  expect(text).toContain('#');
  expect(text).not.toContain('//');
});
