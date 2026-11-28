import { z } from 'astro/zod';
import { isCalendarDate, isDateAtPrecision, isValidWhen } from './golden-dates.mjs';
import { dateBases, sourceKinds } from './source-kinds.mjs';

// Single owner of the Golden record contract. The Astro content collections
// (src/content.config.ts) and the deterministic CLI (tools/validate.mjs) both import this
// module, so record shape, dates, kinds, sources and reference rules cannot drift apart.
// Messages are written as complete statements: the CLI prints them verbatim after the filename.

export const eventKinds = ['technical', 'organizational'];
export const datePrecisions = ['year', 'month', 'day'];

const httpUrl = (message) => z.string().url().refine((value) => {
  try { return ['http:', 'https:'].includes(new URL(value).protocol); } catch { return false; }
}, message);

export const whenSchema = z.object({
  start: z.string().min(4),
  end: z.string().min(4).optional(),
  precision: z.enum(datePrecisions, { message: 'invalid date precision.' }),
}).strict().refine(isValidWhen, 'when must use valid calendar dates matching precision, with end not before start.');

export { dateBases, sourceKinds };

export const sourceSchema = z.object({
  title: z.string().min(1),
  url: httpUrl('source URL must use http or https.'),
  // What the source is (job posting, paper, patent…) and, when the source makes it clear, which
  // kind of date it establishes for the Event. docs/GOLDEN.md defines the vocabulary.
  kind: z.enum(sourceKinds, { message: 'source kind must be one of the Golden source kinds.' }),
  dateBasis: z.enum(dateBases, { message: 'source dateBasis must be one of the Golden date bases.' }).optional(),
  checkedAt: z.string().refine(isCalendarDate, 'source checkedAt must be a valid YYYY-MM-DD calendar date.'),
  status: z.enum(['available', 'unavailable']).optional(),
  summary: z.string().min(1),
  archiveUrl: httpUrl('archive URL must use http or https.').optional(),
}).strict();

export const affiliationChangeSchema = z.object({
  person: z.string().min(1),
  from: z.string().min(1).nullable(),
  to: z.string().min(1).nullable(),
}).strict();

export const eventSchema = z.object({
  id: z.string().min(1),
  when: whenSchema,
  kind: z.enum(eventKinds, { message: 'unsupported kind.' }),
  companies: z.array(z.string().min(1)),
  people: z.array(z.string().min(1)),
  headline: z.string().min(1).max(160),
  fact: z.string().min(1).max(1000),
  sources: z.array(sourceSchema).min(1, 'sources must contain 1-5 entries.').max(5, 'sources must contain 1-5 entries.'),
  affiliationChange: affiliationChangeSchema.optional(),
  // Date the Event entered the corpus (not when it happened or was last checked). It orders the
  // Events Atom feed and is fixed in the record, so builds never depend on git history.
  addedAt: z.string().refine(isCalendarDate, 'addedAt must be a valid YYYY-MM-DD calendar date.'),
}).strict();

const nonEmptyText = z.string().trim().min(1);
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'must be a lowercase kebab-case slug.');
// A Golden partial date at its stated precision: YYYY, YYYY-MM or a valid YYYY-MM-DD calendar date.
export const isPartialDate = (value) => ['year', 'month', 'day'].some((precision) => isDateAtPrecision(value, precision));
const partialDate = z.string().refine(isPartialDate, 'must be a YYYY, YYYY-MM or valid YYYY-MM-DD date.');
const uniqueText = (values) => new Set(values.map((value) => value.toLowerCase())).size === values.length;

export const predecessorRelations = ['acquired', 'renamed', 'merged', 'spun-off'];

// A sourced historical organization grouped under this canonical Company. `id` names a retired
// Company ID that must never return as a canonical record or Event reference.
export const predecessorSchema = z.object({
  id: slug.optional(),
  name: nonEmptyText,
  relation: z.enum(predecessorRelations, { message: 'predecessor relation must be acquired, renamed, merged or spun-off.' }),
  effective: partialDate.optional(),
  source: sourceSchema,
}).strict();

// A dated public affiliation stated by one source. `to: null` means the source describes the
// affiliation as current when checked; an omitted `to` means the source states no end.
export const affiliationSchema = z.object({
  company: slug,
  from: partialDate.optional(),
  to: partialDate.nullable().optional(),
  role: nonEmptyText.optional(),
  source: sourceSchema,
}).strict();

export const companySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  lastReviewed: z.string().refine(isCalendarDate, 'lastReviewed must be a valid YYYY-MM-DD calendar date.').optional(),
  aliases: z.array(nonEmptyText).refine(uniqueText, 'aliases must not repeat.').optional(),
  predecessors: z.array(predecessorSchema).optional(),
}).strict();

export const personSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  affiliations: z.array(affiliationSchema).optional(),
}).strict();

/** Partial dates compare at their shared precision, so `2018` is not before `2018-10`. */
export const partialDateBefore = (left, right) => {
  const length = Math.min(left.length, right.length);
  return left.slice(0, length) < right.slice(0, length);
};

const formatIssue = (issue) => {
  const where = issue.path.length ? ` (${issue.path.join('.')})` : '';
  return `${issue.message}${where}`;
};

/**
 * Validates a complete Golden corpus: record shape, filename/id agreement and cross-record
 * references. Each record is `{ name: '<file>.json', data }`. Returns every error message.
 */
export function validateGoldenCorpus({ companies = [], people = [], events = [] }) {
  const errors = [];
  const parseAll = (records, schema) => {
    for (const { name, data } of records) {
      const result = schema.safeParse(data);
      if (!result.success) for (const issue of result.error.issues) errors.push(`${name}: ${formatIssue(issue)}`);
      const stem = name.replace(/\.json$/, '');
      if (data?.id !== stem) errors.push(`${name}: id must match the filename (${stem}).`);
    }
  };
  parseAll(companies, companySchema);
  parseAll(people, personSchema);
  parseAll(events, eventSchema);

  const companyIds = new Set(companies.map(({ data }) => data?.id));
  const peopleIds = new Set(people.map(({ data }) => data?.id));
  for (const { name, data } of events) {
    for (const id of Array.isArray(data?.companies) ? data.companies : []) {
      if (!companyIds.has(id)) errors.push(`${name}: unknown company id ${id}.`);
    }
    for (const id of Array.isArray(data?.people) ? data.people : []) {
      if (!peopleIds.has(id)) errors.push(`${name}: unknown person id ${id}.`);
    }
    const move = data?.affiliationChange;
    if (move) {
      if (!peopleIds.has(move.person)) errors.push(`${name}: unknown affiliationChange person ${move.person}.`);
      for (const company of [move.from, move.to].filter(Boolean)) {
        if (!companyIds.has(company)) errors.push(`${name}: unknown affiliationChange company ${company}.`);
      }
    }
  }
  errors.push(...validateEntityLineage({ companies, people, events }));
  return errors;
}

const listOf = (value) => (Array.isArray(value) ? value : []);
const nameKey = (value) => (typeof value === 'string' ? value.trim().toLowerCase() : '');

/**
 * Cross-record rules for Company `aliases`/`predecessors` and Person `affiliations`: retired
 * predecessor IDs stay out of canonical Companies and Event references, historical and alternate
 * names never collide with another canonical Company, and affiliations name canonical Companies
 * in date order.
 */
export function validateEntityLineage({ companies = [], people = [], events = [] }) {
  const errors = [];
  const companyIds = new Set(companies.map(({ data }) => data?.id));
  const referenced = new Set(events.flatMap(({ data }) => listOf(data?.companies)));
  const canonicalNames = new Map(companies.map(({ data }) => [nameKey(data?.name), data?.id]));
  const claimedNames = new Map();
  const claimedIds = new Map();
  for (const { name, data } of companies) {
    const own = data?.id;
    const otherNames = [
      ...listOf(data?.aliases).map((value) => ['alias', value]),
      ...listOf(data?.predecessors).map((predecessor) => ['predecessor name', predecessor?.name]),
    ];
    const ownKeys = new Set();
    for (const [label, value] of otherNames) {
      const key = nameKey(value);
      if (!key) continue;
      const owner = canonicalNames.get(key);
      if (owner === own) errors.push(`${name}: ${label} ${value} repeats the Company's own name.`);
      else if (owner) errors.push(`${name}: ${label} ${value} collides with canonical Company ${owner}.`);
      const claimant = claimedNames.get(key);
      if (claimant && claimant !== own) errors.push(`${name}: ${label} ${value} is already claimed by Company ${claimant}.`);
      if (ownKeys.has(key) && label === 'predecessor name') errors.push(`${name}: ${label} ${value} repeats another alias or predecessor name.`);
      ownKeys.add(key);
      claimedNames.set(key, own);
    }
    for (const predecessor of listOf(data?.predecessors)) {
      const id = predecessor?.id;
      if (!id) continue;
      if (companyIds.has(id)) errors.push(`${name}: predecessor id ${id} must not be a canonical Company.`);
      if (referenced.has(id)) errors.push(`${name}: predecessor id ${id} must not appear in Event company references.`);
      const claimant = claimedIds.get(id);
      if (claimant) errors.push(`${name}: predecessor id ${id} is already claimed by Company ${claimant}.`);
      claimedIds.set(id, own);
    }
  }
  for (const { name, data } of people) {
    for (const affiliation of listOf(data?.affiliations)) {
      const company = affiliation?.company;
      if (company && !companyIds.has(company)) errors.push(`${name}: unknown affiliation company ${company}.`);
      const { from, to } = affiliation ?? {};
      if (isPartialDate(from) && isPartialDate(to) && partialDateBefore(to, from)) {
        errors.push(`${name}: affiliation with ${company} ends (${to}) before it starts (${from}).`);
      }
    }
  }
  return errors;
}
