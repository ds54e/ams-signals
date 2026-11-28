import { expect, test } from '@playwright/test';
import { companySearchNames, AFFILIATION_NOTE, PREDECESSOR_NOTE, predecessorRelationLabel } from '../../src/lib/entity-lineage.ts';
import { explorerSearchFields, serializeExplorerEvents } from '../../src/lib/explorer-events.ts';
import { createSearchIndex, normalizeSearchText, searchIndexMatches, searchTerms } from '../../src/lib/search.ts';
import { loadGoldenCorpus } from '../golden/corpus.ts';
import { expectExplorerReady, installBrowserErrorGuards, visibleListedEventIds } from './release-helpers.mjs';

installBrowserErrorGuards(test);

// Company predecessors and Person affiliations are quiet, sourced page sections; historical
// names only widen search. Nothing here may change Event associations or Matrix rows.
const corpus = await loadGoldenCorpus();
const serialized = serializeExplorerEvents(corpus.events, corpus.companies, corpus.people, (route) => `/${route}`);
const companyName = new Map(corpus.companies.map(({ data }) => [data.id, data.name]));
const withPredecessors = corpus.companies.filter(({ data }) => data.predecessors?.length).map(({ data }) => data);
const withAffiliations = corpus.people.filter(({ data }) => data.affiliations?.length).map(({ data }) => data);
const predecessorName = withPredecessors[0].predecessors![0].name;
const matchingEventIds = (query: string) => serialized
  .filter((event) => searchIndexMatches(createSearchIndex(explorerSearchFields(event).map(({ value }) => value)), searchTerms(query)))
  .map(({ id }) => id)
  .sort();

test('the corpus has at least one sourced predecessor and one public affiliation to show', () => {
  expect(withPredecessors.length).toBeGreaterThan(0);
  expect(withAffiliations.length).toBeGreaterThan(0);
});

for (const company of withPredecessors) {
  test(`/companies/${company.id}/ lists Historical predecessors with sources and the fixed note`, async ({ page }) => {
    await page.goto(`./companies/${company.id}/`);
    const section = page.locator('[data-company-predecessors]');
    await expect(section.getByRole('heading', { level: 2, name: 'Historical predecessors' })).toBeVisible();
    await expect(section.locator('.entity-lineage-note')).toHaveText(PREDECESSOR_NOTE);
    const items = section.locator('li');
    await expect(items).toHaveCount(company.predecessors!.length);
    for (const [index, predecessor] of company.predecessors!.entries()) {
      const item = items.nth(index);
      await expect(item.locator('strong')).toHaveText(predecessor.name);
      await expect(item).toContainText(predecessorRelationLabel(predecessor.relation));
      const link = item.locator('a[data-predecessor-source]');
      await expect(link).toHaveAttribute('href', predecessor.source.url);
      await expect(link).toHaveAttribute('rel', 'noreferrer');
      await expect(link).toContainText(predecessor.source.title);
    }
    // The section never claims an Event association: the header count is the Company's own Events.
    const own = corpus.events.filter(({ data }) => data.companies.includes(company.id)).length;
    await expect(page.locator('.entity-meta')).toContainText(`${own} indexed ${own === 1 ? 'event' : 'events'}`);
  });
}

for (const person of withAffiliations) {
  test(`/people/${person.id}/ lists Public affiliations with Company links, sources and the fixed note`, async ({ page }) => {
    await page.goto(`./people/${person.id}/`);
    const section = page.locator('[data-person-affiliations]');
    await expect(section.getByRole('heading', { level: 2, name: 'Public affiliations' })).toBeVisible();
    await expect(section.locator('.entity-lineage-note')).toHaveText(AFFILIATION_NOTE);
    const items = section.locator('li');
    await expect(items).toHaveCount(person.affiliations!.length);
    for (const [index, affiliation] of person.affiliations!.entries()) {
      const item = items.nth(index);
      const company = item.locator('a').first();
      await expect(company).toHaveText(companyName.get(affiliation.company)!);
      await expect(company).toHaveAttribute('href', new RegExp(`/companies/${affiliation.company}/$`));
      if (affiliation.role) await expect(item).toContainText(affiliation.role);
      await expect(item.locator('a[data-affiliation-source]')).toHaveAttribute('href', affiliation.source.url);
    }
    await company(page, person.affiliations![0].company);
  });
}

async function company(page: import('@playwright/test').Page, id: string) {
  await page.locator(`[data-person-affiliations] li[data-affiliation-company="${id}"] > a:first-child`).click();
  await expect(page).toHaveURL(new RegExp(`/companies/${id}/$`));
}

test('lineage sections stay off Companies without lineage, Event pages and the Timeline', async ({ page }) => {
  const plain = corpus.companies.find(({ data }) => !data.predecessors?.length && corpus.events.some((event) => event.data.companies.includes(data.id)))!;
  await page.goto(`./companies/${plain.id}/`);
  await expect(page.locator('[data-company-predecessors]')).toHaveCount(0);
  const plainPerson = corpus.people.find(({ data }) => !data.affiliations?.length)!;
  await page.goto(`./people/${plainPerson.id}/`);
  await expect(page.locator('[data-person-affiliations]')).toHaveCount(0);
  await page.goto('./timeline/');
  await expectExplorerReady(page);
  await expect(page.locator('[data-company-predecessors], [data-person-affiliations]')).toHaveCount(0);
  await expect(page.locator('main')).not.toContainText(AFFILIATION_NOTE);
});

test('a predecessor name finds the successor Events in the Events record', async ({ page }) => {
  const expected = matchingEventIds(predecessorName);
  const successorEvents = corpus.events.filter(({ data }) => data.companies.includes(withPredecessors[0].id)).map(({ data }) => data.id);
  expect(successorEvents.every((id) => expected.includes(id))).toBe(true);
  await page.goto(`./events/?q=${encodeURIComponent(predecessorName)}`);
  await expectExplorerReady(page, 'events');
  await expect.poll(() => visibleListedEventIds(page)).toEqual(expected);
});

test('historical names filter the Timeline and Company picker without moving Matrix rows', async ({ page }) => {
  await page.goto('./timeline/');
  await expectExplorerReady(page);
  const rowKeys = (selector: string) => page.locator(selector).evaluateAll((rows) => rows.map((row) => (
    `${row.getAttribute('data-entity-type')}:${row.getAttribute('data-entity-id')}|${row.getAttribute('style') ?? ''}`
  )));
  const allRows = '[data-group="both"] [data-matrix-row]';
  const initial = await rowKeys(allRows);

  await page.locator('[data-search]').fill(predecessorName);
  const expected = matchingEventIds(predecessorName);
  await expect(page.locator('[data-status]')).toContainText(`${expected.length} of ${serialized.length} event`);
  expect(await rowKeys(allRows)).toEqual(initial);
  const visible = await rowKeys(`${allRows}:visible`);
  expect(visible).toEqual(initial.filter((key) => visible.includes(key)));
  expect(visible.some((key) => key.startsWith(`company:${withPredecessors[0].id}|`))).toBe(true);

  const picker = page.locator('[data-company-picker]');
  await picker.locator('summary').click();
  const optionIds = () => picker.locator('[data-company-option]:visible input').evaluateAll((inputs) => inputs.map((input) => (input as HTMLInputElement).value));
  const allOptions = await optionIds();
  for (const name of companySearchNames(withPredecessors[0])) {
    await picker.locator('[data-company-search]').fill(name.slice(0, 4));
    const query = normalizeSearchText(name.slice(0, 4));
    const wanted = allOptions.filter((id) => {
      const data = corpus.companies.find((entry) => entry.data.id === id)!.data;
      return [data.name, ...companySearchNames(data)].some((value) => normalizeSearchText(value).includes(query));
    });
    await expect.poll(optionIds).toEqual(wanted);
    expect(wanted).toContain(withPredecessors[0].id);
  }
  expect(await rowKeys(allRows)).toEqual(initial);
});

test('lineage sections read without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  try {
    const companyRecord = withPredecessors[0];
    await page.goto(`./companies/${companyRecord.id}/`);
    await expect(page.locator('[data-company-predecessors]')).toContainText(companyRecord.predecessors![0].name);
    await expect(page.locator('[data-company-predecessors]')).toContainText(PREDECESSOR_NOTE);
    const person = withAffiliations[0];
    await page.goto(`./people/${person.id}/`);
    await expect(page.locator('[data-person-affiliations]')).toContainText(companyName.get(person.affiliations![0].company)!);
    await expect(page.locator('[data-person-affiliations]')).toContainText(AFFILIATION_NOTE);
  } finally {
    await context.close();
  }
});
