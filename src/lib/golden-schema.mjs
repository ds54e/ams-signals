import { z } from 'astro/zod';
import { isCalendarDate, isValidWhen } from './golden-dates.mjs';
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

export const companySchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  lastReviewed: z.string().refine(isCalendarDate, 'lastReviewed must be a valid YYYY-MM-DD calendar date.').optional(),
}).strict();

export const personSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
}).strict();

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
  return errors;
}
