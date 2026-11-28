import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { eventSchema } from '../../src/lib/golden-schema.mjs';
import {
  EVENTS_FEED_LIMIT, renderAtomFeed, sortCatalogForFeed, sortEventsForFeed, xmlEscape,
} from '../../src/lib/feeds.ts';
import { companyLastmod, eventLastmod, maxDate, personLastmod } from '../../src/lib/lastmod.ts';
import {
  breadcrumbListJsonLd, serializeJsonLd, softwareSourceCodeJsonLd, websiteJsonLd,
} from '../../src/lib/structured-data.ts';
import { auditFeedsMeta } from '../../tools/lib/feeds-meta-audit.mjs';

const projectRoot = path.resolve(import.meta.dirname, '../..');

// --- Static social image ----------------------------------------------------

test('public/og-default.png is a 1200x630 PNG', async () => {
  const png = await readFile(path.join(projectRoot, 'public/og-default.png'));
  assert.deepEqual([...png.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  assert.equal(png.toString('latin1', 12, 16), 'IHDR');
  assert.equal(png.readUInt32BE(16), 1200);
  assert.equal(png.readUInt32BE(20), 630);
  assert(png.length < 200 * 1024, 'the social image should stay lightweight');
});

// --- Event addedAt ------------------------------------------------------------

const validEvent = {
  id: 'acme-2026-demo',
  when: { start: '2026', precision: 'year' },
  kind: 'technical',
  companies: [],
  people: [],
  headline: 'Acme presents a demonstration',
  fact: 'An Acme presentation describes a demonstration.',
  sources: [{ title: 'Acme', url: 'https://example.org/acme', kind: 'proceedings', checkedAt: '2026-09-21', summary: 'Public presentation.' }],
  addedAt: '2026-09-22',
};

test('Event addedAt is a required valid calendar date', () => {
  assert.equal(eventSchema.safeParse(validEvent).success, true);
  const { addedAt: _omitted, ...missing } = validEvent;
  assert.equal(eventSchema.safeParse(missing).success, false);
  for (const addedAt of ['2026-02-30', '2026-09', '2026', 'yesterday', 20260922]) {
    assert.equal(eventSchema.safeParse({ ...validEvent, addedAt }).success, false, String(addedAt));
  }
});

test('every checked-in Event carries a fixed addedAt', async () => {
  const directory = path.join(projectRoot, 'src/data/events');
  const files = (await readdir(directory)).filter((file) => file.endsWith('.json'));
  assert(files.length > 0);
  for (const file of files) {
    const record = JSON.parse(await readFile(path.join(directory, file), 'utf8'));
    assert.match(record.addedAt, /^\d{4}-\d{2}-\d{2}$/, file);
  }
});

// --- Feed ordering and Atom rendering ------------------------------------------

const feedEvent = (id, addedAt, start) => ({ data: { id, addedAt, when: { start } } });

test('Events feed orders by addedAt, then start (mixed precision), then id', () => {
  const ordered = sortEventsForFeed([
    feedEvent('b', '2026-10-01', '2025'),
    feedEvent('a', '2026-10-01', '2025'),
    feedEvent('c', '2026-10-01', '2025-06'),
    feedEvent('d', '2026-10-01', '2026-01-15'),
    feedEvent('e', '2026-11-01', '2020'),
    feedEvent('f', '2026-09-30', '2030'),
  ]).map((event) => event.data.id);
  assert.deepEqual(ordered, ['e', 'd', 'c', 'a', 'b', 'f']);
  assert.equal(EVENTS_FEED_LIMIT, 50);
});

test('catalog feed orders by addedAt, then domain, then slug and ignores reviewedAt', () => {
  const projects = [
    { domain: 'lab', slug: 'a', addedAt: '2026-10-01', reviewedAt: '2026-12-31' },
    { domain: 'digital', slug: 'z', addedAt: '2026-10-01', reviewedAt: '2026-10-01' },
    { domain: 'digital', slug: 'b', addedAt: '2026-10-01', reviewedAt: '2026-10-01' },
    { domain: 'analog', slug: 'm', addedAt: '2026-09-01', reviewedAt: '2026-12-01' },
    { domain: 'analog', slug: 'n', addedAt: '2026-11-01', reviewedAt: '2026-11-01' },
  ];
  assert.deepEqual(
    sortCatalogForFeed(projects).map((project) => `${project.domain}/${project.slug}`),
    ['analog/n', 'digital/b', 'digital/z', 'lab/a', 'analog/m'],
  );
});

test('Atom rendering escapes markup, orders fields and has a deterministic empty form', () => {
  assert.equal(xmlEscape(`a&b<c>"d"'e'\u0001`), 'a&amp;b&lt;c&gt;&quot;d&quot;&apos;e&apos;');
  const xml = renderAtomFeed({
    id: 'https://example.com/feeds/x.xml',
    title: 'T & T',
    subtitle: 'S',
    selfHref: 'https://example.com/feeds/x.xml',
    alternateHref: 'https://example.com/',
    entries: [
      { id: 'https://example.com/a/', title: '<A>', href: 'https://example.com/a/', published: '2026-01-02', updated: '2026-01-03', summary: 'x & y', category: 'analog' },
    ],
  });
  assert(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<feed xmlns="http://www.w3.org/2005/Atom"'));
  assert(xml.includes('<title>T &amp; T</title>'));
  assert(xml.includes('<updated>2026-01-03T00:00:00Z</updated>'));
  assert(xml.includes('<title>&lt;A&gt;</title>'));
  assert(xml.includes('<category term="analog" />'));
  assert(xml.includes('<summary type="text">x &amp; y</summary>'));
  assert(renderAtomFeed({ id: 'i', title: 't', subtitle: 's', selfHref: 'i', alternateHref: 'i', entries: [] }).includes('<updated>1970-01-01T00:00:00Z</updated>'));
});

// --- Limited JSON-LD ----------------------------------------------------------

test('structured data is limited to WebSite, SoftwareSourceCode and BreadcrumbList', () => {
  assert.equal(websiteJsonLd({ name: 'N', description: 'D', url: 'https://example.com/' })['@type'], 'WebSite');
  const code = softwareSourceCodeJsonLd({ name: 'N', description: 'D', url: 'https://example.com/a/', codeRepository: 'https://github.com/o/r', aliases: ['x'] });
  assert.equal(code['@type'], 'SoftwareSourceCode');
  assert.deepEqual(code.alternateName, ['x']);
  assert.equal('alternateName' in softwareSourceCodeJsonLd({ name: 'N', description: 'D', url: 'u' }), false);
  const crumbs = breadcrumbListJsonLd(
    [{ name: 'Home', href: '/b/' }, { name: 'Events', href: '/b/events/' }, { name: 'Current' }],
    (href) => `https://example.com${href}`,
    'https://example.com/b/events/x/',
  );
  assert.deepEqual(crumbs.itemListElement.map((item) => [item.position, item.item]), [
    [1, 'https://example.com/b/'], [2, 'https://example.com/b/events/'], [3, 'https://example.com/b/events/x/'],
  ]);
  assert.equal(serializeJsonLd({ name: '</script><b>' }).includes('<'), false);
  assert.deepEqual(JSON.parse(serializeJsonLd({ name: '</script>' })), { name: '</script>' });
});

// --- Sitemap lastmod derivation ---------------------------------------------------

test('lastmod helpers use source dates only', () => {
  const event = (...checked) => ({ sources: checked.map((checkedAt) => ({ checkedAt })) });
  assert.equal(maxDate([]), undefined);
  assert.equal(maxDate(['2026-01-01', undefined, '2026-03-01', '2026-02-01']), '2026-03-01');
  assert.equal(eventLastmod(event('2026-01-05', '2026-04-01', '2026-02-01')), '2026-04-01');
  assert.equal(companyLastmod({ lastReviewed: '2026-06-01' }, [event('2026-05-01')]), '2026-06-01');
  assert.equal(companyLastmod({ lastReviewed: '2026-01-01' }, [event('2026-05-01'), event('2026-07-01')]), '2026-07-01');
  assert.equal(companyLastmod({}, [event('2026-05-01')]), '2026-05-01');
  assert.equal(personLastmod([event('2026-05-01'), event('2026-02-01')]), '2026-05-01');
});

// --- Built-site audit on disposable fixtures --------------------------------------------

const PNG_HEADER = (() => {
  const buffer = Buffer.alloc(33);
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]).copy(buffer);
  buffer.writeUInt32BE(13, 8);
  buffer.write('IHDR', 12, 'latin1');
  buffer.writeUInt32BE(1200, 16);
  buffer.writeUInt32BE(630, 20);
  return buffer;
})();

const EVENTS = [
  { id: 'event-one', addedAt: '2026-02-01', headline: 'First & foremost', fact: 'Fact one <b>.', start: '2025' },
  { id: 'event-two', addedAt: '2026-03-01', headline: 'Second', fact: 'Fact two.', start: '2025-06' },
];
const CATALOG = [
  { domain: 'analog', slug: 'tool', addedAt: '2026-01-10', reviewedAt: '2026-12-01', name: 'Tool', description: 'A tool.' },
  { domain: 'lab', slug: 'bench', addedAt: '2026-02-10', reviewedAt: '2026-02-10', name: 'Bench', description: 'A bench.' },
];

async function fixture(t, siteBase) {
  const root = await mkdtemp(path.join(tmpdir(), 'ams-signals-feeds-meta-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const outputRoot = path.join(root, 'dist');
  const origin = 'https://example.com';
  const options = { projectRoot: root, outputRoot, origin, siteBase };
  const absolute = (route) => `${origin}${siteBase}${route}`;
  const write = async (file, body) => {
    await mkdir(path.dirname(path.join(root, file)), { recursive: true });
    await writeFile(path.join(root, file), body);
  };

  for (const event of EVENTS) {
    await write(`src/data/events/${event.id}.json`, JSON.stringify({
      id: event.id, when: { start: event.start }, addedAt: event.addedAt, headline: event.headline, fact: event.fact, companies: [], people: [],
    }));
  }
  for (const project of CATALOG) {
    await write(`src/content/${project.domain}/${project.slug}.md`,
      `---\nname: "${project.name}"\naddedAt: "${project.addedAt}"\nreviewedAt: "${project.reviewedAt}"\n---\n`);
  }

  const alternates = [
    ['AMS Signals — Events', `${siteBase}feeds/events.xml`],
    ['AMS Signals — Catalog', `${siteBase}feeds/catalog.xml`],
  ].map(([title, href]) => `<link rel="alternate" type="application/atom+xml" title="${title}" href="${href}">`).join('');
  const crumbs = (name, ...middle) => breadcrumbListJsonLd(
    [{ name: 'Home', href: siteBase }, ...middle.map(([label, route]) => ({ name: label, href: `${siteBase}${route}` })), { name }],
    (href) => `${origin}${href}`,
    '',
  );
  const page = (route, blocks = [], overrides = {}) => {
    const canonical = absolute(route);
    const withCurrent = blocks.map((block) => JSON.parse(JSON.stringify(block).replace('"item":""', `"item":"${canonical}"`)));
    const image = overrides.image ?? absolute('og-default.png');
    return `<!doctype html><html><head><meta charset="UTF-8"><meta name="description" content="Desc &amp; more">
<meta name="robots" content="index, follow"><link rel="canonical" href="${canonical}">
<meta property="og:site_name" content="AMS Signals"><meta property="og:type" content="website">
<meta property="og:title" content="Title &amp; more"><meta property="og:description" content="Desc &amp; more">
<meta property="og:url" content="${canonical}"><meta property="og:image" content="${image}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="Title &amp; more">
<meta name="twitter:description" content="Desc &amp; more"><meta name="twitter:image" content="${absolute('og-default.png')}">
${overrides.alternates ?? alternates}
${withCurrent.map((block) => `<script type="application/ld+json">${serializeJsonLd(block)}</script>`).join('')}
<title>Title &amp; more</title></head><body></body></html>`;
  };

  const routePages = {
    '': [websiteJsonLd({ name: 'AMS Signals', description: 'Desc', url: absolute('') })],
    'events/': [],
    'analog/': [],
    'lab/': [],
    'events/event-one/': [crumbs('First', ['Events', 'events/'])],
    'events/event-two/': [crumbs('Second', ['Events', 'events/'])],
    'analog/tool/': [
      softwareSourceCodeJsonLd({ name: 'Tool', description: 'A tool.', url: absolute('analog/tool/'), codeRepository: 'https://github.com/o/tool' }),
      crumbs('Tool', ['Analog', 'analog/']),
    ],
    'lab/bench/': [
      softwareSourceCodeJsonLd({ name: 'Bench', description: 'A bench.', url: absolute('lab/bench/'), codeRepository: 'https://github.com/o/bench' }),
      crumbs('Bench', ['Lab', 'lab/']),
    ],
  };
  // The Home-page WebSite block names the canonical URL directly; the breadcrumb placeholder is
  // resolved per page by `page`.
  for (const [route, blocks] of Object.entries(routePages)) await write(`dist/${route}index.html`, page(route, blocks));
  await write('dist/og-default.png', PNG_HEADER);

  const eventEntries = sortEventsForFeed(EVENTS.map((event) => ({ data: event, event })))
    .map(({ event }) => ({
      id: absolute(`events/${event.id}/`), title: event.headline, href: absolute(`events/${event.id}/`),
      published: event.addedAt, updated: event.addedAt, summary: event.fact,
    }));
  const catalogEntries = sortCatalogForFeed(CATALOG).map((project) => ({
    id: absolute(`${project.domain}/${project.slug}/`), title: `${project.name} · ${project.domain}`,
    href: absolute(`${project.domain}/${project.slug}/`), published: project.addedAt, updated: project.addedAt,
    summary: project.description, category: project.domain,
  }));
  const eventsFeed = (entries = eventEntries) => renderAtomFeed({
    id: absolute('feeds/events.xml'), title: 'Events', subtitle: 's', selfHref: absolute('feeds/events.xml'),
    alternateHref: absolute('events/'), entries,
  });
  const catalogFeed = (entries = catalogEntries) => renderAtomFeed({
    id: absolute('feeds/catalog.xml'), title: 'Catalog', subtitle: 's', selfHref: absolute('feeds/catalog.xml'),
    alternateHref: absolute(''), entries,
  });
  await write('dist/feeds/events.xml', eventsFeed());
  await write('dist/feeds/catalog.xml', catalogFeed());
  return { options, write, page, absolute, eventsFeed, catalogFeed, eventEntries, catalogEntries, crumbs, root };
}

for (const siteBase of ['/', '/a+b/']) {
  test(`the metadata audit accepts valid feeds, tags and JSON-LD at ${siteBase}`, async (t) => {
    const f = await fixture(t, siteBase);
    const result = await auditFeedsMeta(f.options);
    assert.deepEqual(result.errors, []);
    assert.deepEqual(result.stats, { pages: 8, feeds: 2, events: 2, catalogProjects: 2 });
  });
}

test('the audit reports a missing or non-PNG social image', async (t) => {
  const f = await fixture(t, '/');
  await f.write('dist/og-default.png', 'not a png');
  assert((await auditFeedsMeta(f.options)).errors.includes('og-default.png is not a PNG'));
  await rm(path.join(f.root, 'dist/og-default.png'));
  assert((await auditFeedsMeta(f.options)).errors.includes('og-default.png was not generated'));
});

test('the audit rejects malformed XML and wrong feed ordering', async (t) => {
  const f = await fixture(t, '/');
  await f.write('dist/feeds/events.xml', f.eventsFeed().replace('</entry>', '</entri>'));
  assert((await auditFeedsMeta(f.options)).errors.some((error) => error.startsWith('/feeds/events.xml is not well-formed XML')));

  await f.write('dist/feeds/events.xml', f.eventsFeed().replace('First &amp;', 'First &'));
  assert((await auditFeedsMeta(f.options)).errors.some((error) => error.includes('unescaped ampersand')));

  await f.write('dist/feeds/events.xml', f.eventsFeed([...f.eventEntries].reverse()));
  assert((await auditFeedsMeta(f.options)).errors.some((error) => error.startsWith('/feeds/events.xml entries differ from the source-derived order')));
});

test('the audit rejects catalog entries dated by reviewedAt or pointing at unbuilt pages', async (t) => {
  const f = await fixture(t, '/');
  const reviewedDated = f.catalogEntries.map((entry) => (entry.id.endsWith('/analog/tool/') ? { ...entry, updated: '2026-12-01' } : entry));
  await f.write('dist/feeds/catalog.xml', f.catalogFeed(reviewedDated));
  assert((await auditFeedsMeta(f.options)).errors.some((error) => error.includes('<updated> must be 2026-01-10T00:00:00Z')));

  await f.write('dist/feeds/catalog.xml', f.catalogFeed());
  await rm(path.join(f.root, 'dist/lab/bench/index.html'));
  assert((await auditFeedsMeta(f.options)).errors.some((error) => error.includes('points at a page that was not built')));
});

test('the audit rejects relative or missing Open Graph, Twitter and alternate tags', async (t) => {
  const f = await fixture(t, '/');
  await f.write('dist/events/index.html', f.page('events/', [], { image: '/og-default.png' }));
  assert((await auditFeedsMeta(f.options)).errors.includes('/events/ og:image must be https://example.com/og-default.png'));

  await f.write('dist/events/index.html', f.page('events/', [], { alternates: '' }));
  const errors = (await auditFeedsMeta(f.options)).errors;
  assert(errors.some((error) => error.includes('must advertise exactly one Atom alternate "AMS Signals — Events"')));
  assert(errors.some((error) => error.includes('must advertise exactly one Atom alternate "AMS Signals — Catalog"')));

  await f.write('dist/events/index.html', f.page('events/').replace('<meta name="twitter:card" content="summary_large_image">', ''));
  assert((await auditFeedsMeta(f.options)).errors.some((error) => error.startsWith('/events/ emits 0 twitter:card tags')));
});

test('the audit allows only the declared JSON-LD per route and never schema.org Event, Person or Organization', async (t) => {
  const f = await fixture(t, '/');
  const eventBlock = { '@context': 'https://schema.org', '@type': 'Event', name: 'x' };
  await f.write('dist/events/event-one/index.html', f.page('events/event-one/', [f.crumbs('First', ['Events', 'events/']), eventBlock]));
  let errors = (await auditFeedsMeta(f.options)).errors;
  assert(errors.some((error) => error.startsWith('/events/event-one/ JSON-LD types are [BreadcrumbList, Event]')));
  assert(errors.includes('/events/event-one/ must not emit schema.org/Event JSON-LD'));

  const nested = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [], author: { '@type': 'Person', name: 'n' } };
  await f.write('dist/events/event-one/index.html', f.page('events/event-one/', [nested]));
  errors = (await auditFeedsMeta(f.options)).errors;
  assert(errors.includes('/events/event-one/ must not emit schema.org/Person JSON-LD'));

  await f.write('dist/events/event-one/index.html', f.page('events/event-one/', [f.crumbs('First', ['Events', 'events/'])]));
  await f.write('dist/events/index.html', f.page('events/', [f.crumbs('Events')]));
  errors = (await auditFeedsMeta(f.options)).errors;
  assert(errors.some((error) => error.startsWith('/events/ JSON-LD types are [BreadcrumbList], expected []')));

  await f.write('dist/events/index.html', f.page('events/'));
  await f.write('dist/index.html', f.page('', []));
  errors = (await auditFeedsMeta(f.options)).errors;
  assert(errors.some((error) => error.startsWith('/ JSON-LD types are [], expected [WebSite]')));
});

test('the audit rejects a SoftwareSourceCode block without a repository and a breadcrumb that does not end at the page', async (t) => {
  const f = await fixture(t, '/');
  await f.write('dist/analog/tool/index.html', f.page('analog/tool/', [
    { '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: 'Tool', description: 'A tool.', url: f.absolute('analog/tool/') },
    f.crumbs('Tool', ['Analog', 'analog/']),
  ]));
  assert((await auditFeedsMeta(f.options)).errors.some((error) => error.includes('must carry an http(s) codeRepository')));

  const wrong = { ...f.crumbs('Tool', ['Analog', 'analog/']) };
  wrong.itemListElement = wrong.itemListElement.map((item, index, all) => (index === all.length - 1 ? { ...item, item: f.absolute('lab/bench/') } : item));
  await f.write('dist/analog/tool/index.html', f.page('analog/tool/', [
    { '@context': 'https://schema.org', '@type': 'SoftwareSourceCode', name: 'Tool', description: 'A tool.', url: f.absolute('analog/tool/'), codeRepository: 'https://github.com/o/tool' },
    wrong,
  ]).replace(/"item":""/g, ''));
  assert((await auditFeedsMeta(f.options)).errors.some((error) => error.includes('BreadcrumbList must end at the canonical URL')));
});
