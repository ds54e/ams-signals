// Read-only audit of the discoverability metadata in a built site: the two Atom feeds, the static
// social image, Open Graph / Twitter Card tags, feed alternates and the deliberately limited JSON-LD.
// Expected values are derived from the source records (not from src/lib), so a regression in the
// generators cannot also hide itself from this audit.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { CATALOG_DOMAINS, readCatalogEntries } from './indexing.mjs';
import { exists, filesUnder, publicPathFor, readRecords } from './built-site.mjs';

/** Must equal EVENTS_FEED_LIMIT in src/lib/feeds.ts; documented in docs/GOLDEN.md. */
const EVENTS_FEED_LIMIT = 50;
const ATOM_NS = 'http://www.w3.org/2005/Atom';
const SITE_NAME = 'AMS Signals';
const FORBIDDEN_JSON_LD_TYPES = new Set(['Event', 'Person', 'Organization', 'Corporation', 'LocalBusiness', 'NGO']);
const compare = (left, right) => (left < right ? -1 : left > right ? 1 : 0);
const startKey = (start) => {
  const [year, month = '01', day = '01'] = start.split('-');
  return `${year}-${month}-${day}`;
};

function decodeEntities(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)))
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');
}

/** Minimal strict XML reader: throws on mismatched tags, stray `&` or trailing content. */
function parseXml(xml) {
  const body = xml.replace(/^<\?xml[^>]*\?>\s*/, '');
  if (/&(?!(?:amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/i.test(body)) throw new Error('unescaped ampersand');
  const root = { name: '#document', attrs: {}, children: [], text: '' };
  const stack = [root];
  let cursor = 0;
  for (const match of body.matchAll(/<(\/?)([A-Za-z][\w:.-]*)((?:\s+[\w:.-]+="[^"]*")*)\s*(\/?)>/g)) {
    const between = body.slice(cursor, match.index);
    if (between.includes('<')) throw new Error(`malformed markup near ${JSON.stringify(between.slice(0, 40))}`);
    stack.at(-1).text += between;
    cursor = match.index + match[0].length;
    const [, closing, name, rawAttrs, selfClosing] = match;
    if (closing) {
      if (stack.length < 2 || stack.at(-1).name !== name) throw new Error(`unexpected </${name}>`);
      stack.pop();
      continue;
    }
    const attrs = Object.fromEntries([...rawAttrs.matchAll(/([\w:.-]+)="([^"]*)"/g)].map(([, key, value]) => [key, decodeEntities(value)]));
    const element = { name, attrs, children: [], text: '' };
    stack.at(-1).children.push(element);
    if (!selfClosing) stack.push(element);
  }
  if (body.slice(cursor).trim() !== '' || stack.length !== 1) throw new Error('document is not well formed');
  if (root.children.length !== 1) throw new Error('document must have exactly one root element');
  const decode = (element) => { element.text = decodeEntities(element.text.trim()); element.children.forEach(decode); };
  decode(root);
  return root.children[0];
}

function pngSize(buffer) {
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (buffer.length < 24 || !buffer.subarray(0, 8).equals(signature) || buffer.toString('latin1', 12, 16) !== 'IHDR') return null;
  return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
}

function metaTags(html) {
  const tags = [];
  for (const match of html.matchAll(/<meta\b([^>]*)>/gi)) {
    const attrs = Object.fromEntries([...match[1].matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, decodeEntities(value)]));
    tags.push(attrs);
  }
  return tags;
}

function typesIn(value, found = []) {
  if (Array.isArray(value)) value.forEach((item) => typesIn(item, found));
  else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      if (key === '@type') found.push(...[child].flat());
      typesIn(child, found);
    }
  }
  return found;
}

export async function auditFeedsMeta({ projectRoot, outputRoot, origin, siteBase }) {
  const errors = [];
  const expect = (condition, message) => { if (!condition) errors.push(message); };
  const htmlFiles = await filesUnder(outputRoot, '.html').catch(() => []);
  if (htmlFiles.length === 0) return { errors, stats: null };
  const absolute = (route) => `${origin}${siteBase}${route}`;
  const timestamp = (date) => `${date}T00:00:00Z`;

  const [events, ...catalogLists] = await Promise.all([
    readRecords(path.join(projectRoot, 'src/data/events')),
    ...CATALOG_DOMAINS.map((domain) => readCatalogEntries(path.join(projectRoot, 'src/content', domain))),
  ]);
  const builtPages = new Set(htmlFiles.map((file) => publicPathFor(outputRoot, siteBase, file)));

  // --- Social image -----------------------------------------------------
  const imageFile = path.join(outputRoot, 'og-default.png');
  if (!(await exists(imageFile))) errors.push('og-default.png was not generated');
  else {
    const size = pngSize(await readFile(imageFile));
    expect(size !== null, 'og-default.png is not a PNG');
    expect(size === null || (size.width === 1200 && size.height === 630), 'og-default.png must be 1200x630');
  }

  // --- Atom feeds ---------------------------------------------------------
  const sortedEvents = [...events].sort((a, b) =>
    compare(b.addedAt, a.addedAt) || compare(startKey(b.when.start), startKey(a.when.start)) || compare(a.id, b.id)).slice(0, EVENTS_FEED_LIMIT);
  const catalogProjects = CATALOG_DOMAINS.flatMap((domain, index) => catalogLists[index].map((entry) => ({ domain, ...entry })))
    .sort((a, b) => compare(b.addedAt, a.addedAt) || compare(a.domain, b.domain) || compare(a.slug, b.slug));
  const feeds = [
    {
      file: 'feeds/events.xml',
      alternate: 'events/',
      entries: sortedEvents.map((event) => ({
        route: `events/${event.id}/`, date: event.addedAt, title: event.headline, summary: event.fact,
      })),
    },
    {
      file: 'feeds/catalog.xml',
      alternate: '',
      entries: catalogProjects.map((project) => ({ route: `${project.domain}/${project.slug}/`, date: project.addedAt })),
    },
  ];
  for (const feed of feeds) {
    const label = `${siteBase}${feed.file}`;
    const feedPath = path.join(outputRoot, feed.file);
    if (!(await exists(feedPath))) { errors.push(`${label} was not generated`); continue; }
    let root;
    try { root = parseXml(await readFile(feedPath, 'utf8')); } catch (error) { errors.push(`${label} is not well-formed XML: ${error.message}`); continue; }
    expect(root.name === 'feed' && root.attrs.xmlns === ATOM_NS, `${label} root must be an Atom 1.0 <feed xmlns="${ATOM_NS}">`);
    const child = (element, name) => element.children.filter((node) => node.name === name);
    const one = (element, name) => child(element, name)[0]?.text;
    const selfUrl = absolute(feed.file);
    expect(one(root, 'id') === selfUrl, `${label} <id> must be ${selfUrl}`);
    expect(Boolean(one(root, 'title')), `${label} is missing <title>`);
    expect(child(root, 'author').some((author) => Boolean(one(author, 'name'))), `${label} is missing <author><name>`);
    const links = child(root, 'link');
    expect(links.some((link) => link.attrs.rel === 'self' && link.attrs.href === selfUrl && link.attrs.type === 'application/atom+xml'), `${label} is missing its rel="self" link to ${selfUrl}`);
    expect(links.some((link) => link.attrs.rel === 'alternate' && link.attrs.href === absolute(feed.alternate)), `${label} is missing its rel="alternate" link to ${absolute(feed.alternate)}`);
    const expectedUpdated = feed.entries.reduce((max, entry) => (entry.date > max ? entry.date : max), '1970-01-01');
    expect(one(root, 'updated') === timestamp(expectedUpdated), `${label} <updated> is ${one(root, 'updated')}, expected ${timestamp(expectedUpdated)}`);

    const entries = child(root, 'entry');
    const actualIds = entries.map((entry) => one(entry, 'id'));
    const expectedIds = feed.entries.map((entry) => absolute(entry.route));
    expect(
      actualIds.join('\n') === expectedIds.join('\n'),
      `${label} entries differ from the source-derived order (${actualIds.length} entries, expected ${expectedIds.length})`,
    );
    entries.forEach((entry, index) => {
      const expected = feed.entries[index];
      const id = one(entry, 'id');
      expect(Boolean(one(entry, 'title')), `${label} entry ${id} is missing <title>`);
      expect(Boolean(one(entry, 'summary')), `${label} entry ${id} is missing <summary>`);
      expect(child(entry, 'link').some((link) => link.attrs.rel === 'alternate' && link.attrs.href === id), `${label} entry ${id} is missing a rel="alternate" link to its canonical URL`);
      if (!expected) return;
      expect(one(entry, 'published') === timestamp(expected.date), `${label} entry ${id} <published> must be ${timestamp(expected.date)}`);
      expect(one(entry, 'updated') === timestamp(expected.date), `${label} entry ${id} <updated> must be ${timestamp(expected.date)}`);
      if (expected.title !== undefined) expect(one(entry, 'title') === expected.title, `${label} entry ${id} <title> differs from the source headline`);
      if (expected.summary !== undefined) expect(one(entry, 'summary') === expected.summary, `${label} entry ${id} <summary> differs from the source fact`);
      expect(builtPages.has(`${siteBase}${expected.route}`), `${label} entry ${id} points at a page that was not built`);
    });
  }

  // --- Page metadata ------------------------------------------------------
  const expectedAlternates = [
    ['AMS Signals — Events', `${siteBase}feeds/events.xml`],
    ['AMS Signals — Catalog', `${siteBase}feeds/catalog.xml`],
  ];
  for (const file of htmlFiles) {
    const html = await readFile(file, 'utf8');
    const pagePath = publicPathFor(outputRoot, siteBase, file);
    const where = pagePath;
    const metas = metaTags(html);
    const values = (key, attribute) => metas.filter((meta) => meta[attribute] === key).map((meta) => meta.content);
    const single = (key, attribute = 'property') => {
      const found = values(key, attribute);
      expect(found.length === 1, `${where} emits ${found.length} ${key} tags, expected exactly 1`);
      return found[0];
    };
    const title = decodeEntities(html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? '');
    const description = single('description', 'name');
    const canonical = html.match(/<link\b[^>]*\brel="canonical"[^>]*\bhref="([^"]*)"/i)?.[1];
    const image = absolute('og-default.png');
    expect(single('og:site_name') === SITE_NAME, `${where} og:site_name must be ${SITE_NAME}`);
    expect(Boolean(single('og:type')), `${where} og:type is empty`);
    expect(single('og:title') === title && title !== '', `${where} og:title must equal the page title`);
    expect(single('og:description') === description && Boolean(description), `${where} og:description must equal the meta description`);
    expect(single('og:url') === canonical, `${where} og:url must equal the canonical URL`);
    expect(single('og:image') === image, `${where} og:image must be ${image}`);
    expect(single('twitter:card', 'name') === 'summary_large_image', `${where} twitter:card must be summary_large_image`);
    expect(single('twitter:title', 'name') === title, `${where} twitter:title must equal the page title`);
    expect(single('twitter:description', 'name') === description, `${where} twitter:description must equal the meta description`);
    expect(single('twitter:image', 'name') === image, `${where} twitter:image must be ${image}`);

    const alternates = [...html.matchAll(/<link\b[^>]*\brel="alternate"[^>]*>/gi)].map((match) => ({
      type: match[0].match(/\btype="([^"]*)"/i)?.[1],
      title: decodeEntities(match[0].match(/\btitle="([^"]*)"/i)?.[1] ?? ''),
      href: decodeEntities(match[0].match(/\bhref="([^"]*)"/i)?.[1] ?? ''),
    }));
    for (const [altTitle, href] of expectedAlternates) {
      expect(
        alternates.filter((link) => link.type === 'application/atom+xml' && link.title === altTitle && link.href === href).length === 1,
        `${where} must advertise exactly one Atom alternate "${altTitle}" at ${href}`,
      );
    }

    // JSON-LD: exactly the declared types per route kind.
    const relative = pagePath.slice(siteBase.length);
    const segments = relative.split('/').filter(Boolean);
    let expectedTypes = [];
    if (relative === '') expectedTypes = ['WebSite'];
    else if (segments.length === 2 && CATALOG_DOMAINS.includes(segments[0])) expectedTypes = ['SoftwareSourceCode', 'BreadcrumbList'];
    else if (segments.length === 2 && ['events', 'companies', 'people'].includes(segments[0])) expectedTypes = ['BreadcrumbList'];
    const blocks = [];
    for (const match of html.matchAll(/<script\b[^>]*\btype="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)) {
      try { blocks.push(JSON.parse(match[1])); } catch { errors.push(`${where} has JSON-LD that is not valid JSON`); }
    }
    const blockTypes = blocks.map((block) => block['@type']);
    expect(blockTypes.join(',') === expectedTypes.join(','), `${where} JSON-LD types are [${blockTypes.join(', ')}], expected [${expectedTypes.join(', ')}]`);
    for (const block of blocks) {
      expect(block['@context'] === 'https://schema.org', `${where} JSON-LD must use the https://schema.org context`);
      for (const type of typesIn(block)) {
        expect(!FORBIDDEN_JSON_LD_TYPES.has(type), `${where} must not emit schema.org/${type} JSON-LD`);
      }
      if (block['@type'] === 'WebSite') expect(block.url === absolute('') && block.name === SITE_NAME, `${where} WebSite must name ${SITE_NAME} and use ${absolute('')}`);
      if (block['@type'] === 'SoftwareSourceCode') {
        expect(block.url === canonical && Boolean(block.name) && Boolean(block.description), `${where} SoftwareSourceCode must carry name, description and its canonical url`);
        expect(/^https?:\/\//.test(block.codeRepository ?? ''), `${where} SoftwareSourceCode must carry an http(s) codeRepository`);
      }
      if (block['@type'] === 'BreadcrumbList') {
        const items = block.itemListElement ?? [];
        expect(items.length >= 2, `${where} BreadcrumbList needs at least two items`);
        expect(items.every((item, index) => item['@type'] === 'ListItem' && item.position === index + 1 && Boolean(item.name)), `${where} BreadcrumbList items must be ListItems with sequential positions and names`);
        expect(items[0]?.item === absolute(''), `${where} BreadcrumbList must start at ${absolute('')}`);
        expect(items.at(-1)?.item === canonical, `${where} BreadcrumbList must end at the canonical URL`);
        for (const item of items.slice(0, -1)) {
          const target = typeof item.item === 'string' && item.item.startsWith(origin) ? item.item.slice(origin.length) : null;
          expect(target !== null && builtPages.has(target), `${where} BreadcrumbList item ${item.item} does not resolve to a built page`);
        }
      }
    }
  }

  return { errors, stats: { pages: htmlFiles.length, feeds: feeds.length, events: sortedEvents.length, catalogProjects: catalogProjects.length } };
}
