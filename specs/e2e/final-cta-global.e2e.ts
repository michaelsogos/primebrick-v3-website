/**
 * Global final CTA — END-USER contract.
 *
 * The final conversion box is global by construction: exactly one shared shell,
 * immediately before the real footer, with contextual claims preserved per page
 * family. Requires the dev server on :4321.
 */
import { test, expect, type Page, type Locator } from '@playwright/test';
import { signAccessToken } from '../../src/lib/investors/token';

const BASE = process.env.BASE_URL ?? 'http://localhost:4321';

test.setTimeout(60_000);

const PRODUCTION_ROUTES = [
  '/en/',
  '/en/investors/',
  '/en/contact/',
  '/en/thank-you/',
  '/en/use-cases/',
  '/en/use-cases/visionary-entrepreneur/',
  '/en/use-cases/cto/',
  '/en/use-cases/solution-architect/',
  '/en/use-cases/tech-leader/',
  '/en/use-cases/developer/',
  '/en/use-cases/soc-team/',
  '/en/demo/',
  '/en/demo/entity-list-table/',
  '/en/demo/exports/',
  '/en/demo/shell/',
  '/en/demo/versions/',
] as const;

const GENERIC_COPY: Record<string, { title: string; text: string; contact: string; docs: string }> = {
  en: {
    title: 'Have you ever seen a backoffice like this? No, seriously — does it exist?',
    text: "Clone the repo, follow the quick-start, and you're in production with an architecture your future developers will thank you for choosing.",
    contact: 'Get in touch',
    docs: 'Read the documentation',
  },
  it: {
    title: 'Hai mai visto un backoffice così? No, sul serio, esiste ?',
    text: "Clona il repo, segui il quick-start, e sei in produzione con un'architettura per cui i tuoi futuri sviluppatori ti ringrazieranno.",
    contact: 'Contattaci',
    docs: 'Leggi la Documentazione',
  },
  de: {
    title: 'Haben Sie schon einmal ein Backoffice wie dieses gesehen? Nein, im Ernst — existiert es?',
    text: 'Repo klonen, Quick-Start folgen, und Sie sind in Produktion mit einer Architektur, für die Ihre zukünftigen Entwickler dankbar sein werden.',
    contact: 'Kontaktiere uns',
    docs: 'Dokumentation lesen',
  },
  es: {
    title: '¿Has visto alguna vez un backoffice así? No, en serio: ¿existe?',
    text: 'Clona el repo, sigue el quick-start, y estás en producción con una arquitectura por la que tus futuros desarrolladores te agradecerán.',
    contact: 'Contáctanos',
    docs: 'Leer la documentación',
  },
  pt: {
    title: 'Já viste um backoffice assim? Não, a sério: existe?',
    text: 'Clona o repo, segue o quick-start, e estás em produção com uma arquitetura pela qual os teus futuros desenvolvedores te agradecerão.',
    contact: 'Contacta-nos',
    docs: 'Ler a documentação',
  },
  fr: {
    title: 'Avez-vous déjà vu un backoffice pareil ? Non, sérieusement : existe-t-il ?',
    text: 'Clonez le repo, suivez le quick-start, et vous êtes en production avec une architecture dont vos futurs développeurs vous remercieront.',
    contact: 'Contacte-nous',
    docs: 'Lire la documentation',
  },
};

const PERSONA_CLAIMS: Array<[route: string, claim: string]> = [
  ['/en/use-cases/', 'Ready to see your persona?'],
  ['/en/use-cases/visionary-entrepreneur/', 'Ready to build your edge?'],
  ['/en/use-cases/cto/', 'Ready to de-risk your roadmap?'],
  ['/en/use-cases/solution-architect/', 'Ready to design architecture that survives?'],
  ['/en/use-cases/tech-leader/', 'Ready to enforce standards without meetings?'],
  ['/en/use-cases/developer/', 'Ready to ship code, not ceremony?'],
  ['/en/use-cases/soc-team/', 'Want the evidence package?'],
];

async function expectGlobalShell(page: Page, route: string, lang = 'en'): Promise<Locator> {
  const response = await page.goto(`${BASE}${route}`, { waitUntil: 'domcontentloaded' });
  expect(response?.status(), `${route} must render`).toBe(200);

  const cta = page.locator('[data-final-cta]');
  await expect(cta, `${route}: exactly one final CTA shell`).toHaveCount(1);
  await expect(cta, `${route}: final CTA visible`).toBeVisible();

  const nextTag = await cta.evaluate((el) => el.nextElementSibling?.tagName ?? 'none');
  expect(nextTag, `${route}: final CTA must be immediately before the real footer`).toBe('FOOTER');

  const controls = cta.locator('[data-final-cta-github], [data-final-cta-docs], [data-final-cta-contact]');
  await expect(controls, `${route}: exactly the three merged CTA surfaces`).toHaveCount(3);
  await expect(cta.locator('[data-final-cta-github] button'), `${route}: GitHub control`).toHaveCount(1);

  const docs = cta.locator('[data-final-cta-docs]');
  await expect(docs, `${route}: docs CTA`).toHaveCount(1);
  expect(await docs.getAttribute('href'), `${route}: docs href`).toBe('https://docs.primebrick.dev');

  const contact = cta.locator('[data-final-cta-contact]');
  await expect(contact, `${route}: contact CTA`).toHaveCount(1);
  expect(await contact.getAttribute('href'), `${route}: localized contact href`).toBe(`/${lang}/contact/`);

  return cta;
}

test('every canonical production page exposes exactly one shared final CTA immediately before footer', async ({ page }) => {
  for (const route of PRODUCTION_ROUTES) {
    await expectGlobalShell(page, route);
  }
});

test('home renders the localized generic title, unchanged existing subclaim, and contact label in all six languages', async ({ page }) => {
  for (const [lang, copy] of Object.entries(GENERIC_COPY)) {
    const cta = await expectGlobalShell(page, `/${lang}/`, lang);
    await expect(cta, `${lang}: generic title`).toContainText(copy.title);
    await expect(cta, `${lang}: existing finalCta.text stays as the subclaim`).toContainText(copy.text);
    await expect(cta.locator('[data-final-cta-contact]'), `${lang}: localized contact label`).toHaveText(copy.contact);
    const docsCta = cta.locator('[data-final-cta-docs]');
    await expect(docsCta, `${lang}: docs CTA says documentation, not architecture`).toHaveText(copy.docs);
    await expect(docsCta, `${lang}: no architecture wording remains in the docs CTA`).not.toContainText(/archit/i);
  }
});

test('the Italian generic title is byte-for-byte the user-ratified sentence', async ({ page }) => {
  const cta = await expectGlobalShell(page, '/it/', 'it');
  const text = (await cta.locator('h2').textContent()) ?? '';
  expect(text.trim()).toBe('Hai mai visto un backoffice così? No, sul serio, esiste ?');
});

test('use-case pages keep their own claims inside the shared shell', async ({ page }) => {
  for (const [route, claim] of PERSONA_CLAIMS) {
    const cta = await expectGlobalShell(page, route);
    await expect(cta, `${route}: contextual claim`).toContainText(claim);
  }

  const developer = await expectGlobalShell(page, '/en/use-cases/developer/');
  await expect(developer).toContainText('Ready to ship code, not ceremony?');
  await expect(developer).not.toContainText('Ready to de-risk your roadmap?');

  const cto = await expectGlobalShell(page, '/en/use-cases/cto/');
  await expect(cto).toContainText('Ready to de-risk your roadmap?');
  await expect(cto).not.toContainText('Ready to ship code, not ceremony?');
});

test('developer-only ceremony claim never leaks into generic pages', async ({ page }) => {
  const home = await expectGlobalShell(page, '/it/', 'it');
  await expect(home).not.toContainText('Pronto a rilasciare codice, non cerimonie?');

  const developer = await expectGlobalShell(page, '/it/use-cases/developer/', 'it');
  await expect(developer).toContainText('Pronto a rilasciare codice, non cerimonie?');
});

test('home and developer preview variants do not drift or duplicate the final CTA', async ({ page }) => {
  for (const route of ['/en/preview/home-a/', '/en/preview/home-d/']) {
    const cta = await expectGlobalShell(page, route);
    await expect(cta).toContainText(GENERIC_COPY.en.title);
  }

  const devPreview = await expectGlobalShell(page, '/en/preview/dev-a/');
  await expect(devPreview).toContainText('Ready to write the class?');
  await expect(devPreview).not.toContainText('Ready to ship code, not ceremony?');
});

test('investors library is the single intentional exclusion while keeping the footer', async ({ page }) => {
  const token = await signAccessToken(
    'final-cta-probe@example.com',
    process.env.INVESTORS_HMAC_SECRET || 'local-dev-only-hmac-secret-not-for-production-use-32bytes',
    3600,
  );
  await page.context().addCookies([{ name: 'pb_inv', value: token, url: BASE }]);

  const response = await page.goto(`${BASE}/en/investors/library/`, { waitUntil: 'domcontentloaded' });
  expect(response?.status()).toBe(200);
  await expect(page.locator('[data-final-cta]'), 'private document utility has no marketing CTA').toHaveCount(0);
  await expect(page.locator('footer'), 'footer itself remains').toHaveCount(1);
});

test('docs CTA is a literal greyscale gradient with book-open icon, contact ghost gains mail icon', async ({ page }) => {
  const cta = await expectGlobalShell(page, '/en/');

  // end-user visual hierarchy: github colored gradient → docs silver gradient → contact ghost
  const docs = cta.locator('[data-final-cta-docs]');
  const contact = cta.locator('[data-final-cta-contact]');

  // icons are visible, exactly one per action, and carry the lucide signatures
  const docsSvgs = docs.locator('svg');
  await expect(docsSvgs, 'docs CTA carries its book-open icon').toHaveCount(1);
  await expect(docsSvgs.first()).toBeVisible();
  const docsPaths = await docsSvgs.first().locator('path').all();
  const docsD = await Promise.all(docsPaths.map((p) => p.getAttribute('d')));
  expect(docsD, 'docs icon is the same lucide book-open used on docs.primebrick.dev').toContain(
    'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z',
  );

  const contactSvgs = contact.locator('svg');
  await expect(contactSvgs, 'contact CTA carries its mail icon').toHaveCount(1);
  await expect(contactSvgs.first()).toBeVisible();
  const contactHtml = await contactSvgs.first().evaluate((el) => el.innerHTML);
  expect(contactHtml, 'contact icon is the lucide mail already used in the footer').toContain('m22 7-8.97');

  // the docs gradient is literal greyscale: every stop is pure grey in whichever
  // color space the browser serializes — Tailwind v4 emits the neutral palette as
  // oklch with zero chroma; slate (blue-grey) would carry chroma and fail here
  const greyLightness = (css: string): number => {
    const oklch = css.match(/oklch\(\s*([\d.]+)\s+([\d.]+)\s+[\d.]+\s*\)/);
    if (oklch) {
      expect(Number(oklch[2]), `oklch chroma in "${css}" must be zero — pure grey, never slate`).toBe(0);
      return Number(oklch[1]);
    }
    const rgb = css.match(/rgb\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)\s*\)/);
    if (rgb) {
      expect(rgb[2], `rgb channels in "${css}" must satisfy r=g=b`).toBe(rgb[1]);
      expect(rgb[3], `rgb channels in "${css}" must satisfy r=g=b`).toBe(rgb[1]);
      return Number(rgb[1]) / 255;
    }
    throw new Error(`unrecognized color serialization: ${css}`);
  };

  const docsBg = await docs.evaluate((el) => getComputedStyle(el).backgroundImage);
  expect(docsBg, 'docs CTA is a gradient, not the old flat ghost fill').toContain('linear-gradient');
  const stopColors = docsBg.match(/oklch\([^)]*\)|rgb\([^)]*\)/g) ?? [];
  expect(stopColors.length, 'gradient has at least two color stops').toBeGreaterThanOrEqual(2);
  const lightnesses = stopColors.map((stop) => greyLightness(stop));
  expect(Math.max(...lightnesses), 'silver metallic gradient — the light end stays light').toBeGreaterThan(0.6);

  // dark grey text on the silver gradient; contact stays the bordered ghost — no gradient
  const textLightness = greyLightness(await docs.evaluate((el) => getComputedStyle(el).color));
  expect(textLightness, 'docs text is dark grey on the silver gradient').toBeLessThan(0.4);
  expect(await contact.evaluate((el) => getComputedStyle(el).backgroundImage), 'contact must not become a gradient').toBe('none');
  expect(Number((await contact.evaluate((el) => getComputedStyle(el).borderTopWidth)).replace('px', ''))).toBeGreaterThan(0);

  // github keeps its colored gradient on the inner control — the only colored action in the row
  const ghBg = await cta
    .locator('[data-final-cta-github] a, [data-final-cta-github] button')
    .first()
    .evaluate((el) => getComputedStyle(el).backgroundImage);
  expect(ghBg, 'github remains the colored primary gradient').toContain('linear-gradient');

  // row order is the ratified hierarchy: github → docs → contact
  const order = await cta.locator('[data-final-cta-github], [data-final-cta-docs], [data-final-cta-contact]').evaluateAll((els) =>
    els.map((el) => Object.keys(el.dataset).find((k) => k.startsWith('finalCta'))),
  );
  expect(order).toEqual(['finalCtaGithub', 'finalCtaDocs', 'finalCtaContact']);
});

test('final CTA creates no horizontal overflow and no browser console errors on the production home', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await expectGlobalShell(page, '/en/');
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(250);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow, 'horizontal overflow introduced by the global CTA').toBeLessThanOrEqual(1);
  expect(errors, `console errors: ${errors.join(' | ')}`).toHaveLength(0);
});
