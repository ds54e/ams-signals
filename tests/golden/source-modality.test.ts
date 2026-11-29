import assert from 'node:assert/strict';
import test from 'node:test';
import { sourceSchema } from '../../src/lib/golden-schema.mjs';
import { serializeExplorerEvents } from '../../src/lib/explorer-events.ts';
import {
  dateBases,
  sourceKindFilters,
  sourceKindLabel,
  sourceKindLabels,
  sourceKinds,
  sourcesMatchKindFilter,
} from '../../src/lib/source-kinds.mjs';
import { hiringModalityPattern, isHiringSignal, isHiringSourceUrl, lintEvent } from '../../tools/fact-lint.mjs';
import { loadGoldenCorpus } from './corpus.ts';

/**
 * Contract for structured Golden source modality: the `sources[].kind` / `dateBasis` vocabulary
 * (src/lib/source-kinds.mjs), its schema enforcement, the structured fact-lint hiring rule with its
 * legacy URL/text fallback, and the Events Source type filter groups. Corpus expectations are
 * derived from the records rather than fixed totals.
 */

const allSources = async () => {
  const corpus = await loadGoldenCorpus();
  return {
    corpus,
    sources: corpus.events.flatMap(({ data }) => data.sources.map((source, index) => ({ event: data, source, index }))),
  };
};

const baseSource = {
  title: 'Acme source',
  url: 'https://example.org/acme',
  checkedAt: '2026-09-21',
  summary: 'Public source.',
};

const hiringEvent = (sources: Record<string, unknown>[], fact: string) => ({
  id: 'acme-2026-ams-verification-hiring',
  kind: 'organizational',
  headline: 'Acme AMS verification mandate',
  fact,
  sources,
});

test('every Golden source carries a schema kind and, when present, a valid date basis', async () => {
  const { corpus, sources } = await allSources();
  const expectedTotal = corpus.events.reduce((total, { data }) => total + data.sources.length, 0);
  assert.equal(sources.length, expectedTotal);
  const counts = new Map<string, number>();
  for (const { event, source, index } of sources) {
    const where = `${event.id} source ${index}`;
    assert.ok(sourceKinds.includes(source.kind), `${where}: kind ${source.kind}`);
    if (source.dateBasis !== undefined) assert.ok(dateBases.includes(source.dateBasis), `${where}: dateBasis ${source.dateBasis}`);
    assert.equal(sourceSchema.safeParse(source).success, true, where);
    counts.set(source.kind, (counts.get(source.kind) ?? 0) + 1);
  }
  assert.equal([...counts.values()].reduce((left, right) => left + right, 0), expectedTotal);
});

test('source kinds agree with unambiguous source hosts', async () => {
  const { sources } = await allSources();
  const hostRules: [RegExp, string][] = [
    [/^patents\.google\.com$/, 'patent'],
    [/^arxiv\.org$/, 'paper'],
    [/^(?:www\.)?dvcon-proceedings\.org$/, 'proceedings'],
    [/\.myworkdayjobs\.com$/, 'job-posting'],
    [/^github\.com$/, 'repository'],
  ];
  for (const { event, source, index } of sources) {
    const host = new URL(source.url).hostname;
    for (const [pattern, kind] of hostRules) {
      if (pattern.test(host)) assert.equal(source.kind, kind, `${event.id} source ${index} (${host})`);
    }
    if (/(^|\.)linkedin\.com$/.test(host) && new URL(source.url).pathname.startsWith('/jobs/')) {
      assert.equal(source.kind, 'job-posting', `${event.id} source ${index}`);
    }
  }
});

test('the source schema requires a known kind and rejects unknown date bases', () => {
  for (const kind of sourceKinds) assert.equal(sourceSchema.safeParse({ ...baseSource, kind }).success, true, kind);
  for (const dateBasis of dateBases) {
    assert.equal(sourceSchema.safeParse({ ...baseSource, kind: 'paper', dateBasis }).success, true, dateBasis);
  }
  assert.equal(sourceSchema.safeParse(baseSource).success, false);
  assert.equal(sourceSchema.safeParse({ ...baseSource, kind: 'blog' }).success, false);
  assert.equal(sourceSchema.safeParse({ ...baseSource, kind: 'paper', dateBasis: 'crawled' }).success, false);
  assert.equal(sourceSchema.safeParse({ ...baseSource, kind: 'paper', modality: 'paper' }).success, false);
});

test('labels and Source type groups cover every kind exactly once', () => {
  assert.deepEqual(Object.keys(sourceKindLabels).sort(), [...sourceKinds].sort());
  const grouped = sourceKindFilters.flatMap(({ kinds }) => kinds);
  assert.deepEqual([...grouped].sort(), [...sourceKinds].sort());
  assert.equal(new Set(sourceKindFilters.map(({ value }) => value)).size, sourceKindFilters.length);
  assert.ok(!sourceKindFilters.some(({ value }) => value === 'all'));
  assert.equal(sourceKindLabel('job-posting'), 'Job posting');
  assert.equal(sourceKindLabel('unknown-kind'), sourceKindLabels.other);
});

test('Source type filtering matches the primary source only and ignores unsupported values', () => {
  const sources = [{ kind: 'proceedings' }, { kind: 'other' }, { kind: 'news' }];
  assert.equal(sourcesMatchKindFilter(sources, 'paper'), true);
  assert.equal(sourcesMatchKindFilter(sources, 'company-press'), false);
  assert.equal(sourcesMatchKindFilter(sources, 'job-posting'), false);
  assert.equal(sourcesMatchKindFilter(sources, 'other'), false);
  assert.equal(sourcesMatchKindFilter([{ kind: 'thesis' }], 'paper'), true);
  assert.equal(sourcesMatchKindFilter([{ kind: 'company-page' }], 'company-press'), true);
  assert.equal(sourcesMatchKindFilter([{ kind: 'press-release' }], 'company-press'), true);
  assert.equal(sourcesMatchKindFilter([{ kind: 'patent' }], 'other'), true);
  assert.equal(sourcesMatchKindFilter([{ kind: 'standard' }], 'other'), true);
  assert.equal(sourcesMatchKindFilter([], 'paper'), false);
  for (const value of ['all', '', 'proceedings', 'patent', 'press', 'unknown']) {
    assert.equal(sourcesMatchKindFilter(sources, value), true, value);
  }
});

test('structured job-posting sources require hiring modality in the fact', () => {
  const posting = { ...baseSource, kind: 'job-posting', url: 'https://example.org/acme/opening-17' };
  const erased = hiringEvent([posting], 'Acme uses SystemVerilog RNM across mixed-signal verification.');
  assert.equal(isHiringSignal(erased), true);
  assert.match(lintEvent(erased).join('\n'), /hiring facts should preserve source modality/);

  for (const fact of [
    'Acme posted a role whose description includes SystemVerilog RNM.',
    'An Acme job posting lists SystemVerilog RNM verification duties.',
    'Acme listed an AMS verification internship covering RNM models.',
  ]) assert.deepEqual(lintEvent(hiringEvent([posting], fact)), [], fact);

  // Word boundaries: "control" and "composition" do not stand in for "role" and "position".
  assert.equal(hiringModalityPattern.test('Acme describes control and composition checks.'), false);
  // Technical Events citing a posting are held to the same modality rule.
  assert.equal(isHiringSignal({ ...erased, kind: 'technical' }), true);
});

test('typed non-posting sources never trigger the legacy hiring heuristics', () => {
  const careersInterview = { ...baseSource, kind: 'company-page', url: 'https://jobs.example.org/interview', title: 'Careers page interview' };
  const event = hiringEvent([careersInterview], 'Acme describes analog timing assertions in an engineer interview.');
  assert.equal(isHiringSignal(event), false);
  assert.deepEqual(lintEvent(event), []);
});

test('sources without kind fall back to the legacy URL and text heuristics', () => {
  assert.equal(isHiringSourceUrl('https://jobs.example.org/acme/senior-engineer'), true);
  assert.equal(isHiringSourceUrl('https://acme.wd1.myworkdayjobs.com/en-US/External/job/R1'), true);
  assert.equal(isHiringSourceUrl('https://example.org/careers/r1'), true);
  assert.equal(isHiringSourceUrl('https://example.org/papers/rnm.pdf'), false);
  assert.equal(isHiringSourceUrl('not a url'), false);

  const legacyPosting = { ...baseSource, url: 'https://jobs.example.org/acme/senior-ams-verification-engineer' };
  const legacy = hiringEvent([legacyPosting], 'Acme uses SystemVerilog RNM across mixed-signal verification.');
  assert.equal(isHiringSignal(legacy), true);
  assert.match(lintEvent(legacy).join('\n'), /hiring facts should preserve source modality/);
  const legacyText = hiringEvent([{ ...baseSource, summary: 'Acme posted a verification role.' }], 'Acme uses RNM.');
  assert.equal(isHiringSignal(legacyText), true);
  assert.equal(isHiringSignal({ ...legacy, kind: 'technical' }), false);
  assert.equal(isHiringSignal(hiringEvent([baseSource], 'Acme presented RNM verification.')), false);
});

test('patent-only date bases require a patent source', () => {
  const event = hiringEvent([{ ...baseSource, kind: 'paper', dateBasis: 'granted' }], 'Acme presented RNM verification.');
  assert.match(lintEvent(event).join('\n'), /dateBasis granted, which only a patent source can establish/);
  assert.deepEqual(lintEvent(hiringEvent([{ ...baseSource, kind: 'patent', dateBasis: 'filed' }], 'Acme filed a patent.')), []);
});

test('the corpus passes fact lint and structured hiring detection covers every legacy detection', async () => {
  const { corpus } = await allSources();
  let hiring = 0;
  for (const { data } of corpus.events) {
    assert.deepEqual(lintEvent(data), [], data.id);
    const hasPosting = data.sources.some((source) => source.kind === 'job-posting');
    assert.equal(isHiringSignal(data), hasPosting, data.id);
    if (hasPosting) {
      hiring += 1;
      assert.match(data.fact, hiringModalityPattern, data.id);
    }
    // Stripping kind exposes the legacy heuristics; anything they flag must be typed as a posting.
    const untyped = { ...data, sources: data.sources.map(({ kind: _kind, dateBasis: _basis, ...rest }) => rest) };
    if (isHiringSignal(untyped)) assert.ok(hasPosting, `${data.id}: legacy hiring heuristics flag sources without a job-posting kind`);
  }
  assert.ok(hiring > 0);
});

test('the Event viewer asset carries each source kind and nothing else new', async () => {
  const { corpus } = await allSources();
  const events = serializeExplorerEvents(corpus.events, corpus.companies, corpus.people, (route) => `/${route}`);
  const source = new Map(corpus.events.map(({ data }) => [data.id, data]));
  for (const event of events) {
    const data = source.get(event.id)!;
    event.sources.forEach((entry, index) => {
      assert.deepEqual(Object.keys(entry).sort(), ['archiveUrl', 'checkedAt', 'kind', 'status', 'summary', 'title', 'url']);
      assert.equal(entry.kind, data.sources[index].kind, `${event.id} source ${index}`);
    });
  }
});
