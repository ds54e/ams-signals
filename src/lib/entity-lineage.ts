// Presentation and search helpers for the optional Golden Company `aliases`/`predecessors` and
// Person `affiliations` fields (validated by src/lib/golden-schema.mjs). Lineage is browsing
// context only: it never rewrites an Event's Companies or People, and it is never drawn on the
// Timeline or Activity Matrix.
import { formatDate } from './date-format.ts';

export interface LineageSource {
  title: string;
  url: string;
  status?: 'available' | 'unavailable';
}

export interface CompanyLineageFields {
  aliases?: readonly string[];
  predecessors?: readonly { name: string }[];
}

export const PREDECESSOR_NOTE = 'Aggregation does not rewrite affiliation or establish methodology transfer.';
export const AFFILIATION_NOTE = "A move does not establish a causal link to a company's later milestone.";

const RELATION_LABELS = {
  acquired: 'Acquired',
  renamed: 'Renamed',
  merged: 'Merged',
  'spun-off': 'Spun off',
} as const;

export type PredecessorRelation = keyof typeof RELATION_LABELS;

export function predecessorRelationLabel(relation: PredecessorRelation): string {
  return RELATION_LABELS[relation];
}

/**
 * Alternate and historical names a Company is searchable by, in authored order: `aliases`, then
 * `predecessors[].name`. Case-insensitive repeats are dropped (validation already rejects them).
 */
export function companySearchNames(company: CompanyLineageFields): string[] {
  const seen = new Set<string>();
  return [...(company.aliases ?? []), ...(company.predecessors ?? []).map(({ name }) => name)].filter((name) => {
    const key = name.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

const PRECISION_BY_LENGTH: Record<number, 'year' | 'month' | 'day'> = { 4: 'year', 7: 'month', 10: 'day' };

/** A Golden partial date at its own precision (`2026-10` → `Oct 2026`-style display). */
export function formatPartialDate(value: string): string {
  const precision = PRECISION_BY_LENGTH[value.length];
  return precision ? formatDate(value, precision) : value;
}

/** Display period for an affiliation: only what the source states, never an inferred end. */
export function affiliationPeriod({ from, to }: { from?: string; to?: string | null }): string {
  if (from && to) return `${formatPartialDate(from)} – ${formatPartialDate(to)}`;
  if (from && to === null) return `${formatPartialDate(from)} – current when checked`;
  if (from) return `From ${formatPartialDate(from)}`;
  if (to) return `Until ${formatPartialDate(to)}`;
  if (to === null) return 'Current when checked';
  return '';
}
