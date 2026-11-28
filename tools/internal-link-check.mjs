import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { exists, filesUnder, publicPathFor, readRecords } from './lib/built-site.mjs';
import { auditCatalogDetails } from './lib/catalog-detail-audit.mjs';
import { auditSiteSearch } from './lib/search-index-audit.mjs';
import { readCatalogProjects } from './lib/catalog-input.mjs';
import { eventsForExplorerContext } from '../src/lib/explorer-events.ts';
import { resolveSiteDeployment } from '../src/lib/site-deployment.mjs';

const projectRoot = process.cwd();
const outputRoot = path.join(projectRoot, 'dist');
// Resolve the build origin and base path from the same configuration as Astro.
const deployment = resolveSiteDeployment(process.env);
const siteBase = deployment.baseUrl;
const origin = deployment.origin;
const errors = [];

function decodeHref(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&#38;', '&')
    .replaceAll('&#x26;', '&');
}

function attributeValues(html, pattern) {
  return [...html.matchAll(pattern)].map((match) => decodeHref(match[1] ?? match[2] ?? ''));
}

function anchorHrefs(html) {
  return attributeValues(html, /<a\b[^>]*?\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>/gi);
}

// Same-site asset references (stylesheets, scripts, images) are audited for
// existence and base compliance alongside anchors.
function assetRefs(html) {
  return [
    ...attributeValues(html, /<link\b[^>]*?\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>/gi),
    ...attributeValues(html, /<script\b[^>]*?\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>/gi),
    ...attributeValues(html, /<img\b[^>]*?\bsrc\s*=\s*(?:"([^"]*)"|'([^']*)')[^>]*>/gi),
  ];
}

function outputTarget(pathname) {
  const relative = decodeURIComponent(pathname.slice(siteBase.length));
  if (!relative) return path.join(outputRoot, 'index.html');
  if (pathname.endsWith('/')) return path.join(outputRoot, relative, 'index.html');
  return path.join(outputRoot, relative);
}

function requireHref(html, href, label) {
  if (!anchorHrefs(html).includes(href)) errors.push(`${label} is missing ${href}`);
}

function rootAttribute(tag, name) {
  const match = tag.match(new RegExp(`\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i'));
  return match ? decodeHref(match[1] ?? match[2] ?? '') : null;
}

// Every viewer references one content-hashed corpus asset. Each distinct asset is read and its
// eventUrl links are audited once; the result is shared by every page that references it.
const corpusAssets = new Map();
let inspectorUrlCount = 0;

async function loadCorpusAsset(file, src, pagePath) {
  let events;
  try {
    events = JSON.parse(await readFile(file, 'utf8'));
  } catch (error) {
    return { error: error.code === 'ENOENT' ? `points to a missing built asset: ${src}` : `has invalid JSON at ${src}: ${error.message}` };
  }
  if (!Array.isArray(events)) return { error: `is not an Event array at ${src}` };
  for (const event of events) {
    const resolved = typeof event?.eventUrl === 'string' ? resolveReference(event.eventUrl, pagePath) : null;
    if (!resolved || !resolved.pathname.startsWith(siteBase)) {
      errors.push(`Event inspector data ${src} has an eventUrl outside the configured base: ${event?.eventUrl}`);
      continue;
    }
    inspectorUrlCount += 1;
    if (!(await exists(outputTarget(resolved.pathname)))) {
      errors.push(`Event inspector data ${src} points to a missing built target: ${event.eventUrl}`);
    }
  }
  return { events };
}

// The eventUrl values a page's Event viewer can open: the shared corpus named by
// data-events-src, narrowed to the viewer context with the viewer's own rule.
async function inspectorEventUrls(html, pagePath, label) {
  const root = html.match(/<[a-z]+\b(?=[^>]*\sdata-event-explorer-root\b)[^>]*>/i)?.[0];
  const src = root ? rootAttribute(root, 'data-events-src') : null;
  if (!src) {
    errors.push(`${label} is missing serialized Event inspector data`);
    return new Set();
  }
  const resolved = resolveReference(src, pagePath);
  if (!resolved || !resolved.pathname.startsWith(siteBase)) {
    errors.push(`${label} references Event inspector data outside the configured base: ${src}`);
    return new Set();
  }
  const file = outputTarget(resolved.pathname);
  if (!corpusAssets.has(file)) corpusAssets.set(file, loadCorpusAsset(file, src, pagePath));
  const asset = await corpusAssets.get(file);
  if (asset.error) {
    errors.push(`${label} serialized Event inspector data ${asset.error}`);
    return new Set();
  }
  const context = rootAttribute(root, 'data-context') ?? 'global';
  const events = eventsForExplorerContext(asset.events, context, rootAttribute(root, 'data-context-id') ?? '');
  return new Set(events.map((event) => event.eventUrl));
}

function requireInspectorEvent(urls, href, label) {
  if (!urls.has(href)) errors.push(`${label} is missing ${href}`);
}

const htmlFiles = await filesUnder(outputRoot, '.html').catch(() => []);
if (htmlFiles.length === 0) {
  console.error('No built HTML found in dist/. Run npm run build before check:internal-links.');
  process.exit(1);
}

// Resolve a reference against the audited origin. Only references that land on
// the configured public origin are audited; every real external source URL
// stays out of scope. Query and hash are ignored for target lookup.
function resolveReference(ref, pagePath) {
  if (!ref || ref.startsWith('#') || /^(?:mailto:|tel:|javascript:|data:)/i.test(ref)) return null;
  const resolved = new URL(ref, `${origin}${pagePath}`);
  if (resolved.origin !== origin) return null;
  return resolved;
}

let internalLinkCount = 0;
let internalAssetCount = 0;
for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const pagePath = publicPathFor(outputRoot, siteBase, file);
  for (const href of anchorHrefs(html)) {
    const resolved = resolveReference(href, pagePath);
    if (!resolved) continue;
    internalLinkCount += 1;

    if (!resolved.pathname.startsWith(siteBase)) {
      errors.push(`${pagePath} escapes the configured base: ${href}`);
      continue;
    }

    const extension = path.posix.extname(resolved.pathname);
    if (resolved.pathname !== siteBase && !resolved.pathname.endsWith('/') && !extension) {
      errors.push(`${pagePath} uses a non-canonical route without a trailing slash: ${href}`);
    }

    if (!(await exists(outputTarget(resolved.pathname)))) {
      errors.push(`${pagePath} points to a missing built target: ${href}`);
    }
  }
  for (const ref of assetRefs(html)) {
    const resolved = resolveReference(ref, pagePath);
    if (!resolved) continue;
    internalAssetCount += 1;

    if (!resolved.pathname.startsWith(siteBase)) {
      errors.push(`${pagePath} references an asset outside the configured base: ${ref}`);
      continue;
    }

    if (!(await exists(outputTarget(resolved.pathname)))) {
      errors.push(`${pagePath} references a missing built asset: ${ref}`);
    }
  }
}

const eventDir = path.join(projectRoot, 'src/data/events');
const companyDir = path.join(projectRoot, 'src/data/companies');
const peopleDir = path.join(projectRoot, 'src/data/people');
const [events, companies, people] = await Promise.all([
  readRecords(eventDir), readRecords(companyDir), readRecords(peopleDir),
]);
const timelineHtml = await readFile(path.join(outputRoot, 'timeline', 'index.html'), 'utf8');
const eventsIndexHtml = await readFile(path.join(outputRoot, 'events', 'index.html'), 'utf8');
const timelineInspectorUrls = await inspectorEventUrls(timelineHtml, `${siteBase}timeline/`, 'Timeline');
const activeCompanyIds = new Set(events.flatMap((event) => event.companies));
const activePersonIds = new Set(events.flatMap((event) => event.people));

const eventsIndexInspectorUrls = await inspectorEventUrls(eventsIndexHtml, `${siteBase}events/`, 'Events index');

for (const event of events) {
  const eventPath = `${siteBase}events/${event.id}/`;
  requireHref(eventsIndexHtml, eventPath, 'Events index');
  requireInspectorEvent(timelineInspectorUrls, eventPath, 'Timeline inspector data');
  requireInspectorEvent(eventsIndexInspectorUrls, eventPath, 'Events index inspector data');
}
for (const company of companies) {
  if (activeCompanyIds.has(company.id)) {
    requireHref(timelineHtml, `${siteBase}companies/${company.id}/`, 'Timeline');
  }
}
for (const person of people) {
  if (activePersonIds.has(person.id)) {
    requireHref(timelineHtml, `${siteBase}people/${person.id}/`, 'Timeline');
  }
}

for (const event of events) {
  const eventHtml = await readFile(path.join(outputRoot, 'events', event.id, 'index.html'), 'utf8');
  for (const companyId of event.companies) {
    requireHref(eventHtml, `${siteBase}companies/${companyId}/`, `Event ${event.id}`);
  }
  for (const personId of event.people) {
    requireHref(eventHtml, `${siteBase}people/${personId}/`, `Event ${event.id}`);
  }
}

for (const company of companies) {
  const companyHtml = await readFile(path.join(outputRoot, 'companies', company.id, 'index.html'), 'utf8');
  const companyEvents = events.filter((entry) => entry.companies.includes(company.id));
  const companyInspectorUrls = companyEvents.length > 0
    ? await inspectorEventUrls(companyHtml, `${siteBase}companies/${company.id}/`, `Company ${company.id}`)
    : new Set();
  for (const event of companyEvents) {
    requireInspectorEvent(companyInspectorUrls, `${siteBase}events/${event.id}/`, `Company ${company.id} inspector data`);
  }
}

for (const person of people) {
  const personHtml = await readFile(path.join(outputRoot, 'people', person.id, 'index.html'), 'utf8');
  const personEvents = events.filter((entry) => entry.people.includes(person.id));
  const personInspectorUrls = personEvents.length > 0
    ? await inspectorEventUrls(personHtml, `${siteBase}people/${person.id}/`, `Person ${person.id}`)
    : new Set();
  for (const event of personEvents) {
    requireInspectorEvent(personInspectorUrls, `${siteBase}events/${event.id}/`, `Person ${person.id} inspector data`);
  }
}

for (const domain of ['analog', 'digital', 'lab']) {
  const contentDir = path.join(projectRoot, 'src/content', domain);
  if (!(await exists(contentDir))) continue;
  const projects = await readCatalogProjects(pathToFileURL(`${contentDir}${path.sep}`), {
    recursive: domain === 'analog',
  });
  const indexFile = path.join(outputRoot, domain, 'index.html');
  if (!(await exists(indexFile))) {
    errors.push(`${domain} catalog index is missing built HTML`);
    continue;
  }
  const indexHtml = await readFile(indexFile, 'utf8');
  for (const project of projects) {
    requireHref(indexHtml, `${siteBase}${domain}/${project.id}/`, `${domain} catalog index`);
  }
}

const catalogAudit = await auditCatalogDetails({ projectRoot, outputRoot, origin, siteBase });
errors.push(...catalogAudit.errors);
const searchAudit = await auditSiteSearch({ projectRoot, outputRoot, siteBase });
errors.push(...searchAudit.errors);

if (errors.length > 0) {
  console.error(`Internal-link audit failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(
  `Validated ${internalLinkCount} internal anchor(s), ${internalAssetCount} same-site asset reference(s), `
  + `${inspectorUrlCount} Event inspector link(s) in ${corpusAssets.size} shared corpus asset(s), `
  + `and ${catalogAudit.stats.pages} catalog detail page(s) (${catalogAudit.stats.sourceAnchors} #source-* anchor(s), ${catalogAudit.stats.sources} source(s)) `
  + `across ${htmlFiles.length} built HTML page(s) at ${origin}${siteBase}, `
  + 'including Timeline, Events, Event, Company, People and Catalog relationships.',
);
console.log(
  `Validated search-index.json: ${searchAudit.stats.records} record(s), `
  + `${searchAudit.stats.rawBytes} bytes raw, ${searchAudit.stats.gzipBytes} bytes gzipped.`,
);
