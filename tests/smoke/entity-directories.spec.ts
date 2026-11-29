import { expect, test } from '@playwright/test';
import { buildEntityDirectory, eventCountLabel } from '../../src/lib/entity-directory.ts';
import { loadGoldenCorpus } from '../golden/corpus.ts';
import { basePath, installBrowserErrorGuards, publicOrigin } from './release-helpers.mjs';

installBrowserErrorGuards(test);

const corpus = await loadGoldenCorpus();
const directories = {
  companies: {
    rows: buildEntityDirectory('companies', corpus.companies, corpus.events),
    heading: 'Companies',
    back: '← All companies',
  },
  people: {
    rows: buildEntityDirectory('people', corpus.people, corpus.events),
    heading: 'People',
    back: '← All people',
  },
} as const;

for (const [segment, { rows, heading, back }] of Object.entries(directories)) {
  const empty = rows.find((row) => row.eventCount === 0);
  const active = rows.find((row) => row.eventCount > 0)!;

  test(`/${segment}/ lists every entry by name with Event counts, dates and an indexable robots directive`, async ({ page, request }) => {
    const direct = await request.get(`./${segment}/`, { maxRedirects: 0 });
    expect(direct.status()).toBe(200);
    expect(direct.headers()).not.toHaveProperty('location');

    await page.goto(`./${segment}/`);
    await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${publicOrigin}${basePath}${segment}/`);
    await expect(page.locator('.site-header nav a')).toHaveText(['Home', 'Timeline', 'Events', 'Analog', 'Digital', 'Lab', 'Search', 'GitHub ↗']);
    await expect(page.locator('.entity-note')).toContainText('not a ranking');

    const rendered = page.locator('.entity-directory-row');
    await expect(rendered).toHaveCount(rows.length);
    expect(await rendered.evaluateAll((nodes) => nodes.map((node) => (node as HTMLElement).dataset.entityId)))
      .toEqual(rows.map((row) => row.id));

    const activeRow = page.locator(`.entity-directory-row[data-entity-id="${active.id}"]`);
    await expect(activeRow).toContainText(eventCountLabel(active.eventCount));
    if (active.latestLabel) await expect(activeRow).toContainText(`Latest ${active.latestLabel}`);
    if (active.lastReviewed) await expect(activeRow).toContainText(`Last researched ${active.lastReviewed}`);

    if (empty) {
      const emptyRow = page.locator(`.entity-directory-row[data-entity-id="${empty.id}"]`);
      await expect(emptyRow).toContainText('0 events');
      await expect(emptyRow).not.toContainText('Latest ');
      if (empty.lastReviewed) await expect(emptyRow).toContainText(`Last researched ${empty.lastReviewed}`);
      await expect(emptyRow.locator('a')).toHaveAttribute('href', `${basePath}${segment}/${empty.id}/`);
    }
  });

  test(`/${segment}/ links lead to entity pages that link back`, async ({ page }) => {
    await page.goto(`./${segment}/`);
    await page.locator(`.entity-directory-row[data-entity-id="${active.id}"] a`).click();
    await expect(page).toHaveURL(new RegExp(`/${segment}/${active.id}/$`));
    await expect(page.getByRole('heading', { level: 1, name: active.name })).toBeVisible();
    await page.getByRole('link', { name: back }).click();
    await expect(page).toHaveURL(new RegExp(`/${segment}/$`));
  });

  test(`/${segment}/ is complete without JavaScript and keeps empty entity pages noindex`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage();
    try {
      await page.goto(`./${segment}/`);
      await expect(page.locator('.entity-directory-row')).toHaveCount(rows.length);
      if (empty) {
        await page.goto(`./${segment}/${empty.id}/`);
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
        await expect(page.getByRole('link', { name: back })).toBeVisible();
      }
    } finally {
      await context.close();
    }
  });

  test(`/${segment}/ has no horizontal overflow at 390px and 320px`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto(`./${segment}/`);
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 800 });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${segment} @${width}px`).toBeLessThanOrEqual(0);
    }
  });
}

test('directory routes are linked from Timeline and Events and appear in the sitemap', async ({ page, request }) => {
  const sitemap = await (await request.get('./sitemap.xml')).text();
  for (const segment of Object.keys(directories)) {
    expect(sitemap).toContain(`<loc>${publicOrigin}${basePath}${segment}/</loc>`);
  }
  for (const surface of ['timeline/', 'events/']) {
    await page.goto(`./${surface}`);
    const nav = page.getByRole('navigation', { name: 'Entity directories' });
    await expect(nav.locator(`a[href="${basePath}companies/"]`)).toBeVisible();
    await expect(nav.locator(`a[href="${basePath}people/"]`)).toBeVisible();
  }
});
