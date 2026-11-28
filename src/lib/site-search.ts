// Static cross-site search (`/search/`). One build-time JSON index (src/pages/search-index.json.ts)
// lists every Golden Event, Company and Person and every Analog, Digital and Lab project with only
// its displayed/searchable fields. The browser (src/scripts/site-search.ts) fetches it lazily and
// indexes it once with the shared rules in src/lib/search.ts; no derived tokens are serialized.
//
// Results are grouped by section and keep each section's own deterministic order: Events
// newest-first, Companies and People by name, catalogs by their domain activity-then-name order.
// Nothing is scored or ranked by relevance.
import {
  createSearchIndex,
  matchingSearchFields,
  searchIndexMatches,
  searchSnippet,
  searchTerms,
  type SearchIndex,
} from './search.ts';
import { eventKindLabel, formatWhen, sortEventsNewestFirst, type EventEntry } from './content.ts';
import { buildEntityDirectory, eventCountLabel } from './entity-directory.ts';
import { companySearchNames, type CompanyLineageFields } from './entity-lineage.ts';

export const SITE_SEARCH_CATALOGS = ['analog', 'digital', 'lab'] as const;
export type SiteSearchCatalog = typeof SITE_SEARCH_CATALOGS[number];

/** Result sections in display order. */
export const SITE_SEARCH_GROUPS = [
  { id: 'events', label: 'Events' },
  { id: 'companies', label: 'Companies' },
  { id: 'people', label: 'People' },
  { id: 'analog', label: 'Analog' },
  { id: 'digital', label: 'Digital' },
  { id: 'lab', label: 'Lab' },
] as const;
export type SiteSearchGroupId = typeof SITE_SEARCH_GROUPS[number]['id'];

export interface SiteSearchEvent {
  id: string;
  url: string;
  /** Display date at the Event's own precision. */
  when: string;
  kind: 'technical' | 'organizational';
  headline: string;
  fact: string;
  /** Linked Company names, in record order. */
  companies: string[];
  /** Linked Person names, in record order. */
  people: string[];
}

export interface SiteSearchEntity {
  id: string;
  url: string;
  name: string;
  eventCount: number;
}

export interface SiteSearchCompany extends SiteSearchEntity {
  /** Authored `aliases` then `predecessors[].name` (src/lib/entity-lineage.ts); often empty. */
  aliases: string[];
}

export interface SiteSearchProject {
  id: string;
  url: string;
  name: string;
  aliases: string[];
  description: string;
  /** Scope labels in domain stage order, including `AI-ASSISTED` when credited. */
  stages: string[];
}

export interface SiteSearchData {
  events: SiteSearchEvent[];
  companies: SiteSearchCompany[];
  people: SiteSearchEntity[];
  analog: SiteSearchProject[];
  digital: SiteSearchProject[];
  lab: SiteSearchProject[];
}

/** The exact serialized keys of each record; anything else would be a duplicate or derived value. */
export const SITE_SEARCH_KEYS: Readonly<Record<SiteSearchGroupId, readonly string[]>> = {
  events: ['id', 'url', 'when', 'kind', 'headline', 'fact', 'companies', 'people'],
  companies: ['id', 'url', 'name', 'aliases', 'eventCount'],
  people: ['id', 'url', 'name', 'eventCount'],
  analog: ['id', 'url', 'name', 'aliases', 'description', 'stages'],
  digital: ['id', 'url', 'name', 'aliases', 'description', 'stages'],
  lab: ['id', 'url', 'name', 'aliases', 'description', 'stages'],
};

/** Size budget for `search-index.json` in bytes (decimal kilobytes). */
export const SITE_SEARCH_LIMITS = { raw: 600_000, gzip: 150_000 } as const;

export const SITE_SEARCH_INDEX_ROUTE = 'search-index.json';

// --- Build-time serialization -----------------------------------------------------------------

export interface SiteSearchEventInput {
  id: string;
  when: EventEntry['data']['when'];
  kind: SiteSearchEvent['kind'];
  headline: string;
  fact: string;
  companies: readonly string[];
  people: readonly string[];
}

export interface SiteSearchEntityInput extends CompanyLineageFields {
  id: string;
  name: string;
}

/** A catalog project already in its domain order, with resolved Scope labels. */
export interface SiteSearchProjectInput {
  id: string;
  name: string;
  aliases: readonly string[];
  description: string;
  scope: readonly { label: string }[];
}

/**
 * Serializable index. `catalogs` must already be in each domain's own order (the order of its
 * index page); Golden sections are ordered here with the same helpers as their own pages.
 */
export function buildSiteSearchData(
  {
    events,
    companies,
    people,
    catalogs,
  }: {
    events: readonly SiteSearchEventInput[];
    companies: readonly SiteSearchEntityInput[];
    people: readonly SiteSearchEntityInput[];
    catalogs: Readonly<Record<SiteSearchCatalog, readonly SiteSearchProjectInput[]>>;
  },
  path: (route: string) => string,
): SiteSearchData {
  const wrapped = events.map((data) => ({ data }));
  const companyName = new Map(companies.map(({ id, name }) => [id, name]));
  const personName = new Map(people.map(({ id, name }) => [id, name]));
  const entities = (kind: 'companies' | 'people', records: readonly SiteSearchEntityInput[]) =>
    buildEntityDirectory(kind, records.map((data) => ({ data })), wrapped)
      .map(({ id, name, eventCount }): SiteSearchEntity => ({ id, url: path(`${kind}/${id}/`), name, eventCount }));
  const companyAliases = new Map(companies.map((company) => [company.id, companySearchNames(company)]));
  const projects = (domain: SiteSearchCatalog) => catalogs[domain].map((project): SiteSearchProject => ({
    id: project.id,
    url: path(`${domain}/${project.id}/`),
    name: project.name,
    aliases: [...project.aliases],
    description: project.description,
    stages: project.scope.map(({ label }) => label),
  }));
  return {
    events: sortEventsNewestFirst(wrapped).map(({ data }): SiteSearchEvent => ({
      id: data.id,
      url: path(`events/${data.id}/`),
      when: formatWhen({ data } as EventEntry),
      kind: data.kind,
      headline: data.headline,
      fact: data.fact,
      companies: data.companies.map((id) => companyName.get(id) ?? id),
      people: data.people.map((id) => personName.get(id) ?? id),
    })),
    companies: entities('companies', companies).map(({ id, url, name, eventCount }): SiteSearchCompany => ({
      id, url, name, aliases: companyAliases.get(id) ?? [], eventCount,
    })),
    people: entities('people', people),
    analog: projects('analog'),
    digital: projects('digital'),
    lab: projects('lab'),
  };
}

// --- Matching ---------------------------------------------------------------------------------

export type SiteSearchFieldLabel = 'headline' | 'fact' | 'company' | 'person' | 'name' | 'alias' | 'description' | 'scope';

export interface SiteSearchField {
  label: SiteSearchFieldLabel;
  value: string;
}

type GroupRecord = SiteSearchEvent | SiteSearchEntity | SiteSearchCompany | SiteSearchProject;

/** Searchable values of one record, in display order; phrases never cross fields. */
export function siteSearchFields(group: SiteSearchGroupId, record: GroupRecord): SiteSearchField[] {
  if (group === 'events') {
    const event = record as SiteSearchEvent;
    return [
      { label: 'headline', value: event.headline },
      { label: 'fact', value: event.fact },
      ...event.companies.map((value): SiteSearchField => ({ label: 'company', value })),
      ...event.people.map((value): SiteSearchField => ({ label: 'person', value })),
    ];
  }
  if (group === 'companies') {
    const company = record as SiteSearchCompany;
    return [
      { label: 'name', value: company.name },
      ...company.aliases.map((value): SiteSearchField => ({ label: 'alias', value })),
    ];
  }
  if (group === 'people') return [{ label: 'name', value: (record as SiteSearchEntity).name }];
  const project = record as SiteSearchProject;
  return [
    { label: 'name', value: project.name },
    ...project.aliases.map((value): SiteSearchField => ({ label: 'alias', value })),
    { label: 'description', value: project.description },
    ...project.stages.map((value): SiteSearchField => ({ label: 'scope', value })),
  ];
}

interface PreparedRecord {
  record: GroupRecord;
  fields: SiteSearchField[];
  index: SearchIndex;
}

export interface PreparedSiteSearch {
  groups: { id: SiteSearchGroupId; label: string; records: PreparedRecord[] }[];
}

/** Index every record once (on first load); queries then only match. */
export function prepareSiteSearch(data: SiteSearchData): PreparedSiteSearch {
  return {
    groups: SITE_SEARCH_GROUPS.map(({ id, label }) => ({
      id,
      label,
      records: (data[id] as GroupRecord[]).map((record) => {
        const fields = siteSearchFields(id, record);
        return { record, fields, index: createSearchIndex(fields.map((field) => field.value)) };
      }),
    })),
  };
}

export interface SiteSearchHit {
  id: string;
  url: string;
  title: string;
  /** Section-specific context: Event date and Signal type, Event count or Scope labels. */
  meta: string;
  /** Fact or description excerpt around the first match; empty for Companies and People. */
  excerpt: string;
  /** Matching fields that are neither the title nor the excerpt (Company, Person, alias, Scope). */
  matched: SiteSearchField[];
}

export interface SiteSearchGroupResult {
  id: SiteSearchGroupId;
  label: string;
  hits: SiteSearchHit[];
}

export interface SiteSearchResult {
  terms: string[];
  total: number;
  groups: SiteSearchGroupResult[];
}

const NOTE_LABELS = new Set<SiteSearchFieldLabel>(['company', 'person', 'alias', 'scope']);

function hitFor(group: SiteSearchGroupId, { record, fields }: PreparedRecord, terms: readonly string[]): SiteSearchHit {
  const matched = matchingSearchFields(fields.filter((field) => NOTE_LABELS.has(field.label)), terms);
  if (group === 'events') {
    const event = record as SiteSearchEvent;
    return {
      id: event.id,
      url: event.url,
      title: event.headline,
      meta: `${event.when} · ${eventKindLabel(event.kind)}`,
      excerpt: searchSnippet(event.fact, terms),
      matched,
    };
  }
  if (group === 'companies' || group === 'people') {
    const entity = record as SiteSearchEntity;
    return { id: entity.id, url: entity.url, title: entity.name, meta: eventCountLabel(entity.eventCount), excerpt: '', matched };
  }
  const project = record as SiteSearchProject;
  return {
    id: project.id,
    url: project.url,
    title: project.name,
    meta: project.stages.join(' · '),
    excerpt: searchSnippet(project.description, terms),
    matched,
  };
}

/**
 * Every record whose fields contain all query terms, grouped by section in each section's own
 * order. An empty query matches nothing (the page then shows no results rather than everything).
 */
export function searchSite(prepared: PreparedSiteSearch, query: unknown): SiteSearchResult {
  const terms = searchTerms(query);
  const groups = prepared.groups.map(({ id, label, records }): SiteSearchGroupResult => ({
    id,
    label,
    hits: terms.length
      ? records.filter(({ index }) => searchIndexMatches(index, terms)).map((entry) => hitFor(id, entry, terms))
      : [],
  }));
  return { terms, total: groups.reduce((sum, group) => sum + group.hits.length, 0), groups };
}

/** Canonical `/search/` query string: only a trimmed nonempty `q` survives; `''` otherwise. */
export function serializeSiteSearchQuery(query: string): string {
  const q = query.trim();
  return q ? `?${new URLSearchParams({ q })}` : '';
}

/** Reads `q` from a query string, ignoring every other parameter. */
export function parseSiteSearchQuery(search: string): string {
  return (new URLSearchParams(search).get('q') ?? '').trim();
}
