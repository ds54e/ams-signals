import path from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { searchTerms } from '../../src/lib/search.ts';
import { SITE_SEARCH_GROUPS, buildSiteSearchData, prepareSiteSearch, searchSite } from '../../src/lib/site-search.ts';
import { readRecords } from '../../tools/lib/built-site.mjs';
import { expectedSiteSearch } from '../../tools/lib/search-index-audit.mjs';
import { basePath, installBrowserErrorGuards } from './release-helpers.mjs';

installBrowserErrorGuards(test);

// Expectations are derived from source records with the shared builder and matcher, never from
// the page under test; the browser owns lazy loading, URL state, rendering and layout.
const root = process.cwd();
const expected = await expectedSiteSearch(root);
const [events, companies, people] = await Promise.all(['events', 'companies', 'people']
  .map((collection) => readRecords(path.join(root, 'src/data', collection))));
const data = buildSiteSearchData({
  events,
  companies,
  people,
  catalogs: Object.fromEntries((['analog', 'digital', 'lab'] as const).map((domain) => [
    domain,
    expected[domain].map(({ stages, ...project }: { stages: string[] }) => ({ ...project, scope: stages.map((label) => ({ label })) })),
  ])) as Parameters<typeof buildSiteSearchData>[0]['catalogs'],
}, (route) => `${basePath}${route}`);
const prepared = prepareSiteSearch(data);
const indexPath = `${basePath}search-index.json`;

const searchbox = (page: Page) => page.getByRole('searchbox', { name: 'Search AMS Signals' });
const searchRoot = (page: Page) => page.locator('[data-site-search]');
const status = (page: Page) => page.locator('[data-site-search-status]');

function trackIndexRequests(page: Page) {
  const requests: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).pathname === indexPath) requests.push(request.url());
  });
  return requests;
}

async function expectResults(page: Page, query: string) {
  const result = searchSite(prepared, query);
  await expect(searchRoot(page)).toHaveAttribute('data-state', 'ready');
  for (const group of result.groups) {
    const section = page.locator(`[data-search-group="${group.id}"]`);
    if (!group.hits.length) {
      await expect(section, `${query}: ${group.id} hidden`).toHaveCount(0);
      continue;
    }
    await expect(section.getByRole('heading', { level: 2 }), `${query}: ${group.id} heading`).toHaveText(`${group.label} (${group.hits.length})`);
    const ids = await section.locator('[data-search-hit]').evaluateAll((nodes) => nodes.map((node) => (node as HTMLElement).dataset.searchHit));
    expect(ids, `${query}: ${group.id} order`).toEqual(group.hits.map((hit) => hit.id));
  }
  await expect(status(page)).toHaveText(result.total
    ? new RegExp(`^${result.total} results? for “${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}”`)
    : `No results for “${query}”.`);
  return result;
}

test('the search page is a noindex utility that fetches its index only on demand, once', async ({ page }) => {
  const requests = trackIndexRequests(page);
  await page.goto('./search/');
  await expect(page).toHaveTitle('Search · AMS Signals');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
  await expect(page.getByRole('heading', { level: 1, name: 'Search', exact: true })).toBeVisible();
  const nav = page.getByRole('navigation', { name: 'Primary' });
  await expect(nav.locator('[aria-current="page"]')).toHaveText('Search');
  await expect(nav.getByRole('link', { name: 'Search', exact: true })).toHaveAttribute('href', `${basePath}search/`);
  await expect(page.getByRole('search', { name: 'Site' })).toBeVisible();
  await expect(status(page)).toHaveAttribute('aria-live', 'polite');
  await expect(status(page)).toHaveText('Enter a term to search every section.');
  await page.waitForLoadState('networkidle');
  expect(requests, 'no index fetch before interaction').toEqual([]);
  await expect(searchRoot(page)).toHaveAttribute('data-state', 'idle');

  await searchbox(page).focus();
  await expect(searchRoot(page)).toHaveAttribute('data-state', 'ready');
  expect(requests).toHaveLength(1);
  await searchbox(page).fill('Verilog-A');
  await expectResults(page, 'Verilog-A');
  await searchbox(page).blur();
  await searchbox(page).fill('spice');
  await expectResults(page, 'spice');
  await page.waitForLoadState('networkidle');
  expect(requests, 'the index is fetched once per page').toHaveLength(1);
});

test('the served index matches the source-derived index', async ({ request }) => {
  const response = await request.get('./search-index.json');
  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual(data);
  const sitemap = await (await request.get('./sitemap.xml')).text();
  expect(sitemap).not.toContain('/search/');
  expect(sitemap).not.toContain('search-index.json');
});

test('cross-site results are grouped by section in each section\'s own order with excerpts', async ({ page }) => {
  const company = data.companies.find((entry) => entry.eventCount > 0 && searchTerms(entry.name).every((term) => term.length > 2))!;
  const projects = (['analog', 'digital', 'lab'] as const).map((domain) => ({ domain, project: data[domain][0] }));
  await page.goto('./search/');

  for (const query of ['Verilog-A', 'spice']) {
    await searchbox(page).fill(query);
    const result = await expectResults(page, query);
    expect(result.groups[0].hits.length, `${query} finds Events`).toBeGreaterThan(0);
  }
  // `spice` also matches inside words (ngspice, HSPICE) in catalogs; excerpts follow the match.
  const spice = searchSite(prepared, 'spice');
  const firstEvent = spice.groups[0].hits[0];
  const eventRow = page.locator('[data-search-group="events"] [data-search-hit]').first();
  await expect(eventRow.getByRole('heading', { level: 3 })).toHaveText(firstEvent.title);
  await expect(eventRow.getByRole('link', { name: firstEvent.title })).toHaveAttribute('href', firstEvent.url);
  await expect(eventRow.locator('.site-search-meta')).toHaveText(firstEvent.meta);
  await expect(eventRow.locator('.site-search-excerpt')).toHaveText(firstEvent.excerpt);
  await expect(page.locator('[data-search-group="events"] .site-search-continue')).toHaveAttribute('href', `${basePath}events/?q=spice`);
  await expect(page.locator('[data-search-group="companies"] .site-search-continue')).toHaveCount(0);

  await searchbox(page).fill(company.name);
  const companyResult = await expectResults(page, company.name);
  expect(companyResult.groups[1].hits.map((hit) => hit.id)).toContain(company.id);

  for (const { domain, project } of projects) {
    await searchbox(page).fill(project.name);
    const result = await expectResults(page, project.name);
    expect(result.groups.find((group) => group.id === domain)!.hits.map((hit) => hit.id)).toContain(project.id);
    const row = page.locator(`[data-search-group="${domain}"] [data-search-hit="${project.id}"]`);
    await expect(row.getByRole('link', { name: project.name, exact: true })).toHaveAttribute('href', project.url);
  }

  await searchbox(page).fill('__ams_no_matching_record__');
  await expectResults(page, '__ams_no_matching_record__');
  await expect(page.locator('[data-search-group]')).toHaveCount(0);
});

test('only ?q= is kept in the URL, restored on reload and history, and Enter never submits', async ({ page }) => {
  const requests = trackIndexRequests(page);
  await page.goto('./search/?q=%20spice%20&kind=technical&companies=apple#results');
  await expect(searchbox(page)).toHaveValue('spice');
  await expect.poll(() => new URL(page.url()).search).toBe('?q=spice');
  expect(new URL(page.url()).hash).toBe('#results');
  await expectResults(page, 'spice');
  expect(requests, 'a ?q= arrival loads the index without interaction').toHaveLength(1);

  const historyLength = await page.evaluate(() => history.length);
  await searchbox(page).fill('Verilog-A');
  await expect.poll(() => new URL(page.url()).search).toBe('?q=Verilog-A');
  await searchbox(page).press('Enter');
  await expect.poll(() => new URL(page.url()).search).toBe('?q=Verilog-A');
  await expectResults(page, 'Verilog-A');
  expect(await page.evaluate(() => history.length)).toBe(historyLength);

  await page.reload();
  await expect(searchbox(page)).toHaveValue('Verilog-A');
  await expectResults(page, 'Verilog-A');

  await searchbox(page).fill('');
  await expect.poll(() => new URL(page.url()).search).toBe('');
  await expect(page.locator('[data-search-group]')).toHaveCount(0);
  await expect(status(page)).toHaveText('Enter a term to search every section.');
});

test('result links open Event and catalog pages, and Back restores the query', async ({ page }) => {
  const spice = searchSite(prepared, 'spice');
  const event = spice.groups[0].hits[0];
  const catalog = spice.groups.slice(3).find((group) => group.hits.length)!;
  await page.goto('./search/?q=spice');
  await expectResults(page, 'spice');
  await page.locator(`[data-search-group="events"] [data-search-hit="${event.id}"] a`).click();
  await expect.poll(() => new URL(page.url()).pathname).toBe(event.url);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);

  await page.goBack();
  await expect(searchbox(page)).toHaveValue('spice');
  await expectResults(page, 'spice');

  const project = catalog.hits[0];
  await page.locator(`[data-search-group="${catalog.id}"] [data-search-hit="${project.id}"] a`).click();
  await expect.poll(() => new URL(page.url()).pathname).toBe(project.url);
  await expect(page.getByRole('heading', { level: 1, name: project.title })).toBeVisible();
});

test('without JavaScript the page links to every section index', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  try {
    const requests = trackIndexRequests(page);
    expect((await page.goto('./search/'))?.status()).toBe(200);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
    await expect(page.locator('[data-site-search-form]')).toBeHidden();
    await expect(page.getByRole('searchbox')).toHaveCount(0);
    await expect(page.getByRole('heading', { level: 2, name: 'Browse by section' })).toBeVisible();
    const links = page.locator('.site-search-fallback a');
    await expect(links).toHaveText(SITE_SEARCH_GROUPS.map(({ label }) => label));
    expect(await links.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href'))))
      .toEqual(SITE_SEARCH_GROUPS.map(({ id }) => `${basePath}${id}/`));
    expect(requests).toEqual([]);
  } finally {
    await context.close();
  }
});

for (const width of [320, 390, 1280]) {
  test(`search results fit without horizontal page overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('./search/?q=spice');
    await expectResults(page, 'spice');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    const box = await searchbox(page).boundingBox();
    expect(box!.x).toBeGreaterThanOrEqual(0);
    expect(box!.x + box!.width).toBeLessThanOrEqual(width);
    const nav = page.getByRole('navigation', { name: 'Primary' });
    await expect(nav.getByRole('link', { name: 'Search', exact: true })).toBeAttached();
  });
}
