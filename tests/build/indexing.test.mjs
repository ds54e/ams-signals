import assert from 'node:assert/strict';
import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { DECLARED_NOINDEX_ROUTES, auditIndexing } from '../../tools/lib/indexing.mjs';

async function fixture(t, siteBase) {
  const projectRoot = await mkdtemp(path.join(tmpdir(), 'ams-signals-indexing-test-'));
  t.after(() => rm(projectRoot, { recursive: true, force: true }));
  const outputRoot = path.join(projectRoot, 'dist');
  const origin = 'https://example.com';
  const options = { projectRoot, outputRoot, origin, siteBase };
  const write = async (file, body) => {
    const absolute = path.join(projectRoot, file);
    await mkdir(path.dirname(absolute), { recursive: true });
    await writeFile(absolute, body);
  };
  for (const [collection, id] of [['events', 'event-one'], ['companies', 'company-one'], ['people', 'person-one']]) {
    const record = collection === 'events'
      ? { id, companies: ['company-one'], people: ['person-one'] }
      : { id };
    await write(`src/data/${collection}/record.json`, JSON.stringify(record));
  }
  const routes = ['', 'timeline/', 'events/', 'events/event-one/', 'analog/', 'digital/', 'lab/', 'companies/', 'people/', 'companies/company-one/', 'people/person-one/'];
  const html = (route, robots = 'index, follow') => `<!doctype html><html><head>
    <meta name="robots" content="${robots}">
    <link rel="canonical" href="${origin}${siteBase}${route}">
    </head><body><nav aria-label="Primary">
    <a href="${siteBase}">Home</a><a href="${siteBase}timeline/">Timeline</a><a href="${siteBase}events/">Events</a>
    <a href="${siteBase}analog/">Analog</a><a href="${siteBase}digital/">Digital</a><a href="${siteBase}lab/">Lab</a>
    <a href="${siteBase}search/">Search</a>
    <a href="https://github.com/ds54e/ams-signals">GitHub ↗</a>
    </nav></body></html>`;
  const emptyHtml = (route) => html(route, 'noindex, follow')
    .replace('</nav>', '</nav><h2>No events are currently indexed</h2>');
  const page = (route, body = html(route)) => write(`dist/${route}index.html`, body);
  for (const route of routes) await page(route);
  // The declared noindex search utility is built but never advertised.
  await page('search/', html('search/', 'noindex, follow'));
  const sitemap = (paths) => `<urlset>${paths.map((route) => `<url><loc>${origin}${siteBase}${route}</loc></url>`).join('')}</urlset>`;
  await write('dist/sitemap.xml', sitemap(routes));
  await write('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}${siteBase}sitemap.xml\n`);
  return { options, page, html, emptyHtml, write, routes, sitemap };
}

for (const siteBase of ['/', '/a+b/']) {
  test(`indexing audit accepts the complete public route set at ${siteBase}`, async (t) => {
    const f = await fixture(t, siteBase);
    const result = await auditIndexing(f.options);
    assert.deepEqual(result.errors, []);
    assert.equal(result.stats.pages, f.routes.length + 1);
    assert.equal(result.stats.indexable, f.routes.length);
    assert.equal(result.stats.sitemapUrls, f.routes.length);
  });
}

test('the retired JSON export is rejected even if absent from the sitemap', async (t) => {
  const f = await fixture(t, '/');
  await f.write('dist/export.json', '{}');
  const result = await auditIndexing(f.options);
  assert.deepEqual(result.errors, ['retired export.json was generated']);
});

test('an unsupported built page cannot be hidden with noindex', async (t) => {
  const f = await fixture(t, '/');
  await f.page('articles/', f.html('articles/', 'noindex, follow'));
  const result = await auditIndexing(f.options);
  assert(result.errors.some((error) => error.startsWith('/articles/ robots')));
});

test('an unsupported page is rejected even when added to the sitemap', async (t) => {
  const f = await fixture(t, '/');
  await f.page('extra/');
  await f.write('dist/sitemap.xml', f.sitemap([...f.routes, 'extra/']));
  const result = await auditIndexing(f.options);
  assert(result.errors.includes('sitemap.xml contents or ordering differ from the indexable route set'));
});

test('the built-page cross-check detects a page missing from the sitemap', async (t) => {
  const f = await fixture(t, '/');
  await f.page('extra/');
  const result = await auditIndexing(f.options);
  assert(result.errors.some((error) => error.startsWith('sitemap.xml is missing indexable page(s):') && error.includes('/extra/')));
});

test('canonical and primary navigation destinations respect the configured base', async (t) => {
  const f = await fixture(t, '/a+b/');
  const body = f.html('events/').replace('href="https://example.com/a+b/events/"', 'href="https://example.com/events/"')
    .replace('href="/a+b/digital/"', 'href="/digital/"');
  await f.page('events/', body);
  const result = await auditIndexing(f.options);
  assert(result.errors.some((error) => error.startsWith('/a+b/events/ canonical')));
  assert(result.errors.includes('/a+b/events/ primary navigation has incorrect destinations'));
});

test('sitemap ordering, duplicates and crawl configuration are blocking contracts', async (t) => {
  const f = await fixture(t, '/');
  await f.write('dist/sitemap.xml', f.sitemap([...f.routes].reverse().concat(f.routes[0])));
  await f.write('dist/robots.txt', 'User-agent: *\nDisallow: /\n');
  const result = await auditIndexing(f.options);
  assert(result.errors.includes('sitemap.xml contents or ordering differ from the indexable route set'));
  assert(result.errors.includes('sitemap.xml contains duplicate entries'));
  assert(result.errors.includes('robots.txt does not allow crawling'));
  assert(result.errors.some((error) => error.startsWith('robots.txt does not reference')));
});

test('robots cannot block routes while advertising permissive crawling', async (t) => {
  const f = await fixture(t, '/');
  await f.write('dist/robots.txt', 'User-agent: *\nAllow: /\nDisallow: /events/\nSitemap: https://example.com/sitemap.xml\n');
  const result = await auditIndexing(f.options);
  assert(result.errors.includes('robots.txt blocks public crawling'));
});

for (const siteBase of ['/', '/a+b/']) {
  test(`empty entities stay crawlable but are excluded from search at ${siteBase}`, async (t) => {
    const f = await fixture(t, siteBase);
    const emptyRoutes = ['companies/empty-company/', 'people/empty-person/'];
    for (const [collection, id] of [['companies', 'empty-company'], ['people', 'empty-person']]) {
      await f.write(`src/data/${collection}/empty.json`, JSON.stringify({ id }));
    }
    for (const route of emptyRoutes) await f.page(route, f.emptyHtml(route));
    assert.deepEqual((await auditIndexing(f.options)).errors, []);

    await rm(path.join(f.options.outputRoot, emptyRoutes[0], 'index.html'));
    assert((await auditIndexing(f.options)).errors.includes(`${siteBase}${emptyRoutes[0]} is missing its generated empty entity page`));
    await f.page(emptyRoutes[0], f.html(emptyRoutes[0], 'noindex, follow'));
    assert((await auditIndexing(f.options)).errors.includes(`${siteBase}${emptyRoutes[0]} is missing its empty entity message`));
    await f.page(emptyRoutes[0], f.emptyHtml(emptyRoutes[0]));

    await f.write('dist/sitemap.xml', f.sitemap([...f.routes, ...emptyRoutes]));
    assert((await auditIndexing(f.options)).errors.some((error) => error.startsWith('sitemap.xml advertises non-indexable page(s):')));
    await f.write('dist/sitemap.xml', f.sitemap(f.routes));

    await f.page(emptyRoutes[0]);
    assert((await auditIndexing(f.options)).errors.some((error) => error.startsWith(`${siteBase}${emptyRoutes[0]} robots`)));
    await f.page(emptyRoutes[0], f.emptyHtml(emptyRoutes[0]));

    // Adding real evidence makes both entity pages indexable again.
    await f.write('src/data/events/record.json', JSON.stringify({
      id: 'event-one', companies: ['company-one', 'empty-company'], people: ['person-one', 'empty-person'],
    }));
    assert((await auditIndexing(f.options)).errors.some((error) => error.startsWith(`${siteBase}${emptyRoutes[0]} robots`)));
    for (const route of emptyRoutes) await f.page(route);
    const routes = [...f.routes.slice(0, 10), emptyRoutes[0], emptyRoutes[1], f.routes.at(-1)];
    await f.write('dist/sitemap.xml', f.sitemap(routes));
    assert.deepEqual((await auditIndexing(f.options)).errors, []);
  });
}

test('an unregistered page is rejected as outside the expected route table even when indexable', async (t) => {
  const f = await fixture(t, '/');
  await f.page('extra/');
  await f.write('dist/sitemap.xml', f.sitemap([...f.routes, 'extra/']));
  const result = await auditIndexing(f.options);
  assert(result.errors.includes('/extra/ is not a registered route'));
  assert(result.errors.includes('indexable page(s) outside the expected route table: https://example.com/extra/'));
});

test('a registered indexable route that was not built is rejected', async (t) => {
  const f = await fixture(t, '/');
  await rm(path.join(f.options.outputRoot, 'lab', 'index.html'));
  const result = await auditIndexing(f.options);
  assert(result.errors.includes('/lab/ is missing its generated indexable page'));
});

test('a registered route omitted from the sitemap is rejected', async (t) => {
  const f = await fixture(t, '/');
  await f.write('dist/sitemap.xml', f.sitemap(f.routes.filter((route) => route !== 'digital/')));
  const result = await auditIndexing(f.options);
  assert(result.errors.includes('sitemap.xml contents or ordering differ from the indexable route set'));
  assert(result.errors.some((error) => error.startsWith('sitemap.xml is missing indexable page(s):') && error.includes('/digital/')));
});

for (const siteBase of ['/', '/a+b/']) {
  test(`a declared noindex route is accepted only as noindex and stays out of the sitemap at ${siteBase}`, async (t) => {
    const f = await fixture(t, siteBase);
    const options = { ...f.options, noindexRoutes: [...DECLARED_NOINDEX_ROUTES, { route: 'utility/' }] };

    // Declared but not built.
    assert((await auditIndexing(options)).errors.includes(`${siteBase}utility/ is missing its declared noindex page`));
    assert.deepEqual((await auditIndexing({ ...options, noindexRoutes: [...DECLARED_NOINDEX_ROUTES, { route: 'utility/', required: false }] })).errors, []);

    // Declared, built as noindex and absent from the sitemap.
    await f.page('utility/', f.html('utility/', 'noindex, follow'));
    const accepted = await auditIndexing(options);
    assert.deepEqual(accepted.errors, []);
    assert.equal(accepted.stats.pages, f.routes.length + 2);
    assert.equal(accepted.stats.indexable, f.routes.length);

    // The same page without the declaration remains an error.
    const undeclared = await auditIndexing(f.options);
    assert(undeclared.errors.some((error) => error.startsWith(`${siteBase}utility/ robots`)));
    assert(undeclared.errors.includes(`${siteBase}utility/ is not a registered route`));

    // Declared noindex pages must not be indexable or advertised.
    await f.page('utility/');
    assert((await auditIndexing(options)).errors.some((error) => error.startsWith(`${siteBase}utility/ robots is "index, follow", expected "noindex, follow"`)));
    await f.page('utility/', f.html('utility/', 'noindex, follow'));
    await f.write('dist/sitemap.xml', f.sitemap([...f.routes, 'utility/']));
    const advertised = await auditIndexing(options);
    assert(advertised.errors.includes('sitemap.xml contents or ordering differ from the indexable route set'));
    assert(advertised.errors.some((error) => error.startsWith('sitemap.xml advertises non-indexable page(s):')));
  });

  test(`the search page is a required declared noindex route at ${siteBase}`, async (t) => {
    const f = await fixture(t, siteBase);
    assert.deepEqual(DECLARED_NOINDEX_ROUTES, [{ route: 'search/' }]);
    await rm(path.join(f.options.outputRoot, 'search', 'index.html'));
    assert((await auditIndexing(f.options)).errors.includes(`${siteBase}search/ is missing its declared noindex page`));
    await f.page('search/');
    assert((await auditIndexing(f.options)).errors.some((error) => error.startsWith(`${siteBase}search/ robots is "index, follow", expected "noindex, follow"`)));
    await f.page('search/', f.html('search/', 'noindex, follow'));
    await f.write('dist/sitemap.xml', f.sitemap([...f.routes, 'search/']));
    assert((await auditIndexing(f.options)).errors.some((error) => error.startsWith('sitemap.xml advertises non-indexable page(s):')));
  });

  test(`primary navigation must include Search before GitHub at ${siteBase}`, async (t) => {
    const f = await fixture(t, siteBase);
    await f.page('events/', f.html('events/').replace(`<a href="${siteBase}search/">Search</a>`, ''));
    const { errors } = await auditIndexing(f.options);
    assert(errors.some((error) => error.startsWith(`${siteBase}events/ primary navigation is [`) && error.includes('expected [Home, Timeline, Events, Analog, Digital, Lab, Search, GitHub ↗]')));
    assert(errors.includes(`${siteBase}events/ primary navigation has incorrect destinations`));
  });
}

test('a route cannot be both indexable and declared noindex', async (t) => {
  const f = await fixture(t, '/');
  await assert.rejects(auditIndexing({ ...f.options, noindexRoutes: [{ route: 'lab/' }] }), /declared both indexable and noindex/);
});

for (const siteBase of ['/', '/a+b/']) {
  test(`catalog detail pages are registered indexable routes in deterministic sitemap order at ${siteBase}`, async (t) => {
    const f = await fixture(t, siteBase);
    for (const [domain, slugs] of [['analog', ['b-tool', 'a-tool']], ['digital', ['d-sim']], ['lab', ['l-bench']]]) {
      for (const slug of slugs) {
        await f.write(`src/content/${domain}/${slug}.md`, `---\nname: "${slug}"\n---\n`);
        await f.page(`${domain}/${slug}/`);
      }
    }
    const routes = [
      '', 'timeline/', 'events/', 'events/event-one/',
      'analog/', 'analog/a-tool/', 'analog/b-tool/',
      'digital/', 'digital/d-sim/',
      'lab/', 'lab/l-bench/',
      'companies/', 'people/',
      'companies/company-one/', 'people/person-one/',
    ];
    await f.write('dist/sitemap.xml', f.sitemap(routes));
    const accepted = await auditIndexing(f.options);
    assert.deepEqual(accepted.errors, []);
    assert.equal(accepted.stats.pages, routes.length + 1);
    assert.equal(accepted.stats.sitemapUrls, routes.length);

    await rm(path.join(f.options.outputRoot, 'analog/b-tool/index.html'));
    const missing = await auditIndexing(f.options);
    assert(missing.errors.includes(`${siteBase}analog/b-tool/ is missing its generated indexable page`));
  });
}

// --- sitemap <lastmod> audit -------------------------------------------------------------------
// Expected dates are derived from the source records alone: Event = latest source checkedAt,
// catalog detail = reviewedAt, Company = lastReviewed and linked Events, Person = linked Events,
// listings = latest child, Home and Timeline = none.

const LASTMOD_ROUTES = [
  '', 'timeline/', 'events/', 'events/event-one/', 'analog/', 'analog/a-tool/', 'digital/', 'lab/',
  'companies/', 'people/', 'companies/company-one/', 'people/person-one/',
];
const LASTMODS = {
  'events/': '2026-03-04',
  'events/event-one/': '2026-03-04',
  'analog/': '2026-04-10',
  'analog/a-tool/': '2026-04-10',
  'companies/': '2026-05-01',
  'companies/company-one/': '2026-05-01',
  'people/': '2026-03-04',
  'people/person-one/': '2026-03-04',
};

async function datedFixture(t, siteBase, lastmods = LASTMODS) {
  const f = await fixture(t, siteBase);
  await f.write('src/data/events/record.json', JSON.stringify({
    id: 'event-one',
    companies: ['company-one'],
    people: ['person-one'],
    sources: [{ checkedAt: '2026-03-01' }, { checkedAt: '2026-03-04' }, { checkedAt: '2026-02-01' }],
  }));
  await f.write('src/data/companies/record.json', JSON.stringify({ id: 'company-one', lastReviewed: '2026-05-01' }));
  await f.write('src/content/analog/a-tool.md', '---\nname: "a-tool"\naddedAt: "2026-01-01"\nreviewedAt: "2026-04-10"\n---\n');
  await f.page('analog/a-tool/');
  const write = (overrides = {}) => f.write('dist/sitemap.xml', `<urlset>${LASTMOD_ROUTES.map((route) => {
    const lastmod = route in overrides ? overrides[route] : lastmods[route];
    return `<url><loc>https://example.com${siteBase}${route}</loc>${lastmod === undefined ? '' : `<lastmod>${lastmod}</lastmod>`}</url>`;
  }).join('')}</urlset>`);
  await write();
  return { ...f, writeSitemap: write };
}

for (const siteBase of ['/', '/a+b/']) {
  test(`the sitemap audit accepts source-derived lastmod values at ${siteBase}`, async (t) => {
    const f = await datedFixture(t, siteBase);
    const result = await auditIndexing(f.options);
    assert.deepEqual(result.errors, []);
    assert.equal(result.stats.sitemapUrls, LASTMOD_ROUTES.length);
  });
}

test('a lastmod that differs from the source-derived date is rejected', async (t) => {
  const f = await datedFixture(t, '/');
  await f.writeSitemap({ 'events/event-one/': '2026-03-01' });
  assert.deepEqual((await auditIndexing(f.options)).errors, [
    'sitemap.xml <lastmod> for /events/event-one/ is "2026-03-01", expected "2026-03-04"',
  ]);

  await f.writeSitemap({ 'analog/a-tool/': '2026-01-01' });
  assert((await auditIndexing(f.options)).errors.includes('sitemap.xml <lastmod> for /analog/a-tool/ is "2026-01-01", expected "2026-04-10"'));
});

test('a missing, malformed or unexpected lastmod is rejected', async (t) => {
  const f = await datedFixture(t, '/');
  await f.writeSitemap({ 'people/person-one/': undefined });
  assert((await auditIndexing(f.options)).errors.includes('sitemap.xml <lastmod> for /people/person-one/ is absent, expected "2026-03-04"'));

  await f.writeSitemap({ 'people/person-one/': '2026-3-4' });
  assert((await auditIndexing(f.options)).errors.includes('sitemap.xml <lastmod> for /people/person-one/ is "2026-3-4", expected "2026-03-04"'));

  await f.writeSitemap({ '': '2026-05-01', 'timeline/': '2026-05-01' });
  const errors = (await auditIndexing(f.options)).errors;
  assert(errors.includes('sitemap.xml <lastmod> for / is "2026-05-01", expected absent'));
  assert(errors.includes('sitemap.xml <lastmod> for /timeline/ is "2026-05-01", expected absent'));
});

test('listing lastmod must be the latest child and Company lastmod includes lastReviewed', async (t) => {
  const f = await datedFixture(t, '/');
  await f.writeSitemap({ 'events/': '2026-02-01', 'companies/company-one/': '2026-03-04', 'companies/': '2026-03-04' });
  const errors = (await auditIndexing(f.options)).errors;
  assert(errors.includes('sitemap.xml <lastmod> for /events/ is "2026-02-01", expected "2026-03-04"'));
  assert(errors.includes('sitemap.xml <lastmod> for /companies/company-one/ is "2026-03-04", expected "2026-05-01"'));
  assert(errors.includes('sitemap.xml <lastmod> for /companies/ is "2026-03-04", expected "2026-05-01"'));
});
