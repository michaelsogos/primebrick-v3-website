import { describe, expect, test } from 'vitest';
import { entityListTableTranslations } from '../src/i18n/entity-list-table-translations';

const envBase = process.env.BASE_URL;
const BASE = envBase && /^https?:\/\//.test(envBase) ? envBase.replace(/\/$/, '') : 'http://localhost:4321';

type Lang = keyof typeof entityListTableTranslations;
const langs: Lang[] = ['en', 'it', 'de', 'es', 'pt', 'fr'];

async function exportsHtml(lang: Lang): Promise<string> {
  const res = await fetch(`${BASE}/${lang}/demo/exports/`);
  expect(res.status, `${lang}: exports demo route status`).toBe(200);
  return res.text();
}

function renderedSection(html: string, token: string, length: number): string {
  const index = html.indexOf(token);
  expect(index, `${token} missing from rendered exports page`).toBeGreaterThanOrEqual(0);
  return html.slice(index, index + length);
}

describe('exports demo table labels — visitors never see blank mock-ui copy', () => {
  test('card toolbar labels render in all six locales', async () => {
    for (const lang of langs) {
      const html = await exportsHtml(lang);
      const copy = entityListTableTranslations[lang];
      const toolbar = renderedSection(html, 'id="src-card-toolbar"', 3000);
      expect(toolbar, `${lang}: select-all label`).toContain(`>${copy.cardSelectAll}<`);
      expect(toolbar, `${lang}: sort-by label`).toContain(`>${copy.cardSortBy}<`);
      expect(toolbar, `${lang}: in-order label`).toContain(`>${copy.cardInOrder}<`);
    }
  });

  test('deleted-record copy and pagination label render in all six locales', async () => {
    for (const lang of langs) {
      const html = await exportsHtml(lang);
      const copy = entityListTableTranslations[lang];
      const deletedTable = renderedSection(html, 'id="src-table-deleted"', 6000);
      expect(deletedTable, `${lang}: deleted-at column header`).toContain(`>${copy.tableHeaderDeletedAt}<`);
      expect(deletedTable, `${lang}: deleted row badge`).toContain(`>${copy.statusDeleted}<`);
      const pagination = renderedSection(html, 'class="pag-size"', 1000);
      expect(pagination, `${lang}: page-size label`).toContain(`>${copy.paginationPageSize}<`);
    }
  });
});
