// Browser contracts for finding things: search lenses, Signal-type and Source-type filtering,
// the Company picker, canonical predecessor resolution, and singleton suppression and discoverability.
//
// Surface rendering lives in release-surfaces.spec.mjs, Activity Matrix geometry in
// release-matrix.spec.mjs, and cross-surface navigation and inspector state in
// release-navigation.spec.mjs.

import { expect, test } from '@playwright/test';
import { loadGoldenCorpus } from '../golden/corpus.ts';
import { sourceKindFilters } from '../../src/lib/source-kinds.mjs';
import {
  countStatus,
  expectExplorerReady,
  installBrowserErrorGuards,
  viewerCorpus,
  visibleListedEventIds,
  visibleTimelineEventIds,
} from './release-helpers.mjs';

installBrowserErrorGuards(test);

test('historical predecessor searches resolve through canonical Company groups', async ({ page }) => {
  for (const migration of [
    { term: 'Mentor', legacy: 'mentor-graphics', target: 'siemens-eda', targetName: 'Siemens EDA' },
    { term: 'Freescale', legacy: 'freescale-semiconductor', target: 'nxp', targetName: 'NXP' },
  ]) {
    await page.goto(`./timeline/?q=${migration.term}`);
    await expectExplorerReady(page);
    await expect(page.locator(`[data-matrix-row][data-entity-type="company"][data-entity-id="${migration.legacy}"]`))
      .toHaveCount(0);
    const canonicalRow = page.locator(
      `[data-matrix-row][data-entity-type="company"][data-entity-id="${migration.target}"]`,
    );
    await expect(canonicalRow).toBeVisible();
    await expect(canonicalRow.locator('[data-matrix-mark]:visible').first()).toBeVisible();
    await page.locator('[data-company-picker] summary').click();
    await expect(page.locator(`[data-company-options] input[value="${migration.legacy}"]`)).toHaveCount(0);
    await expect(page.locator(`[data-company-options] input[value="${migration.target}"]`)).toBeAttached();

    await page.goto(`./events/?q=${migration.term}`);
    await expectExplorerReady(page, 'events');
    await expect(page.locator('[data-event-result]:visible').first()).toBeVisible();
    await expect(page.locator('[data-event-result]:visible .result-context').getByRole(
      'link', { name: migration.targetName, exact: true },
    ).first()).toBeVisible();
    expect((await page.request.get(`./companies/${migration.legacy}/`)).status()).toBe(404);
  }
});

test('People-only Events remain in the unfiltered corpus and obey narrowed Company filters', async ({ page }) => {
  const { events, people, companies } = await loadGoldenCorpus();
  const records = events.map(({ data }) => data);
  // Choose a source-backed Person with both independent and Company-linked activity.
  // An editorially held thesis must not become a permanent discovery fixture.
  const independent = records.find((event) => event.companies.length === 0
    && event.people.some((id) => records.some((other) =>
      other.people.includes(id) && other.companies.length > 0)));
  expect(independent, 'source corpus supplies a People-only Event with Company-linked activity').toBeTruthy();
  const personId = independent.people.find((id) => records.some((event) =>
    event.people.includes(id) && event.companies.length > 0));
  const associated = records.find((event) => event.people.includes(personId) && event.companies.length > 0);
  const companyId = associated.companies[0];
  const companyName = companies.find(({ id }) => id === companyId).data.name;
  expect(people.some(({ id }) => id === personId)).toBe(true);

  await page.goto('./timeline/');
  await expectExplorerReady(page);
  const personRow = page.locator(
    `[data-group="both"] [data-matrix-row][data-entity-type="person"][data-entity-id="${personId}"]`,
  );
  const independentMark = personRow.locator(`[data-matrix-mark][data-event-id="${independent.id}"]`);
  const associatedMark = personRow.locator(`[data-matrix-mark][data-event-id="${associated.id}"]`);
  await expect(personRow).toBeVisible();
  await expect(independentMark).toBeVisible();

  await page.goto('./events/');
  await expectExplorerReady(page, 'events');
  const independentResult = page.locator(`[data-event-result][data-event-id="${independent.id}"]`);
  const associatedResult = page.locator(`[data-event-result][data-event-id="${associated.id}"]`);
  await expect(independentResult).toBeVisible();
  await expect(associatedResult).toBeVisible();
  await expect(page.locator('[data-company-picker]')).toHaveCount(0);
  await page.locator('[data-search]').fill(companyName);
  await expect(associatedResult).toBeVisible();
  await page.locator('[data-search]').fill('');
  await expect(independentResult).toBeVisible();
  await page.locator('[data-search]').fill(independent.headline);
  await expect(independentResult).toBeVisible();

  await page.goto(`./timeline/?companies=${companyId}`);
  await expectExplorerReady(page);
  await expect(personRow).toBeVisible();
  await expect(independentMark).toBeHidden();
  await expect(associatedMark).toBeVisible();
  await page.locator('[data-company-picker] summary').click();
  await page.getByRole('button', { name: 'Select all', exact: true }).click();
  await expect(independentMark).toBeVisible();
});

test('explicit Search and Company Focus discovery preserve complete matching Event access', async ({ page }) => {
  const lenses = [
    '?q=Google',
    '?q=Gautham%20Sathyan',
    '?q=Cirrus%20Logic',
  ];

  for (const lens of lenses) {
    await page.goto(`./timeline/${lens}`);
    await expectExplorerReady(page);
    const timelineIds = await visibleTimelineEventIds(page);

    await page.goto(`./events/${lens}`);
    await expectExplorerReady(page, 'events');
    const listedIds = await visibleListedEventIds(page);

    expect(timelineIds, `explicit Timeline set for ${lens}`).toEqual(listedIds);
    expect(timelineIds.length, `explicit non-empty set for ${lens}`).toBeGreaterThan(0);
  }
});

test('singleton Companies and People are browse-suppressed but deliberately discoverable', async ({ page }) => {
  const source = await loadGoldenCorpus();
  const corpus = {
    companies: source.companies.map(({ data }) => data),
    people: source.people.map(({ data }) => data),
    events: source.events.map(({ data }) => data),
  };
  const companyTotals = new Map(corpus.companies.map((company) => [
    company.id,
    corpus.events.filter((event) => event.companies.includes(company.id)).length,
  ]));
  const peopleTotals = new Map(corpus.people.map((person) => [
    person.id,
    corpus.events.filter((event) => event.people.includes(person.id)).length,
  ]));
  // Singleton derivation semantics are owned by the Node contract layer. The browser
  // integration picks its own deterministic fixtures from whatever the corpus supplies.
  const singletonCompanyIds = [...companyTotals]
    .filter(([, total]) => total === 1)
    .map(([id]) => id)
    .sort((left, right) => left.localeCompare(right, 'en'));
  const singletonPersonIds = [...peopleTotals]
    .filter(([, total]) => total === 1)
    .map(([id]) => id)
    .sort((left, right) => left.localeCompare(right, 'en'));
  expect(singletonCompanyIds.length, 'the corpus must supply a singleton Company fixture').toBeGreaterThan(0);
  expect(singletonPersonIds.length, 'the corpus must supply a singleton Person fixture').toBeGreaterThan(0);

  const singletonCompany = corpus.companies.find(({ id }) => id === singletonCompanyIds[0]);
  // The narrowed-Company-filter contract needs a singleton Person whose Event names a Company.
  const singletonPerson = corpus.people.find(({ id }) => (
    singletonPersonIds.includes(id)
    && corpus.events.some((event) => event.people.includes(id) && event.companies.length > 0)
  ));
  expect(
    singletonPerson,
    'the corpus must supply a singleton Person whose Event names a Company',
  ).toBeTruthy();
  expect(companyTotals.get(singletonCompany.id)).toBe(1);
  expect(peopleTotals.get(singletonPerson.id)).toBe(1);
  const companyEvent = corpus.events.find((event) => event.companies.includes(singletonCompany.id));
  const personEvent = corpus.events.find((event) => event.people.includes(singletonPerson.id));
  const personEventCompanyId = personEvent.companies[0];
  expect(personEventCompanyId, `${singletonPerson.id} must name a Company`).toBeTruthy();

  await page.goto('./events/');
  await expectExplorerReady(page, 'events');
  await expect(page.locator(`[data-event-result][data-event-id="${companyEvent.id}"]`)).toBeVisible();
  await expect(page.locator(`[data-event-result][data-event-id="${personEvent.id}"]`)).toBeVisible();
  expect((await page.request.get(`./companies/${singletonCompany.id}/`)).status()).toBe(200);
  expect((await page.request.get(`./people/${singletonPerson.id}/`)).status()).toBe(200);

  await page.goto('./timeline/');
  await expectExplorerReady(page);
  const combinedCompanyRow = page.locator(
    `[data-group="both"] [data-matrix-row][data-entity-type="company"][data-entity-id="${singletonCompany.id}"]`,
  );
  const combinedPersonRow = page.locator(
    `[data-group="both"] [data-matrix-row][data-entity-type="person"][data-entity-id="${singletonPerson.id}"]`,
  );
  await expect(combinedCompanyRow).toBeHidden();
  await expect(combinedPersonRow).toBeHidden();
  const singletonPickerOption = page.locator(`[data-company-options] input[value="${singletonCompany.id}"]`);
  await expect(singletonPickerOption).toBeAttached();
  await expect(singletonPickerOption.locator('xpath=..').locator('small')).toHaveText('1');

  await page.locator('[data-search]').fill(singletonCompany.name);
  await expect(combinedCompanyRow).toBeVisible();
  await expect(page.locator(`[data-matrix-mark][data-event-id="${companyEvent.id}"]:visible`).first()).toBeVisible();
  await page.locator('[data-search]').fill('');
  await expect(combinedCompanyRow).toBeHidden();

  await page.locator('[data-search]').fill(singletonPerson.name);
  await expect(combinedPersonRow).toBeVisible();
  await page.locator('[data-search]').fill('');
  await expect(combinedPersonRow).toBeHidden();

  await page.locator('[data-company-picker] summary').click();
  await page.getByRole('button', { name: 'Clear all', exact: true }).click();
  await singletonPickerOption.check();
  await expect(combinedCompanyRow).toBeVisible();
  expect(new URL(page.url()).searchParams.get('companies')).toBe(singletonCompany.id);

  await page.getByRole('button', { name: 'Clear all', exact: true }).click();
  await page.locator(`[data-company-options] input[value="${personEventCompanyId}"]`).check();
  await expect(combinedPersonRow).toBeVisible();

  await page.getByRole('button', { name: 'Select all', exact: true }).click();
  await expect(page.locator('[data-company-options] input:checked'))
    .toHaveCount(await page.locator('[data-company-options] input').count());
  await expect(combinedCompanyRow).toBeHidden();
  await expect(combinedPersonRow).toBeHidden();
});

test('Company picker is readable, searchable, and independently clearable', async ({ page }) => {
  const { companies } = await loadGoldenCorpus();
  const sonyCompanyNames = companies
    .map(({ data }) => data.name)
    .filter((name) => name.toLowerCase().includes('sony'))
    .sort((left, right) => left.localeCompare(right, 'en'));
  expect(sonyCompanyNames.length, 'source corpus supplies Sony Company search matches').toBeGreaterThan(0);
  await page.goto('./timeline/');
  await expectExplorerReady(page);

  await page.locator('[data-search]').fill('RNM');
  await page.locator('[data-company-picker] summary').click();

  const checks = page.locator('[data-company-options] input');
  const checked = page.locator('[data-company-options] input:checked');
  const totalCompanies = await checks.count();
  // The Company option population is itself the contract; it must not be pinned.
  expect(totalCompanies, 'the picker must offer Company options').toBeGreaterThan(0);
  await expect(page.getByRole('button', { name: 'Select all', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Clear all', exact: true })).toBeVisible();
  const pickerLayout = await page.locator('.company-picker-panel').evaluate((panel) => {
    const options = panel.querySelector('[data-company-options]');
    return {
      width: panel.getBoundingClientRect().width,
      height: panel.getBoundingClientRect().height,
      optionColumns: getComputedStyle(options).gridTemplateColumns,
      optionsClientHeight: options.clientHeight,
      optionsScrollHeight: options.scrollHeight,
    };
  });
  expect(pickerLayout.width).toBeGreaterThanOrEqual(340);
  expect(pickerLayout.width).toBeLessThanOrEqual(380);
  expect(pickerLayout.height).toBeGreaterThanOrEqual(400);
  expect(pickerLayout.height).toBeLessThanOrEqual(440);
  expect(pickerLayout.optionColumns).toMatch(/^\d+(?:\.\d+)?px$/);
  expect(pickerLayout.optionsScrollHeight).toBeGreaterThan(pickerLayout.optionsClientHeight);
  await expect(page.locator('[data-reset]')).toHaveCount(0);

  const optionNames = await page.locator('[data-company-option] > span').allTextContents();
  expect(optionNames).toEqual([...optionNames].sort((left, right) => left.localeCompare(right, 'en')));
  const eventFilterUrl = page.url();
  const checkedBeforePickerSearch = await checked.count();
  await page.locator('[data-company-search]').fill('sony');
  await expect(page.locator('[data-company-option]:visible')).toHaveCount(sonyCompanyNames.length);
  await expect(page.locator('[data-company-option]:visible > span')).toHaveText(sonyCompanyNames);
  expect(page.url()).toBe(eventFilterUrl);
  await expect(checked).toHaveCount(checkedBeforePickerSearch);
  await page.locator('[data-company-search]').fill('apple');
  await page.locator('[data-company-options] input[value="apple"]').uncheck();
  await page.locator('[data-company-search]').fill('sony');
  await page.locator('[data-company-search]').fill('apple');
  await expect(page.locator('[data-company-options] input[value="apple"]')).not.toBeChecked();
  await page.locator('[data-company-search]').fill('does-not-exist');
  await expect(page.locator('[data-company-options-empty]')).toBeVisible();
  await page.locator('[data-company-search]').fill('');
  await page.getByRole('button', { name: 'Select all', exact: true }).click();

  await page.getByRole('button', { name: 'Clear all', exact: true }).click();
  await expect(checked).toHaveCount(0);
  const corpus = await viewerCorpus(page);
  await expect(page.locator('[data-status]')).toHaveText(countStatus(0, corpus.total));
  expect(new URL(page.url()).searchParams.get('companies')).toBe('none');
  await expect(page.locator('[data-event-mark]:visible')).toHaveCount(0);

  await page.getByRole('button', { name: 'Select all', exact: true }).click();
  await expect(checked).toHaveCount(totalCompanies);
  await expect(page.locator('[data-status]')).not.toHaveText(countStatus(0, corpus.total));
  expect(new URL(page.url()).searchParams.has('companies')).toBe(false);

  await page.getByRole('button', { name: 'Clear all', exact: true }).click();
  await page.getByRole('button', { name: 'Select all', exact: true }).click();
  await expect(checked).toHaveCount(totalCompanies);
  await page.locator('[data-search]').fill('');
  await expect(page.locator('[data-kind]')).toHaveCount(0);
  expect(new URL(page.url()).search).toBe('');
});

test('Timeline always shows both Signal types while Events retains kind filtering', { tag: '@core-golden' }, async ({ page }) => {
  await page.goto('./timeline/');
  await expectExplorerReady(page);

  await expect(page.getByText('fixed while filtering', { exact: true })).toHaveCount(0);
  await expect(page.locator('[data-kind]')).toHaveCount(0);
  const corpus = await viewerCorpus(page);
  const serializedKinds = corpus.events.map((event) => event.kind);
  expect(new Set(serializedKinds)).toEqual(new Set(['technical', 'organizational']));
  // Kind populations are derived from the current serialized corpus.
  expect(corpus.technical).toBe(serializedKinds.filter((kind) => kind === 'technical').length);
  expect(corpus.organizational).toBe(serializedKinds.filter((kind) => kind === 'organizational').length);
  expect(corpus.technical + corpus.organizational).toBe(corpus.total);

  const legend = page.locator('.kind-legend');
  await expect(legend.locator('span')).toHaveCount(2);
  expect(await legend.locator('span').allTextContents()).toEqual(['Technical', 'Organizational']);
  const shapes = await legend.locator('.legend-mark').evaluateAll((marks) => marks.map((mark) => ({
    kind: mark.classList.contains('event-kind-technical') ? 'technical' : 'organizational',
    borderRadius: getComputedStyle(mark).borderRadius,
    backgroundColor: getComputedStyle(mark).backgroundColor,
  })));
  expect(shapes[0].borderRadius).not.toBe(shapes[1].borderRadius);
  expect(shapes[0].backgroundColor).not.toBe(shapes[1].backgroundColor);

  for (const kindValue of ['technical', 'organizational']) {
    await page.goto(`./timeline/?kind=${kindValue}`);
    await expectExplorerReady(page);
    expect(new URL(page.url()).searchParams.has('kind')).toBe(false);
    await expect(page.locator('[data-kind]')).toHaveCount(0);
    const represented = await visibleTimelineEventIds(page);
    await expect(page.locator('[data-status]')).toHaveText(countStatus(represented.length, corpus.total));
    await expect(page.locator('[data-matrix-mark].event-kind-technical:visible').first()).toBeVisible();
    await expect(page.locator('[data-matrix-mark].event-kind-organizational:visible').first()).toBeVisible();
  }

  await page.goto('./events/');
  await expectExplorerReady(page, 'events');
  await expect(page.locator('[data-kind] option')).toHaveText(['All types', 'Technical', 'Organizational']);
  await page.locator('[data-kind]').selectOption('technical');
  await expect(page.locator('[data-status]')).toHaveText(countStatus(corpus.technical, corpus.total));
  expect(new URL(page.url()).searchParams.get('kind')).toBe('technical');
  await expect(page.locator('.signal-type[data-signal-type="organizational"]:visible')).toHaveCount(0);
  await page.locator('[data-kind]').selectOption('organizational');
  await expect(page.locator('[data-status]')).toHaveText(countStatus(corpus.organizational, corpus.total));
  expect(new URL(page.url()).searchParams.get('kind')).toBe('organizational');
  await expect(page.locator('[data-event-result]:visible .signal-type')).toHaveText(
    Array(corpus.organizational).fill('Organizational'),
  );

  await page.goto('./events/ecosystem-2025-02-uvm-ms-1-standard/');
  await expect(page.locator('.event-meta')).toContainText('Technical');
  await page.goto('./events/sitime-2023-keiichi-kajino-japan-verification-manager/');
  await expect(page.locator('.event-meta')).toContainText('Organizational');
});

// Legacy spellings are fixed viewer behavior, independent of corpus edits.
test('Events canonicalizes every supported old Signal type and rejects other values', async ({ page }) => {
  const aliases = new Map([
    ['publication', 'technical'],
    ['conference', 'technical'],
    ['hiring', 'organizational'],
    ['affiliation_change', 'organizational'],
    ['organization', 'organizational'],
    ['business', 'organizational'],
  ]);
  for (const [legacy, canonical] of aliases) {
    await page.goto(`./events/?kind=${legacy}`);
    await expectExplorerReady(page, 'events');
    await expect(page.locator('[data-kind]')).toHaveValue(canonical);
    expect(new URL(page.url()).searchParams.get('kind')).toBe(canonical);
  }

  await page.goto('./events/?kind=other');
  await expectExplorerReady(page, 'events');
  await expect(page.locator('[data-kind]')).toHaveValue('all');
  expect(new URL(page.url()).searchParams.has('kind')).toBe(false);
  expect(new Set(await page.locator('.signal-type').allTextContents())).toEqual(new Set(['Technical', 'Organizational']));
});

test('Events clears unsupported Company state while company-name search and kind filtering remain complete', async ({ page }) => {
   for (const companies of ['none', 'apple', 'apple,renesas']) {
     await page.goto('./events/?companies=' + companies);
     await expectExplorerReady(page, 'events');
     const corpus = await viewerCorpus(page);
     await expect(page.locator('[data-event-result]:visible')).toHaveCount(corpus.total);
     await expect(page.locator('[data-company-picker]')).toHaveCount(0);
     expect(new URL(page.url()).searchParams.has('companies')).toBe(false);
   }
   await page.locator('[data-search]').fill('NXP');
   const corpus = await viewerCorpus(page);
   expect((await visibleListedEventIds(page)).length).toBeGreaterThan(0);
   await page.locator('[data-kind]').selectOption('technical');
   const visible = await visibleListedEventIds(page);
   expect(visible.length).toBeGreaterThan(0);
   expect(visible.every((id) => corpus.events.find((event) => event.id === id).kind === 'technical')).toBe(true);
   await page.locator('[data-search]').fill('no-such-company-xyz');
   await expect(page.locator('[data-filtered-empty]')).toBeVisible();
   await expect(page.locator('[data-event-result]:visible')).toHaveCount(0);
   await page.locator('[data-search]').fill('');
   await page.locator('[data-kind]').selectOption('all');
   await expect(page.locator('[data-event-result]:visible')).toHaveCount(corpus.total);
 });

test('Events Search keeps compound terms whole and finds SPICE-family spellings', async ({ page }) => {
  const { events, companies, people } = await loadGoldenCorpus();
  const companyName = new Map(companies.map(({ data }) => [data.id, data.name]));
  const personName = new Map(people.map(({ data }) => [data.id, data.name]));
  // The same searchable values the viewer serializes: headline, fact, sources and linked names.
  const searchable = ({ data }) => [
    data.headline,
    data.fact,
    ...data.sources.flatMap((source) => [source.title, source.summary]),
    ...data.companies.map((id) => companyName.get(id) ?? id),
    ...data.people.map((id) => personName.get(id) ?? id),
  ].join('\n').normalize('NFKC').toLocaleLowerCase('en').replace(/[\u2010\u2011]/gu, '-');
  const verilogA = /verilog[-/]a(?![\p{L}\p{N}])|(?<![\p{L}\p{N}])veriloga(?![\p{L}\p{N}])/u;
  const idsWhere = (predicate) => events.filter((event) => predicate(searchable(event)))
    .map(({ data }) => data.id).sort();

  const verilogAIds = idsWhere((text) => verilogA.test(text));
  // Records naming Verilog and the article "a" without Verilog-A were the previous false positives.
  const articleDecoys = idsWhere((text) => /verilog/u.test(text)
    && /(?<![\p{L}\p{N}])a(?![\p{L}\p{N}-])/u.test(text) && !verilogA.test(text));
  const spiceIds = idsWhere((text) => text.includes('spice'));
  const embeddedSpice = idsWhere((text) => /[\p{L}\p{N}]spice/u.test(text));
  expect(verilogAIds.length, 'the corpus mentions Verilog-A').toBeGreaterThan(0);
  expect(articleDecoys.length, 'the corpus supplies Verilog-plus-article decoys').toBeGreaterThan(0);
  expect(embeddedSpice.length, 'the corpus supplies HSPICE/ngspice-style spellings').toBeGreaterThan(0);

  for (const [query, expected] of [['Verilog-A', verilogAIds], ['ｖｅｒｉｌｏｇ－ａ', verilogAIds], ['spice', spiceIds]]) {
    await page.goto(`./events/?q=${encodeURIComponent(query)}`);
    await expectExplorerReady(page, 'events');
    await expect.poll(() => visibleListedEventIds(page), { message: query }).toEqual(expected);
    // Every listed match explains itself with a field label and a non-empty excerpt.
    const notes = await page.locator('[data-event-result]:visible [data-result-match]').allTextContents();
    expect(notes).toHaveLength(expected.length);
    for (const note of notes) expect(note).toMatch(/^Matched in [a-z ,]+: \S/);
  }
  await page.goto(`./events/?q=${encodeURIComponent('Verilog-A')}`);
  await expectExplorerReady(page, 'events');
  for (const id of articleDecoys.slice(0, 3)) {
    await expect(page.locator(`[data-event-result][data-event-id="${id}"]`)).toBeHidden();
  }
});

test('Events Source type filters by structured source kind and keeps ?source= state', { tag: '@core-golden' }, async ({ page }) => {
  await page.goto('./events/');
  await expectExplorerReady(page, 'events');
  const corpus = await viewerCorpus(page);
  const idsWith = (kinds, events = corpus.events) => events
    .filter((event) => Boolean(event.sources[0]) && kinds.includes(event.sources[0].kind))
    .map(({ id }) => id).sort();
  const sourceType = page.getByRole('combobox', { name: 'Source type', exact: true });
  await expect(sourceType).toBeVisible();
  await expect(page.locator('[data-source-kind] option')).toHaveText(['All sources', ...sourceKindFilters.map(({ label }) => label)]);
  await expect(sourceType).toHaveValue('all');

  // Every group narrows to exactly the Events whose primary source belongs to its kinds, partitioning the corpus.
  let partitioned = 0;
  for (const { value, kinds } of sourceKindFilters) {
    const expected = idsWith(kinds);
    partitioned += expected.length;
    await sourceType.selectOption(value);
    await expect(page.locator('[data-status]')).toHaveText(countStatus(expected.length, corpus.total));
    expect(new URL(page.url()).searchParams.get('source')).toBe(value);
    if (expected.length > 0) expect(await visibleListedEventIds(page), value).toEqual(expected);
  }
  expect(partitioned).toBe(corpus.total);
  expect(idsWith(['job-posting']).length, 'the corpus supplies job-posting evidence').toBeGreaterThan(0);

  // URL state restores the control and combines with Signal type and Search.
  const technical = corpus.events.filter((event) => event.kind === 'technical');
  const technicalPapers = idsWith(['paper', 'proceedings', 'thesis'], technical);
  await page.goto('./events/?source=paper&kind=technical');
  await expectExplorerReady(page, 'events');
  await expect(sourceType).toHaveValue('paper');
  await expect(page.locator('[data-kind]')).toHaveValue('technical');
  await expect.poll(() => visibleListedEventIds(page)).toEqual(technicalPapers);
  await page.locator('[data-search]').fill('UVM');
  await expect(page.locator('[data-event-result]:visible').first()).toBeVisible();
  expect(new URL(page.url()).searchParams.get('source')).toBe('paper');
  for (const id of await visibleListedEventIds(page)) expect(technicalPapers).toContain(id);

  // Unsupported values never narrow the record and are removed from the URL.
  await page.goto('./events/?source=blog');
  await expectExplorerReady(page, 'events');
  await expect(sourceType).toHaveValue('all');
  expect(new URL(page.url()).searchParams.has('source')).toBe(false);
  await expect(page.locator('[data-status]')).toHaveText(countStatus(corpus.total, corpus.total));

  await page.goto('./events/?source=job-posting');
  await expectExplorerReady(page, 'events');
  await sourceType.selectOption('all');
  expect(new URL(page.url()).search).toBe('');
  await expect(page.locator('[data-event-result]:visible')).toHaveCount(corpus.total);
});

test('Timeline never exposes Source type and ignores ?source=', { tag: '@core-golden' }, async ({ page }) => {
  await page.goto('./timeline/');
  await expectExplorerReady(page);
  const unfiltered = await visibleTimelineEventIds(page);
  await expect(page.locator('[data-source-kind]')).toHaveCount(0);

  await page.goto('./timeline/?source=job-posting');
  await expectExplorerReady(page);
  await expect(page.locator('[data-source-kind]')).toHaveCount(0);
  await expect(page.getByRole('combobox', { name: 'Source type', exact: true })).toHaveCount(0);
  expect(new URL(page.url()).searchParams.has('source')).toBe(false);
  expect(await visibleTimelineEventIds(page)).toEqual(unfiltered);
});
