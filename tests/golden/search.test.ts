import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile, readdir } from 'node:fs/promises';
import { parseFrontmatter } from 'astro/markdown';
import {
  createSearchIndex,
  matchesSearch,
  matchingSearchFields,
  normalizeSearchText,
  searchIndexMatches,
  searchSnippet,
  searchTerms,
} from '../../src/lib/search.ts';
import { loadGoldenCorpus } from './corpus.ts';

/**
 * Shared search contract for Timeline/Events (src/scripts/event-explorer.ts) and the
 * Analog/Digital/Lab catalogs (src/scripts/catalog-filter.ts). Browser tests own the wiring;
 * this file owns tokenization, matching, field attribution and snippets.
 */

const ids = <T extends { id: string }>(records: T[]) => records.map(({ id }) => id);
const once = <T>(load: () => Promise<T>) => {
  let pending: Promise<T> | undefined;
  return () => (pending ??= load());
};

/** The searchable values the Event viewer derives per Event (src/lib/explorer-events.ts), in display order. */
const eventSearchRecords = once(async () => {
  const { events, companies, people } = await loadGoldenCorpus();
  const companyName = new Map(companies.map(({ data }) => [data.id, data.name]));
  const companyOtherNames = new Map(companies.map(({ data }) => [data.id, [...(data.aliases ?? []), ...(data.predecessors ?? []).map(({ name }) => name)]]));
  const personName = new Map(people.map(({ data }) => [data.id, data.name]));
  return events.map(({ data }) => ({
    id: data.id,
    fields: [
      { label: 'headline', value: data.headline },
      { label: 'fact', value: data.fact },
      ...data.sources.flatMap((source) => [
        { label: 'source title', value: source.title },
        { label: 'source summary', value: source.summary },
      ]),
      ...data.companies.map((id) => ({ label: 'company', value: companyName.get(id) ?? id })),
      ...data.companies.flatMap((id) => companyOtherNames.get(id) ?? []).map((value) => ({ label: 'company alias', value })),
      ...data.people.map((id) => ({ label: 'person', value: personName.get(id) ?? id })),
    ],
  }));
});

/** Catalog name, authored aliases and description, the authored text the catalog filter reads. */
const catalogSearchRecords = once(async () => {
  const records = [];
  for (const domain of ['analog', 'digital', 'lab']) {
    const directory = new URL(`../../src/content/${domain}/`, import.meta.url);
    for (const file of (await readdir(directory)).filter((name) => name.endsWith('.md')).sort()) {
      const { frontmatter } = parseFrontmatter(await readFile(new URL(file, directory), 'utf8'));
      records.push({
        id: `${domain}/${file.slice(0, -3)}`,
        fields: [frontmatter.name, ...(frontmatter.aliases ?? []), frontmatter.description]
          .map((value) => ({ label: 'catalog', value: String(value ?? '') })),
      });
    }
  }
  return records;
});

const fold = (value: string) => value.normalize('NFKC').toLocaleLowerCase('en').replace(/[\u2010\u2011]/gu, '-');

test('compound technical terms stay single tokens and never expand one-character parts', () => {
  assert.deepEqual(searchTerms('Verilog-A'), ['verilog-a']);
  assert.deepEqual(searchTerms('Verilog-AMS SystemC-AMS UVM-MS IBIS-AMI gm/id'), [
    'verilog-ams', 'systemc-ams', 'uvm-ms', 'ibis-ami', 'gm/id',
  ]);
  assert.deepEqual(searchTerms('  AI,  RF; ai '), ['ai', 'rf']);
  assert.deepEqual(searchTerms('C++ and C#'), ['c++', 'and', 'c#']);
  assert.equal(normalizeSearchText('Hello, Verilog\u2011A/AMS — C++ world!'), 'hello verilog-a/ams c++ world');

  const index = createSearchIndex('Verilog-A models with UVM-MS and gm/id sizing');
  for (const token of ['verilog-a', 'verilog', 'veriloga', 'uvm-ms', 'uvm', 'ms', 'gm/id', 'gm', 'id']) {
    assert.ok(index.tokens.has(token), token);
  }
  assert.equal(index.tokens.has('a'), false, 'the "a" of Verilog-A is not a standalone token');

  const slashed = createSearchIndex('Verilog-A/AMS models');
  assert.ok(slashed.tokens.has('verilog-a'));
  assert.ok(slashed.tokens.has('ams'));
});

test('compound queries match whole compounds, not their articles or longer siblings', () => {
  for (const [text, query, expected] of [
    ['A Verilog model with a testbench', 'Verilog-A', false],
    ['Compact models in Verilog-A', 'Verilog-A', true],
    ['VerilogA compact models', 'Verilog-A', true],
    ['Verilog-A-to-OSDI compilation', 'Verilog-A', true],
    ['RNM/Verilog-A modeling', 'Verilog-A', true],
    ['Verilog-AMS connect modules', 'Verilog-A', false],
    ['Verilog-AMS connect modules', 'Verilog-AMS', true],
    ['SystemVerilog-AMS flows', 'Verilog-AMS', true],
    ['Verilog and AMS teams', 'Verilog-AMS', false],
    ['SystemC-AMS assertions', 'SystemC-AMS', true],
    ['the COSEDA SystemC AMS library', 'SystemC-AMS', true],
    ['UVM-MS bridge', 'UVM-MS', true],
    ['UVM-AMS working group', 'UVM-MS', false],
    ['UVM testbench over 5 ms', 'UVM-MS', false],
    ['PyIBIS-AMI models', 'IBIS-AMI', true],
    ['channel S-parameters', 'S-parameter', true],
    ['Touchstone parameters for Apple\'s s', 'S-parameter', false],
    ['Python/C++ models', 'C++', true],
    ['C/C++ bindings', 'C', false],
  ] as const) {
    assert.equal(matchesSearch(text, query), expected, `${query} in ${JSON.stringify(text)}`);
  }
  assert.equal(matchesSearch('Verilog-A model', 'a'), false, 'a lone "a" query ignores compound parts');
  assert.equal(matchesSearch('a Verilog-A model', 'a'), true);
});

test('NFKC full-width input matches half-width text and the reverse', () => {
  assert.deepEqual(searchTerms('ＫＬａｙｏｕｔ－ＰＥＸ'), ['klayout-pex']);
  assert.equal(matchesSearch('KPEX (KLayout-PEX) parasitic extraction', 'ＫＬａｙｏｕｔ－ＰＥＸ'), true);
  assert.equal(matchesSearch('KLayout-PEX', 'PEX'), true);
  assert.equal(matchesSearch('calibrated VNA measurements', 'ＶＮＡ'), true);
  assert.equal(matchesSearch('ＶＮＡ calibration', 'vna'), true);
  assert.equal(matchesSearch('Spec2Cov predecessor', 'Ｓｐｅｃ２Ｃｏｖ'), true);
});

test('one/two-character terms match whole tokens; longer terms match inside tokens', () => {
  assert.equal(matchesSearch('maintains the flow', 'AI'), false);
  assert.equal(matchesSearch('AI-assisted sizing', 'AI'), true);
  assert.equal(matchesSearch('an AI agent', 'ai'), true);
  assert.equal(matchesSearch('RF front ends', 'RF'), true);
  assert.equal(matchesSearch('interface', 'RF'), false);
  for (const text of ['HSPICE decks', 'ngspice', 'LTspice', 'SPICE netlists', 'PySpice wrappers', 'Ngspice-OpenVAF']) {
    assert.equal(matchesSearch(text, 'spice'), true, text);
  }
  assert.equal(matchesSearch('Spectre only', 'spice'), false);
  assert.equal(matchesSearch('uses gm/id sizing', 'ID'), true);
  assert.equal(matchesSearch('uses gm/id sizing', 'gm/id'), true);
  assert.equal(matchesSearch('analog layout automation', 'layout auto'), true, 'all terms are required');
  assert.equal(matchesSearch('analog layout', 'layout digital'), false);
  assert.equal(matchesSearch('anything', ''), true);
  assert.equal(matchesSearch('anything', ' - / '), true, 'a separator-only query has no terms');
});

test('phrases and field attribution never cross field boundaries', () => {
  const fields = [
    { label: 'headline', value: 'Coseda ships SystemC' },
    { label: 'fact', value: 'AMS verification library' },
  ];
  const index = createSearchIndex(fields.map(({ value }) => value));
  assert.equal(searchIndexMatches(index, searchTerms('SystemC-AMS')), false);
  assert.equal(searchIndexMatches(index, searchTerms('SystemC AMS')), true);
  assert.deepEqual(matchingSearchFields(fields, searchTerms('SystemC AMS')).map(({ label }) => label), ['headline', 'fact']);
  assert.deepEqual(matchingSearchFields(fields, []), []);
});

test('snippets locate the same match the filter used', () => {
  const short = 'Short Verilog-A note';
  assert.equal(searchSnippet(`  ${short}\n`, searchTerms('Verilog-A')), short);

  const filler = 'A long introduction about a methodology and a team. '.repeat(5);
  const long = `${filler}The flow compiles Verilog-A compact models with OpenVAF. ${filler}`;
  const excerpt = searchSnippet(long, searchTerms('Verilog-A'));
  assert.ok(excerpt.includes('Verilog-A compact models'), excerpt);
  assert.ok(excerpt.startsWith('…') && excerpt.endsWith('…'), excerpt);
  assert.ok(excerpt.length <= 156, excerpt);

  const spice = searchSnippet(`${filler}Decks run on HSPICE and ngspice. ${filler}`, searchTerms('spice'));
  assert.ok(spice.includes('HSPICE'), spice);

  const phrase = searchSnippet(`${filler}Coseda SystemC AMS assertions. ${filler}`, searchTerms('SystemC-AMS'));
  assert.ok(phrase.includes('SystemC AMS'), phrase);

  const unmatched = searchSnippet(long, searchTerms('zzzz'));
  assert.equal(unmatched, long.replace(/\s+/g, ' ').trim(), 'an unmatched value is returned whole, never empty');
});

test('every matching Event names a matching field with a non-empty snippet', async () => {
  const records = await eventSearchRecords();
  for (const query of ['Verilog-A', 'Verilog-AMS', 'SystemC-AMS', 'UVM-MS', 'spice', 'AI', 'RNM', 'mixed-signal']) {
    const terms = searchTerms(query);
    for (const record of records) {
      if (!searchIndexMatches(createSearchIndex(record.fields.map(({ value }) => value)), terms)) continue;
      const fields = matchingSearchFields(record.fields, terms);
      assert.ok(fields.length > 0, `${query}: ${record.id} matched without a matching field`);
      assert.notEqual(searchSnippet(fields[0].value, terms), '', `${query}: ${record.id} snippet`);
    }
  }
});

// Ground truth: Verilog-A written with a hyphen or slash (any word may precede it), or as VerilogA.
const VERILOG_A = /verilog[-/]a(?![\p{L}\p{N}])|(?<![\p{L}\p{N}])veriloga(?![\p{L}\p{N}])/u;
const SPICE_TOKEN = /spice/u;

for (const [corpus, load] of [['Golden Events', eventSearchRecords], ['catalogs', catalogSearchRecords]] as const) {
  test(`Verilog-A finds exactly the ${corpus} records that mention it`, async () => {
    const records = await load();
    const terms = searchTerms('Verilog-A');
    const matched = records.filter(({ fields }) => searchIndexMatches(createSearchIndex(fields.map(({ value }) => value)), terms));
    const expected = records.filter(({ fields }) => fields.some(({ value }) => VERILOG_A.test(fold(value))));
    assert.ok(expected.length > 0, `${corpus} must mention Verilog-A`);
    assert.deepEqual(ids(matched), ids(expected), 'no article false positives and no missed mentions');

    // The corpus really exercises the old failure: records naming Verilog and the article "a".
    const articleOnly = records.filter(({ fields }) => {
      const text = fields.map(({ value }) => fold(value)).join(' ');
      return /verilog/u.test(text) && /(?<![\p{L}\p{N}])a(?![\p{L}\p{N}-])/u.test(text) && !VERILOG_A.test(text);
    });
    assert.ok(articleOnly.length > 0, `${corpus} must contain Verilog-plus-article records`);
    assert.equal(articleOnly.some(({ id }) => ids(matched).includes(id)), false);
  });

  test(`spice finds every ${corpus} record with a SPICE-family token`, async () => {
    const records = await load();
    const terms = searchTerms('spice');
    const matched = ids(records.filter(({ fields }) => searchIndexMatches(createSearchIndex(fields.map(({ value }) => value)), terms)));
    const expected = ids(records.filter(({ fields }) => fields.some(({ value }) => SPICE_TOKEN.test(fold(value)))));
    assert.ok(expected.length > 0);
    assert.deepEqual(matched, expected);
  });
}
