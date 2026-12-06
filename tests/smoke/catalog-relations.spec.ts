import { expect, test } from '@playwright/test';
import { readCatalogProjects } from '../../tools/lib/catalog-input.mjs';
import { catalogDomains } from '../../src/lib/catalog-domains.ts';
import { companyCatalogLinks, relationDisclaimer, type RelationProject } from '../../src/lib/catalog-relations.ts';
import { loadGoldenCorpus } from '../golden/corpus.ts';
import { basePath, installBrowserErrorGuards } from './release-helpers.mjs';

installBrowserErrorGuards(test);

const corpus = await loadGoldenCorpus();
const catalogs = Object.fromEntries(await Promise.all(catalogDomains.map(async (domain) => [domain,
  (await readCatalogProjects(new URL(`../../src/content/${domain}/`, import.meta.url))) as RelationProject[] & { body: string }[]]))) as
  Record<typeof catalogDomains[number], RelationProject[]>;
const piloted = [...new Set(catalogDomains.flatMap((domain) => catalogs[domain].flatMap((project) =>
  (project.data.relations ?? []).map((relation) => relation.company))))].sort();
const eventCount = (id: string) => corpus.events.filter((event) => event.data.companies.includes(id)).length;
const heading = 'Public projects naming this company in their sources';

test('the pilot names at least one Company and its Events are never rewritten', () => {
  expect(piloted.length).toBeGreaterThan(0);
});

for (const companyId of piloted) {
  const groups = companyCatalogLinks(companyId, catalogs);

  test(`/companies/${companyId}/ lists naming projects and links to catalog index anchors and sources`, async ({ page }) => {
    await page.goto(`./companies/${companyId}/`);
    const section = page.locator('[data-company-catalog-links]');
    await expect(section.getByRole('heading', { level: 2, name: heading })).toBeVisible();
    await expect(section).toContainText(relationDisclaimer);
    await expect(section.locator('[data-catalog-domain]')).toHaveCount(groups.length);
    for (const group of groups) {
      const block = section.locator(`[data-catalog-domain="${group.domain}"]`);
      expect(await block.locator('li').evaluateAll((nodes) => nodes.map((node) => (node as HTMLElement).dataset.catalogProject)))
        .toEqual(group.items.map((item) => item.id));
      expect(await block.locator('li > a:first-child').allTextContents()).toEqual(group.items.map((item) => item.name));
    }
    if (eventCount(companyId) === 0) {
      await expect(page.getByRole('heading', { name: 'No events are currently indexed' })).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
    } else {
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
    }

    const { domain, items } = groups[0];
    const item = items[0];
    const row = page.locator(`[data-catalog-domain="${domain}"] li[data-catalog-project="${item.id}"]`);
    await expect(row).toContainText(item.label);
    await expect(row.locator('a').nth(1)).toHaveAttribute('href', item.sourceUrl);
    await row.locator('> a:first-child').click();
    await expect(page).toHaveURL(new RegExp(`/${domain}/#${item.id}--name$`));
    await expect(page.locator(`[id="${item.id}--name"]`)).toBeVisible();
  });
}

test('relations stay out of Event pages and the Companies directory', async ({ page, request }) => {
  const companyId = piloted.find((id) => eventCount(id) > 0)!;
  const event = corpus.events.find((candidate) => candidate.data.companies.includes(companyId))!;
  await page.goto(`./events/${event.id}/`);
  await expect(page.locator('[data-company-catalog-links]')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText(heading);
  const directory = await (await request.get('./companies/')).text();
  expect(directory).not.toContain(heading);
});

test('Company relation sections read without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  try {
    const companyId = piloted[0];
    const { domain, items } = companyCatalogLinks(companyId, catalogs)[0];
    await page.goto(`./companies/${companyId}/`);
    await expect(page.locator('[data-company-catalog-links]')).toContainText(relationDisclaimer);
    await page.locator(`[data-catalog-domain="${domain}"] li[data-catalog-project="${items[0].id}"] > a:first-child`).click();
    await expect(page).toHaveURL(new RegExp(`/${domain}/#${items[0].id}--name$`));
    await expect(page.locator(`[id="${items[0].id}--name"]`)).toBeVisible();
  } finally {
    await context.close();
  }
});

test('relation sections fit narrow and desktop viewports without horizontal overflow', async ({ page }) => {
  const companyId = piloted[0];
  for (const width of [1280, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    const path = `companies/${companyId}/`;
    await page.goto(`./${path}`);
    await expect(page.locator('[data-company-catalog-links]').first()).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} @${width}`).toBe(true);
  }
  expect(basePath).toBeTruthy();
});
