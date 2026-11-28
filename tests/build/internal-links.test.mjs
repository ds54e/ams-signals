import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { expectedSiteSearch } from '../../tools/lib/search-index-audit.mjs';

const auditScript = fileURLToPath(new URL('../../tools/internal-link-check.mjs', import.meta.url));
const corpusRoute = '_astro/golden-events.0123456789ab.json';

async function fixture(t, siteBase = '/') {
  const projectRoot = await mkdtemp(path.join(tmpdir(), 'ams-signals-internal-links-test-'));
  t.after(() => rm(projectRoot, { recursive: true, force: true }));
  const write = async (file, body) => {
    const absolute = path.join(projectRoot, file);
    await mkdir(path.dirname(absolute), { recursive: true });
    await writeFile(absolute, body);
  };
  const read = (file) => readFile(path.join(projectRoot, file), 'utf8');
  const event = {
    id: 'event-one', companies: ['company-one'], people: ['person-one'],
    when: { start: '2025-01-01', precision: 'day' }, kind: 'technical', headline: 'Event one', fact: 'Event one fact.',
  };
  for (const [collection, id] of [
    ['companies', 'company-one'], ['companies', 'empty-company'],
    ['people', 'person-one'], ['people', 'empty-person'],
  ]) {
    await write(`src/data/${collection}/${id}.json`, JSON.stringify({ id, name: id }));
  }
  await write('src/data/events/event-one.json', JSON.stringify(event));
  const href = (route) => `<a href="${siteBase}${route}">${route}</a>`;
  // The shared corpus asset as the viewer serializes it (only the audited fields).
  const corpusEvent = (source) => ({
    eventUrl: `${siteBase}events/${source.id}/`,
    companies: source.companies.map((id) => ({ id })),
    people: source.people.map((id) => ({ id })),
  });
  const writeCorpus = (events) => write(`dist/${corpusRoute}`, JSON.stringify(events.map(corpusEvent)));
  await writeCorpus([event]);
  const viewer = (context = 'global', id = '') => `<section class="event-explorer" data-event-explorer-root `
    + `data-context="${context}"${id ? ` data-context-id="${id}"` : ''} data-events-src="${siteBase}${corpusRoute}"></section>`;
  await write('dist/timeline/index.html', href('companies/company-one/') + href('people/person-one/') + viewer());
  await write('dist/events/index.html', href('events/event-one/') + viewer());
  await write('dist/events/event-one/index.html', href('companies/company-one/') + href('people/person-one/'));
  for (const collection of ['companies', 'people']) {
    const active = collection === 'companies' ? 'company-one' : 'person-one';
    const empty = collection === 'companies' ? 'empty-company' : 'empty-person';
    await write(`dist/${collection}/${active}/index.html`, viewer(collection === 'companies' ? 'company' : 'person', active));
    await write(`dist/${collection}/${empty}/index.html`, '<h1>No events are currently indexed</h1>');
  }
  // The cross-site search index audited with every build, regenerated from the fixture source.
  const writeSearch = async () => {
    const expected = await expectedSiteSearch(projectRoot);
    const index = Object.fromEntries(Object.entries(expected).map(([group, records]) => [
      group,
      records.map(({ id, ...rest }) => ({ id, url: `${siteBase}${group}/${id}/`, ...rest })),
    ]));
    await write('dist/search-index.json', JSON.stringify(index));
    await write('dist/search/index.html', `<section data-site-search data-search-index-src="${siteBase}search-index.json"></section>`);
  };
  await writeSearch();
  const audit = () => {
    const result = spawnSync(process.execPath, [auditScript], {
      cwd: projectRoot,
      env: { ...process.env, SITE: 'https://example.com', BASE_URL: siteBase },
      encoding: 'utf8',
    });
    assert.ifError(result.error);
    return { status: result.status, output: result.stdout + result.stderr };
  };
  return { write, read, audit, event, href, viewer, writeCorpus, writeSearch };
}

for (const siteBase of ['/', '/ams-signals/', '/a+b/']) {
  test(`internal-link audit accepts the shared corpus asset and empty Company and Person pages at ${siteBase}`, async (t) => {
    const f = await fixture(t, siteBase);
    const result = f.audit();
    assert.equal(result.status, 0, result.output);
    assert.match(result.output, /1 Event inspector link\(s\) in 1 shared corpus asset\(s\)/);
    assert.match(result.output, /Validated search-index\.json: 5 record\(s\)/);
  });

  test(`internal-link audit includes the search-index audit at ${siteBase}`, async (t) => {
    const f = await fixture(t, siteBase);
    await f.write('src/data/companies/new-company.json', JSON.stringify({ id: 'new-company', name: 'New company' }));
    await f.write('dist/companies/new-company/index.html', '<h1>No events are currently indexed</h1>');
    const result = f.audit();
    assert.equal(result.status, 1);
    assert.match(result.output, /search-index\.json companies is missing: new-company/);
  });
}

test('internal-link audit still requires active Person links on Timeline', async (t) => {
  const f = await fixture(t);
  await f.write('dist/timeline/index.html', (await f.read('dist/timeline/index.html')).replace(f.href('people/person-one/'), ''));
  const result = f.audit();
  assert.equal(result.status, 1);
  assert.match(result.output, /Timeline is missing \/people\/person-one\//);
});

test('internal-link audit still requires active Person inspector data', async (t) => {
  const f = await fixture(t);
  await f.write('dist/people/person-one/index.html', '<h1>Person one</h1>');
  const result = f.audit();
  assert.equal(result.status, 1);
  assert.match(result.output, /Person person-one is missing serialized Event inspector data/);
});

test('internal-link audit requires the referenced corpus asset to be built', async (t) => {
  const f = await fixture(t, '/ams-signals/');
  await f.write('dist/timeline/index.html', (await f.read('dist/timeline/index.html'))
    .replace(corpusRoute, '_astro/golden-events.missing.json'));
  const result = f.audit();
  assert.equal(result.status, 1);
  assert.match(result.output, /Timeline serialized Event inspector data points to a missing built asset: \/ams-signals\/_astro\/golden-events\.missing\.json/);
});

test('internal-link audit rejects a corpus asset outside the configured base', async (t) => {
  const f = await fixture(t, '/ams-signals/');
  await f.write('dist/events/index.html', (await f.read('dist/events/index.html'))
    .replace(`/ams-signals/${corpusRoute}`, `/${corpusRoute}`));
  const result = f.audit();
  assert.equal(result.status, 1);
  assert.match(result.output, /Events index references Event inspector data outside the configured base/);
});

test('internal-link audit requires every Event in the corpus asset and every eventUrl to resolve', async (t) => {
  const f = await fixture(t);
  await f.writeCorpus([]);
  const missing = f.audit();
  assert.equal(missing.status, 1);
  assert.match(missing.output, /Timeline inspector data is missing \/events\/event-one\//);
  assert.match(missing.output, /Events index inspector data is missing \/events\/event-one\//);
  assert.match(missing.output, /Company company-one inspector data is missing \/events\/event-one\//);

  await f.writeCorpus([f.event, { id: 'ghost-event', companies: [], people: [] }]);
  const dangling = f.audit();
  assert.equal(dangling.status, 1);
  assert.match(dangling.output, /points to a missing built target: \/events\/ghost-event\//);
});

test('context viewers are audited against their own Company or Person', async (t) => {
  const f = await fixture(t);
  await f.write('dist/companies/company-one/index.html', f.viewer('company', 'empty-company'));
  const result = f.audit();
  assert.equal(result.status, 1);
  assert.match(result.output, /Company company-one inspector data is missing \/events\/event-one\//);
});

test('an empty Person becomes subject to link and inspector checks when evidence is added', async (t) => {
  const f = await fixture(t);
  const linked = { ...f.event, people: [...f.event.people, 'empty-person'] };
  await f.write('src/data/events/event-one.json', JSON.stringify(linked));
  await f.writeSearch();
  await f.writeCorpus([linked]);
  await f.write('dist/events/event-one/index.html', (await f.read('dist/events/event-one/index.html')) + f.href('people/empty-person/'));
  const failed = f.audit();
  assert.equal(failed.status, 1);
  assert.match(failed.output, /Timeline is missing \/people\/empty-person\//);
  assert.match(failed.output, /Person empty-person is missing serialized Event inspector data/);
  await f.write('dist/timeline/index.html', (await f.read('dist/timeline/index.html')) + f.href('people/empty-person/'));
  await f.write('dist/people/empty-person/index.html', f.viewer('person', 'empty-person'));
  const repaired = f.audit();
  assert.equal(repaired.status, 0, repaired.output);
});
