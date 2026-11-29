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
 * Event matches when its primary source (`sources[0]`) belongs to the group's kinds.
 */
export const sourceKindFilters = Object.freeze([
  { value: 'paper', label: 'Paper / Proceedings', kinds: ['paper', 'proceedings', 'thesis'] },
  { value: 'job-posting', label: 'Job posting', kinds: ['job-posting'] },
  { value: 'company-press', label: 'Company / Press', kinds: ['company-page', 'press-release', 'news'] },
  { value: 'other', label: 'Other', kinds: ['standard', 'patent', 'repository', 'other'] },
].map((group) => Object.freeze({ ...group, kinds: Object.freeze(group.kinds) })));

/** Label of a source kind; unknown values fall back to the generic label. */
export function sourceKindLabel(kind) {
  return Object.hasOwn(sourceKindLabels, kind) ? sourceKindLabels[kind] : sourceKindLabels.other;
}

/**
 * Whether an Event's primary source (`sources[0]`) satisfies a `Source type` filter value. `all`,
 * empty and unknown values match every Event, so a stale URL never silently narrows the record.
 */
export function sourcesMatchKindFilter(sources, value) {
  const group = sourceKindFilters.find((entry) => entry.value === value);
  if (!group) return true;
  const primary = sources?.[0];
  return Boolean(primary && group.kinds.includes(primary.kind));
}
