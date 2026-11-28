import assert from 'node:assert/strict';
import test from 'node:test';
import { validateGoldenCorpus } from '../../src/lib/golden-schema.mjs';
import { affiliationPeriod, companySearchNames, formatPartialDate } from '../../src/lib/entity-lineage.ts';
import { explorerSearchFields, serializeExplorerEvents } from '../../src/lib/explorer-events.ts';
import { buildSiteSearchData, prepareSiteSearch, searchSite } from '../../src/lib/site-search.ts';
import { createSearchIndex, searchIndexMatches, searchTerms } from '../../src/lib/search.ts';
import { loadGoldenCorpus } from './corpus.ts';

// Company `aliases`/`predecessors` and Person `affiliations`: schema and cross-record rules run
// through the one Golden validator (src/lib/golden-schema.mjs), and search reaches historical
// names without changing any Event's Company or Person association.

const source = {
  title: 'Acme completes acquisition of Beta',
  url: 'https://example.org/acme-beta',
  kind: 'press-release',
  checkedAt: '2026-01-02',
  summary: 'The announcement states that Beta is now part of Acme.',
};

type Records = Record<string, unknown>[];
const fixture = ({ companies = [], people = [], events = [] }: { companies?: Records; people?: Records; events?: Records }) => ({
  companies: [{ id: 'acme', name: 'Acme' }, { id: 'gamma', name: 'Gamma Devices' }, ...companies]
    .map((data) => ({ name: `${data.id}.json`, data })),
  people: [{ id: 'ada', name: 'Ada' }, ...people].map((data) => ({ name: `${data.id}.json`, data })),
  events: [{
    id: 'acme-2026-model', when: { start: '2026-01', precision: 'month' }, kind: 'technical',
    companies: ['acme'], people: ['ada'], headline: 'Acme reports a model', fact: 'Acme reported a model.',
    sources: [source], addedAt: '2026-01-02',
  }, ...events].map((data) => ({ name: `${data.id}.json`, data })),
});

const withCompany = (changes: Record<string, unknown>) => {
  const corpus = fixture({});
  corpus.companies[0].data = { ...corpus.companies[0].data, ...changes };
  return validateGoldenCorpus(corpus);
};
const withPerson = (changes: Record<string, unknown>) => {
  const corpus = fixture({});
  corpus.people[0].data = { ...corpus.people[0].data, ...changes };
  return validateGoldenCorpus(corpus);
};
const predecessor = (changes: Record<string, unknown> = {}) => ({ id: 'beta', name: 'Beta', relation: 'acquired', effective: '2025-06', source, ...changes });
const affiliation = (changes: Record<string, unknown> = {}) => ({ company: 'acme', from: '2020-03', role: 'Verification lead', source, ...changes });
const rejects = (errors: string[], pattern: RegExp) => assert.ok(errors.some((error) => pattern.test(error)), `${pattern} not in ${JSON.stringify(errors)}`);

test('valid aliases, predecessors and affiliations pass the Golden validator', () => {
  assert.deepEqual(withCompany({ aliases: ['Acme Corp'], predecessors: [predecessor(), predecessor({ id: undefined, name: 'Old Acme', relation: 'renamed' })] }), []);
  assert.deepEqual(withPerson({ affiliations: [affiliation({ to: '2024' }), affiliation({ company: 'gamma', from: '2024-05', to: null, role: undefined })] }), []);
});

test('predecessor IDs must be retired: never a canonical Company or an Event reference', () => {
  rejects(withCompany({ predecessors: [predecessor({ id: 'gamma' })] }), /predecessor id gamma must not be a canonical Company/);
  const corpus = fixture({ events: [{
    id: 'beta-2020-report', when: { start: '2020', precision: 'year' }, kind: 'technical', companies: ['beta'], people: [],
    headline: 'Beta reports', fact: 'Beta reported.', sources: [source], addedAt: '2026-01-02',
  }] });
  corpus.companies[0].data = { ...corpus.companies[0].data, predecessors: [predecessor()] };
  const errors = validateGoldenCorpus(corpus);
  rejects(errors, /predecessor id beta must not appear in Event company references/);
  rejects(errors, /unknown company id beta/);
  const twice = fixture({});
  twice.companies[1].data = { ...twice.companies[1].data, predecessors: [predecessor({ name: 'Beta Labs' })] };
  twice.companies[0].data = { ...twice.companies[0].data, predecessors: [predecessor()] };
  rejects(validateGoldenCorpus(twice), /predecessor id beta is already claimed by Company acme/);
});

test('predecessor shape is strict: slug ID, relation vocabulary, partial date and a full source', () => {
  rejects(withCompany({ predecessors: [predecessor({ id: 'Beta Inc' })] }), /lowercase kebab-case slug/);
  rejects(withCompany({ predecessors: [predecessor({ relation: 'bought' })] }), /predecessor relation must be/);
  rejects(withCompany({ predecessors: [predecessor({ effective: '2025-13' })] }), /YYYY, YYYY-MM or valid YYYY-MM-DD/);
  rejects(withCompany({ predecessors: [predecessor({ source: { ...source, url: 'ftp://example.org/x' } })] }), /source URL must use http or https/);
  rejects(withCompany({ predecessors: [predecessor({ note: 'x' })] }), /unrecognized key/i);
  rejects(withCompany({ predecessors: [predecessor({ name: ' ' })] }), /predecessors/);
});

test('aliases and predecessor names never collide with a canonical name or each other', () => {
  rejects(withCompany({ aliases: ['Gamma Devices'] }), /alias Gamma Devices collides with canonical Company gamma/);
  rejects(withCompany({ predecessors: [predecessor({ name: 'gamma devices' })] }), /predecessor name gamma devices collides with canonical Company gamma/);
  rejects(withCompany({ aliases: ['ACME'] }), /alias ACME repeats the Company's own name/);
  rejects(withCompany({ aliases: ['Beta', 'beta'] }), /aliases must not repeat/);
  rejects(withCompany({ aliases: ['Beta'], predecessors: [predecessor()] }), /predecessor name Beta repeats another alias or predecessor name/);
  const shared = fixture({});
  shared.companies[0].data = { ...shared.companies[0].data, aliases: ['Delta'] };
  shared.companies[1].data = { ...shared.companies[1].data, aliases: ['Delta'] };
  rejects(validateGoldenCorpus(shared), /alias Delta is already claimed by Company acme/);
});

test('affiliations name a canonical Company and never end before they start', () => {
  rejects(withPerson({ affiliations: [affiliation({ company: 'beta' })] }), /unknown affiliation company beta/);
  rejects(withPerson({ affiliations: [affiliation({ from: '2021-04', to: '2021-03' })] }), /ends \(2021-03\) before it starts \(2021-04\)/);
  rejects(withPerson({ affiliations: [affiliation({ from: '2021', to: '2020-12-31' })] }), /ends \(2020-12-31\) before it starts \(2021\)/);
  // Mixed precision compares at the shared precision: a 2021 end may follow a 2021-10 start.
  assert.deepEqual(withPerson({ affiliations: [affiliation({ from: '2021-10', to: '2021' })] }), []);
  rejects(withPerson({ affiliations: [affiliation({ from: '2021-02-30' })] }), /YYYY, YYYY-MM or valid YYYY-MM-DD/);
  rejects(withPerson({ affiliations: [affiliation({ source: undefined })] }), /source/);
  rejects(withPerson({ affiliations: [affiliation({ team: 'x' })] }), /unrecognized key/i);
});

test('the checked-in corpus passes the lineage rules and reuses verified Event sources', async () => {
  const corpus = await loadGoldenCorpus();
  const records = (entries: { id: string; data: unknown }[]) => entries.map(({ id, data }) => ({ name: `${id}.json`, data }));
  assert.deepEqual(validateGoldenCorpus({ companies: records(corpus.companies), people: records(corpus.people), events: records(corpus.events) }), []);
  const eventSources = corpus.events.flatMap(({ data }) => data.sources.map((entry) => ({ entry, event: data })));
  const sameSource = (left: object, right: object) => JSON.stringify(left) === JSON.stringify(right);
  for (const { data: person } of corpus.people) {
    for (const entry of person.affiliations ?? []) {
      assert.ok(eventSources.some(({ entry: verified, event }) => sameSource(verified, entry.source)
        && event.people.includes(person.id) && event.companies.includes(entry.company)),
      `${person.id} affiliation with ${entry.company} must reuse the source of an Event linking both`);
    }
  }
  const withAffiliations = corpus.people.filter(({ data }) => data.affiliations?.length);
  assert.ok(withAffiliations.length > 0 && withAffiliations.length <= 10, 'affiliations stay representative, not an employee directory');
  assert.equal(corpus.events.filter(({ data }) => 'affiliationChange' in data).length, 0,
    'affiliations are owned by People records rather than duplicated as Event affiliationChange metadata');
});

test('presentation helpers keep stated precision and never infer an end', () => {
  assert.deepEqual(companySearchNames({ aliases: ['Beta'], predecessors: [{ name: 'beta' }, { name: 'Old Acme' }] }), ['Beta', 'Old Acme']);
  assert.equal(formatPartialDate('2026'), '2026');
  assert.equal(formatPartialDate('2026-10'), 'Oct 2026');
  assert.equal(formatPartialDate('2026-10-05'), 'Oct 5, 2026');
  assert.equal(affiliationPeriod({ from: '2018-10' }), 'From Oct 2018');
  assert.equal(affiliationPeriod({ from: '2018-10', to: null }), 'Oct 2018 – current when checked');
  assert.equal(affiliationPeriod({ from: '2018', to: '2020' }), '2018 – 2020');
  assert.equal(affiliationPeriod({}), '');
});

test('historical Company names reach Event, Company and picker search without new associations', async () => {
  const corpus = await loadGoldenCorpus();
  const events = serializeExplorerEvents(corpus.events, corpus.companies, corpus.people, (route) => `/${route}`);
  const site = prepareSiteSearch(buildSiteSearchData({
    events: corpus.events.map(({ data }) => data),
    companies: corpus.companies.map(({ data }) => data),
    people: corpus.people.map(({ data }) => data),
    catalogs: { analog: [], digital: [], lab: [] },
  }, (route) => `/${route}`));
  const lineaged = corpus.companies.filter(({ data }) => companySearchNames(data).length);
  assert.ok(lineaged.some(({ data }) => data.predecessors?.length), 'at least one Company carries a sourced predecessor');

  for (const { data: company } of lineaged) {
    for (const name of companySearchNames(company)) {
      const terms = searchTerms(name);
      // Events: every Event linked to the Company matches its historical name; the associations are unchanged.
      for (const event of events.filter(({ companies }) => companies.some(({ id }) => id === company.id))) {
        assert.ok(searchIndexMatches(createSearchIndex(explorerSearchFields(event).map(({ value }) => value)), terms),
          `${event.id} must match ${name}`);
        const source = corpus.events.find(({ data }) => data.id === event.id)!.data;
        assert.deepEqual(event.companies.map(({ id }) => id), source.companies);
      }
      // Cross-site Search: the canonical Company record is found by the historical name.
      const companies = searchSite(site, name).groups.find(({ id }) => id === 'companies')!.hits;
      const hit = companies.find(({ id }) => id === company.id);
      assert.ok(hit, `${company.id} must be a Company hit for ${name}`);
      assert.ok(hit.matched.some(({ label, value }) => label === 'alias' && value === name), `${name} is reported as an alias match`);
    }
  }
  // People records are not given Company names.
  assert.equal(searchSite(site, 'Qorvo').groups.find(({ id }) => id === 'people')!.hits.length, 0);
});
