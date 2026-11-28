// Read-only indexing audit. Compare the source-derived route order and the
// actual built canonical set independently; both must match the sitemap.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { exists, filesUnder, publicPathFor, readRecords } from './built-site.mjs';

const INDEXABLE = 'index, follow';
const NAV_LABELS = ['Home', 'Timeline', 'Events', 'Analog', 'Digital', 'Lab', 'Search', 'GitHub ↗'];

function occurrences(html, pattern) {
  return [...html.matchAll(pattern)].length;
}

function compareIds(left, right) {
  return left < right ? -1 : left > right ? 1 : 0;
}

const ENTITY_COLLECTIONS = [
  ['companies', 'companies'],
  ['people', 'people'],
];
const CATALOG_DOMAINS = ['analog', 'digital', 'lab'];

async function readCatalogSlugs(directory) {
  const files = await filesUnder(directory, '.md').catch(() => []);
  return files
    .map((file) => path.relative(directory, file).split(path.sep).join('/').replace(/\.md$/, ''))
    .sort(compareIds);
}

/**
 * Pages that are deliberately built with `noindex, follow` and kept out of the
 * sitemap, besides empty entity pages (which are derived from the corpus).
 * `/search/` is the client-side cross-site search utility: its result states
 * are not documents, so it is crawlable (follow) but never indexed.
 * `required: false` tolerates a page being absent from the build. Anything
 * not declared here must be indexable, so a stray `noindex` cannot hide a page.
 */
export const DECLARED_NOINDEX_ROUTES = [{ route: 'search/' }];

/**
 * Expected public routes derived from source. `indexable` is the ordered
 * sitemap route list (by route kind); `noindex` maps every page allowed to
 * carry `noindex, follow` to why it is allowed and whether it must be built.
 */
export function buildRouteTable({
  siteBase,
  events,
  companies,
  people,
  catalogs = { analog: [], digital: [], lab: [] },
  noindexRoutes = DECLARED_NOINDEX_ROUTES,
}) {
  const ids = (records) => records.map((record) => record.id).sort(compareIds);
  const slugs = (domain) => [...(catalogs[domain] ?? [])].sort(compareIds);
  const active = {
    companies: new Set(events.flatMap((event) => event.companies)),
    people: new Set(events.flatMap((event) => event.people)),
  };
  const entityIds = { companies: ids(companies), people: ids(people) };
  const at = (route) => `${siteBase}${route}`;

  const indexable = [
    at(''),
    at('timeline/'),
    at('events/'),
    ...ids(events).map((id) => at(`events/${id}/`)),
    ...CATALOG_DOMAINS.flatMap((domain) => [
      at(`${domain}/`),
      ...slugs(domain).map((slug) => at(`${domain}/${slug}/`)),
    ]),
    at('companies/'),
    at('people/'),
    ...ENTITY_COLLECTIONS.flatMap(([kind, segment]) => entityIds[kind]
      .filter((id) => active[kind].has(id)).map((id) => at(`${segment}/${id}/`))),
  ];

  const noindex = new Map();
  for (const [kind, segment] of ENTITY_COLLECTIONS) {
    for (const id of entityIds[kind].filter((entityId) => !active[kind].has(entityId))) {
      noindex.set(at(`${segment}/${id}/`), { reason: 'empty-entity', required: true });
    }
  }
  for (const { route, required = true } of noindexRoutes) {
    noindex.set(at(route), { reason: 'declared', required });
  }
  for (const route of indexable) {
    if (noindex.has(route)) throw new Error(`Route ${route} is declared both indexable and noindex`);
  }
  return { indexable, noindex };
}

/**
 * Audits one built output tree. Pure with respect to the filesystem: it only
 * reads, so contract tests can point it at disposable fixtures.
 */
export async function auditIndexing({ projectRoot, outputRoot, origin, siteBase, noindexRoutes }) {
  const errors = [];
  const expect = (condition, message) => {
    if (!condition) errors.push(message);
  };

  const htmlFiles = await filesUnder(outputRoot, '.html').catch(() => []);
  if (htmlFiles.length === 0) {
    return { errors, stats: null };
  }

  expect(!(await exists(path.join(outputRoot, 'export.json'))), 'retired export.json was generated');

  const [events, companies, people, ...catalogLists] = await Promise.all([
    readRecords(path.join(projectRoot, 'src/data/events')),
    readRecords(path.join(projectRoot, 'src/data/companies')),
    readRecords(path.join(projectRoot, 'src/data/people')),
    ...CATALOG_DOMAINS.map((domain) => readCatalogSlugs(path.join(projectRoot, 'src/content', domain))),
  ]);
  const catalogs = Object.fromEntries(CATALOG_DOMAINS.map((domain, index) => [domain, catalogLists[index]]));
  const routeTable = buildRouteTable({ siteBase, events, companies, people, catalogs, noindexRoutes });
  const expectedIndexable = new Set(routeTable.indexable);
  const emptyEntityPaths = new Set(
    [...routeTable.noindex].filter(([, entry]) => entry.reason === 'empty-entity').map(([route]) => route),
  );

  // --- Built HTML: robots + canonical -------------------------------------
  const builtPaths = new Set();
  const navReports = [];
  const indexableCanonicals = new Set();

  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    const pagePath = publicPathFor(outputRoot, siteBase, file);
    builtPaths.add(pagePath);

    const robotsCount = occurrences(html, /<meta\b[^>]*\bname="robots"/gi);
    expect(robotsCount === 1, `${pagePath} emits ${robotsCount} robots directives, expected exactly 1`);

    const robotsValue = html.match(/<meta\b[^>]*\bname="robots"[^>]*\bcontent="([^"]*)"/i)?.[1];
    const registered = expectedIndexable.has(pagePath) || routeTable.noindex.has(pagePath);
    expect(registered, `${pagePath} is not a registered route`);
    const expectedRobots = routeTable.noindex.has(pagePath) ? 'noindex, follow' : INDEXABLE;
    expect(
      robotsValue === expectedRobots,
      `${pagePath} robots is ${JSON.stringify(robotsValue)}, expected ${JSON.stringify(expectedRobots)}`,
    );

    const canonicalCount = occurrences(html, /<link\b[^>]*\brel="canonical"/gi);
    expect(canonicalCount === 1, `${pagePath} emits ${canonicalCount} canonical links, expected exactly 1`);

    const canonical = html.match(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]*)"/i)?.[1];
    const expectedCanonical = `${origin}${pagePath}`;
    expect(
      canonical === expectedCanonical,
      `${pagePath} canonical is ${JSON.stringify(canonical)}, expected ${JSON.stringify(expectedCanonical)}`,
    );

    if (emptyEntityPaths.has(pagePath)) {
      expect(html.includes('No events are currently indexed'), `${pagePath} is missing its empty entity message`);
    }

    if (robotsValue === INDEXABLE) indexableCanonicals.add(expectedCanonical);

    const nav = html.match(/<nav\b[^>]*\baria-label="Primary"[^>]*>([\s\S]*?)<\/nav>/i)?.[1];
    expect(nav !== undefined, `${pagePath} is missing primary navigation`);
    if (nav !== undefined) {
      const links = [...nav.matchAll(/<a\b[^>]*\bhref="([^"]*)"[^>]*>([^<]*)<\/a>/gi)]
        .map((match) => ({ href: match[1], text: match[2].trim() }));
      navReports.push({ pagePath, links });
    }
  }

  for (const emptyPath of emptyEntityPaths) {
    expect(builtPaths.has(emptyPath), `${emptyPath} is missing its generated empty entity page`);
  }
  for (const [route, { reason, required }] of routeTable.noindex) {
    if (reason === 'declared' && required) expect(builtPaths.has(route), `${route} is missing its declared noindex page`);
  }
  for (const route of routeTable.indexable) {
    expect(builtPaths.has(route), `${route} is missing its generated indexable page`);
  }

  expect(navReports.length > 0, 'no page rendered the primary navigation');

  for (const { pagePath, links } of navReports) {
    const labels = links.map((link) => link.text);
    expect(
      labels.join(' | ') === NAV_LABELS.join(' | '),
      `${pagePath} primary navigation is [${labels.join(', ')}], expected [${NAV_LABELS.join(', ')}]`,
    );
    const expectedHrefs = [...['', 'timeline/', 'events/', 'analog/', 'digital/', 'lab/', 'search/'].map((route) => siteBase + route), 'https://github.com/ds54e/ams-signals'];
    expect(
      links.map((link) => link.href).join(' | ') === expectedHrefs.join(' | '),
      `${pagePath} primary navigation has incorrect destinations`,
    );
  }

  // --- sitemap.xml --------------------------------------------------------
  const expectedLocations = routeTable.indexable.map((entry) => `${origin}${entry}`);

  const sitemapFile = path.join(outputRoot, 'sitemap.xml');
  let sitemapLocations = null;
  if (!(await exists(sitemapFile))) {
    errors.push('sitemap.xml was not generated');
  } else {
    const sitemap = await readFile(sitemapFile, 'utf8');
    expect(sitemap.includes('<urlset'), 'sitemap.xml is missing a <urlset> element');

    sitemapLocations = [...sitemap.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => match[1]);
    expect(
      sitemapLocations.join('\n') === expectedLocations.join('\n'),
      'sitemap.xml contents or ordering differ from the indexable route set',
    );
    expect(new Set(sitemapLocations).size === sitemapLocations.length, 'sitemap.xml contains duplicate entries');
    expect(
      !sitemapLocations.some((location) => location.includes('export.json')),
      'sitemap.xml advertises export.json',
    );

    // Cross-check: the sitemap must be exactly the set of indexable built pages.
    // Catches a new indexable route that the explicit expected set cannot know.
    const advertised = new Set(sitemapLocations);
    const missing = [...indexableCanonicals].filter((url) => !advertised.has(url)).sort(compareIds);
    const unindexable = [...advertised].filter((url) => !indexableCanonicals.has(url)).sort(compareIds);
    expect(missing.length === 0, `sitemap.xml is missing indexable page(s): ${missing.join(', ')}`);
    expect(unindexable.length === 0, `sitemap.xml advertises non-indexable page(s): ${unindexable.join(', ')}`);
  }

  // --- robots.txt ---------------------------------------------------------
  const robotsFile = path.join(outputRoot, 'robots.txt');
  if (!(await exists(robotsFile))) {
    errors.push('robots.txt was not generated');
  } else {
    const robots = await readFile(robotsFile, 'utf8');
    expect(/^User-agent: \*$/m.test(robots), 'robots.txt has no "User-agent: *" group');
    expect(/^Allow: \/$/m.test(robots), 'robots.txt does not allow crawling');
    expect(!/^Disallow:[ \t]*[^ \t\r\n]/m.test(robots), 'robots.txt blocks public crawling');
    expect(
      robots.includes(`Sitemap: ${origin}${siteBase}sitemap.xml`),
      `robots.txt does not reference ${origin}${siteBase}sitemap.xml`,
    );
  }

  const expectedCanonicals = new Set(routeTable.indexable.map((route) => `${origin}${route}`));
  const unexpectedIndexable = [...indexableCanonicals].filter((url) => !expectedCanonicals.has(url)).sort(compareIds);
  expect(
    unexpectedIndexable.length === 0,
    `indexable page(s) outside the expected route table: ${unexpectedIndexable.join(', ')}`,
  );

  return {
    errors,
    stats: {
      pages: htmlFiles.length,
      indexable: indexableCanonicals.size,
      sitemapUrls: sitemapLocations?.length ?? 0,
    },
  };
}
