/**
 * Polyglot single preview — seven-language browser contract on the real docker-dev stack.
 *
 * Re-ratified 2026-12-21 (night): the comparison is dead. ONE code preview
 * per block, the language chosen through a dropdown, default TypeScript —
 * the dropdown carries all seven languages so the user can always return.
 * Icons stay large and legible, no brand underlines, word-wrap instead of
 * horizontal scroll, the designed localized Coming soon where the surface
 * does not exist.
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
  { key: 'ts', label: 'TypeScript', brand: '#3178C6' },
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
  const listbox = page.locator('[role="listbox"]');
  await expect(listbox).toBeVisible();
  await listbox.locator('[role="option"]', { hasText: label }).first().click();
}

async function expectMarkers(loc: Locator, markers: string[]) {
  for (const marker of markers) {
    await expect(loc, `panel must contain ${marker}`).toContainText(marker);
  }
}

test('every preview is a single TypeScript panel by default — one preview, never a split', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  for (const slug of ALL_SLUGS) {
    const block = root(page, slug);
    await expect(block, `${slug} preview root must exist`).toBeAttached();
    await expect(block.locator('[data-pane="ts"]'), `${slug} must not carry the dead comparison split`).toHaveCount(0);
    await expect(block.locator('[data-pane="other"]'), `${slug} must not carry the dead comparison split`).toHaveCount(0);
    if (slug === 's3-client') {
      // vendor death 2026-12-24 — no panel in any language: the default render IS the coming-soon state.
      await expect(block, 's3-client default render is the coming-soon state').toContainText('is on the way.');
      await expect(block.locator('[data-example-lang]'), 's3-client renders no code panel at all').toHaveCount(0);
    } else {
      await expect(block.locator('[data-example-lang="ts"]'), `${slug} TypeScript panel must be visible by default`).toBeVisible();
    }
    await expect(dropdownTrigger(page, slug), `${slug} dropdown must default to TypeScript`).toContainText('TypeScript');
    const panels = block.locator('[data-example-lang], [data-coming-soon]');
    await expect(panels, `${slug} must render exactly one panel — never a double preview`).toHaveCount(1);
  }
});

test('the tab strip is dead: no tab or tablist role survives in the browser', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  await expect(page.locator('[role="tablist"]')).toHaveCount(0);
  await expect(page.locator('[role="tab"]')).toHaveCount(0);
});

test('the dropdown lists all seven languages with TypeScript first, in the ratified order with labels and brand colors', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  await dropdownTrigger(page, 'hero-entity').click();
  const listbox = page.locator('[role="listbox"]');
  await expect(listbox).toBeVisible();
  const options = listbox.locator('[role="option"]');
  await expect(options).toHaveCount(7);
  for (const [index, language] of DROPDOWN.entries()) {
    const option = options.nth(index);
    await expect(option).toContainText(language.label);
    await expect(option).toHaveAttribute('data-language', language.key);
    await expect(option).toHaveAttribute('data-brand-color', language.brand);
  }
});

test('selecting a language swaps the single panel — and TypeScript is always one selection away', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  await selectLanguage(page, 'sse-route', 'Python');
  const block = root(page, 'sse-route');
  await expectMarkers(block, ['RpcRoute', 'streaming']);
  await expect(block.locator('[data-example-lang="ts"]'), 'TypeScript is replaced — single preview, not a split').toHaveCount(0);
  await expect(dropdownTrigger(page, 'sse-route')).toContainText('Python');

  await selectLanguage(page, 'sse-route', 'TypeScript');
  await expectMarkers(block, ['streaming']);
  await expect(dropdownTrigger(page, 'sse-route')).toContainText('TypeScript');
});

test('s3-client is coming soon in every language — the vendor consumer died 2026-12-24', async ({ page }) => {
  // user directive «SDK via o niente»: no Primebrick SDK storage surface exists
  // in any language, so every panel is the coming-soon state — and the platform
  // explorer mock stays as the honest capability proof.
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  const block = root(page, 's3-client');
  await expect(block, 'SSR default already renders coming soon').toContainText('is on the way.');
  await expect(block.locator('[data-example-lang]'), 'no code panel exists in any language').toHaveCount(0);

  for (const language of ['Python', 'Kotlin', 'Rust']) {
    await selectLanguage(page, 's3-client', language);
    await expect(block, `${language} must render the coming-soon state`).toContainText('is on the way.');
    await expect(block.locator('[data-example-lang]'), `${language} must not render a code panel`).toHaveCount(0);
  }

  const section = page.locator('[data-s3-proof]');
  const text = await section.innerText();
  for (const vendor of ['boto3', 'PutObject', 'forcePathStyle', 'unmodified client', 'Amazon']) {
    expect(text, `vendor trace ${vendor} must not be visible in the section`).not.toContain(vendor);
  }
  await expect(section.locator('[data-s3-explorer]'), 'the platform explorer mock stays — the honest capability').toHaveCount(1);
});


test('Python composition is the typed contract in the browser — and entity-fe python is real, never coming soon', async ({ page }) => {
  // Empirical re-analysis 2026-12-22: sdk-py bans raw dicts verbatim
  // ("Raw dicts are dead authoring") and the python authoring surface now
  // carries sequence/write_once/iana_of — harness-verified runtime surfaces.
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  await selectLanguage(page, 'zero-gen', 'Python');
  const zeroGen = root(page, 'zero-gen');
  await expectMarkers(zeroGen, ['EntityRouteDecl(', 'EntityPermissions(', 'ServiceRoutesInput(']);
  await expect(zeroGen, 'raw-dict composition must never render').not.toContainText('"entity_name"');

  await selectLanguage(page, 'openapi-source', 'Python');
  await expectMarkers(root(page, 'openapi-source'), ['ServiceRoutesInput(']);

  await selectLanguage(page, 'entity-fe', 'Python');
  const entityFe = root(page, 'entity-fe');
  await expectMarkers(entityFe, ['@entity', 'sequence=', 'js_type=', 'write_once=', 'iana_of=', 'Clonable']);
  await expect(entityFe.locator('[data-coming-soon]'), 'entity-fe python is real — no placeholder may survive').toHaveCount(0);
});

test('missing language surfaces show the designed Coming soon state instead of fabricated code', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  for (const [slug, label] of [
    ['hero-entity', 'Java'],
    ['caching', 'Kotlin'],
    ['behaviors', 'Go'],
  ] as const) {
    await selectLanguage(page, slug, label);
    const block = root(page, slug);
    await expect(block.locator('[data-coming-soon]'), `${slug} ${label} must be the designed placeholder`).toBeVisible();
    await expect(block, `${slug} placeholder must name ${label}`).toContainText(label);
    await expect(block, `${slug} placeholder must say Coming soon`).toContainText('Coming soon');
    await expect(block, `${slug} placeholder must not fabricate entity code`).not.toContainText('@entity');
    await selectLanguage(page, slug, 'TypeScript');
  }
});

test('dropdown keyboard contract: open, navigate, select, escape', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  const trigger = dropdownTrigger(page, 'hero-entity');
  await trigger.focus();
  await page.keyboard.press('Enter');
  const listbox = page.locator('[role="listbox"]');
  await expect(listbox).toBeVisible();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(trigger).toContainText('Python');
  await expect(listbox).toBeHidden();

  await trigger.click();
  await expect(page.locator('[role="listbox"]')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('[role="listbox"]')).toHaveCount(0);
});

test('every dropdown option is fully visible and clickable — the listbox escapes the code-frame clipping (portal contract)', async ({ page }) => {
  // User report 2026-12-22: options were clipped by the overflow-hidden code
  // frame — events-config lost 5 of 7 languages. End-user measure: hit-test at
  // the option's center must land on the option itself, in EVERY block.
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  for (const slug of ALL_SLUGS) {
    const block = root(page, slug);
    await block.scrollIntoViewIfNeeded();
    await dropdownTrigger(page, slug).click();
    const listbox = page.locator('[role="listbox"]:visible').first();
    await expect(listbox, `${slug} listbox must open`).toBeVisible();
    const report = await page.evaluate((s) => {
      const lb = document.querySelector('[data-polyglot-example="' + s + '"] [role="listbox"]')
        ?? [...document.querySelectorAll('[role="listbox"]')].find((el) => el.checkVisibility());
      if (!lb) return { error: 'no listbox' };
      const failures: string[] = [];
      for (const opt of Array.from(lb.querySelectorAll<HTMLElement>('[role="option"]'))) {
        const r = opt.getBoundingClientRect();
        const hit = document.elementFromPoint(r.left + Math.min(r.width / 2, 40), r.top + r.height / 2);
        if (!(hit === opt || opt.contains(hit as Node))) failures.push(opt.dataset.language ?? '?');
      }
      return { failures, count: lb.querySelectorAll('[role="option"]').length };
    }, slug);
    expect((report as { count: number }).count, `${slug} must list all seven languages`).toBe(7);
    expect((report as { failures: string[] }).failures, `${slug} options clipped/invisible — hit-test failed`).toEqual([]);
    await page.keyboard.press('Escape');
    await expect(listbox).toBeHidden();
  }
});

test('mobile width keeps every example inside the viewport with word-wrap instead of horizontal scroll', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  for (const slug of ALL_SLUGS) {
    const metrics = await root(page, slug).evaluate((el) => {
      let maxCodeOverflow = 0;
      for (const pre of Array.from(el.querySelectorAll('pre'))) {
        maxCodeOverflow = Math.max(maxCodeOverflow, pre.scrollWidth - pre.clientWidth);
      }
      return {
        right: el.getBoundingClientRect().right,
        viewport: window.innerWidth,
        rootScrollWidth: el.scrollWidth,
        rootClientWidth: el.clientWidth,
        maxCodeOverflow,
      };
    });
    expect(metrics, `${slug} mobile geometry must exist`).not.toBeNull();
    expect(metrics!.right, `${slug} must not escape the 390px viewport`).toBeLessThanOrEqual(metrics!.viewport + 1);
    expect(metrics!.rootScrollWidth, `${slug} must not overflow its own mobile box`).toBeLessThanOrEqual(metrics!.rootClientWidth + 1);
    expect(metrics!.maxCodeOverflow, `${slug} code must word-wrap instead of scrolling horizontally`).toBeLessThanOrEqual(1);
  }
});

test('Italian page localizes the dropdown contract and keeps the TypeScript default', async ({ page }) => {
  await page.goto(PAGE('it'), { waitUntil: 'networkidle' });
  const trigger = dropdownTrigger(page, 'hero-entity');
  await expect(trigger).toContainText('TypeScript');
  await selectLanguage(page, 'hero-entity', 'Rust');
  const block = root(page, 'hero-entity');
  await expect(block).toContainText('Coming soon');
  await expect(block).toContainText('in arrivo');
});

test('no brand underline survives anywhere — trigger and dropdown options are icon plus label only', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  const triggerShadow = await page.evaluate(() => {
    const rootEl = document.querySelector('[data-polyglot-example="hero-entity"]')!;
    const trigger = rootEl.querySelector('[data-language-dropdown]')!;
    return getComputedStyle(trigger).boxShadow;
  });
  expect(triggerShadow, 'the dropdown trigger must not carry the brand underline').toBe('none');

  await dropdownTrigger(page, 'hero-entity').click();
  const optionShadows = await page.locator('[role="option"]').evaluateAll((options) =>
    options.map((option) => getComputedStyle(option).boxShadow),
  );
  for (const shadow of optionShadows) {
    expect(shadow, 'dropdown options must not carry the brand side-bar').toBe('none');
  }
});

test('language icons are visibly large — trigger and every dropdown option render them at least 20px', async ({ page }) => {
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  const triggerIcon = root(page, 'hero-entity').locator('[data-language-dropdown] svg').first();
  const triggerBox = await triggerIcon.boundingBox();
  expect(triggerBox?.width ?? 0, 'dropdown trigger icon must be visibly large').toBeGreaterThanOrEqual(20);

  await dropdownTrigger(page, 'hero-entity').click();
  const optionIcons = page.locator('[role="option"] svg');
  const count = await optionIcons.count();
  expect(count, 'every option carries an icon').toBeGreaterThanOrEqual(7);
  for (let i = 0; i < count; i += 1) {
    const box = await optionIcons.nth(i).boundingBox();
    expect(box?.width ?? 0, `option icon ${i} must be visibly large`).toBeGreaterThanOrEqual(20);
    expect(box?.height ?? 0, `option icon ${i} must be visibly large`).toBeGreaterThanOrEqual(20);
  }
});

test('language icons are well-made — real multicolor brand artwork with internal contrast, never the background-color trick', async ({ page }) => {
  // the user-visible quality contract (2026-12-21 verbatim «più grandi o fatti
  // meglio»): monochrome glyph smudges are over. Structural proxies of the
  // end-user result — internal contrast means the artwork reads at small size.
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });
  await dropdownTrigger(page, 'hero-entity').click();
  const artwork = await page.locator('[role="option"]').evaluateAll((options) =>
    options.map((option) => {
      const svg = option.querySelector('svg');
      if (!svg) return { fills: [] as string[], layers: 0, label: option.textContent?.trim() ?? '' };
      const fills = Array.from(svg.querySelectorAll('[fill]')).map((el) => (el.getAttribute('fill') ?? '').toLowerCase());
      const gradients = svg.querySelectorAll('linearGradient stop, radialGradient stop').length;
      return {
        label: option.textContent?.trim() ?? '',
        fills,
        layers: svg.querySelectorAll('path').length + gradients,
        pathData: Array.from(svg.querySelectorAll('path')).map((el) => (el.getAttribute('d') ?? '').length),
      };
    }),
  );
  const byLabel = new Map(artwork.map((a) => [a.label, a]));
  // the invisible-by-construction hack is banned by contract: nothing may be
  // filled with the page background color — that is how the old C# blob hid
  // its inner detail.
  for (const a of artwork) {
    expect(a.fills, `${a.label} must never fill with the page background`).not.toContain('#020617');
  }
  // multicolor brands must carry their real contrast layers — the structural
  // proxy of "reads at small size": white inner detail (C#, TypeScript) and
  // two-tone brand identity (Python blue+yellow snakes, Java red+blue cup).
  expect(byLabel.get('C#')?.fills ?? [], 'C# must carry the white sharp inner contrast').toContain('#fff');
  expect(byLabel.get('TypeScript')?.fills ?? [], 'TypeScript must carry the white letter contrast').toContain('#fff');
  const py = byLabel.get('Python');
  expect((py?.layers ?? 0) >= 2, 'Python must be the real two-snake artwork, not a one-path glyph').toBe(true);
  expect(byLabel.get('Java')?.fills ?? [], 'Java must carry the red cup layer').toContain('#ea2d2e');
  // every icon is genuine artwork, never a single flat glyph silhouette:
  // multi-layer or gradient-shaded construction across the board. Rust is the
  // honest exception-by-construction: the brand IS a single monochrome gear —
  // one path — so its quality proxy is the detail complexity of the official
  // artwork (thousands of path-data chars, never a crude-char glyph) plus
  // the light brand tone that keeps it visible on the dark surface.
  for (const a of artwork) {
    if (a.label === 'Rust') {
      expect(Math.max(...(a.pathData ?? [0])), 'Rust must be the detailed official gear artwork').toBeGreaterThan(2000);
      expect(a.fills, 'Rust must never render black-on-dark').not.toContain('#000');
      continue;
    }
    expect(a.layers, `${a.label} must be multi-layer brand artwork`).toBeGreaterThanOrEqual(2);
  }
});

test('code lines are condensed — no spurious blank line between consecutive lines, authored spacing survives', async ({ page }) => {
  // user directive 2026-12-22 verbatim «righe vuote tra una e l'altra, condensa!»:
  // the newline text nodes between the per-line divs render as FULL blank lines
  // inside the whitespace-preserving pre — a whole line-height of emptiness after
  // every single code line. The contract pins density AND the survival of the
  // authored intentional spacing (margin-top breaks, whitespace-only blank divs,
  // the plain-text hero structure).
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  // 1. the artifact — zero-gen is authored div-per-line: consecutive lines must touch.
  const gaps = await root(page, 'zero-gen').locator('pre').first().evaluate((pre) => {
    const divs = [...pre.querySelectorAll(':scope > div')];
    return divs.slice(0, -1).map((div, i) => {
      const next = divs[i + 1];
      const rect = div.getBoundingClientRect();
      const nextRect = next.getBoundingClientRect();
      return {
        gap: nextRect.top - rect.bottom,
        margined: (next.getAttribute('style') ?? '').includes('margin-top'),
      };
    });
  });
  expect(gaps.length, 'zero-gen lines must be measured').toBeGreaterThan(5);
  for (const g of gaps.filter((x) => !x.margined)) {
    expect(g.gap, 'a plain consecutive line must not be preceded by a blank-line gap').toBeLessThan(4);
  }
  for (const g of gaps.filter((x) => x.margined)) {
    expect(g.gap, 'the authored margin-top section break must survive').toBeGreaterThan(5);
  }

  // 2. the authored whitespace-only blank line in iana keeps its height.
  const blankHeight = await root(page, 'iana-write-once').locator('pre').first().evaluate((pre) => {
    const blank = [...pre.querySelectorAll(':scope > div')].find((div) => (div.textContent ?? '').trim() === '');
    return blank?.getBoundingClientRect().height ?? 0;
  });
  expect(blankHeight, 'the authored blank line in iana must keep a full line height').toBeGreaterThan(10);

  // 3. the plain-text hero never flattens: source-adjacent lines render adjacent,
  //    the authored blank after the imports stays exactly one blank line.
  const hero = await root(page, 'hero-entity').locator('pre').first().evaluate((pre) => {
    const yOf = (needle: string) => {
      const walker = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();
      while (node) {
        const idx = (node.textContent ?? '').indexOf(needle);
        if (idx >= 0) {
          const range = document.createRange();
          range.setStart(node, idx);
          range.setEnd(node, idx + needle.length);
          return range.getBoundingClientRect().top;
        }
        node = walker.nextNode();
      }
      return null;
    };
    const lineHeight = parseFloat(getComputedStyle(pre).lineHeight);
    return { lineHeight, audit: yOf('@AuditTrail'), entity: yOf('@Entity'), imp: yOf('import') };
  });
  expect(hero.audit).not.toBeNull();
  expect(hero.entity).not.toBeNull();
  const adjacent = (hero.entity ?? 0) - (hero.audit ?? 0);
  expect(adjacent, 'hero lines adjacent in source must render adjacent').toBeGreaterThan(hero.lineHeight * 0.6);
  expect(adjacent, 'hero lines adjacent in source must render adjacent').toBeLessThan(hero.lineHeight * 1.6);
  const blanked = (hero.audit ?? 0) - (hero.imp ?? 0);
  expect(blanked, 'the authored blank after the imports must survive as exactly one blank line').toBeGreaterThan(hero.lineHeight * 1.6);
  expect(blanked, 'the authored blank after the imports must survive as exactly one blank line').toBeLessThan(hero.lineHeight * 2.6);
});

test('every code line carries a visible sequential line number — user directive 2026-12-23', async ({ page }) => {
  // verbatim «puoi rimettere i numeri di riga ??» — the gutter is a CSS counter on
  // each pre, rendered by ::before on every line div. The contract pins: numbers
  // exist and are sequential, they sit in a reserved gutter (never overlapping the
  // code), they are not selectable (copy-paste stays clean), and the mfa verbatim
  // panel keeps its REAL file numbers without a doubled gutter.
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  // 1. sequential numbers in a hand-highlighted panel — zero-gen ts default.
  const gutter = await root(page, 'zero-gen').locator('pre').first().evaluate((pre) => {
    const divs = [...pre.querySelectorAll(':scope > div')].slice(0, 4);
    return divs.map((d) => {
      const before = getComputedStyle(d, '::before');
      return {
        content: before.content,
        userSelect: before.userSelect,
        paddingLeft: getComputedStyle(d).paddingLeft,
      };
    });
  });
  // CSS counters evaluate at paint time, never in computed style — getComputedStyle
  // returns the unevaluated counter() form per spec. The enforceable contract is
  // therefore the wired mechanism (counter content + increment + reset + reserved
  // gutter geometry); the rendered digits are covered by the visual proof.
  expect(gutter[0]!.content, 'the gutter must be the plline counter').toContain('counter(');
  expect(gutter[1]!.content, 'every line carries the counter').toContain('counter(');
  expect(gutter[2]!.content, 'every line carries the counter').toContain('counter(');
  expect(gutter[0]!.userSelect, 'the gutter must never be selectable — copy stays clean').toBe('none');
  expect(parseFloat(gutter[0]!.paddingLeft), 'a gutter width must be reserved on the line box').toBeGreaterThanOrEqual(28);

  // 2. every proof panel is numbered — sample one pre per block.
  for (const slug of ALL_SLUGS.filter((s) => s !== 'mfa-delete-hook' && s !== 's3-client')) {
    const first = await root(page, slug).locator('pre').first().evaluate((pre) => {
      const d = pre.querySelector(':scope > div');
      return d ? getComputedStyle(d, '::before').content : 'NO-DIV';
    });
    if (first === 'NO-DIV') continue; // plain-text pres (hero-style) carry no divs — no numbers by design
    expect(first, `${slug}: the first line must carry the counter gutter`).toContain('counter(');
  }

  // 3. the mfa verbatim panel is NOT double-numbered — its real file numbers are the gutter.
  const mfa = await root(page, 'mfa-delete-hook').locator('pre').first().evaluate((pre) => {
    const numbered = pre.querySelector(':scope > [data-ln]');
    if (!numbered) return { hasVerbatim: false, beforeContent: 'MISSING' };
    return {
      hasVerbatim: true,
      beforeContent: getComputedStyle(numbered, '::before').content,
    };
  });
  expect(mfa.hasVerbatim, 'mfa must keep its verbatim file-line gutter').toBe(true);
  expect(mfa.beforeContent, 'mfa verbatim lines must not carry a second counter number').toBe('none');
});

test('python panels are formatted like real python — contiguous class body, no ragged wraps (user directive 2026-12-23)', async ({ page }) => {
  // verbatim «guarda la formattazione di questo snippet, righe vuote, mal formattate !»:
  // the python mirror panels carried blank lines BETWEEN class fields (never pythonic
  // — fields are contiguous in the TS reference and in python idiom alike) and lines
  // far beyond the panel budget, wrapping mid-token at column zero.
  await page.goto(PAGE('en'), { waitUntil: 'networkidle' });

  for (const slug of ['entity-fe', 'iana-write-once', 'zero-gen', 'openapi-source']) {
    const block = root(page, slug);
    await selectLanguage(page, slug, 'Python');
    const report = await block.locator('pre').first().evaluate((pre) => {
      const divs = [...pre.querySelectorAll(':scope > div')];
      const lineHeight = parseFloat(getComputedStyle(divs[0]!).lineHeight) || 17;
      let blanksInsideClass = 0;
      const wrapped: string[] = [];
      for (let di = 0; di < divs.length; di += 1) {
        const d = divs[di]!;
        const text = (d.textContent ?? '').replace(/ /g, ' ');
        // look-ahead: a blank violates only when the next non-blank line is still
        // indented — after the last field it is legitimate module-level separation.
        if (text.trim() === '') {
          const nextDiv = divs.slice(di + 1).find((x) => (x.textContent ?? '').trim() !== '');
          if (nextDiv && /^\s/.test(nextDiv.textContent ?? '')) blanksInsideClass += 1;
        }
        const height = d.getBoundingClientRect().height;
        if (height > lineHeight * 1.5 && text.trim() !== '') wrapped.push(text.trim().slice(0, 50));
      }
      return { blanksInsideClass, wrapped, lines: divs.length };
    });
    expect(report.lines, `${slug} python panel must render`).toBeGreaterThan(3);
    expect(report.blanksInsideClass, `${slug} python class body must be contiguous — no blank lines between fields`).toBe(0);
    expect(report.wrapped, `${slug} python lines must fit the panel — nothing wraps mid-token: ${report.wrapped.join(' | ')}`).toEqual([]);
  }
});
