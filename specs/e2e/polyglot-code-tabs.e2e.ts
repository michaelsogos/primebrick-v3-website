/**
 * Polyglot code tabs I1 — browser end-user contract.
 *
 * The static spec owns SSR/provenance; this file owns what only a browser can
 * prove: activation, focus/keyboard behavior, real language markers and no
 * layout regression. Scope is intentionally partial and truthful (Parte D1):
 * TS+PY where Python exists, TS+PY+C# only for the external AWS S3 client.
 */
import { expect, test, type Page } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const PAGE = (lang: string) => `${BASE}/${lang}/use-cases/developer/`;

type Example = {
  slug: string;
  tabs: Array<'TS' | 'PY' | 'C#'>;
  ts: string[];
  py?: string[];
  cs?: string[];
};

const EXAMPLES: Example[] = [
  {
    slug: 'openapi-source',
    tabs: ['TS', 'PY'],
    ts: ['@Entity', 'makeServiceRoutes'],
    py: ['EntityDecl', 'make_service_routes'],
  },
  {
    slug: 'sse-route',
    tabs: ['TS', 'PY'],
    ts: ['streaming', 'sse'],
    py: ['RpcRoute', 'ctx["sse"]'],
  },
  {
    slug: 'typed-errors',
    tabs: ['TS', 'PY'],
    ts: ['throw new', 'ValidationError'],
    py: ['raise ValidationError', 'def recalculate_credit'],
  },
  {
    slug: 's3-client',
    tabs: ['TS', 'PY', 'C#'],
    ts: ['S3Client', 'PutObjectCommand'],
    py: ['boto3.client', 'put_object'],
    cs: ['AmazonS3Client', 'ForcePathStyle', 'PutObjectAsync'],
  },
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

test('polyglot tabs activate real language panels without fabricated content', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  for (const example of EXAMPLES) {
    const exampleRoot = root(page, example.slug);
    await expect(exampleRoot).toBeVisible();
    await expect(exampleRoot.getByRole('tablist')).toBeVisible();
    await expect(exampleRoot.getByRole('tab')).toHaveCount(example.tabs.length);
    await expect(exampleRoot.getByRole('tab')).toHaveText(example.tabs);
    await expectMarkers(exampleRoot, example.ts);
    await expect(exampleRoot.locator('[data-example-lang="py"]'), `${example.slug} py panel must be absent before activation`).toHaveCount(0);

    if (example.py) {
      await tab(page, example.slug, 'PY').click();
      await expectMarkers(exampleRoot, example.py);
      await expect(exampleRoot.locator('[data-example-lang="ts"]'), `${example.slug} ts panel must be replaced after PY activation`).toHaveCount(0);
      await expect(tab(page, example.slug, 'PY')).toHaveAttribute('aria-selected', 'true');
    }

    if (example.cs) {
      await tab(page, example.slug, 'C#').click();
      await expectMarkers(exampleRoot, example.cs);
      await expect(exampleRoot.locator('[data-example-lang="py"]'), `${example.slug} py panel must be replaced after C# activation`).toHaveCount(0);
      await expect(tab(page, example.slug, 'C#')).toHaveAttribute('aria-selected', 'true');
    }

    const overflow = await exampleRoot.evaluate((el) => ({
      scrollWidth: el.scrollWidth,
      clientWidth: el.clientWidth,
      right: el.getBoundingClientRect().right,
      viewport: window.innerWidth,
    }));
    expect(overflow.scrollWidth, `${example.slug} introduces horizontal overflow`).toBeLessThanOrEqual(overflow.clientWidth + 1);
    expect(overflow.right, `${example.slug} escapes the viewport`).toBeLessThanOrEqual(overflow.viewport + 1);
  }
});

test('ARIA keyboard tabs contract works on the trilingual S3 example', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  const ts = tab(page, 's3-client', 'TS');
  const py = tab(page, 's3-client', 'PY');
  const cs = tab(page, 's3-client', 'C#');

  await ts.focus();
  await page.keyboard.press('ArrowRight');
  await expect(py).toBeFocused();
  await expect(py).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('ArrowRight');
  await expect(cs).toBeFocused();
  await expect(cs).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('ArrowLeft');
  await expect(py).toBeFocused();
  await expect(py).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('Home');
  await expect(ts).toBeFocused();
  await expect(ts).toHaveAttribute('aria-selected', 'true');

  await page.keyboard.press('End');
  await expect(cs).toBeFocused();
  await expect(cs).toHaveAttribute('aria-selected', 'true');
});

test('Italian page exposes the same interaction with Python comment syntax, never TS comment syntax', async ({ page }) => {
  await page.goto(PAGE('it'), { waitUntil: 'networkidle' });
  await tab(page, 'openapi-source', 'PY').click();
  const panel = root(page, 'openapi-source').locator('[data-example-lang="py"]');
  await expect(panel).toContainText('EntityDecl');
  const text = await panel.innerText();
  expect(text).toContain('#');
  expect(text).not.toContain('//');
});
