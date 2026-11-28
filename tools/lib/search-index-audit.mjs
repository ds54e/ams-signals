// Read-only audit of the built cross-site search index (`search-index.json`) and the `/search/`
// page that loads it. Expectations are derived from source records, not from the built output:
// every Golden Event, Company and Person and every catalog project appears exactly once, in its
// section's own deterministic order, with only the serialized keys, base-correct existing URLs
// and the size budget respected.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';
import { exists, readRecords } from './built-site.mjs';
import { readCatalogProjects } from './catalog-input.mjs';
import { compareByNameThenId, formatWhen, sortEventsNewestFirst } from '../../src/lib/content.ts';
import { companySearchNames } from '../../src/lib/entity-lineage.ts';
import { scopeStageLabels as analogStages, sortProjects as sortAnalog } from '../../src/lib/analog/catalog.ts';
import { scopeStageLabels as digitalStages, sortProjects as sortDigital } from '../../src/lib/digital/catalog.ts';
import { scopeStageLabels as labStages, sortProjects as sortLab } from '../../src/lib/lab/catalog.ts';
import {
  SITE_SEARCH_CATALOGS,
  SITE_SEARCH_GROUPS,
  SITE_SEARCH_INDEX_ROUTE,
  SITE_SEARCH_KEYS,
  SITE_SEARCH_LIMITS,
} from '../../src/lib/site-search.ts';

const CATALOGS = {
  analog: { stages: analogStages, sort: sortAnalog, recursive: true },
  digital: { stages: digitalStages, sort: sortDigital, recursive: false },
  lab: { stages: labStages, sort: sortLab, recursive: false },
};

// At most this many value mismatches are listed per section, followed by a count of the rest.
const MAX_LISTED = 5;

const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);

async function readCatalog(projectRoot, domain) {
  const directory = path.join(projectRoot, 'src/content', domain);
  if (!(await exists(directory))) return [];
  const { stages, sort, recursive } = CATALOGS[domain];
  const projects = await readCatalogProjects(pathToFileURL(`${directory}${path.sep}`), { recursive });
  const activityFile = path.join(projectRoot, 'src/data', `${domain}-activity.json`);
  const records = (await exists(activityFile)) ? JSON.parse(await readFile(activityFile, 'utf8')).projects ?? {} : {};
  const activity = Object.fromEntries(projects.map(({ id }) => [id, records[id] ?? { kind: 'unfetched' }]));
  return sort(projects, activity).map(({ id, data }) => {
    const scope = data.scope ?? {};
    return {
      id,
      name: data.name,
      aliases: data.aliases ?? [],
      description: data.description,
      stages: [
        ...Object.entries(stages).filter(([stage]) => scope[stage]).map(([, label]) => label),
        ...(scope.aiDevelopment ? ['AI-ASSISTED'] : []),
      ],
    };
  });
}

/** Source-derived expected records per section, without URLs. */
export async function expectedSiteSearch(projectRoot) {
  const [events, companies, people, ...catalogs] = await Promise.all([
    readRecords(path.join(projectRoot, 'src/data/events')),
    readRecords(path.join(projectRoot, 'src/data/companies')),
    readRecords(path.join(projectRoot, 'src/data/people')),
    ...SITE_SEARCH_CATALOGS.map((domain) => readCatalog(projectRoot, domain)),
  ]);
  const names = (records) => new Map(records.map(({ id, name }) => [id, name]));
  const companyNames = names(companies);
  const personNames = names(people);
  const counts = (kind) => {
    const map = new Map();
    for (const event of events) for (const id of new Set(event[kind] ?? [])) map.set(id, (map.get(id) ?? 0) + 1);
    return map;
  };
  const entities = (records, kind) => {
    const eventCounts = counts(kind);
    return [...records].sort(compareByNameThenId).map(({ id, name }) => ({ id, name, eventCount: eventCounts.get(id) ?? 0 }));
  };
  return {
    events: sortEventsNewestFirst(events.map((data) => ({ data }))).map(({ data }) => ({
      id: data.id,
      when: formatWhen({ data }),
      kind: data.kind,
      headline: data.headline,
      fact: data.fact,
      companies: (data.companies ?? []).map((id) => companyNames.get(id) ?? id),
      people: (data.people ?? []).map((id) => personNames.get(id) ?? id),
    })),
    companies: entities(companies, 'companies').map(({ id, name, eventCount }) => ({
      id,
      name,
      aliases: companySearchNames(companies.find((company) => company.id === id)),
      eventCount,
    })),
    people: entities(people, 'people'),
    ...Object.fromEntries(SITE_SEARCH_CATALOGS.map((domain, index) => [domain, catalogs[index]])),
  };
}

export async function auditSiteSearch({ projectRoot, outputRoot, siteBase }) {
  const errors = [];
  const stats = { records: 0, rawBytes: 0, gzipBytes: 0 };
  const indexFile = path.join(outputRoot, SITE_SEARCH_INDEX_ROUTE);
  if (!(await exists(indexFile))) {
    errors.push(`${SITE_SEARCH_INDEX_ROUTE} was not generated`);
    return { errors, stats };
  }

  const raw = await readFile(indexFile);
  stats.rawBytes = raw.length;
  stats.gzipBytes = gzipSync(raw, { level: 9 }).length;
  if (stats.rawBytes > SITE_SEARCH_LIMITS.raw) {
    errors.push(`${SITE_SEARCH_INDEX_ROUTE} is ${stats.rawBytes} bytes, above the ${SITE_SEARCH_LIMITS.raw}-byte budget`);
  }
  if (stats.gzipBytes > SITE_SEARCH_LIMITS.gzip) {
    errors.push(`${SITE_SEARCH_INDEX_ROUTE} is ${stats.gzipBytes} bytes gzipped, above the ${SITE_SEARCH_LIMITS.gzip}-byte budget`);
  }

  let index;
  try {
    index = JSON.parse(raw.toString('utf8'));
  } catch (error) {
    errors.push(`${SITE_SEARCH_INDEX_ROUTE} is not valid JSON: ${error.message}`);
    return { errors, stats };
  }
  const groupIds = SITE_SEARCH_GROUPS.map(({ id }) => id);
  if (!index || typeof index !== 'object' || Array.isArray(index) || !same(Object.keys(index), groupIds)) {
    errors.push(`${SITE_SEARCH_INDEX_ROUTE} sections are ${JSON.stringify(index && Object.keys(index))}, expected ${JSON.stringify(groupIds)}`);
    return { errors, stats };
  }

  const expected = await expectedSiteSearch(projectRoot);
  for (const group of groupIds) {
    const actual = index[group];
    if (!Array.isArray(actual)) {
      errors.push(`${SITE_SEARCH_INDEX_ROUTE} ${group} is not an array`);
      continue;
    }
    stats.records += actual.length;
    const wanted = expected[group];
    const actualIds = actual.map((record) => record?.id);
    const wantedIds = wanted.map((record) => record.id);
    if (!same(actualIds, wantedIds)) {
      const actualSet = new Set(actualIds);
      const wantedSet = new Set(wantedIds);
      const missing = wantedIds.filter((id) => !actualSet.has(id));
      const extra = actualIds.filter((id) => !wantedSet.has(id));
      const duplicates = actualIds.filter((id, position) => actualIds.indexOf(id) !== position);
      if (missing.length) errors.push(`${SITE_SEARCH_INDEX_ROUTE} ${group} is missing: ${missing.join(', ')}`);
      if (extra.length) errors.push(`${SITE_SEARCH_INDEX_ROUTE} ${group} has unknown records: ${extra.join(', ')}`);
      if (duplicates.length) errors.push(`${SITE_SEARCH_INDEX_ROUTE} ${group} repeats: ${[...new Set(duplicates)].join(', ')}`);
      if (!missing.length && !extra.length && !duplicates.length) errors.push(`${SITE_SEARCH_INDEX_ROUTE} ${group} order differs from the section's own order`);
    }

    const byId = new Map(wanted.map((record) => [record.id, record]));
    const problems = [];
    for (const record of actual) {
      if (!record || typeof record !== 'object') {
        problems.push('non-object record');
        continue;
      }
      const keys = Object.keys(record);
      if (!same(keys, SITE_SEARCH_KEYS[group])) {
        problems.push(`${record.id}: keys ${JSON.stringify(keys)}, expected ${JSON.stringify(SITE_SEARCH_KEYS[group])}`);
      }
      const url = `${siteBase}${group}/${record.id}/`;
      if (record.url !== url) problems.push(`${record.id}: url ${JSON.stringify(record.url)}, expected ${JSON.stringify(url)}`);
      else if (!(await exists(path.join(outputRoot, group, String(record.id), 'index.html')))) problems.push(`${record.id}: url ${url} has no built page`);
      const source = byId.get(record.id);
      if (!source) continue;
      for (const [key, value] of Object.entries(source)) {
        if (key !== 'id' && !same(record[key], value)) problems.push(`${record.id}: ${key} differs from source`);
      }
    }
    errors.push(...problems.slice(0, MAX_LISTED).map((problem) => `${SITE_SEARCH_INDEX_ROUTE} ${group} ${problem}`));
    if (problems.length > MAX_LISTED) errors.push(`${SITE_SEARCH_INDEX_ROUTE} ${group} has ${problems.length - MAX_LISTED} more record issue(s)`);
  }

  // The search page references the index under the configured base.
  const pageFile = path.join(outputRoot, 'search', 'index.html');
  if (!(await exists(pageFile))) {
    errors.push('search/index.html was not generated');
  } else {
    const html = await readFile(pageFile, 'utf8');
    const src = html.match(/\sdata-search-index-src="([^"]*)"/)?.[1];
    const wantedSrc = `${siteBase}${SITE_SEARCH_INDEX_ROUTE}`;
    if (src !== wantedSrc) errors.push(`search/index.html loads ${JSON.stringify(src)}, expected ${JSON.stringify(wantedSrc)}`);
  }

  return { errors, stats };
}
