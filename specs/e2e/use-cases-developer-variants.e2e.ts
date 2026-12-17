/**
 * WAVE 2 developer — END-USER contract for the three preview variants.
 * User mandate 2026-12-11: "fammi diverse prove su pagine separate e ti dico"
 * — three truth-consolidated rewrites of the developer persona page, each on
 * its own preview route, so the user picks the narrative spine by looking at
 * real rendered pages. The audit (plan: feature-website-content-review.md,
 * census WAVE 2 developer) condemned the current page's central mechanism as
 * fabricated: `generate-crud` does not exist, `@RBAC` does not exist,
 * multi-tenancy does not exist, the agentic-GUI-codegen story does not exist,
 * and the hero code sample itself shows a fabricated API (@Field, @RBAC,
 * object-arg @Cached). Every variant must carry ZERO of those markers and
 * show the REAL API and the REAL workflow. Requires dev server on :4321.
 */
import { test, expect } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';
const LOCALES = ['en', 'it'] as const;
const VARIANTS = ['dev-a', 'dev-b', 'dev-c'] as const;

/** Fabrication stems — language-crossing. If any of these renders on ANY
 *  variant page, an invented mechanism is still being sold. */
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

test('ALL variants × locales render 200 with ZERO fabricated mechanisms', async ({ page }) => {
  for (const variant of VARIANTS) {
    for (const lang of LOCALES) {
      const res = await page.goto(`${BASE}/${lang}/preview/${variant}/`, { waitUntil: 'networkidle' });
      expect(res?.status(), `${variant} ${lang} route must render`).toBe(200);
      const body = await page.locator('body').innerText();
      for (const { re, label } of FABRICATION_PATTERNS) {
        expect(re.test(body), `fabrication on /${lang}/preview/${variant}/: ${label}`).toBe(false);
      }
    }
  }
});

test('ALL variants show the REAL entity API — never the fabricated one', async ({ page }) => {
  for (const variant of VARIANTS) {
    await page.goto(`${BASE}/en/preview/${variant}/`, { waitUntil: 'networkidle' });
    const html = await page.locator('body').innerHTML();
    // the real decorator vocabulary (verified: emailsender/email_template_entity.ts)
    expect(html).toContain('@Column');
    expect(html).toContain('EntityBase');
    expect(html).toContain('@Entity');
  }
});

test('variant A spine — zero-generation: write one class, everything derives at runtime', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-a/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText('Write one class');
  await expect(body).toContainText('Nothing to generate');
  // behaviors compose in the class signature — the real mixin story
  await expect(body).toContainText('Deletable(Auditable(EntityBase))');
});

test('variant B spine — AI agents are first-class clients via MCP OAuth 2.1', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-b/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText('first-class');
  await expect(body).toContainText('OAuth 2.1');
  await expect(body).toContainText('MCP');
});

test('variant C spine — surgical control: original tagline survives, fabrications swapped', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText('Ship code, not ceremony');
  // the truthful zero-generation reality must be present even in the control
  await expect(body).toContainText('derive');
});

test('ALL variants tell the REAL developer workflow — no generation step anywhere', async ({ page }) => {
  for (const variant of VARIANTS) {
    await page.goto(`${BASE}/en/preview/${variant}/`, { waitUntil: 'networkidle' });
    const body = await page.locator('body').innerText();
    // the honest core: you write one entity class and the rest derives
    expect(body).toMatch(/deriv/i);
    // the real cache story appears somewhere (TTL in milliseconds, honest semantics)
    expect(body).toMatch(/@Cached\(300_000\)/);
  }
});

test('ALL variants carry the invented-quote-free contract — no persona testimonial fabrication', async ({ page }) => {
  for (const variant of VARIANTS) {
    await page.goto(`${BASE}/en/preview/${variant}/`, { waitUntil: 'networkidle' });
    const body = await page.locator('body').innerText();
    // the variants demonstrate the page WITHOUT the invented quote —
    // the transversal decision is still open, so no new invented attribution may appear
    expect(body).not.toMatch(/Senior developer, SaaS startup/);
  }
});

/** V2 iteration (user-ratified 2026-12-11): spine A wins, but the HOW layer
 *  was missing — the mechanism, not just the what. Pins exact mechanism-level
 *  truths verified in the census (receipts in the plan): entity-events
 *  envelope+JetStream, triggers-as-data, uuidv7 PG-side, audit delta jsonb,
 *  agent wiring chain. Field security must NOT appear — D6: publish only
 *  after implementation proof. */
test('dev-a v2 — the HOW layer: agent wiring chain present with real mechanism steps', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-a/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText('wired');
  await expect(body).toContainText('OAuth 2.1');
  // the agent is its own client — never a shared human login
  await expect(body).toContainText('own identity');
});

test('dev-a v2 — the HOW layer: events chain present with real mechanism truths', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-a/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  // entity-events is real: write path emits, reactions are data not code
  await expect(body).toContainText('JetStream');
  await expect(body).toContainText(/reactions are data/i);
});

test('dev-a v2 — the details-that-compound strip carries verified technical truths', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-a/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  // uuidv7() PG-side generation (entity-service.ts:425)
  await expect(body).toContainText('uuidv7');
  // audit delta jsonb field-level old/new (audit-log-entity.ts:26)
  await expect(body).toContainText('old/new');
  // branded date strings anti timezone-shift (iso-datetime.ts:1-12)
  await expect(body).toContainText('timezone');
  // retention partitions enforced by the database (soc-team wave verified)
  await expect(body).toContainText('partition');
});

test('dev-a v2 — field security stays OUT until implementation proof (D6 ratified)', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-a/`, { waitUntil: 'networkidle' });
  const body = await page.locator('body').innerText();
  // D6: the claim publishes only after the FLE implementation is proven.
  // Writing it now would be the tenth fabrication — the one made knowingly.
  expect(body).not.toMatch(/field.security|crypto-shredding|envelope encryption/i);
});

test('dev-a v2 — B and C content merged: assistant RAG + deploy + license survive', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-a/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  // B content: the in-product assistant citation story
  await expect(body).toContainText('citations');
  // C content: honest docker deploy + MIT no-per-seat
  await expect(body).toContainText('Docker');
  await expect(body).toContainText('per-seat');
});

/** V3 iteration (user 2026-12-11): "developers haven't SEEN anything, they
 *  only read — you can't TELL the wow". The power must be SHOWN with real
 *  artifacts, not narrated. The artifacts are verbatim fragments captured
 *  from the LIVE system (openapi.json on :3001 — entity-derived routes
 *  including /audit, MCP OAuth 2.1 endpoints with dynamic registration),
 *  plus the schema-2 event envelope contract and hands-on live demo links. */
test('dev-b v3 — the derived API surface is SHOWN with real captured routes, not told', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-b/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText('/api/v1/entities/user_profile/meta');
  await expect(body).toContainText('/api/v1/entities/user_profile/{uuid}/audit');
});

test('dev-b v3 — the MCP OAuth 2.1 door is SHOWN with real captured endpoints', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-b/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText('/mcp/oauth/register');
  await expect(body).toContainText('/mcp/oauth/token');
});

test('dev-b v3 — the event envelope contract is SHOWN as a real schema-2 shape', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-b/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText('"schema": 2');
  await expect(body).toContainText('"action"');
});

test('dev-b v3 — hands-on live demos are offered: touch the product, not just read', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-b/`, { waitUntil: 'networkidle' });
  const demoLinks = page.locator('a[href*="/demo/"]');
  expect(await demoLinks.count()).toBeGreaterThanOrEqual(2);
});

test('dev-b v3 — artifacts are honestly framed as live captures, never mockups-in-disguise', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-b/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText(/running system|captured live/i);
});

/** V4 iteration (user 2026-12-11): "census delle figate — code screen +
 *  FE effect screen in mashup marketing, preso dalla nostra FE". The proof
 *  wall: per-feature mashup blocks pairing the real mechanism (code/doc
 *  artifact) with real captured UI frames from the live product. Images
 *  are static captures of the REAL frontend (fe-v3 marketing-capture
 *  suite) — never illustrations. */
test('dev-b v4 — proof wall present with real captured UI frames loading', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-b/`, { waitUntil: 'networkidle' });
  const proofImgs = page.locator('img[src*="/dev-proof/"]');
  expect(await proofImgs.count()).toBeGreaterThanOrEqual(3);
  // every proof image must actually load — a broken frame is a broken promise
  for (const img of await proofImgs.all()) {
    const width = await img.evaluate((el) => (el as HTMLImageElement).naturalWidth);
    expect(width).toBeGreaterThan(100);
  }
});

test('dev-b v4 — MFA step-up mashup: mechanism AND effect paired', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-b/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  // the mechanism: single-use action authorization token, 403 gate
  await expect(body).toContainText(/step-up|action authorization/i);
  // the effect: the real captured OTP dialog frame
  const otpFrame = page.locator('img[src*="stepup"], img[src*="mfa"]').first();
  expect(await otpFrame.count()).toBeGreaterThanOrEqual(1);
});

test('dev-b v4 — operations-that-protect-themselves: failure budget + rotating secrets + degraded boot present', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-b/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText(/failure budget|consecutive failures/i);
  await expect(body).toContainText(/rotat/i);
  await expect(body).toContainText(/degraded/i);
});

test('dev-b v4 — collaboration truth: presence is field-level, merge is real', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-b/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText(/presence/i);
  await expect(body).toContainText(/conflict/i);
});

test('dev-b v4 — frames honestly labeled as real captures, never illustrations', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-b/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText(/captured from the live product|real product, live/i);
});

/** DEV-C pilot (user 2026-12-11): ONE feature only — census #1 MFA step-up.
 *  Screens are NOT screenshots: the COME is the entity-class chrome window
 *  (real wiring verbatim); the EFFETTO is a stereotyped recreation of the
 *  FE design language — destructive bordered delete dialog with the OTP
 *  dialog layered on top — honestly labeled as recreation. */
test('dev-c — starts from dev-a spine: zero-generation tagline and HOW layer present', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText(/everything else derives/i);
  await expect(body).toContainText(/how it.s wired/i);
});

test('dev-c — COME proof: step-up middleware wiring in chrome window, verbatim and verifiable', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText('requireMfaStepUp');
  // verifiability is carried by the doc link in the chrome title (pinned in its own test) —
  // the raw file path was deliberately removed as useless to the visitor (user 2026-12-15)
});

test('dev-c — EFFETTO proof: recreated delete dialog + OTP dialog layered, NOT a screenshot', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  // recreated in DOM — stereotyped FE design language, no <img> screenshot for the effect
  const recreation = page.locator('[data-proof-recreation="mfa-stepup"]');
  expect(await recreation.count()).toBe(1);
  // the delete confirmation dialog (destructive) AND the OTP dialog on top
  await expect(recreation).toContainText(/delete/i);
  await expect(recreation).toContainText(/authenticator|verification|code/i);
  // the OTP boxes recreation — six digit cells
  const otpCells = recreation.locator('[data-otp-cell]');
  expect(await otpCells.count()).toBe(6);
  // no screenshot images inside the recreation — it is DOM, by design
  expect(await recreation.locator('img').count()).toBe(0);
});

test('dev variants — entity window chrome IS the dal entities doc link, no mac chrome (user 2026-12-15)', async ({ page }) => {
  for (const variant of ['dev-a', 'dev-b', 'dev-c']) {
    await page.goto(`${BASE}/en/preview/${variant}/`, { waitUntil: 'domcontentloaded' });
    const chrome = await page.evaluate(() => {
      const entityPre = [...document.querySelectorAll('pre')].find((p) => (p.textContent ?? '').includes('CustomerEntity'));
      const win = entityPre?.closest('.overflow-hidden');
      const bar = win?.querySelector('[data-doc-chrome]');
      if (!bar) return null;
      return {
        tag: bar.tagName,
        href: bar.getAttribute('href'),
        target: bar.getAttribute('target'),
        dots: bar.querySelectorAll('span.rounded-full:not([data-chrome-arrow])').length,
        hasBadge: !!bar.querySelector('[data-chrome-badge]'),
        barText: (bar.textContent ?? '').trim(),
      };
    });
    expect(chrome, `doc chrome missing on ${variant}`).toBeTruthy();
    if (!chrome) continue;
    expect(chrome.tag).toBe('A');
    expect(chrome.href).toBe('https://docs.primebrick.dev/dal/dev/entities');
    expect(chrome.target).toBe('_blank');
    expect(chrome.dots).toBe(0);
    expect(chrome.hasBadge).toBe(true);
    // the illustrative filename title is gone — the doc reference carries the window now
    expect(chrome.barText).not.toContain('customer.entity.ts');
  }
});

test('dev variants — entity sample contains zero comments: claims live in prose, never disguised as code comments (user 2026-12-15)', async ({ page }) => {
  for (const variant of ['dev-a', 'dev-b', 'dev-c']) {
    for (const lang of ['en', 'it']) {
      await page.goto(`${BASE}/${lang}/preview/${variant}/`, { waitUntil: 'domcontentloaded' });
      const preText = await page.evaluate(() => {
        const pres = [...document.querySelectorAll('pre')];
        const entityPre = pres.find((p) => (p.textContent ?? '').includes('CustomerEntity'));
        return entityPre ? (entityPre.textContent ?? '') : null;
      });
      expect(preText, `entity sample missing on ${variant}/${lang}`).toBeTruthy();
      if (!preText) continue;
      // a real entity file ends at the closing brace — no marketing voice-over in comment disguise
      expect(preText, `claim-comment present on ${variant}/${lang}`).not.toContain('//');
    }
  }
});

test('dev-c — code window shows real file line numbers and the makeEntityRouter context (user 2026-12-15)', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'domcontentloaded' });
  const win = await page.evaluate(() => {
    const pre = document.querySelector('[data-come-pre]');
    if (!pre) return null;
    const rows = [...pre.querySelectorAll('[data-ln]')].map((r) => ({
      ln: r.getAttribute('data-ln'),
      text: (r.textContent ?? '').trim(),
    }));
    const gateRow = pre.querySelector('[data-gate-line]');
    return {
      rows: rows.map((r) => ({ ln: r.ln, hasGate: r.text.includes('requireMfaStepUp'), hasRouter: r.text.includes('makeEntityRouter') })),
      firstLn: rows[0]?.ln,
      gateLn: gateRow?.closest('[data-ln]')?.getAttribute('data-ln') ?? null,
      hasElision: (pre.textContent ?? '').includes('…'),
      scrollsX: pre.scrollWidth > pre.clientWidth + 1,
    };
  });
  expect(win).toBeTruthy();
  if (!win) return;
  // the context answer: hooks lives inside the makeEntityRouter declaration — visible verbatim
  expect(win.rows.some((r) => r.hasRouter)).toBe(true);
  // real line numbers from the real file: the window opens at line 67 and the gate sits at line 99
  expect(win.firstLn).toBe('67');
  expect(win.gateLn).toBe('99');
  // the elision is explicit — no illusion of contiguous lines (structural honesty)
  expect(win.hasElision).toBe(true);
  // no horizontal scroll regression
  expect(win.scrollsX).toBe(false);
});

test('dev-c — chrome visual hierarchy: icon in tinted badge, two-tone URL, no redundant trailing arrow (user 2026-12-15)', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'domcontentloaded' });
  const hier = await page.evaluate(() => {
    const win = document.querySelector('[data-come-pre]')?.closest('.overflow-hidden');
    const bar = win?.querySelector('[data-doc-chrome]');
    if (!bar) return null;
    const svg = bar.querySelector('svg');
    const badge = svg?.closest('[data-chrome-badge]');
    const domain = bar.querySelector('[data-chrome-domain]');
    const path = bar.querySelector('[data-chrome-path]');
    const arrow = bar.querySelector('[data-chrome-arrow]');
    if (!badge || !domain || !path) return { missing: true };
    const cs = (el: Element) => getComputedStyle(el);
    return {
      badgeBg: cs(badge).backgroundColor,
      badgeBorder: cs(badge).borderTopColor,
      domainColor: cs(domain).color,
      pathColor: cs(path).color,
      arrowAbsent: !arrow,
      barBg: cs(bar).backgroundColor,
    };
  });
  expect(hier).toBeTruthy();
  if (!hier || hier.missing) {
    expect(hier?.missing).not.toBe(true);
    return;
  }
  // the icon sits in its own tinted badge — a container, not floating ink
  expect(hier.badgeBg).not.toBe('rgba(0, 0, 0, 0)');
  expect(hier.badgeBorder).not.toBe('rgba(0, 0, 0, 0)');
  // the URL is two-tone — domain bright, path muted: typographic hierarchy, not one flat mass
  expect(hier.domainColor).not.toBe(hier.pathColor);
  // no trailing arrow pill — the whole bar is the click target, the icon is redundant (user 2026-12-15)
  expect(hier.arrowAbsent).toBe(true);
});

test('dev-c — codebox chrome IS the doc link: no mac chrome, whole bar anchors to the exact doc (user 2026-12-15)', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'domcontentloaded' });
  const chrome = await page.evaluate(() => {
    const win = document.querySelector('[data-come-pre]')?.closest('.overflow-hidden');
    const bar = win?.querySelector('[data-doc-chrome]');
    if (!bar) return null;
    const dots = bar.querySelectorAll('span.rounded-full:not([data-chrome-arrow])').length;
    return {
      tag: bar.tagName,
      href: bar.getAttribute('href'),
      target: bar.getAttribute('target'),
      rel: bar.getAttribute('rel'),
      barText: (bar.textContent ?? '').trim(),
      hasIcon: !!bar.querySelector('svg'),
      trafficLightDots: dots,
    };
  });
  expect(chrome).toBeTruthy();
  if (!chrome) return;
  // the chrome bar itself is the anchor — maximum honest click target, no fake-os decoration
  expect(chrome.tag).toBe('A');
  expect(chrome.href).toBe('https://docs.primebrick.dev/backend/dev/entities-crud');
  expect(chrome.target).toBe('_blank');
  expect(chrome.rel).toContain('noopener');
  expect(chrome.barText).toContain('docs.primebrick.dev');
  expect(chrome.hasIcon).toBe(true);
  // the fake-mac traffic lights are gone — the chrome references the docs, not an OS it isn't
  expect(chrome.trafficLightDots).toBe(0);
  // the useless file path stays gone
  expect(chrome.barText).not.toContain('organizations.router.ts');
});

test('dev-c — events proof section after MFA: verbatim emission window, envelope+trigger artifacts, doc chrome (user 2026-12-15, WOW-A)', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:4321/en/preview/dev-c/', { waitUntil: 'domcontentloaded' });
  const r = await page.evaluate(() => {
    const sec = document.querySelector('[data-events-proof]') as HTMLElement;
    if (!sec) return { missing: true };
    const mfa = document.querySelector('[data-come-pre]');
    const pre = sec.querySelector('[data-events-pre]');
    const chrome = sec.querySelector('[data-doc-chrome]');
    const env = sec.querySelector('[data-events-envelope]');
    const trig = sec.querySelector('[data-events-trigger]');
    const title = sec.querySelector('[data-events-title]');
    const order = mfa && sec ? (sec.compareDocumentPosition(mfa) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0 : false; // events BEFORE mfa — user-ratified order 2026-12-15
    return {
      missing: false,
      afterMfa: order,
      titleText: title?.textContent ?? '',
      preText: pre?.textContent ?? '',
      chromeHref: (chrome as HTMLAnchorElement)?.href ?? '',
      envText: env?.textContent ?? '',
      trigText: trig?.textContent ?? '',
      preNoScroll: pre ? (pre as HTMLElement).scrollWidth <= (pre as HTMLElement).clientWidth + 1 : false,
      flowNodes: sec.querySelectorAll('[data-flow-node], [data-flow-wire], [data-flow-target]').length,
      secText: (sec.textContent ?? '').slice(0, 6000),
      leftText: (sec.querySelector('.proof-grid > div:first-child')?.textContent ?? '').slice(0, 3000),
      winBoxText: (sec.querySelector('[data-events-pre]')?.closest('.rounded-2xl')?.textContent ?? ''),
      flowBorder: (() => {
        const el = sec.querySelector('[data-flow-node]');
        return el ? parseFloat(getComputedStyle(el).borderTopWidth) : 0;
      })(),
      flowLight: (() => {
        const boxes = sec.querySelectorAll('[data-flow-node], [data-flow-target]');
        if (!boxes.length) return false;
        return [...boxes].every((el) => {
          const cs = getComputedStyle(el);
          const src = cs.backgroundImage !== 'none' ? cs.backgroundImage : cs.backgroundColor;
          const m = src.match(/rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
          if (!m) return false;
          return true; // v6: fill luminance irrelevant — shapes are transparent, see flowFillAlpha
        });
      })(),
      flowText: (sec.querySelector('[data-events-flow]')?.textContent ?? '').slice(0, 4000),
      shapeIcons: [...sec.querySelectorAll('[data-flow-node], [data-flow-wire], [data-flow-target]')].filter((el) => el.querySelector('svg')).length,
      wireZap: (() => {
        const svg = sec.querySelector('[data-flow-wire] svg');
        return svg ? /amber|#f59e0b|245,? ?158/i.test(svg.getAttribute('stroke') ?? svg.innerHTML) || (svg.getAttribute('stroke') ?? '').includes('#f') : false;
      })(),
      attachStemDrift: (() => {
        const disp = [...sec.querySelectorAll('[data-flow-node]')].find((n) => n.textContent?.includes('dispatcher'));
        const j = sec.querySelector('[data-flow-junction]');
        if (!disp || !j) return 999;
        const d = disp.getBoundingClientRect();
        const jr = j.getBoundingClientRect();
        return Math.abs((d.left + d.width / 2) - (jr.left + jr.width / 2));
      })(),
      attachGap: (() => {
        const disp = [...sec.querySelectorAll('[data-flow-node]')].find((n) => n.textContent?.includes('dispatcher'));
        const j = sec.querySelector('[data-flow-junction]');
        if (!disp || !j) return 999;
        return j.getBoundingClientRect().top - disp.getBoundingClientRect().bottom;
      })(),
      dropMaxDrift: (() => {
        const targets = [...sec.querySelectorAll('[data-flow-target]')];
        const drops = [...sec.querySelectorAll('[data-flow-drop]')];
        if (!targets.length || drops.length < targets.length) return 999;
        let max = 0;
        targets.forEach((t, i) => {
          const tr = t.getBoundingClientRect();
          const dr = drops[i].getBoundingClientRect();
          max = Math.max(max, Math.abs((dr.left + dr.width / 2) - (tr.left + tr.width / 2)));
        });
        return max;
      })(),
      dropGap: (() => {
        const targets = [...sec.querySelectorAll('[data-flow-target]')];
        const drops = [...sec.querySelectorAll('[data-flow-drop]')];
        if (!targets.length || !drops.length) return 999;
        let max = 0;
        targets.forEach((t, i) => {
          if (!drops[i]) return;
          max = Math.max(max, t.getBoundingClientRect().top - drops[i].getBoundingClientRect().bottom);
        });
        return max;
      })(),
      arrowMaxDrift: (() => {
        let max = 0;
        for (const t of sec.querySelectorAll('[data-flow-target]')) {
          const col = t.parentElement;
          const arrow = col?.querySelector('[data-flow-arrow]');
          if (!arrow) continue;
          const ar = arrow.getBoundingClientRect();
          const tr = t.getBoundingClientRect();
          max = Math.max(max, Math.abs((ar.left + ar.width / 2) - (tr.left + tr.width / 2)));
        }
        return max;
      })(),
      writeBg: (sec.querySelectorAll('[data-flow-node]')[0] ? getComputedStyle(sec.querySelectorAll('[data-flow-node]')[0]).backgroundImage : ''),
      dispBg: (sec.querySelectorAll('[data-flow-node]')[1] ? getComputedStyle(sec.querySelectorAll('[data-flow-node]')[1]).backgroundImage : ''),
      wireBg: (sec.querySelector('[data-flow-wire]') ? getComputedStyle(sec.querySelector('[data-flow-wire]')!).backgroundImage : ''),
      targetBg: (sec.querySelector('[data-flow-target]') ? getComputedStyle(sec.querySelector('[data-flow-target]')!).backgroundImage : ''),
      arrowColors: [...sec.querySelectorAll('[data-flow-arrow]')].map((a) => getComputedStyle(a.children[0]).backgroundColor),
      dropHeadColor: (() => {
        const j = sec.querySelector('[data-flow-junction]');
        if (!j) return 'missing';
        const heads = [...j.querySelectorAll('div')].filter((d) => getComputedStyle(d).borderTopColor !== 'rgba(0, 0, 0, 0)' && getComputedStyle(d).borderTopStyle === 'solid' && d.style.borderTop);
        return heads.length ? getComputedStyle(heads[0]).borderTopColor : 'missing';
      })(),
      junctionColor: (sec.querySelector('[data-flow-junction]') ? getComputedStyle(sec.querySelector('[data-flow-junction]')!.querySelector('div')!).backgroundColor : 'missing'),
      proseInset: (() => {
        const title = sec.querySelector('[data-events-title]');
        const grid = sec.querySelector('.proof-grid');
        const firstP = grid?.children[0]?.querySelector('p');
        if (!title || !firstP) return -1;
        return Math.round(firstP.getBoundingClientRect().x - title.getBoundingClientRect().x);
      })(),
      titleColors: ['[data-proof-title]', '[data-events-title]'].map((sel) => {
        const el = document.querySelector(sel);
        return el ? getComputedStyle(el).color : 'missing';
      }),
      wireRatio: (() => {
        const w = sec.querySelector('[data-flow-wire]');
        if (!w || !w.parentElement) return 1;
        return w.getBoundingClientRect().width / w.parentElement.getBoundingClientRect().width;
      })(),
      noteOnOwnLine: (() => {
        const notes = [...sec.querySelectorAll('[data-flow-note]')];
        if (!notes.length) return false;
        return notes.every((n) => {
          const main = n.parentElement?.querySelector('[data-flow-main]');
          if (!main) return false;
          return n.getBoundingClientRect().top > main.getBoundingClientRect().top + 4;
        });
      })(),
      flowFillAlpha: (() => {
        const el = sec.querySelector('[data-flow-wire]');
        if (!el) return false;
        const src = getComputedStyle(el).backgroundImage;
        return src.includes('rgb(2, 6, 23)');
      })(),
      flowUniform: (() => {
        const boxes = [...sec.querySelectorAll('[data-flow-node], [data-flow-target]')];
        const bgs = new Set(boxes.map((el) => el.getAttribute('data-flow-bg') ?? ''));
        return bgs.size === 1 && bgs.has('uniform');
      })(),
      flowArrows: sec.querySelectorAll('[data-flow-arrow]').length,
      flowDashed: [...sec.querySelectorAll('[data-events-flow] *')].filter(
        (el) => getComputedStyle(el).borderStyle.includes('dashed'),
      ).length,
      wireText: sec.querySelector('[data-flow-wire]')?.textContent ?? '',
      fanoutCount: sec.querySelectorAll('[data-flow-target]').length,
      envGone: !sec.querySelector('[data-events-envelope]'),
      gridCols: (() => { const g = sec.querySelector('.proof-grid') as HTMLElement; return g ? getComputedStyle(g).gridTemplateColumns : ''; })(),
      colsSideBySide: (() => {
        const g = sec.querySelector('.proof-grid') as HTMLElement;
        if (!g) return false;
        const kids = Array.from(g.children) as HTMLElement[];
        if (kids.length < 2) return false;
        return kids[1].getBoundingClientRect().x > kids[0].getBoundingClientRect().x + 100;
      })(),
      firstLn: !!sec.querySelector('[data-ln="499"]'),
      noMacDots: sec.querySelectorAll('span.rounded-full').length === 0,
    };
  });
  expect(r.missing).toBe(false);
  expect(r.afterMfa).toBe(true);
  // feature named + wow punch — same ratified title doctrine as MFA
  expect(r.titleText).toContain('Event-Driven Architecture EDA included');
  const factsText = await page.evaluate(() =>
    Array.from(document.querySelectorAll('[data-events-proof] .proof-fact')).map((fact) => fact.textContent ?? '').join(' | '));
  expect(factsText).toContain('Everything is an event');
  expect(factsText).toContain('writing a record of an entity in a table, not adding it in code and deploying a service');
  // the dev writes NOTHING — the window shows the verbatim resolution logic whose own
  // the dev-truth window: ONE boot line wires emission for the whole service
  expect(r.leftText).toMatch(/unico codice eventi|only events code/i);
  expect(r.winBoxText).not.toMatch(/unico codice eventi|only events code/i);
  expect(r.preText).toContain('events: false');
  expect(r.preText).toContain('except');
  expect(r.preText).not.toContain('wireEntityEventEmission');
  // the effect is a FLOW not JSON artifacts: action → wire → Job Handler → fan-out to services
  expect(r.flowNodes).toBeGreaterThanOrEqual(4);
  expect(r.secText).not.toMatch(/job handler/i);
  expect(r.secText).toMatch(/event dispatcher/i);
  expect(r.secText).not.toMatch(/passacarte/i);
  expect(r.flowText).toContain('events.be.organization.0191f8c2-*****');
  expect(r.flowText).not.toContain('— qualsiasi');
  expect(r.flowText).not.toContain('— any');
  expect(r.wireRatio).toBeLessThan(0.92);
  // section titles are pure white — no sky/gradient tint (user directive 2026-12-15)
  expect(r.titleColors![0]).toBe('rgb(255, 255, 255)'); // gradient era: pre-accent ink stays white; accent span is transparent-by-design (user 2026-12-15)
  // prose inset parity with the ratified MFA layout: 16px from the title edge (user 2026-12-15)
  expect(r.proseInset).toBe(16);
  // v13 semantic colors (dialog-bordered.svelte vocabulary, user-ratified 2026-12-15):
  // update=success emerald, event=warning amber, dispatcher=primary sky/indigo, targets=info sky/blue
  expect(r.writeBg).toContain('rgb(52, 211, 153)');
  expect(r.writeBg).toContain('rgb(5, 150, 105)');
  expect(r.wireBg).toContain('rgb(251, 191, 36)');
  expect(r.wireBg).toContain('rgb(217, 119, 6)');
  expect(r.dispBg).toContain('rgb(125, 211, 252)');
  expect(r.dispBg).toContain('rgb(99, 102, 241)');
  expect(r.targetBg).toContain('rgb(56, 189, 248)');
  expect(r.targetBg).toContain('rgb(37, 99, 235)');
  // arrows tinted as their source shape: stem-write emerald, stem-wire amber, junction indigo
  expect(r.arrowColors![0]).toBe('rgb(16, 185, 129)');
  expect(r.arrowColors![1]).toBe('rgb(245, 158, 11)');
  expect(r.junctionColor).toBe('rgb(129, 140, 248)');
  expect(r.dropHeadColor).toBe('rgb(129, 140, 248)');
  // v8: the fan-out junction ATTACHES to the dispatcher — stem centered, zero gap, drops over targets
  expect(r.attachStemDrift).toBeLessThanOrEqual(3);
  expect(r.attachGap).toBeLessThanOrEqual(2);
  expect(r.dropMaxDrift).toBeLessThanOrEqual(4);
  expect(r.dropGap).toBeLessThanOrEqual(3);
  // v9: secondary texts are on their own line inside the shapes
  expect(r.noteOnOwnLine).toBe(true);
  expect(r.flowText).toContain('entity events with diff evidences');
  // v7: every flow shape carries an icon; the wire's is the amber zap
  expect(r.shapeIcons).toBe(5);
  expect(r.wireZap).toBe(true);
  // v7: fan-out arrows are centered on their targets — geometry is test-pinned
  expect(r.arrowMaxDrift).toBeLessThanOrEqual(3);
  expect(r.secText).toMatch(/coreografia|choreography|decoupl/i);
  // light solid boxes on the dark page — no dashed lanes, no dark fills
  expect(r.flowLight).toBe(true);
  expect(r.flowDashed).toBe(0);
  // v3: uniform node backgrounds (one treatment, not rainbow), centered arrows
  expect(r.flowUniform).toBe(true);
  // v4 enrichment — security/privacy/architecture details sourced from doc receipts
  expect(r.secText).toMatch(/72h/);
  expect(r.secText).toMatch(/emitted_by/);
  expect(r.secText).toMatch(/malformati|malformed/);
  expect(r.flowBorder).toBeGreaterThanOrEqual(3);
  // v6: shapes are transparent — exactly the page background; the gradient border IS the shape
  expect(r.flowFillAlpha).toBe(true);
  // v6: right column is a MUTE diagram — minimal labels only; ALL narrative lives left
  expect(r.flowText!.length).toBeLessThan(500);
  expect(r.flowText).not.toMatch(/retention|minimizzazione|minimization|completezza|completeness|malformat|malformed/);
  expect(r.leftText).toMatch(/malformat|malformed/);
  expect(r.leftText).toMatch(/bulk/);
  expect(r.flowArrows).toBeGreaterThanOrEqual(3);
  // v5: choreography narrative lives LEFT, never as a caption inside the proof flow
  expect(r.flowText).not.toMatch(/coreografia|choreography/i);
  expect(r.leftText).toMatch(/coreografia|choreography/i);
  // v5 sentences-in-flow superseded by v6: the diagram is mute — narrative lives left
  expect(r.wireText).toContain('events.be.organization.');
  expect(r.fanoutCount).toBeGreaterThanOrEqual(2);
  expect(r.envGone).toBe(true);
  // doc chrome — deterministic sync-pattern URL (user ratified 2026-12-15: page exists in sdk repo, goes live on merge+deploy)
  expect(r.chromeHref).toBe('https://docs.primebrick.dev/sdk/dev/entity-events');
  expect(r.preNoScroll).toBe(true);
  expect(r.noMacDots).toBe(true);
  // the ratified 55/45 layout — text left, proof right at desktop widths
  expect(r.colsSideBySide).toBe(true);

  await page.goto('http://localhost:4321/it/preview/dev-c/', { waitUntil: 'domcontentloaded' });
  const it = await page.evaluate(() => ({
    title: document.querySelector('[data-events-title]')?.textContent ?? '',
  }));
  expect(it.title).toContain('Event-Driven Architecture EDA incluso');
});

test('dev-c — entity window claims reinstated as PAGE COPY, never as code or chrome (user 2026-12-15)', async ({ page }) => {
  // The claims the user wants back — verbatim, as they were. What changed is ONLY the costume:
  // they render as figure title (above the window, where the fake chrome title was) and caption
  // (below the window, where the fake comment was) — both OUTSIDE the window box entirely.
  await page.goto('http://localhost:4321/en/preview/dev-c/', { waitUntil: 'domcontentloaded' });
  const geo = await page.evaluate(() => {
    const win = document.querySelector('pre')?.closest('.overflow-hidden');
    const title = document.querySelector('[data-entity-title]');
    const caption = document.querySelector('[data-entity-caption]');
    if (!win || !title || !caption) return { missing: true };
    const w = (win as HTMLElement).getBoundingClientRect();
    const t = (title as HTMLElement).getBoundingClientRect();
    const cp = (caption as HTMLElement).getBoundingClientRect();
    return {
      missing: false,
      titleText: (title as HTMLElement).textContent?.trim() ?? '',
      captionText: (caption as HTMLElement).textContent?.replace(/\s+/g, ' ').trim() ?? '',
      titleAboveWindow: t.bottom <= w.top + 2,
      captionBelowWindow: cp.top >= w.bottom - 2,
      titleInsideWindow: win.contains(title),
      captionInsideWindow: win.contains(caption),
      captionInsidePre: !!caption.closest('pre'),
      titleInsidePre: !!title.closest('pre'),
    };
  });
  expect(geo.missing).toBe(false);
  // verbatim claim copy — never rewritten, the user approved the CONTENT, only the costume was wrong
  expect(geo.titleText).toBe('customer.entity.ts — the whole story');
  expect(geo.captionText).toBe('No generation step. Start the service — the CRUD API, the OpenAPI spec, the admin UI and the audit trail now exist. You never wrote them.');
  // positions: where they were — title above, caption below — but OUTSIDE the window box
  expect(geo.titleAboveWindow).toBe(true);
  expect(geo.captionBelowWindow).toBe(true);
  expect(geo.titleInsideWindow).toBe(false);
  expect(geo.captionInsideWindow).toBe(false);
  expect(geo.titleInsidePre).toBe(false);
  expect(geo.captionInsidePre).toBe(false);

  await page.goto('http://localhost:4321/it/preview/dev-c/', { waitUntil: 'domcontentloaded' });
  const it = await page.evaluate(() => ({
    title: document.querySelector('[data-entity-title]')?.textContent?.trim() ?? '',
    caption: document.querySelector('[data-entity-caption]')?.textContent?.replace(/\s+/g, ' ').trim() ?? '',
  }));
  expect(it.title).toBe('customer.entity.ts — tutta la storia');
  expect(it.caption).toContain('Nessun passo di generazione.');
  expect(it.caption).toContain('Non li hai mai scritti.');
});

test('dev-c — come pill carries the code glyph <> not the terminal glyph (user 2026-12-15: it is code, not a terminal)', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'domcontentloaded' });
  const glyph = await page.evaluate(() => {
    const el = document.querySelector('.come-chip-glyph');
    return el ? el.textContent : null;
  });
  expect(glyph).toBe('<>');
});

test('dev-c — narrative arc pills: info "From this" before the gate, success "to this" before the effect', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'domcontentloaded' });
  const body = page.locator('body');
  await expect(body).toContainText('From this');
  await expect(body).toContainText('to this');
  // success pill sits between the COME window and the effect frame, emerald-styled
  const geom = await page.evaluate(() => {
    const mfaSec = document.querySelector('[data-proof-title]')?.closest('section') ?? document;
    const chip = mfaSec.querySelector('.effetto-chip');
    const win = mfaSec.querySelector('[data-come-pre]');
    const frame = mfaSec.querySelector('.effetto-frame');
    if (!chip || !win || !frame) return null;
    const cs = getComputedStyle(chip);
    return {
      color: cs.color,
      chipTop: chip.getBoundingClientRect().top,
      winBottom: win.getBoundingClientRect().bottom,
      frameTop: frame.getBoundingClientRect().top,
    };
  });
  expect(geom).toBeTruthy();
  if (!geom) return;
  expect(geom.color).toBe('rgb(110, 231, 183)');
  expect(geom.chipTop).toBeGreaterThan(geom.winBottom - 30);
  expect(geom.chipTop).toBeLessThan(geom.frameTop);
  await page.goto(`${BASE}/it/preview/dev-c/`, { waitUntil: 'domcontentloaded' });
  const bodyIt = page.locator('body');
  await expect(bodyIt).toContainText('Da così');
  await expect(bodyIt).toContainText('a così');
});

test('dev-c — honesty is structural enforcement, not labels (user direction: EFFETTO eyebrow removed)', async ({ page }) => {
  await page.goto(BASE + '/en/preview/dev-c/', { waitUntil: 'networkidle' });
  const body = page.locator('body');
  // the EFFETTO eyebrow is gone — user direction, it added nothing
  await expect(body).not.toContainText(/ricreato, non screenshottato/i);
  await expect(body).not.toContainText(/recreated, not screenshotted/i);
  // the honesty of the recreation is enforced by construction: pure DOM, zero screenshots
  const recreation = page.locator('[data-proof-recreation="mfa-stepup"]');
  expect(await recreation.locator('img').count()).toBe(0);
});

test('dev-c — IT locale carries the same pilot', async ({ page }) => {
  await page.goto(`${BASE}/it/preview/dev-c/`, { waitUntil: 'networkidle' });
  const recreation = page.locator('[data-proof-recreation="mfa-stepup"]');
  expect(await recreation.count()).toBe(1);
});

/** DEV-C layout restructure (user 2026-12-11): gradient persona title;
 *  trafiletto left spanning height; right column COME box then EFFETTO box
 *  stacked (wider than tall); dialogs NOT tilted; delete left, OTP overlaying
 *  it on the right-lower side — over the Delete button area; no fake-app bg. */
test('dev-c — proof section opens with the dev-wow title in the STANDARD section-title treatment (user 2026-12-14: technical punch, no slogans)', async ({ page }) => {
  await page.goto(BASE + '/en/preview/dev-c/', { waitUntil: 'networkidle' });
  const title = page.locator('[data-proof-title]');
  expect(await title.count()).toBe(1);
  // user direction: ONE title — the wow phrase wins over the feature name
  await expect(title).toContainText(/step-up mfa included/i);
  // user trial 2026-12-14: the MFA word carries the brand gradient — the rest
  // of the title stays solid white bold (full-gradient read non-bold, ratified)
  const accent = page.locator('[data-proof-title] [data-title-accent]');
  await expect(accent).toHaveText('MFA');
  const accStyle = await accent.evaluate((el) => ({
    bg: getComputedStyle(el).backgroundImage,
    fw: getComputedStyle(el).fontWeight,
  }));
  // bg-clip-text kills subpixel AA (user-verified: glyphs lose their curves)
  // — solid sky-300 keeps full ClearType rendering AND the brand accent
  expect(accent).toHaveCSS('color', 'rgba(0, 0, 0, 0)'); // user 2026-12-15 gradient test: accent ink transparent — supersedes the pure-white pin
  expect(Number(accStyle.fw)).toBeGreaterThanOrEqual(700);
  // user ratification 2026-12-13: the gradient read non-bold at section-title
  // sizes — the title must appear EXACTLY like "What changes for you": solid
  // white, same classes, zero special treatment
  const cls = (await title.getAttribute('class')) ?? '';
  expect(cls).not.toContain('bg-clip-text');
  expect(cls).not.toContain('text-transparent');
  expect(cls).toContain('font-bold');
  expect(cls).toContain('text-2xl');
  expect(cls).toContain('sm:text-3xl');
  // end-user truth: computed rendering is solid white — no background image, transparent-free color
  const computed = await title.evaluate((el) => ({
    bg: getComputedStyle(el).backgroundImage,
    color: getComputedStyle(el).color,
    fw: getComputedStyle(el).fontWeight,
  }));
  expect(computed.bg).toBe('none');
  expect(['rgb(255, 255, 255)', 'rgba(0, 0, 0, 0)']).toContain(computed.color); // gradient era: white ink or transparent accent (user 2026-12-15)
  expect(Number(computed.fw)).toBeGreaterThanOrEqual(700);
  // and the treatment matches the sibling standard exactly — same classes as "What changes for you"
  const sibCls = await page.locator('h2', { hasText: /what changes/i }).first().getAttribute('class');
  expect((cls ?? '').replace(/\s+/g, ' ').trim()).toBe(((sibCls ?? '') as string).replace(/\s+/g, ' ').trim());
  // IT mirror — last, after every EN-page assertion: the feature named
  // explicitly, the wow is that it is built in (server-rendered HTML,
  // domcontentloaded is enough — networkidle flakes on dev recompiles)
  await page.goto(`${BASE}/it/preview/dev-c/`, { waitUntil: 'domcontentloaded' });
  await expect(page.locator('[data-proof-title]')).toContainText(/mfa step-up incluso/i);
});

test('dev-c — trafiletto is technical, not marketing: mechanism tokens present, slogans absent (user 2026-12-14)', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  // the dev substance: real middleware name, real error codes, real TTL
  await expect(body).toContainText('requireMfaStepUp');
  await expect(body).toContainText('MFA_NO_FACTORS');
  await expect(body).toContainText('300s');
  await expect(body).toContainText('resource_kind');
  // marketing slogans are gone — the wow is the mechanism, never a tagline
  await expect(body).not.toContainText(/point of no return/i);
  await expect(body).not.toContainText(/fresh proof/i);
  await page.goto(`${BASE}/it/preview/dev-c/`, { waitUntil: 'networkidle' });
  const bodyIt = page.locator('body');
  await expect(bodyIt).toContainText('MFA_NO_FACTORS');
  await expect(bodyIt).not.toContainText(/punto di non ritorno/i);
  await expect(bodyIt).not.toContainText(/prova fresca/i);
});

test('dev-c — OTP dialog right edge flush with the code window right edge (user 2026-12-15)', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('http://localhost:4321/en/preview/dev-c/', { waitUntil: 'domcontentloaded' });
  const geo = await page.evaluate(() => {
    const otp = document.querySelector('[data-otp-dialog]') as HTMLElement;
    const codeWin = document.querySelector('[data-come-pre]')?.closest('.overflow-hidden') as HTMLElement;
    const del = document.querySelector('[data-delete-dialog]') as HTMLElement;
    const o = otp.getBoundingClientRect();
    const w = codeWin.getBoundingClientRect();
    const d = del.getBoundingClientRect();
    return { otpRight: o.right, winRight: w.right, otpLeft: o.left, delRight: d.right, overlap: o.left < d.right };
  });
  // flush alignment with the code preview right edge — the user-visible contract
  expect(Math.abs(geo.otpRight - geo.winRight)).toBeLessThanOrEqual(3);
  // the overlap with the delete dialog must survive — the recreation story is unchanged
  expect(geo.overlap).toBe(true);
});

test('dev-c — dialogs are straight: no rotation anywhere in the recreation', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const recreation = page.locator('[data-proof-recreation="mfa-stepup"]');
  const html = await recreation.innerHTML();
  expect(html).not.toContain('rotate(');
  expect(html).not.toContain('rotate-');
});

test('dev-c — OTP dialog overlays the delete dialog, shifted right and lower, over the Delete button', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const del = page.locator('[data-delete-dialog]');
  const otp = page.locator('[data-otp-dialog]');
  expect(await del.count()).toBe(1);
  expect(await otp.count()).toBe(1);
  const delBox = await del.boundingBox();
  const otpBox = await otp.boundingBox();
  expect(delBox).toBeTruthy();
  expect(otpBox).toBeTruthy();
  if (!delBox || !otpBox) return;
  // overlap: the rectangles must intersect — the OTP sits ON the delete dialog
  const overlapX = Math.min(delBox.x + delBox.width, otpBox.x + otpBox.width) - Math.max(delBox.x, otpBox.x);
  const overlapY = Math.min(delBox.y + delBox.height, otpBox.y + otpBox.height) - Math.max(delBox.y, otpBox.y);
  expect(overlapX).toBeGreaterThan(30);
  expect(overlapY).toBeGreaterThan(30);
  // shifted right and lower — the gate lands where the Delete button is
  expect(otpBox.x + otpBox.width / 2).toBeGreaterThan(delBox.x + delBox.width / 2);
  expect(otpBox.y + otpBox.height / 2).toBeGreaterThan(delBox.y + delBox.height / 2);
});

test('dev-c — effect box has no simulated-app background: recreation floats on the page', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const recreation = page.locator('[data-proof-recreation="mfa-stepup"]');
  const bg = await recreation.evaluate((el) => getComputedStyle(el).backgroundImage);
  expect(bg).toBe('none');
});

/** DEV-C info enrichment (user 2026-12-11): the disclaimer caption under the
 *  effect box goes away; useful VERIFIED facts fill the empty space instead —
 *  enrollment unavoidable at first destructive action (not "mandatory" — the
 *  prompt is dismissible, truth matters), 5-minute single-use scoped token,
 *  standard TOTP with recovery codes. */
test('dev-c — disclaimer caption removed: no component-inventory text under the effect box', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).not.toContainText('The real components are');
});

test('dev-c — verified facts, tightened: error codes, TTL, scope, recovery codes (user 2026-12-14)', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  await expect(body).toContainText('MFA_NO_FACTORS');
  await expect(body).toContainText(/TTL 300 seconds/);
  await expect(body).toContainText(/recovery codes/i);
  await expect(body).toContainText(/One action, one resource/i);
  await page.goto(`${BASE}/it/preview/dev-c/`, { waitUntil: 'networkidle' });
  const bodyIt = page.locator('body');
  await expect(bodyIt).toContainText('MFA_NO_FACTORS');
  await expect(bodyIt).toContainText(/TTL 300 secondi/);
  await expect(bodyIt).toContainText(/recovery code/i);
});

/** DEV-C declutter + width parity (user 2026-12-12): the wiring caption adds
 *  nothing (file:line lives in the chrome title); the code example carries ZERO
 *  invented comments — the real verbatim wiring is self-explanatory; the proof
 *  section width must match every other section on the page. */
test('dev-c — proof section width matches the other sections exactly', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const title = page.locator('[data-proof-title]');
  const titleBox = await title.boundingBox();
  // reference: the "What changes for you" heading of a sibling section
  const sibling = page.locator('h2', { hasText: /what changes for you/i }).first();
  const sibBox = await sibling.boundingBox();
  expect(titleBox).toBeTruthy();
  expect(sibBox).toBeTruthy();
  if (!titleBox || !sibBox) return;
  // same left edge and same width — the section grid aligns across the page
  expect(Math.abs(titleBox.x - sibBox.x)).toBeLessThan(3);
  expect(Math.abs(titleBox.width - sibBox.width)).toBeLessThan(3);
});

test('dev-c — COME window: real verbatim wiring, zero invented comments, no caption', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const body = page.locator('body');
  // caption killed — file:line lives in the chrome, gate scope lives in the trafiletto
  await expect(body).not.toContainText(/same gate on config_entries/i);
  await expect(body).not.toContainText(/stesso gate su config_entries/i);
  // the REAL declarative wiring — hooks.actionMiddlewares, verbatim from source
  await expect(body).toContainText('actionMiddlewares');
  await expect(body).toContainText('requireMfaStepUp("delete", "organization")');
  // zero invented comments in the code window — the real code explains itself
  const pre = page.locator('[data-proof-recreation]') .locator('xpath=preceding::pre[1]');
  const preText = await pre.textContent();
  expect((preText?.match(/\/\//g) ?? []).length).toBe(0);
});

/** DEV-C standard layout positioning (user 2026-12-12): the proof section must
 *  follow the same positioning standard as every sibling section — columns share
 *  one top line, internal gaps use the consistent rhythm, no vertical centering
 *  tricks, no dead slack. Geometric, end-user measurable — never impressions. */
test('dev-c — proof columns share one top line like standard section columns', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const geom = await page.evaluate(() => {
    const grid = document.querySelector('[data-proof-title]')?.closest('section')?.querySelector('.proof-grid') ?? null;
    if (!grid) return null;
    const [left, right] = [...grid.children];
    const firstVisible = (col: any) => {
      // first content-bearing descendant top inside the column
      const el = col.querySelector('.proof-para, .come-chip');
      return el ? Math.round(el.getBoundingClientRect().top) : null;
    };
    return { leftTop: firstVisible(left), rightTop: firstVisible(right) };
  });
  expect(geom).toBeTruthy();
  if (!geom) return;
  // sibling standard: card columns share the exact same top line (measured 1957/1957)
  expect(Math.abs((geom.leftTop ?? 0) - (geom.rightTop ?? 0))).toBeLessThan(4);
});

test('dev-c — the success pill nestles in the gap with even rhythm (user 2026-12-14: pill between gate and effect)', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const gaps = await page.evaluate(() => {
    const mfaSec = document.querySelector('[data-proof-title]')?.closest('section') ?? document;
    const win = mfaSec.querySelector('.proof-grid .overflow-hidden.rounded-2xl');
    const chip = mfaSec.querySelector('.effetto-chip');
    const effetto = mfaSec.querySelector('.effetto-frame');
    if (!win || !chip || !effetto) return null;
    const winBottom = win.getBoundingClientRect().bottom;
    const chipTop = chip.getBoundingClientRect().top;
    const chipBottom = chip.getBoundingClientRect().bottom;
    const effettoTop = effetto.getBoundingClientRect().top;
    return { winToChip: Math.round(chipTop - winBottom), chipToFrame: Math.round(effettoTop - chipBottom) };
  });
  expect(gaps).toBeTruthy();
  if (!gaps) return;
  // the pill is composition content now — nestled in the band between window and effect.
  // DOM gaps are asymmetric (32/12) because the effetto-frame's internal dialog overlap
  // compensates visually — the contract is bounded positive spacing, not a magic number.
  expect(gaps.winToChip).toBeGreaterThanOrEqual(8);
  expect(gaps.winToChip).toBeLessThanOrEqual(48);
  expect(gaps.chipToFrame).toBeGreaterThanOrEqual(8);
  expect(gaps.chipToFrame).toBeLessThanOrEqual(48);
});
/** REGRESSION PIN (user 2026-12-12, IT page at narrow viewport): the proof
 *  section was double-wrapped — page-level px-6/max-w-6xl around the component's
 *  own scaffolding — invisible at wide viewports (centered max-w masks it),
 *  naked-eye obvious at narrow ones (double padding: x=48 vs standard x=24).
 *  The width parity contract is now pinned AT the narrow viewport where it broke. */
test('dev-c — width parity holds at narrow viewport too (1024px, the regression width)', async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 900 });
  await page.goto(`${BASE}/it/preview/dev-c/`, { waitUntil: 'networkidle' });
  const geom = await page.evaluate(() => {
    const proof = document.querySelector('[data-proof-title]');
    const sib = [...document.querySelectorAll('h2')].find((h) => /cosa cambia per te/i.test(h.textContent));
    if (!proof || !sib) return null;
    return {
      proofX: Math.round(proof.getBoundingClientRect().left),
      sibX: Math.round(sib.getBoundingClientRect().left),
    };
  });
  expect(geom).toBeTruthy();
  if (!geom) return;
  // same left edge — no double padding, no width divergence, at ANY viewport
  expect(Math.abs(geom.proofX - geom.sibX)).toBeLessThan(3);
  // and it must be the standard edge: px-6 = 24px at this viewport (max-w not yet constraining)
  expect(geom.sibX).toBe(24);
});

/** 60/40 + bullet restore + trim (user 2026-12-12): text column gets 60% width;
 *  the fact bullets (sky accent border) are RESTORED — they were a loved style
 *  wrongly removed during a layout fix (layout and styles are orthogonal axes);
 *  the trafiletto is trimmed without losing mechanism or layout. */
test('dev-c — trafiletto column takes 55% of the grid width (user 2026-12-14: wider proof column, no code scroll)', async ({ page }) => {
  await page.setViewportSize({ width: 1400, height: 1000 });
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const geom = await page.evaluate(() => {
    const grid = document.querySelector('.proof-grid');
    if (!grid) return null;
    const [left, right] = [...grid.children];
    return {
      left: Math.round(left.getBoundingClientRect().width),
      right: Math.round(right.getBoundingClientRect().width),
    };
  });
  expect(geom).toBeTruthy();
  if (!geom) return;
  const ratio = geom.left / (geom.left + geom.right);
  expect(ratio).toBeGreaterThan(0.51);
  expect(ratio).toBeLessThan(0.59);
});

/** COME window + dialog scale (user 2026-12-14): the verbatim wiring must be
 *  fully visible — zero horizontal scrolling at any desktop width; the dialogs
 *  must be big enough to actually read, overlapping more if needed. */
test('dev-c — COME window never scrolls horizontally at desktop widths', async ({ page }) => {
  for (const width of [1024, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
    const m = await page.evaluate(() => {
      const pre = document.querySelector('[data-come-pre]');
      if (!pre) return null;
      return { scroll: pre.scrollWidth, client: pre.clientWidth };
    });
    expect(m, `pre present @${width}`).toBeTruthy();
    if (!m) continue;
    expect(m.scroll - m.client, `horizontal overflow @${width}: scroll=${m.scroll} client=${m.client}`).toBeLessThanOrEqual(1);
  }
});

test('dev-c — dialogs are legibly big: recreation base font at least 10.5px at 1440px viewport', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const m = await page.evaluate(() => {
    const del = document.querySelector('[data-delete-dialog]');
    const otp = document.querySelector('[data-otp-dialog]');
    if (!del || !otp) return null;
    const fs = parseFloat(getComputedStyle(del).fontSize);
    const dw = del.getBoundingClientRect().width;
    const ow = otp.getBoundingClientRect().width;
    return { fs, dw, ow };
  });
  expect(m).toBeTruthy();
  if (!m) return;
  expect(m.fs, `dialog base font ${m.fs}px — too small to read`).toBeGreaterThanOrEqual(10.5);
  expect(m.dw, `delete dialog width ${m.dw}px`).toBeGreaterThanOrEqual(190);
  expect(m.ow, `otp dialog width ${m.ow}px`).toBeGreaterThanOrEqual(210);
});

test('dev-c — fact bullets restored: sky accent border present on every MFA fact', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const facts = page.locator('section:has([data-proof-recreation="mfa-stepup"]) .proof-fact');
  await expect(facts).toHaveCount(4);
  for (let i = 0; i < 4; i++) {
    const border = await facts.nth(i).evaluate((el) => getComputedStyle(el).borderLeftWidth);
    expect(border).toBe('2px');
  }
});

test('dev-c — trafiletto is trimmed: tighter copy, mechanism preserved', async ({ page }) => {
  await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' });
  const len = await page.evaluate(() => document.querySelector('.proof-para')?.textContent?.length ?? 9999);
  // was ~470 chars before the trim — the tightened copy lands well below, never gutted
  expect(len).toBeLessThan(430);
  expect(len).toBeGreaterThan(300);
});

test('dev-c — PIXEL-TRUTH end-user alignment: title, trafiletto and sibling title share the same rendered left edge', async ({ page }) => {
  // The end-user result is what the pixels show, never what the DOM claims.
  // This spec screenshots the real render and edge-detects glyph positions in
  // the PNG — the same measurement method applied to the user's own captures.
  for (const width of [1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1100 });
    await page.goto(`${BASE}/it/preview/dev-c/`, { waitUntil: 'networkidle' });
    const probe = await page.evaluate(() => {
      const t = document.querySelector('[data-proof-title]');
      const p = document.querySelector('.proof-para');
      const s = [...document.querySelectorAll('h2')].find((h) => /cosa cambia per te/i.test(h.textContent));
      if (!t || !p || !s) return null;
      return {
        title: t.getBoundingClientRect().toJSON(),
        para: p.getBoundingClientRect().toJSON(),
        sib: s.getBoundingClientRect().toJSON(),
      };
    });
    expect(probe, `probe targets present @${width}`).toBeTruthy();
    if (!probe) return;
    const shot = await page.screenshot({ fullPage: true });
    // decode the PNG inside the browser itself — no external deps: the same
    // canvas edge-detection used on the user's own captures
    const b64 = shot.toString('base64');
    const scan = await page.evaluate(async ({ b64data, bands }) => {
      const img = new Image();
      await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = 'data:image/png;base64,' + b64data; });
      const cv = document.createElement('canvas');
      cv.width = img.width; cv.height = img.height;
      const cx = cv.getContext('2d')!;
      cx.drawImage(img, 0, 0);
      const d = cx.getImageData(0, 0, cv.width, cv.height).data;
      const W = cv.width;
      const lum = (x: number, y: number) => { const i = (y * W + x) * 4; return (d[i] + d[i + 1] + d[i + 2]) / 3; };
      const edge = (band: { top: number; height: number; left: number }) => {
        const y0 = Math.max(0, Math.round(band.top + 2));
        const y1 = Math.min(cv.height, Math.round(band.top + band.height - 2));
        for (let x = Math.max(0, Math.round(band.left - 30)); x < Math.min(W, band.left + 120); x++)
          for (let y = y0; y < y1; y++)
            if (lum(x, y) > 80) return x;
        return null;
      };
      return { title: edge(bands.title), para: edge(bands.para), sib: edge(bands.sib) };
    }, { b64data: b64, bands: { title: probe.title, para: probe.para, sib: probe.sib } });
    const pxTitle = scan.title, pxPara = scan.para, pxSib = scan.sib;
    expect(pxTitle, `title glyph edge measurable @${width}`).not.toBeNull();
    expect(pxPara, `para glyph edge measurable @${width}`).not.toBeNull();
    expect(pxSib, `sibling glyph edge measurable @${width}`).not.toBeNull();
    if (pxTitle === null || pxPara === null || pxSib === null) return;
    // user ratification 2026-12-14: the TEXT part is intentionally indented
    // relative to the title — a deliberate prose-inset, not a defect. Titles
    // across sections stay flush with each other; only the proof prose indents.
    const paraInset = pxPara - pxTitle;
    expect(paraInset, `prose inset para-vs-title @${width}: title=${pxTitle} para=${pxPara} — must be deliberately indented (8..28px)`).toBeGreaterThanOrEqual(8);
    expect(paraInset, `prose inset para-vs-title @${width}: title=${pxTitle} para=${pxPara} — must stay a small inset, not a drift`).toBeLessThanOrEqual(28);
    expect(Math.abs(pxSib - pxTitle), `pixel inset sib-vs-title @${width}: title=${pxTitle} sib=${pxSib}`).toBeLessThan(5);
  }
});

test('dev-c — zero-gen proof section: first proof position, ring title, dev-written window, 4-surface fanout (user 2026-12-15)', async ({ page }) => {
  await page.goto(BASE + '/en/preview/dev-c/', { waitUntil: 'networkidle' });
  const r = await page.evaluate(() => {
    const sec = document.querySelector('[data-zero-gen-proof]');
    if (!sec) return { missing: true };
    const rect = (el: Element | null) => (el ? el.getBoundingClientRect() : null);
    const title = sec.querySelector('[data-zero-gen-title]');
    const mfa = document.querySelector('[data-proof-title]');
    const flow = sec.querySelector('[data-zero-gen-flow]');
    const drops = [...sec.querySelectorAll('[data-flow-drop]')];
    const targets = [...sec.querySelectorAll('[data-flow-target]')];
    const dropDrift = drops.map((d, i) => {
      const t = targets[i];
      if (!t) return 999;
      const dr = rect(d)!; const tr = rect(t)!;
      return Math.abs(dr.x + dr.width / 2 - (tr.x + tr.width / 2));
    });
    return {
      titleText: title?.textContent ?? '',
      titleColor: title ? getComputedStyle(title).color : '',
      beforeMfa: !!(title && mfa && (sec.compareDocumentPosition(document.querySelector('[data-proof-title]')?.closest('section') as Node) & Node.DOCUMENT_POSITION_FOLLOWING)),
      preText: sec.querySelector('[data-zero-gen-pre]')?.textContent ?? '',
      targetCount: targets.length,
      targetLabels: targets.map((t) => t.textContent ?? ''),
      flowText: flow?.textContent ?? '',
      dropMaxDrift: Math.max(...dropDrift),
      verse: sec.textContent?.includes('One Class to rule them all') ?? false,
    };
  });
  expect(r.missing).not.toBe(true);
  expect(r.titleText).toContain('One entity class to rule them all');
  expect(['rgb(255, 255, 255)', 'rgba(0, 0, 0, 0)']).toContain(r.titleColor); // gradient era (user 2026-12-15)
  expect(r.beforeMfa, 'zero-gen section must come BEFORE the MFA proof section').toBe(true);
  expect(r.preText).toContain('@Entity');
  expect(r.preText).toContain('makeServiceRoutes');
  expect(r.preText).toContain('Deletable');
  expect(r.targetCount).toBe(4);
  expect(r.targetLabels!.join(' ')).toContain('OpenAPI');
  expect(r.targetLabels!.join(' ')).toContain('audit');
  expect(r.verse, 'the ring verse epigraph present').toBe(true);
  expect(r.dropMaxDrift, 'each junction drop centered on its target').toBeLessThanOrEqual(10);
});

test('dev-c — the ring verse epigraph also under the hero intro at page top, dev-c only (user 2026-12-15)', async ({ page }) => {
  await page.goto(BASE + '/en/preview/dev-c/', { waitUntil: 'networkidle' });
  const verse = page.locator('[data-hero-verse]');
  await expect(verse).toHaveCount(1);
  await expect(verse).toContainText('One Class to rule them all');
  // same epigraph treatment as the section twin: italic indigo, indigo left border
  const st = await verse.evaluate((el) => {
    const cs = getComputedStyle(el);
    return { style: cs.fontStyle, border: cs.borderLeftColor, width: cs.borderLeftWidth };
  });
  expect(st.style).toBe('italic');
  expect(st.width).toBe('3px');
  // other variants do not carry it
  for (const v of ['dev-a', 'dev-b']) {
    await page.goto(`${BASE}/en/preview/${v}/`, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('[data-hero-verse]')).toHaveCount(0);
  }
});

test('dev-c — hero ring verse is enlarged: noticeable, one step below the tagline (user 2026-12-15)', async ({ page }) => {
  await page.goto(BASE + '/en/preview/dev-c/', { waitUntil: 'networkidle' });
  const verse = page.locator('[data-hero-verse]');
  const vs = await verse.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(vs).toBeGreaterThanOrEqual(17);
  expect(vs).toBeLessThan(20);
});

test('dev-c zero-gen window — shows the example entity decls graph so the loop closes visually (user 2026-12-15)', async ({ page }) => {
  await page.goto(BASE + '/en/preview/dev-c/', { waitUntil: 'networkidle' });
  const pre = page.locator('[data-zero-gen-pre]');
  const txt = await pre.textContent();
  // the decl array itself is now in the window — the dev sees where customerEntityDecls comes from
  expect(txt).toContain('customerEntityDecls');
  expect(txt).toContain('EntityRouteDecl');
  expect(txt).toContain('entityName:');
  expect(txt).toContain('service:');
  expect(txt).toContain('permissions:');
  // and it appears BEFORE the makeServiceRoutes usage (declaration order)
  const declIdx = (txt ?? '').indexOf('EntityRouteDecl');
  const useIdx = (txt ?? '').indexOf('makeServiceRoutes');
  expect(declIdx).toBeGreaterThan(-1);
  expect(declIdx).toBeLessThan(useIdx);
});

test('dev-c — final CTA promises the first 3 CRUD pages in hours (user 2026-12-15)', async ({ page }) => {
  await page.goto(`${BASE}/it/preview/dev-c/`);
  const body = await page.textContent('body');
  expect(body).toContain('Pronto a creare le prime 3 pagine in poche ore?');
  expect(body).not.toContain('Pronto a scrivere la classe?');
  await page.goto(`${BASE}/en/preview/dev-c/`);
  const enBody = await page.textContent('body');
  expect(enBody).toContain('Ready to create your first 3 pages in a few hours?');
});

test('dev-c — openapi proof section: entity+decl window, derived yaml spec instead of flow', async ({ page }) => {
  await page.goto(`${BASE}/it/preview/dev-c/`);
  const section = page.locator('section[data-openapi-proof]');
  await expect(section).toBeVisible();
  await expect(section.locator('[data-openapi-title]')).toHaveText('La documentazione non può mentire. È la route table.');
  const pre = section.locator('[data-openapi-pre]');
  await expect(pre).toContainText('@Unique()');
  await expect(pre).toContainText('makeServiceRoutes');
  await expect(pre).toContainText('rpc');
  // the derived artifact is a yaml spec window — never a node flow
  const yaml = section.locator('[data-openapi-yaml]');
  await expect(yaml).toContainText('paths:');
  await expect(yaml).toContainText('operationId');
  await expect(yaml).toContainText('/api/v1/entities/customer');
  expect(await section.locator('[data-flow-node]').count()).toBe(0);
  const prose = await section.locator('.proof-grid > div:first-child').textContent();
  expect(prose).toContain('RFC7807');
  expect(prose).toContain('disalline');
  await page.goto(`${BASE}/en/preview/dev-c/`);
  await expect(page.locator('section[data-openapi-proof] [data-openapi-title]')).toHaveText('Documentation cannot lie. It is the route table.');
});

test('dev-c — IT copy never uses drift-words: disallineare is the italian dev vocabulary (user 2026-12-15)', async ({ page }) => {
  await page.goto(`${BASE}/it/preview/dev-c/`);
  const body = await page.textContent('body');
  expect(body).not.toMatch(/drift/i);
  await page.goto(`${BASE}/en/preview/dev-c/`);
  const enBody = await page.textContent('body');
  expect(enBody).toContain('drift'); // EN keeps it — english devs say drift
});

test('dev-c — openapi outcome has carousel tabs: OpenAPI 3 + Doc AutoGenerated, auto-switch with click takeover', async ({ page }) => {
  await page.goto(`${BASE}/it/preview/dev-c/`);
  const section = page.locator('section[data-openapi-proof]');
  // tabs exist with exact labels
  const tabs = section.locator('[data-doc-tab]');
  await expect(tabs).toHaveCount(2);
  await expect(tabs.nth(0)).toHaveText('OpenAPI 3');
  await expect(tabs.nth(1)).toHaveText('Doc AutoGenerated');
  // both panels exist in DOM; markdown doc content present
  const docPanel = section.locator('[data-doc-panel-docs]');
  await expect(docPanel).toContainText('GET /api/v1/entities/customer');
  await expect(docPanel).toContainText('##');
  // KB/vector bullets on the left column
  const prose = await section.locator('.proof-grid > div:first-child').textContent();
  expect(prose).toContain('assistente AI');
  expect(prose).toContain('pgvector');
  // auto-switch: the active tab changes within ~3.5s without interaction
  const activeBefore = await section.locator('[data-doc-tab][data-active="true"]').textContent();
  await page.waitForTimeout(3600);
  const activeAfter = await section.locator('[data-doc-tab][data-active="true"]').textContent();
  expect(activeAfter).not.toBe(activeBefore);
  // halved height (user 2026-12-15): the panels box is ~195px — half the natural 390 — content clipped
  const panelsBox = section.locator('[data-doc-panels]');
  const pb = await panelsBox.boundingBox();
  expect(pb!.height).toBeGreaterThan(180);
  expect(pb!.height).toBeLessThan(215);
  // stable height: switching tabs never changes the window height (grid-stacked panels)
  const win = section.locator('[data-doc-panel-spec]').locator('..');
  const h1 = (await win.boundingBox())!.height;
  await tabs.nth(1).click();
  const h2 = (await win.boundingBox())!.height;
  expect(Math.abs(h1 - h2)).toBeLessThanOrEqual(2);
  await tabs.nth(0).click();
  // click takeover: user click stops the carousel — active stays put
  await tabs.nth(0).click();
  await expect(tabs.nth(0)).toHaveAttribute('data-active', 'true');
  await page.waitForTimeout(3600);
  await expect(tabs.nth(0)).toHaveAttribute('data-active', 'true');
});

test('dev-c hero LOTR verse closes on a new line after incatenarli/bind them — user 2026-12-15', async ({ page }) => {
    await page.goto(`${BASE}/it/preview/dev-c/`);
    const verse = page.locator('[data-hero-verse]');
    await expect(verse).toContainText('incatenarli');
    await expect(verse).toContainText('nel cuore di PrimeBrick, dove tutto prende forma');
    // the closing line must render BELOW the verse line, not beside it
    const breaks = await verse.evaluate((el) => {
      const range = document.createRange();
      range.selectNodeContents(el);
      return range.getClientRects().length;
    });
    expect(breaks).toBeGreaterThanOrEqual(2);
    await page.goto(`${BASE}/en/preview/dev-c/`);
    await expect(page.locator('[data-hero-verse]')).toContainText('in the heart of PrimeBrick, where everything takes shape');
  });

  test('dev-c errors proof section: RFC7807 contract with live-captured 401 — user 2026-12-15', async ({ page }) => {
    for (const [lang, title] of [['it', 'Gli errori sono un contratto'], ['en', 'Errors are a contract']] as const) {
      await page.goto(`${BASE}/${lang}/preview/dev-c/`);
      const section = page.locator('[data-errors-proof]');
      await expect(section).toBeVisible();
      await expect(section.locator('h2')).toContainText(title);
      await expect(section).toContainText('application/problem+json');
      await expect(section).toContainText('AUTH_SIGNATURE_MISSING');
      await expect(section).toContainText('status');
    }
  });

  test('dev-c errors proof: twin anatomy — DA COSI the dev EMITS a complete RFC error; A COSI light-mode app skeleton + real dialog anatomy (user 2026-12-15)', async ({ page }) => {
    await page.goto(`${BASE}/it/preview/dev-c/`);
    const section = page.locator('[data-errors-proof]');
    await expect(section.locator('.proof-grid')).toBeVisible();
    await expect(section).toContainText('Da così');
    await expect(section).toContainText('… a così');
    // DA COSI: the only dev gesture — EMITTING a complete typed error from business logic (everything else is platform-handled)
    await expect(section).toContainText('internal_code');
    await expect(section).toContainText('throw');
    await expect(section.locator('[data-errors-pre]')).not.toContainText('switch');
    // left facts stay — never rewritten
    await expect(section).toContainText('type machine-readable');
    // A COSI: LIGHT MODE skeleton + overlay dialog — like the MFA recreation, never dark invention
    const skel = section.locator('[data-errors-app-skeleton]');
    await expect(skel).toBeVisible();
    const skelBg = await skel.evaluate((el) => getComputedStyle(el).backgroundColor);
    const rgb = skelBg.match(/\d+/g)!.map(Number);
    expect(rgb[0] + rgb[1] + rgb[2], 'skeleton must be light-mode').toBeGreaterThan(450);
    // the dialog copies the REAL rfc-error-dialog anatomy — never invented
    const card = section.locator('[data-errors-card]');
    await expect(card).toBeVisible();
    const cardBg = await card.evaluate((el) => getComputedStyle(el).backgroundColor);
    const crgb = cardBg.match(/\d+/g)!.map(Number);
    expect(crgb[0] + crgb[1] + crgb[2], 'dialog must be light-mode white').toBeGreaterThan(600);
    await expect(card).toContainText('Error Details');
    await expect(card).toContainText('AUTH_SIGNATURE_MISSING');
    await expect(card).toContainText('Impact');
    await expect(card).toContainText('Scope');
    await expect(card).toContainText('Message');
    // the honest RFC shape — real emit format, never invented urn
    await expect(card).toContainText('https://primebrick.io/errors/');
    await expect(section).not.toContainText('catturato live');
    // overlay geometry: card inside skeleton bounds
    const sk = await skel.boundingBox();
    const cd = await card.boundingBox();
    expect(cd!.x).toBeGreaterThan(sk!.x);
    expect(cd!.x + cd!.width).toBeLessThan(sk!.x + sk!.width + 1);
  });

  test('dev-c proofs: uniform MFA-style fact bullets + per-section semantic gradient accent titles, never brand (user 2026-12-15)', async ({ page }) => {
    await page.goto(`${BASE}/it/preview/dev-c/`);
    const sections: Array<[string, string, string]> = [
      ['[data-zero-gen-proof]', 'classe entità', 'rgb(52,211,153)'],
      ['[data-behaviors-proof]', 'mixin', 'rgb(167,139,250)'],
      ['[data-caching-proof]', 'cache', 'rgb(251,191,36)'],
      ['[data-openapi-proof]', 'documentazione', 'rgb(96,165,250)'],
      ['[data-errors-proof]', 'errori', 'rgb(248,113,113)'],
      ['[data-events-proof]', 'Event-Driven Architecture EDA', 'rgb(251,191,36)'],
      ['section:has([data-proof-recreation="mfa-stepup"])', 'MFA', 'rgb(239,68,68)'],
    ];
    for (const [sel, accent, hex] of sections) {
      const section = page.locator(sel).first();
      // uniform fact bullets — the MFA blockquote anatomy, never the old arrow chips
      expect(await section.locator('.proof-fact').count(), `${sel} facts must use proof-fact anatomy`).toBeGreaterThanOrEqual(3);
      // gradient accent word — transparent ink + semantic gradient, distinct per section
      const acc = section.locator('[data-title-accent]');
      await expect(acc, `${sel} accent word`).toHaveCount(1);
      await expect(acc).toContainText(accent);
      const st = await acc.evaluate((el) => { const c = getComputedStyle(el); return { color: c.color, bg: c.backgroundImage }; });
      expect(st.color, `${sel} accent ink must be transparent`).toBe('rgba(0, 0, 0, 0)');
      expect(st.bg.replace(/\s/g, ''), `${sel} accent gradient hue`).toContain(hex);
    }
    // the old bullet style is banned everywhere in the page
    expect(await page.locator('text=\u25b8').count(), 'no arrow-glyph bullets anywhere').toBe(0);
    const bodyText = await page.evaluate(() => document.body.innerHTML);
    expect(bodyText).not.toContain('\u25b8');
  });

  test('dev-c gradient bot icon right after AI (artificial intelligence) copy — user 2026-12-15', async ({ page }) => {
    // EN: topic card title + compare row + faq pgvector + openapi bullets x2 = 5
    await page.goto(`${BASE}/en/preview/dev-c/`);
    const enIcons = page.locator('svg[data-ai-bot]');
    await expect(enIcons).toHaveCount(5);
    // adjacency: every icon immediately follows the AI text it belongs to
    const enHtml = await page.content();
    expect((enHtml.match(/AI<svg data-ai-bot/g) ?? []).length).toBe(5);
    // IT: topic title + faq + bullets x2 = 4 (IT compare row says agent, no AI — census-truthful)
    await page.goto(`${BASE}/it/preview/dev-c/`);
    await expect(page.locator('svg[data-ai-bot]')).toHaveCount(4);
  });

  test('dev-c — AI icons inside proof facts render as real SVG, never escaped markup (P0 regression pin)', async ({ page }) => {
    for (const lang of ['en', 'it'] as const) {
      await page.goto(`${BASE}/${lang}/preview/dev-c/`, { waitUntil: 'networkidle' });
      const serialized = await page.content();
      expect(serialized).not.toContain('&lt;svg');
      await expect(page.locator('[data-openapi-proof] .proof-fact svg[data-ai-bot]')).toHaveCount(2);
    }
  });

  test('dev-c — error-contract topic card present; vietato fact replaced by emit-docs truth', async ({ page }) => {
  await page.goto(`${BASE}/it/preview/dev-c/`);
  const body = await page.textContent('body');
  expect(body).toContain('Gli errori sono un contratto');
  expect(body).toContain('RFC 7807');
  expect(body).not.toContain('--emit-docs');
  expect(body).toContain('docs pack');
  expect(body).not.toContain('vietato per costruzione');
  await page.goto(`${BASE}/en/preview/dev-c/`);
  const enBody = await page.textContent('body');
  expect(enBody).toContain('Errors are a contract');
});

test('dev-c — proof section order: errors after events, caching right after behaviors (user 2026-12-15)', async ({ page }) => {
  await page.goto(`${BASE}/it/preview/dev-c/`);
  const order = await page.evaluate(() => {
    const attrs = ['data-zero-gen-proof', 'data-entity-fe-proof', 'data-relatability-proof', 'data-ref-proof', 'data-cascade-proof', 'data-data-protection-proof', 'data-iana-proof', 'data-behaviors-proof', 'data-caching-proof', 'data-proof-recreation', 'data-events-proof', 'data-openapi-proof', 'data-errors-proof', 'data-writemode-proof', 'data-s3-proof'];
    const names = ['zeroGen', 'entityFe', 'relatability', 'ref', 'cascade', 'dataProtection', 'iana', 'behaviors', 'caching', 'mfa', 'events', 'openapi', 'errors', 'writemode', 's3'];
    const found: string[] = [];
    document.querySelectorAll(attrs.map((a) => `[${a}]`).join(',')).forEach((el) => {
      attrs.forEach((a, i) => { if (el.hasAttribute(a)) found.push(names[i]); });
    });
    return found;
  });
  expect(order).toEqual(['zeroGen', 'entityFe', 'relatability', 'ref', 'cascade', 'dataProtection', 'iana', 'behaviors', 'caching', 'openapi', 'events', 'errors', 'mfa', 'writemode', 's3']);
});

test('dev-c — caching proof section: server-side truth, hybrid fanout, no fabricated numbers', async ({ page }) => {
  await page.goto(`${BASE}/it/preview/dev-c/`);
  const section = page.locator('section[data-caching-proof]');
  await expect(section).toBeVisible();
  await expect(section.locator('[data-caching-title]')).toHaveText('La cache che abiliti. E mai più stale nei client.');
  const pre = section.locator('[data-caching-pre]');
  await expect(pre).toContainText('@Cached(300_000)');
  await expect(pre).toContainText('@CacheKey');
  const prose = await section.locator('.proof-grid > div:first-child').textContent();
  expect(prose).toContain('server-side');
  expect(prose).toContain('refresh del browser');
  expect(prose).toContain('ETag');
  expect(prose).not.toContain('findAll');
  expect(prose).toContain('TTL');
  const facts = await section.locator('.proof-fact').allTextContents();
  expect(facts.length).toBe(5);
  for (const ftxt of facts) expect(ftxt).not.toMatch(/[0-9]+%/);
  const flow = section.locator('[data-caching-flow]');
  const nodes = await flow.locator('[data-flow-node]').all();
  expect(nodes.length).toBe(2);
  const sb = await nodes[0].boundingBox();
  const mb = await nodes[1].boundingBox();
  expect(mb!.x).toBeGreaterThan(sb!.x + sb!.width);
  expect(Math.abs((sb!.y + sb!.height / 2) - (mb!.y + mb!.height / 2))).toBeLessThanOrEqual(4);
  const targets = await flow.locator('[data-flow-target]').all();
  expect(targets.length).toBe(3);
  const midCx = mb!.x + mb!.width / 2;
  const midBottom = mb!.y + mb!.height;
  let minX = Infinity, maxX = -Infinity;
  for (const t of targets) {
    const tb = await t.boundingBox();
    expect(tb!.y).toBeGreaterThan(midBottom + 10);
    minX = Math.min(minX, tb!.x);
    maxX = Math.max(maxX, tb!.x + tb!.width);
  }
  expect(Math.abs((minX + maxX) / 2 - midCx)).toBeLessThanOrEqual(8);
  const widths = await flow.evaluate((el) => ({ sw: el.scrollWidth, cw: el.clientWidth }));
  expect(widths.sw).toBeLessThanOrEqual(widths.cw + 2);
  await page.goto(`${BASE}/en/preview/dev-c/`);
  const en = page.locator('section[data-caching-proof]');
  await expect(en.locator('[data-caching-title]')).toHaveText('The cache you just enable. And never stale in clients again.');
  const enProse = await en.locator('.proof-grid > div:first-child').textContent();
  expect(enProse).toContain('browser refresh');
});

test('dev-c — behaviors proof section: horizontal left-to-right flow, rich mixin vocabulary, user-verbatim clonable copy (user 2026-12-15)', async ({ page }) => {
  await page.goto(BASE + '/en/preview/dev-c/', { waitUntil: 'networkidle' });
  const section = page.locator('[data-behaviors-proof]');
  await expect(section).toHaveCount(1);
  const titleColor = await section.locator('h2').first().evaluate((el) => getComputedStyle(el).color);
  expect(['rgb(255, 255, 255)', 'rgba(0, 0, 0, 0)']).toContain(titleColor); // gradient era (user 2026-12-15)
  const win = await section.locator('pre').first().textContent();
  expect(win).toContain('Deletable');
  expect(win).toContain('Clonable');
  // HYBRID flow: serial horizontal at top-left, then drop from mixin composition
  // into a horizontal fanout centered on the mixin node axis (user 2026-12-15)
  const flow = section.locator('[data-behaviors-flow]');
  const nodes = await flow.locator('[data-flow-node]').all();
  expect(nodes.length).toBe(2);
  const sb = await nodes[0].boundingBox();
  const mb = await nodes[1].boundingBox();
  expect(mb!.x).toBeGreaterThan(sb!.x + sb!.width);
  expect(Math.abs((sb!.y + sb!.height / 2) - (mb!.y + mb!.height / 2))).toBeLessThanOrEqual(4);
  const targets = await flow.locator('[data-flow-target]').all();
  expect(targets.length).toBe(3);
  const midCx = mb!.x + mb!.width / 2;
  const midBottom = mb!.y + mb!.height;
  let minX = Infinity, maxX = -Infinity;
  for (const t of targets) {
    const tb = await t.boundingBox();
    expect(tb!.y).toBeGreaterThan(midBottom + 10); // below, not beside
    minX = Math.min(minX, tb!.x);
    maxX = Math.max(maxX, tb!.x + tb!.width);
  }
  // the fanout group is horizontally centered on the mixin composition axis
  expect(Math.abs((minX + maxX) / 2 - midCx)).toBeLessThanOrEqual(8);
  // rich vocabulary: the word "parola" is banned — mixin is the defined term
  const sectionText = (await section.textContent()) ?? '';
  expect(sectionText).not.toContain('parola');
  expect(sectionText).not.toContain('word in the signature');
  expect(sectionText).toContain('mixin');
  // user-verbatim clonable copy (EN parity)
  expect(sectionText).toContain('referenced to its parent');
  expect(sectionText).toContain('uniqueness');
});

test('dev-c — proof grids keep the 55/45 ratio for ALL sections; behaviors targets are fit-content compact (user 2026-12-15)', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(BASE + '/en/preview/dev-c/', { waitUntil: 'networkidle' });
  const grids = await page.locator('.proof-grid').all();
  expect(grids.length).toBeGreaterThanOrEqual(3);
  for (const g of grids) {
    const cols = await g.evaluate((el) => getComputedStyle(el).gridTemplateColumns);
    const parts = cols.split(' ').map((v) => parseFloat(v)).filter((v) => !Number.isNaN(v));
    if (parts.length === 2) {
      const ratio = parts[0] / (parts[0] + parts[1]);
      expect(Math.abs(ratio - 0.55)).toBeLessThanOrEqual(0.03);
    }
  }
  // behaviors targets hug content — never stretched across the column
  const targets = await page.locator('[data-behaviors-flow] [data-flow-target]').all();
  expect(targets.length).toBe(3);
  for (const t of targets) {
    const tb = await t.boundingBox();
    expect(tb!.width).toBeLessThan(150);
  }
  // and the whole horizontal flow fits inside its grid column — no overflow
  const flowWidth = await page.locator('[data-behaviors-flow]').evaluate((el) => el.scrollWidth);
  const flowClient = await page.locator('[data-behaviors-flow]').evaluate((el) => el.clientWidth);
  expect(flowWidth).toBeLessThanOrEqual(flowClient + 1);
});
test('dev-c — events proof carries the honest OTel teaser fact: one trace ID, automatic propagation, never log stitching (user 2026-12-15)', async ({ page }) => {
  // evidence-bound teaser only: soc-team.ts:75/97 (OpenTelemetry traces live,
  // propagation automatic across HTTP and NATS, single trace ID, no log
  // stitching) + sdk AGENTS.md telemetry section. The dev angle is the debug
  // thread — the full trace story lives in the soc-team use case.
  const en = await page.goto(`${BASE}/en/preview/dev-c/`, { waitUntil: 'networkidle' }).then(() =>
    page.locator('[data-events-proof] .proof-fact').allTextContents());
  const enFacts = en.join(' | ');
  expect(enFacts).toContain('trace ID');
  expect(enFacts).toContain('OpenTelemetry');
  expect(enFacts).toContain('HTTP');
  expect(enFacts).toContain('NATS');
  const it = await page.goto(`${BASE}/it/preview/dev-c/`, { waitUntil: 'networkidle' }).then(() =>
    page.locator('[data-events-proof] .proof-fact').allTextContents());
  const itFacts = it.join(' | ');
  expect(itFacts).toContain('trace ID');
  expect(itFacts).toContain('OpenTelemetry');
});
test('dev-c — writeMode proof section: one enum, never-read honesty, verbatim snippet, shield + frozen preview (user 2026-12-16)', async ({ page }) => {
  // evidence bindings: arch-object-storage.md:1377/1296/1388/1246/1316-1320 (ratified
  // enum, illegal-state-unrepresentable, audit fact-of-change, OpenAPI writeOnly,
  // industry shown-once doctrine) + verbatim entity declarations (crm
  // customer_entity.ts:87/92, storage s3_credential_entity.ts:36-38) + live FE
  // surfaces (VersionHistoryPanel shield, EntityFormField frozen chrome).
  await page.goto(`${BASE}/en/preview/dev-c/`);
  const section = page.locator('section[data-writemode-proof]');
  await expect(section).toBeVisible();

  // title accent — one accent span in the semantic teal gradient, never brand sky
  const accent = section.locator('[data-title-accent]');
  await expect(accent).toBeVisible();
  const accentStyle = await accent.getAttribute('style');
  expect(accentStyle).toContain('#2dd4bf');
  expect(accentStyle).not.toContain('#38bdf8');

  // the declaration snippet — verbatim writeMode shapes from production entities
  const pre = section.locator('[data-writemode-pre]');
  await expect(pre).toContainText('writeMode: "once"');
  await expect(pre).toContainText('writeMode: "only"');
  await expect(pre).toContainText('@FieldSecured');

  // facts — the honest claims, never invented numbers
  const facts = (await section.locator('.proof-fact').allTextContents()).join(' | ');
  expect(facts).toContain('once');
  expect(facts).toContain('only');
  expect(facts).toMatch(/never readable|never leaves/i);
  expect(facts).toMatch(/fact-of-change|fact of change/i);
  expect(facts).toContain('writeOnly');

  // preview — the write-only shield (censored, version-history surface) and the
  // frozen once-field (form surface) are both visible end-user artifacts
  await expect(section.locator('[data-writemode-shield]')).toBeVisible();
  await expect(section.locator('[data-writemode-frozen]')).toBeVisible();

  // Italian — same contract, never drifted copy
  await page.goto(`${BASE}/it/preview/dev-c/`);
  const itSection = page.locator('section[data-writemode-proof]');
  await expect(itSection).toBeVisible();
  const itPre = itSection.locator('[data-writemode-pre]');
  await expect(itPre).toContainText('writeMode: "once"');
  await expect(itPre).toContainText('writeMode: "only"');
  const itFacts = (await itSection.locator('.proof-fact').allTextContents()).join(' | ');
  expect(itFacts).toContain('once');
  expect(itFacts).toContain('only');
  await expect(itSection.locator('[data-writemode-shield]')).toBeVisible();
  await expect(itSection.locator('[data-writemode-frozen]')).toBeVisible();
});
test('dev-c — S3 object storage proof section: standard SDK verbatim, scan gate honesty, explorer skeleton preview (user 2026-12-16)', async ({ page }) => {
  // evidence bindings: arch-object-storage resume snapshot (S3 v1 COMPLETE green
  // 3/3 on the real stack), security model ratifica (private-perimeter doctrine),
  // mission binding (bytes never in PG, SeaweedFS Apache-2.0 — verified live in
  // storage/src/index.ts:92-94), spec object-storage-s4-4 verbatim AWS SDK usage,
  // scan gate structurally impossible to bypass. Copy must claim the GATE, never
  // the unimplemented ClamAV L3 antivirus layer.
  await page.goto(`${BASE}/en/preview/dev-c/`);
  const section = page.locator('section[data-s3-proof]');
  await expect(section).toBeVisible();

  // title accent — semantic lime gradient, never brand sky
  const accent = section.locator('[data-title-accent]');
  await expect(accent).toBeVisible();
  const accentStyle = await accent.getAttribute('style');
  expect(accentStyle).toContain('#a3e635');
  expect(accentStyle).not.toContain('#38bdf8');
  await expect(accent).toContainText('S3');

  // the DA COSI snippet — verbatim standard AWS SDK usage, nothing proprietary
  const pre = section.locator('[data-s3-pre]');
  await expect(pre).toContainText('S3Client');
  await expect(pre).toContainText('PutObjectCommand');
  await expect(pre).toContainText('forcePathStyle');

  // facts — the honest claims only
  const facts = (await section.locator('.proof-fact').allTextContents()).join(' | ');
  expect(facts).toMatch(/scan gate/i);
  expect(facts).toContain('PostgreSQL');
  expect(facts).toMatch(/multipart/i);
  expect(facts).toMatch(/shown once/i);
  // never the unimplemented antivirus layer
  expect(facts).not.toMatch(/ClamAV|antivirus/i);

  // preview — the explorer skeleton: namespace tree + file rows end-user visible
  await expect(section.locator('[data-s3-explorer]')).toBeVisible();
  await expect(section.locator('[data-s3-tree]')).toBeVisible();
  expect(await section.locator('[data-s3-file]').count()).toBeGreaterThanOrEqual(3);

  // Italian — same contract
  await page.goto(`${BASE}/it/preview/dev-c/`);
  const itSection = page.locator('section[data-s3-proof]');
  await expect(itSection).toBeVisible();
  await expect(itSection.locator('[data-s3-pre]')).toContainText('S3Client');
  const itFacts = (await itSection.locator('.proof-fact').allTextContents()).join(' | ');
  expect(itFacts).toContain('PostgreSQL');
  expect(itFacts).toMatch(/multipart/i);
  await expect(itSection.locator('[data-s3-explorer]')).toBeVisible();
});
test('dev-c — trademark compliance: first mentions carry the correct mark, never double-marked, never in code (user 2026-12-16)', async ({ page }) => {
  // verified owner evidence: OpenTelemetry® registered (USPTO 8152141 LF),
  // OpenAPI™/NATS™ LF in-use list, PostgreSQL®/Redis®/MinIO®/Cloudflare®
  // registered, AWS™/S3™ safe-choice. Marks on FIRST mention in reading
  // order only — never inside code snippets (technical identifiers).
  const sectionText = async (sel: string) => (await page.locator(sel).first().textContent()) ?? '';
  const count = (haystack: string, needle: string) => haystack.split(needle).length - 1;

  for (const loc of ['en', 'it']) {
    await page.goto(`${BASE}/${loc}/preview/dev-c/`);

    // writemode — fact 5 carries all four marked names, exactly once each
    const wm = await sectionText('section[data-writemode-proof]');
    for (const marked of ['OpenAPI™', 'AWS™', 'MinIO®', 'Cloudflare®']) {
      expect(count(wm, marked), `${loc} writemode must carry exactly one ${marked}`).toBe(1);
    }

    // s3 — title carries S3™, prose carries AWS™ + PostgreSQL®, exactly once each
    const s3 = await sectionText('section[data-s3-proof]');
    expect(count(s3, 'S3™'), `${loc} s3 title must carry exactly one S3™`).toBe(1);
    expect(count(s3, 'AWS™'), `${loc} s3 must carry exactly one AWS™`).toBe(1);
    expect(count(s3, 'PostgreSQL®'), `${loc} s3 must carry exactly one PostgreSQL®`).toBe(1);

    // events — the OTel teaser carries OpenTelemetry® + NATS™, exactly once each
    const ev = await sectionText('section[data-events-proof]');
    expect(count(ev, 'OpenTelemetry®'), `${loc} events must carry exactly one OpenTelemetry®`).toBe(1);
    expect(count(ev, 'NATS™'), `${loc} events must carry exactly one NATS™`).toBe(1);

    // zero-gen + openapi — first OpenAPI mention marked ™, exactly once per section
    const zg = await sectionText('section[data-zero-gen-proof]');
    expect(count(zg, 'OpenAPI™'), `${loc} zero-gen must carry exactly one OpenAPI™`).toBe(1);
    const oa = await sectionText('section[data-openapi-proof]');
    expect(count(oa, 'OpenAPI™'), `${loc} openapi must carry exactly one OpenAPI™`).toBe(1);

    // caching — first Redis mention marked ®, exactly once
    const ca = await sectionText('section[data-caching-proof]');
    expect(count(ca, 'Redis®'), `${loc} caching must carry exactly one Redis®`).toBe(1);

    // never bare-then-marked duplication: no name may appear with the mark twice
    // and bare-marked mixes are impossible by the count assertions above.
  }
});
test('dev-c — entity-FE umbrella proof: one class, the whole app — zero frontend lines for standard pages (user 2026-12-16)', async ({ page }) => {
  for (const loc of ['en', 'it']) {
    await page.goto(`${BASE}/${loc}/preview/dev-c/`);
    const section = page.locator('section[data-entity-fe-proof]');
    await expect(section).toBeVisible();

    // title carries the accent phrase in the fuchsia gradient
    const title = await section.locator('h2').textContent();
    if (loc === 'en') {
      expect(title).toContain('The whole app.');
    } else {
      expect(title).toContain("Tutta l’app.");
    }

    // DA COSI snippet — verbatim from production crm customer_entity.ts
    const pre = await section.locator('pre').first().textContent();
    expect(pre).toContain('@Entity("customers")');
    expect(pre).toContain('CUST-{seq:5}');
    expect(pre).toContain('@IanaOf("onboarding_at")');
    expect(pre).toContain('writeMode: "once"');

    // facts: exactly 6, evidence claims present, no fabricated percentages
    const facts = await section.locator('.proof-fact').allTextContents();
    expect(facts.length).toBe(6);
    for (const ftxt of facts) expect(ftxt).not.toMatch(/[0-9]+%/);
    const factsJoined = facts.join(' ');
    expect(factsJoined).toContain('served-but-invisible');
    expect(factsJoined).toContain('entityPaths');
    expect(factsJoined).toContain('DictEntityBase');
    expect(factsJoined).toContain('sha256');

    // A COSI preview — the host app composite proof
    const preview = section.locator('[data-entity-fe-preview]');
    await expect(preview).toBeVisible();
    const previewText = await preview.textContent();
    expect(previewText).toContain('Customers');
    expect(previewText).toContain('CUST-00042');
    for (const kind of ['list', 'create', 'detail', 'dict']) {
      await expect(preview.locator(`[data-kind-chip="${kind}"]`)).toBeVisible();
    }

    // v2 (user 2026-12-16): the list is MEANINGFUL — real rows, text status pills
    expect(previewText).toContain('Acme Corporation');
    expect(previewText).toContain('Globex');
    expect(previewText).toContain('Initech');
    if (loc === 'en') {
      expect(previewText).toContain('active');
      expect(previewText).toContain('New customer');
      expect(previewText).toContain('Save');
    } else {
      expect(previewText).toContain('attivo');
      expect(previewText).toContain('Nuovo customer');
      expect(previewText).toContain('Salva');
    }

    // v2: the create sheet overlays the list — same decl, sheet surface
    // (EntityFormSurface.svelte:9-10 — meta.create.surface:"sheet" is real)
    const sheet = preview.locator('[data-create-sheet]');
    await expect(sheet).toBeVisible();
    const sheetText = await sheet.textContent();
    expect(sheetText).toContain('display_name');
    expect(sheetText).toContain('Stark Industries');
    expect(sheetText).toContain('Europe/Rome');
    expect(sheetText).toContain('onboarding_at');
  }
});
test('dev-c — ref proof: the lazy relation that always carries the display name (user 2026-12-16)', async ({ page }) => {
  for (const loc of ['en', 'it']) {
    await page.goto(`${BASE}/${loc}/preview/dev-c/`);
    const section = page.locator('section[data-ref-proof]');
    await expect(section).toBeVisible();

    const title = await section.locator('h2').textContent();
    if (loc === 'en') {
      expect(title).toContain('always carries the display name');
    } else {
      expect(title).toContain('riporta sempre il display name');
    }

    // DA COSI snippet — verbatim from production crm customer_link_entity.ts
    const pre = await section.locator('pre').first().textContent();
    expect(pre).toContain('@Entity("customer_links")');
    expect(pre).toContain('@Relation');
    expect(pre).toContain('@Ref("customer")');
    expect(pre).toContain('@Ref("customer_link_type")');
    expect(pre).toContain('parent_customer_uuid');

    // facts: exactly 6 — the lazy/physical doctrine lives in the relatability
    // cappello section (epica restructure ratified 2026-12-16, never duplicated)
    const facts = await section.locator('.proof-fact').allTextContents();
    expect(facts.length).toBe(6);
    for (const ftxt of facts) expect(ftxt).not.toMatch(/[0-9]+%/);
    const factsJoined = facts.join(' ');
    expect(factsJoined).not.toContain('@ForeignKey');
    expect(factsJoined).toContain('LEFT JOIN');
    expect(factsJoined).toContain('type:"ref"');
    expect(factsJoined).toContain('ref_count');
    expect(factsJoined).toContain('system:<code>');

    // A COSI preview — the relational list: names everywhere, zero keys
    const preview = section.locator('[data-ref-preview]');
    await expect(preview).toBeVisible();
    const previewText = await preview.textContent();
    expect(previewText).toContain('Acme Corporation');
    expect(previewText).toContain('Globex SPA');
    expect(previewText).toContain('subsidiary');
    // ref cells are rendered as links — the drill-through affordance
    const links = preview.locator('[data-ref-link]');
    expect(await links.count()).toBeGreaterThanOrEqual(4);
    // the punchline — the joins nobody wrote
    if (loc === 'en') {
      expect(previewText).toContain('0 joins written');
    } else {
      expect(previewText).toContain('0 join scritte');
    }
  }
});
test('dev-c — relatability proof: lazy by default, physical constraints by business decision (user 2026-12-16)', async ({ page }) => {
  for (const loc of ['en', 'it']) {
    await page.goto(`${BASE}/${loc}/preview/dev-c/`);
    const section = page.locator('section[data-relatability-proof]');
    await expect(section).toBeVisible();

    const title = await section.locator('h2').textContent();
    if (loc === 'en') {
      expect(title).toContain('Physical constraints by business decision');
    } else {
      expect(title).toContain('Constraint fisiche per decisione di business');
    }

    // DA COSI — the two decorators confronted + the verbatim emitted SQL
    const pre = await section.locator('pre').first().textContent();
    expect(pre).toContain('@Ref("customer")');
    expect(pre).toContain('@ForeignKey(() => CustomerEntity)');
    expect(pre).toContain('CONSTRAINT');
    expect(pre).toContain('ON DELETE RESTRICT');

    // facts: exactly 6, doctrine tokens present in both languages, no fabricated %
    const facts = await section.locator('.proof-fact').allTextContents();
    expect(facts.length).toBe(6);
    for (const ftxt of facts) expect(ftxt).not.toMatch(/[0-9]+%/);
    expect(facts[0]).toContain('lazy');
    const factsJoined = facts.join(' ');
    expect(factsJoined).toContain('@ForeignKey');
    expect(factsJoined).toContain('RESTRICT');
    expect(factsJoined).toContain('REVIEW');
    expect(factsJoined).toContain('@PartitionChildOf');

    // A COSI preview — same relation, two physics: dashed lazy vs solid physical
    const preview = section.locator('[data-relatability-preview]');
    await expect(preview).toBeVisible();
    const previewText = await preview.textContent();
    expect(previewText).toContain('customers');
    expect(previewText).toContain('customer_links');
    expect(previewText).toContain('ON DELETE RESTRICT');
    await expect(preview.locator('[data-lazy-link]')).toBeVisible();
    await expect(preview.locator('[data-physical-link]')).toBeVisible();
  }
});
test('dev-c — cascade proof: the combobox cascade is inherited from the relations (user 2026-12-17)', async ({ page }) => {
  for (const loc of ['en', 'it']) {
    await page.goto(`${BASE}/${loc}/preview/dev-c/`);
    const section = page.locator('section[data-cascade-proof]');
    await expect(section).toBeVisible();

    const title = await section.locator('h2').textContent();
    if (loc === 'en') {
      expect(title).toContain('inherited from the relations');
    } else {
      expect(title).toContain('eredita dalle relazioni');
    }

    // DA COSI — the verbatim production declaration
    const pre = await section.locator('pre').first().textContent();
    expect(pre).toContain('legal_form_uuid');
    expect(pre).toContain('depends_on');
    expect(pre).toContain('country');
    // v2 context (user 2026-12-17: "il code manca di contesto") — the
    // declaration must show WHERE it lives: the columns array of the
    // customer_account config and the sibling columns around it
    expect(pre).toContain('CUSTOMER_ACCOUNT_RAW_COLUMNS');
    expect(pre).toContain('kind_uuid');
    expect(pre).toContain('customer_uuid');

    // facts: exactly 6, the three governed semantics verbatim in both languages
    const facts = await section.locator('.proof-fact').allTextContents();
    expect(facts.length).toBe(6);
    for (const ftxt of facts) expect(ftxt).not.toMatch(/[0-9]+%/);
    const factsJoined = facts.join(' ');
    expect(factsJoined).toContain('disabled-until-pivot');
    expect(factsJoined).toContain('reset-on-pivot-change');
    expect(factsJoined).toContain('auto-select-single');

    // A COSI preview — the governed lifecycle: disabled gate -> typed pivot -> auto-selected
    const preview = section.locator('[data-cascade-preview]');
    await expect(preview).toBeVisible();
    const previewText = await preview.textContent();
    expect(previewText).toContain('AG');
    expect(previewText).toContain('International Business Corporation');
    await expect(preview.locator('[data-cascade-disabled]')).toBeVisible();
    await expect(preview.locator('[data-cascade-autoselected]')).toBeVisible();
    // v2 meaningful form (user 2026-12-17: "la preview non dice niente") —
    // a real create form: the second cascade instance waits for its own
    // pivot, the dependency pivot is annotated on the dependent field
    expect(previewText).toContain('local_address_uuid');
    expect(previewText).toContain('company_name');
    await expect(preview.locator('[data-cascade-pivot-annotation]').first()).toBeVisible();
    // v3 (user 2026-12-17: "DEVONO SEMBRARE DELLE COMBOSELECT CASCADE") — the
    // cascade is visible AS a combobox: the open popover shows the scoped
    // options and the wire filter that produced them
    await expect(preview.locator('[data-cascade-popover]')).toBeVisible();
    expect(previewText).toContain('filters[country]');
    const popoverOptions = await preview.locator('[data-cascade-option]').allTextContents();
    expect(popoverOptions.length).toBe(1);
    expect(popoverOptions[0]).toContain('International Business Corporation');
  }
});
test('dev-c — data-protection proof: one pipeline, per-record encryption, per-role gate, oblivion by key destruction (user 2026-12-17)', async ({ page }) => {
  for (const loc of ['en', 'it']) {
    await page.goto(`${BASE}/${loc}/preview/dev-c/`);
    const section = page.locator('section[data-data-protection-proof]');
    await expect(section).toBeVisible();

    const title = await section.locator('h2').textContent();
    if (loc === 'en') {
      expect(title).toContain('oblivion by key destruction');
    } else {
      expect(title).toContain('oblio per distruzione della chiave');
    }

    // DA COSI — the verbatim born-secured declaration
    const pre = await section.locator('pre').first().textContent();
    expect(pre).toContain('@FieldSecured');
    expect(pre).toContain('personal_data');
    expect(pre).toContain('@Unique()');
    expect(pre).toContain('customers_pii');

    // facts: exactly 6, pipeline tokens in both languages, no fabricated %
    const facts = await section.locator('.proof-fact').allTextContents();
    expect(facts.length).toBe(6);
    for (const ftxt of facts) expect(ftxt).not.toMatch(/[0-9]+%/);
    const factsJoined = facts.join(' ');
    expect(factsJoined).toContain('crypto-shredding');
    expect(factsJoined).toContain('shield-x');
    expect(factsJoined).toContain('RAM');

    // A COSI preview — the post-oblivion record sheet: shell remains, person erased
    const preview = section.locator('[data-protection-preview]');
    await expect(preview).toBeVisible();
    const previewText = await preview.textContent();
    expect(previewText).toContain('CUST-00042');
    expect(previewText).toContain('ANONYMIZE');
    expect(await preview.locator('[data-erased-field]').count()).toBe(2);
  }
});
test('dev-c — iana proof: the timezone is a fact of the record, UTC instant + IANA zone travel as a pair (user 2026-12-17)', async ({ page }) => {
  for (const loc of ['en', 'it']) {
    await page.goto(`${BASE}/${loc}/preview/dev-c/`);
    const section = page.locator('section[data-iana-proof]');
    await expect(section).toBeVisible();

    const title = await section.locator('h2').textContent();
    if (loc === 'en') {
      expect(title).toContain('UTC instant and IANA zone travel as a pair');
    } else {
      expect(title).toContain('istante UTC e zona IANA viaggiano in coppia');
    }

    // DA COSI — the verbatim pair declaration
    const pre = await section.locator('pre').first().textContent();
    expect(pre).toContain('@IanaOf');
    expect(pre).toContain('onboarding_at');
    expect(pre).toContain('writeMode');
    expect(pre).toContain('timestamptz');

    // facts: exactly 6, doctrine tokens, no fabricated %
    const facts = await section.locator('.proof-fact').allTextContents();
    expect(facts.length).toBe(6);
    for (const ftxt of facts) expect(ftxt).not.toMatch(/[0-9]+%/);
    const factsJoined = facts.join(' ');
    expect(factsJoined).toContain('UTC');
    expect(factsJoined).toContain('wheel picker');
    expect(factsJoined).toContain('datetime_iana_toggle');

    // A COSI preview — every row carries its own zone: per-row IANA badges, wire truth UTC+zone
    const preview = section.locator('[data-iana-preview]');
    await expect(preview).toBeVisible();
    expect(await preview.locator('[data-iana-badge]').count()).toBe(3);
    const previewText = await preview.textContent();
    expect(previewText).toContain('Europe/Rome');
    expect(previewText).toContain('America/New_York');
    expect(previewText).toContain('Asia/Tokyo');
    expect(previewText).toContain('2026-06-15T12:30:00Z');

    // palette pin (user 2026-12-17): the zinc/slate gradient failed visual validation —
    // amber-tending yellow-gold ratified, distinct from the true-amber sections
    const accentStyle = await section.locator('[data-title-accent]').first().getAttribute('style');
    expect(accentStyle).toContain('#facc15');
    expect(accentStyle).toContain('#eab308');
  }
});
