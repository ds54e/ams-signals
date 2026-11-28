// Golden source modality vocabulary. The Golden schema (src/lib/golden-schema.mjs) validates
// `sources[].kind` and `sources[].dateBasis` against these lists; fact lint, the Event pages and
// the Events viewer reuse the labels and filter groups. Plain JavaScript without dependencies so
// the CLI tools, the content collections and the browser bundle share one copy.

/** What one supporting source is, as a document. */
export const sourceKinds = Object.freeze([
  'job-posting',
  'paper',
  'proceedings',
  'patent',
  'press-release',
  'company-page',
  'standard',
  'thesis',
  'repository',
  'news',
  'other',
]);

/** Which kind of occurrence date the source establishes for its Event, when that is clear. */
export const dateBases = Object.freeze(['posted', 'observed', 'published', 'presented', 'filed', 'granted', 'updated']);

/** Quiet per-source label shown on Event pages and in the Evidence Inspector. */
export const sourceKindLabels = Object.freeze({
  'job-posting': 'Job posting',
  paper: 'Paper',
  proceedings: 'Proceedings',
  patent: 'Patent',
  'press-release': 'Press release',
  'company-page': 'Company page',
  standard: 'Standard',
  thesis: 'Thesis',
  repository: 'Repository',
  news: 'News',
  other: 'Other source',
});

/**
 * Events `Source type` filter groups in display order. `value` is the `?source=` URL value; an
 * Event matches when at least one of its sources has one of the group's kinds.
 */
export const sourceKindFilters = Object.freeze([
  { value: 'job-posting', label: 'Job posting', kinds: ['job-posting'] },
  { value: 'paper', label: 'Paper / Proceedings', kinds: ['paper', 'proceedings'] },
  { value: 'patent', label: 'Patent', kinds: ['patent'] },
  { value: 'press', label: 'Press / News', kinds: ['press-release', 'news'] },
  { value: 'company-page', label: 'Company page', kinds: ['company-page'] },
  { value: 'standard', label: 'Standard', kinds: ['standard'] },
  { value: 'thesis', label: 'Thesis', kinds: ['thesis'] },
  { value: 'repository', label: 'Repository', kinds: ['repository'] },
  { value: 'other', label: 'Other', kinds: ['other'] },
].map((group) => Object.freeze({ ...group, kinds: Object.freeze(group.kinds) })));

/** Label of a source kind; unknown values fall back to the generic label. */
export function sourceKindLabel(kind) {
  return Object.hasOwn(sourceKindLabels, kind) ? sourceKindLabels[kind] : sourceKindLabels.other;
}

/**
 * Whether an Event's sources satisfy a `Source type` filter value. `all`, empty and unknown values
 * match every Event, so a stale URL never silently narrows the record.
 */
export function sourcesMatchKindFilter(sources, value) {
  const group = sourceKindFilters.find((entry) => entry.value === value);
  if (!group) return true;
  return sources.some((source) => group.kinds.includes(source.kind));
}
