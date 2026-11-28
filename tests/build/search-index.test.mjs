import assert from 'node:assert/strict';
import { randomBytes } from 'node:crypto';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { gzipSync } from 'node:zlib';
import { auditSiteSearch, expectedSiteSearch } from '../../tools/lib/search-index-audit.mjs';
import {
  SITE_SEARCH_GROUPS,
  SITE_SEARCH_KEYS,
  SITE_SEARCH_LIMITS,
  buildSiteSearchData,
  parseSiteSearchQuery,
  prepareSiteSearch,
  searchSite,
  serializeSiteSearchQuery,
} from '../../src/lib/site-search.ts';
import { scopeStageLabels as analogStages } from '../../src/lib/analog/catalog.ts';
import { scopeStageLabels as digitalStages } from '../../src/lib/digital/catalog.ts';
import { scopeStageLabels as labStages } from '../../src/lib/lab/catalog.ts';

// Disposable source + built-output fixtures for the search-index audit (run by
// tools/internal-link-check.mjs on every build), plus the pure grouping/matching contract.

const event = (id, start, extra = {}) => ({
  id,
  when: { start, precision: 'day' },
  kind: 'technical',
  companies: [],
  people: [],
  headline: `${id} headline`,
  fact: `${id} fact.`,
  sources: [],
  ...extra,
});

const EVENTS = [
  event('older-event', '2024-03-01', { companies: ['acme'], headline: 'Acme ships a Verilog-AMS model library', fact: 'Acme released Verilog-AMS models for PLL verification.' }),
  event('newer-event', '2025-06-10', {
    kind: 'organizational', companies: ['acme', 'beta'], people: ['ada'],
    headline: 'Beta hires a mixed-signal lead', fact: 'Beta named Ada Lovelace to lead Verilog-A model work with ngspice regressions.',
  }),
  event('same-day-b', '2025-01-05', { headline: 'Second same-day record' }),
  event('same-day-a', '2025-01-05', { headline: 'First same-day record' }),
];
const COMPANIES = [{ id: 'beta', name: 'Beta Devices' }, { id: 'acme', name: 'Acme' }, { id: 'zeta', name: 'Zeta Idle' }];
const PEOPLE = [{ id: 'ada', name: 'Ada Lovelace' }];
// Activity order (newest first, then name): analog b-tool before a-tool.
const CATALOGS = {
  analog: [
    { id: 'a-tool', name: 'A Tool', aliases: ['AT'], description: 'Netlist helper for HSPICE decks.', scope: { design: { ai: false } }, date: '2026-01-01' },
    { id: 'b-tool', name: 'B Tool', aliases: [], description: 'Layout agent.', scope: { layout: { ai: true }, aiDevelopment: 'assisted' }, date: '2026-05-01' },
  ],
  digital: [{ id: 'd-sim', name: 'D Sim', aliases: [], description: 'Event-driven RTL simulator.', scope: { verification: { ai: false } }, date: '2026-02-01' }],
  lab: [{ id: 'l-bench', name: 'L Bench', aliases: [], description: 'Bench control with SPICE correlation.', scope: { control: { ai: false } }, date: '2026-03-01' }],
};
const STAGE_LABELS = { analog: analogStages, digital: digitalStages, lab: labStages };

function catalogInputs() {
  return Object.fromEntries(Object.entries(CATALOGS).map(([domain, projects]) => [
    domain,
    [...projects].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)).map((project) => ({
      id: project.id,
      name: project.name,
      aliases: project.aliases,
      description: project.description,
      scope: [
        ...Object.entries(STAGE_LABELS[domain]).filter(([stage]) => project.scope[stage]).map(([, label]) => ({ label })),
        ...(project.scope.aiDevelopment ? [{ label: 'AI-ASSISTED' }] : []),
      ],
    })),
  ]));
}

function indexFor(siteBase) {
  return buildSiteSearchData(
    { events: EVENTS, companies: COMPANIES, people: PEOPLE, catalogs: catalogInputs() },
    (route) => `${siteBase}${route}`,
  );
}

async function fixture(t, siteBase = '/') {
  const projectRoot = await mkdtemp(path.join(tmpdir(), 'ams-signals-search-index-test-'));
  t.after(() => rm(projectRoot, { recursive: true, force: true }));
  const outputRoot = path.join(projectRoot, 'dist');
  const write = async (file, body) => {
    const absolute = path.join(projectRoot, file);
    await mkdir(path.dirname(absolute), { recursive: true });
    await writeFile(absolute, body);
  };
  for (const record of EVENTS) await write(`src/data/events/${record.id}.json`, JSON.stringify(record));
  for (const record of COMPANIES) await write(`src/data/companies/${record.id}.json`, JSON.stringify(record));
  for (const record of PEOPLE) await write(`src/data/people/${record.id}.json`, JSON.stringify(record));
  for (const [domain, projects] of Object.entries(CATALOGS)) {
    for (const { id, name, aliases, description, scope } of projects) {
      await write(`src/content/${domain}/${id}.md`, `---\n${JSON.stringify({ name, aliases, description, scope })}\n---\n`);
    }
    const activity = Object.fromEntries(projects.map(({ id, date }) => [id, { kind: 'public-update', lastPublicUpdateAt: date }]));
    await write(`src/data/${domain}-activity.json`, JSON.stringify({ projects: activity }));
  }
  const index = indexFor(siteBase);
  for (const { id: group } of SITE_SEARCH_GROUPS) {
    for (const record of index[group]) await write(`dist/${group}/${record.id}/index.html`, '<!doctype html>');
  }
  const writeIndex = (value) => write('dist/search-index.json', typeof value === 'string' ? value : JSON.stringify(value));
  await writeIndex(index);
  await write('dist/search/index.html', `<section data-site-search data-search-index-src="${siteBase}search-index.json"></section>`);
  const audit = () => auditSiteSearch({ projectRoot, outputRoot, siteBase });
  return { projectRoot, index, write, writeIndex, audit };
}

const clone = (value) => structuredClone(value);

for (const siteBase of ['/', '/a+b/']) {
  test(`the search-index audit accepts a complete, ordered, base-correct index at ${siteBase}`, async (t) => {
    const f = await fixture(t, siteBase);
    const result = await f.audit();
    assert.deepEqual(result.errors, []);
    assert.equal(result.stats.records, EVENTS.length + COMPANIES.length + PEOPLE.length + 4);
    assert(result.stats.rawBytes > 0 && result.stats.gzipBytes > 0);
  });

  test(`index URLs must resolve below the configured base to built pages at ${siteBase}`, async (t) => {
    const f = await fixture(t, siteBase);
    const index = clone(f.index);
    index.events[0].url = `/events/${index.events[0].id}/`;
    if (siteBase === '/') index.events[0].url = `/elsewhere/events/${index.events[0].id}/`;
    await f.writeIndex(index);
    assert((await f.audit()).errors.some((error) => error.startsWith(`search-index.json events ${index.events[0].id}: url`)));

    await f.writeIndex(f.index);
    await rm(path.join(f.projectRoot, 'dist/lab/l-bench/index.html'));
    assert((await f.audit()).errors.includes(`search-index.json lab l-bench: url ${siteBase}lab/l-bench/ has no built page`));
  });
}

test('the builder keeps each section in its own deterministic order, never by relevance', async () => {
  const index = indexFor('/');
  assert.deepEqual(index.events.map(({ id }) => id), ['newer-event', 'same-day-a', 'same-day-b', 'older-event']);
  assert.deepEqual(index.companies.map(({ id, eventCount }) => [id, eventCount]), [['acme', 2], ['beta', 1], ['zeta', 0]]);
  assert.deepEqual(index.people.map(({ id, eventCount }) => [id, eventCount]), [['ada', 1]]);
  assert.deepEqual(index.analog.map(({ id }) => id), ['b-tool', 'a-tool']);
  assert.deepEqual(index.analog[0].stages, ['Layout', 'AI-ASSISTED']);
  assert.deepEqual(index.events[0].companies, ['Acme', 'Beta Devices']);
  assert.equal(index.events[0].when, 'Jun 10, 2025');
  for (const { id: group } of SITE_SEARCH_GROUPS) {
    for (const record of index[group]) assert.deepEqual(Object.keys(record), SITE_SEARCH_KEYS[group]);
  }
});

test('reordered, missing, unknown and repeated records are rejected per section', async (t) => {
  const f = await fixture(t);
  const reordered = clone(f.index);
  reordered.events.reverse();
  reordered.analog.reverse();
  await f.writeIndex(reordered);
  let errors = (await f.audit()).errors;
  assert(errors.includes("search-index.json events order differs from the section's own order"));
  assert(errors.includes("search-index.json analog order differs from the section's own order"));

  const changed = clone(f.index);
  changed.companies = changed.companies.filter(({ id }) => id !== 'zeta');
  changed.people.push({ ...changed.people[0] });
  changed.lab.push({ ...changed.lab[0], id: 'ghost', url: '/lab/ghost/' });
  await f.writeIndex(changed);
  errors = (await f.audit()).errors;
  assert(errors.includes('search-index.json companies is missing: zeta'));
  assert(errors.includes('search-index.json people repeats: ada'));
  assert(errors.includes('search-index.json lab has unknown records: ghost'));
});

test('serialized values must match source and carry no derived or extra keys', async (t) => {
  const f = await fixture(t);
  const index = clone(f.index);
  index.events[0].headline = 'Stale headline';
  index.companies[0].eventCount = 9;
  index.digital[0].tokens = ['event-driven', 'eventdriven'];
  index.analog[0].stages = ['Layout'];
  await f.writeIndex(index);
  const { errors } = await f.audit();
  assert(errors.includes('search-index.json events newer-event: headline differs from source'));
  assert(errors.includes('search-index.json companies acme: eventCount differs from source'));
  assert(errors.includes('search-index.json analog b-tool: stages differs from source'));
  assert(errors.some((error) => error.startsWith('search-index.json digital d-sim: keys')));
});

test('the raw and gzip size budgets are blocking', async (t) => {
  const f = await fixture(t);
  const index = clone(f.index);
  index.events[0].fact = randomBytes(SITE_SEARCH_LIMITS.raw).toString('base64');
  await f.writeIndex(index);
  const { errors, stats } = await f.audit();
  assert(stats.rawBytes > SITE_SEARCH_LIMITS.raw && stats.gzipBytes > SITE_SEARCH_LIMITS.gzip);
  assert(errors.some((error) => error.includes(`above the ${SITE_SEARCH_LIMITS.raw}-byte budget`)));
  assert(errors.some((error) => error.includes(`gzipped, above the ${SITE_SEARCH_LIMITS.gzip}-byte budget`)));
});

test('a missing or malformed index and a misdirected search page are rejected', async (t) => {
  const f = await fixture(t);
  await f.writeIndex('{"events": [');
  assert((await f.audit()).errors.some((error) => error.startsWith('search-index.json is not valid JSON')));
  await f.writeIndex({ events: [] });
  assert((await f.audit()).errors.some((error) => error.startsWith('search-index.json sections are')));
  await rm(path.join(f.projectRoot, 'dist/search-index.json'));
  assert.deepEqual((await f.audit()).errors, ['search-index.json was not generated']);

  await f.writeIndex(f.index);
  await f.write('dist/search/index.html', '<section data-site-search data-search-index-src="/elsewhere.json"></section>');
  assert((await f.audit()).errors.includes('search/index.html loads "/elsewhere.json", expected "/search-index.json"'));
});

test('the real corpus index covers every record and stays within the size budget at the default base', async () => {
  const expected = await expectedSiteSearch(process.cwd());
  const catalogs = Object.fromEntries(['analog', 'digital', 'lab'].map((domain) => [
    domain,
    expected[domain].map(({ stages, ...project }) => ({ ...project, scope: stages.map((label) => ({ label })) })),
  ]));
  const { readRecords } = await import('../../tools/lib/built-site.mjs');
  const [events, companies, people] = await Promise.all(['events', 'companies', 'people']
    .map((collection) => readRecords(path.join(process.cwd(), 'src/data', collection))));
  const index = buildSiteSearchData({ events, companies, people, catalogs }, (route) => `/ams-signals/${route}`);
  for (const { id } of SITE_SEARCH_GROUPS) {
    assert.deepEqual(index[id].map((record) => record.id), expected[id].map((record) => record.id), id);
  }
  assert.equal(index.events.length, events.length);
  assert.equal(index.companies.length, companies.length);
  assert.equal(index.people.length, people.length);
  const raw = Buffer.from(JSON.stringify(index));
  assert(raw.length <= SITE_SEARCH_LIMITS.raw, `raw ${raw.length} bytes`);
  assert(gzipSync(raw, { level: 9 }).length <= SITE_SEARCH_LIMITS.gzip, 'gzip budget');
});

test('cross-site search groups matches in section order with shared matching rules', () => {
  const prepared = prepareSiteSearch(indexFor('/'));
  const groups = (query) => Object.fromEntries(searchSite(prepared, query).groups.map(({ id, hits }) => [id, hits.map((hit) => hit.id)]));

  assert.deepEqual(searchSite(prepared, '   ').total, 0);
  assert.deepEqual(searchSite(prepared, '').groups.map(({ id }) => id), SITE_SEARCH_GROUPS.map(({ id }) => id));
  // Compound terms stay whole: Verilog-A never matches Verilog-AMS.
  assert.deepEqual(groups('Verilog-A').events, ['newer-event']);
  assert.deepEqual(groups('verilog').events, ['newer-event', 'older-event']);
  // Longer terms match inside words across Events and catalogs, each in its own order.
  const spice = groups('spice');
  assert.deepEqual(spice.events, ['newer-event']);
  assert.deepEqual(spice.analog, ['a-tool']);
  assert.deepEqual(spice.lab, ['l-bench']);
  assert.deepEqual(spice.digital, []);
  // Company names find the directory row and linked Events (all terms across fields).
  const acme = groups('Acme');
  assert.deepEqual(acme.companies, ['acme']);
  assert.deepEqual(acme.events, ['newer-event', 'older-event']);
  assert.deepEqual(groups('acme ada').events, ['newer-event']);
  assert.deepEqual(groups('AT').analog, ['a-tool']);
  assert.deepEqual(groups('ai-assisted').analog, ['b-tool']);

  const hit = searchSite(prepared, 'beta').groups[0].hits[0];
  assert.equal(hit.meta, 'Jun 10, 2025 · Organizational');
  assert.deepEqual(hit.matched, [{ label: 'company', value: 'Beta Devices' }]);
  const entity = searchSite(prepared, 'zeta').groups[1].hits[0];
  assert.deepEqual([entity.title, entity.meta, entity.excerpt], ['Zeta Idle', '0 events', '']);
  const project = searchSite(prepared, 'layout').groups[3].hits[0];
  assert.deepEqual([project.meta, project.excerpt], ['Layout · AI-ASSISTED', 'Layout agent.']);
});

test('only a trimmed q survives in the search page URL', () => {
  assert.equal(parseSiteSearchQuery('?q=%20spice%20&kind=technical&companies=x'), 'spice');
  assert.equal(parseSiteSearchQuery('?companies=x'), '');
  assert.equal(serializeSiteSearchQuery('  Verilog-A  '), '?q=Verilog-A');
  assert.equal(serializeSiteSearchQuery('gm/id & c++'), '?q=gm%2Fid+%26+c%2B%2B');
  assert.equal(serializeSiteSearchQuery('   '), '');
});
