import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { ACTIVITY_MATRIX_GUIDE_SLOTS, buildActivityMatrixGeometry } from '../../src/lib/activityMatrix.ts';
import { sortEventsNewestFirst } from '../../src/lib/content.ts';
import {
  eventsForExplorerContext,
  explorerSearchFields,
  serializeExplorerEvents,
} from '../../src/lib/explorer-events.ts';
import { loadGoldenCorpus } from './corpus.ts';

/**
 * Contract for the shared Event Explorer corpus asset (src/lib/explorer-events.ts): one
 * newest-first serialization without derived search copies, from which the browser builds its
 * search fields in memory and narrows Company/Person contexts.
 */

const path = (route: string) => `/base/${route}`;

const serialized = async () => {
  const corpus = await loadGoldenCorpus();
  return { corpus, events: serializeExplorerEvents(corpus.events, corpus.companies, corpus.people, path) };
};

test('the corpus asset serializes every Golden Event newest first without derived search copies', async () => {
  const { corpus, events } = await serialized();
  assert.deepEqual(events.map(({ id }) => id), sortEventsNewestFirst(corpus.events).map(({ data }) => data.id));
  for (const event of events) {
    assert.deepEqual(Object.keys(event).sort(), [
      'companies', 'eventUrl', 'fact', 'headline', 'id', 'kind', 'kindLabel', 'people', 'precision',
      'sources', 'start', 'startTimestamp', 'when',
    ]);
    assert.equal(event.eventUrl, `/base/events/${event.id}/`);
    for (const company of event.companies) assert.equal(company.url, `/base/companies/${company.id}/`);
    for (const person of event.people) assert.equal(person.url, `/base/people/${person.id}/`);
  }
});

test('in-memory search fields equal the authored searchable values in display order', async () => {
  const { corpus, events } = await serialized();
  const companyName = new Map(corpus.companies.map(({ data }) => [data.id, data.name]));
  const companyOtherNames = new Map(corpus.companies.map(({ data }) => [data.id, [...(data.aliases ?? []), ...(data.predecessors ?? []).map(({ name }) => name)]]));
  const personName = new Map(corpus.people.map(({ data }) => [data.id, data.name]));
  const source = new Map(corpus.events.map(({ data }) => [data.id, data]));
  for (const event of events) {
    const data = source.get(event.id)!;
    assert.deepEqual(explorerSearchFields(event), [
      { label: 'headline', value: data.headline },
      { label: 'fact', value: data.fact },
      ...data.sources.flatMap((entry) => [
        { label: 'source title', value: entry.title },
        { label: 'source summary', value: entry.summary },
      ]),
      ...data.companies.map((id) => ({ label: 'company', value: companyName.get(id) ?? id })),
      ...data.companies.flatMap((id) => companyOtherNames.get(id) ?? []).map((value) => ({ label: 'company alias', value })),
      ...data.people.map((id) => ({ label: 'person', value: personName.get(id) ?? id })),
    ]);
  }
});

test('Company and Person viewers narrow the shared corpus to their own Events in order', async () => {
  const { corpus, events } = await serialized();
  assert.deepEqual(eventsForExplorerContext(events, 'global'), events);
  for (const { data: company } of corpus.companies) {
    const expected = sortEventsNewestFirst(corpus.events.filter(({ data }) => data.companies.includes(company.id)))
      .map(({ data }) => data.id);
    assert.deepEqual(eventsForExplorerContext(events, 'company', company.id).map(({ id }) => id), expected, company.id);
  }
  for (const { data: person } of corpus.people) {
    const expected = sortEventsNewestFirst(corpus.events.filter(({ data }) => data.people.includes(person.id)))
      .map(({ data }) => data.id);
    assert.deepEqual(eventsForExplorerContext(events, 'person', person.id).map(({ id }) => id), expected, person.id);
  }
  assert.deepEqual(eventsForExplorerContext(events, 'company', 'no-such-company'), []);
});

test('the stylesheet guide slots cover every Matrix band boundary', async () => {
  const corpus = await loadGoldenCorpus();
  const geometry = buildActivityMatrixGeometry(corpus.events, corpus.companies, corpus.people);
  assert.ok(geometry.boundaries.length > 0);
  assert.ok(geometry.boundaries.length <= ACTIVITY_MATRIX_GUIDE_SLOTS,
    `${geometry.boundaries.length} boundaries exceed ${ACTIVITY_MATRIX_GUIDE_SLOTS} guide slots`);
  const css = await readFile(new URL('../../src/styles/event-explorer.css', import.meta.url), 'utf8');
  for (let slot = 1; slot <= ACTIVITY_MATRIX_GUIDE_SLOTS; slot += 1) {
    assert.ok(css.includes(`.activity-guides span:nth-child(${slot}) { --boundary-x: var(--guide-${slot}); }`),
      `event-explorer.css maps guide slot ${slot}`);
  }
});
