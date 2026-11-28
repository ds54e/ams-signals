import assert from 'node:assert/strict';
import test from 'node:test';
import { buildEntityDirectory, eventCountLabel, type DirectoryEvent } from '../../src/lib/entity-directory.ts';
import { compareByNameThenId, sortEventsNewestFirst } from '../../src/lib/content.ts';
import { loadGoldenCorpus } from './corpus.ts';

const event = (
  id: string,
  start: string,
  companies: string[],
  people: string[] = [],
  precision: 'year' | 'month' | 'day' = 'day',
): DirectoryEvent => ({
  data: { id, companies, people, when: { start, precision } },
});
const entity = (id: string, name: string, lastReviewed?: string) => ({
  data: { id, name, ...(lastReviewed && { lastReviewed }) },
});

test('rows are ordered by name then id, independent of input order and Event counts', () => {
  const entities = [entity('b-2', 'Beta'), entity('z', 'Alpha'), entity('b-1', 'Beta'), entity('m', 'Gamma')];
  const events = [event('e1', '2024-01-01', ['m']), event('e2', '2024-02-01', ['m']), event('e3', '2024-03-01', ['b-2'])];
  const expected = ['z', 'b-1', 'b-2', 'm'];
  assert.deepEqual(buildEntityDirectory('companies', entities, events).map((row) => row.id), expected);
  assert.deepEqual(buildEntityDirectory('companies', [...entities].reverse(), [...events].reverse()).map((row) => row.id), expected);
});

test('entities without Events are listed with zero counts and no latest date', () => {
  const [row] = buildEntityDirectory('people', [entity('p', 'Pat')], [event('e1', '2024-01-01', ['c'], ['other'])]);
  assert.deepEqual(row, { id: 'p', name: 'Pat', eventCount: 0 });
  assert.equal(eventCountLabel(0), '0 events');
  assert.equal(eventCountLabel(1), '1 event');
  assert.equal(eventCountLabel(2), '2 events');
});

test('latest date is the newest linked Event start with precision-aware labels; duplicate links count once', () => {
  const rows = buildEntityDirectory('companies', [entity('c', 'Co', '2026-01-02')], [
    event('old', '2021-06-15', ['c']),
    event('new', '2024-03', ['c', 'c'], [], 'month'),
    event('mid', '2023-12-31', ['c']),
  ]);
  assert.deepEqual(rows, [{
    id: 'c', name: 'Co', eventCount: 3, latestStart: '2024-03', latestLabel: 'Mar 2024', lastReviewed: '2026-01-02',
  }]);
});

test('Company and Person directories cover the entire Golden corpus in name order', async () => {
  const { events, companies, people } = await loadGoldenCorpus();
  for (const [kind, entities] of [['companies', companies], ['people', people]] as const) {
    const rows = buildEntityDirectory(kind, entities, events);
    assert.equal(rows.length, entities.length);
    assert.deepEqual(rows.map((row) => row.id).sort(), entities.map((entry) => entry.data.id).sort());
    assert.deepEqual(rows, [...rows].sort((left, right) => compareByNameThenId(left, right)));
    for (const row of rows) {
      const linked = events.filter((entry) => entry.data[kind].includes(row.id));
      assert.equal(row.eventCount, linked.length, row.id);
      const newest = sortEventsNewestFirst(linked)[0];
      assert.equal(row.latestStart, newest?.data.when.start, row.id);
      assert.equal(row.latestLabel === undefined, linked.length === 0, row.id);
    }
  }
});
