// Event Explorer data contract shared by build-time serialization, the browser viewer
// (src/scripts/event-explorer.ts) and tests. The full Golden corpus is serialized once into a
// content-hashed static JSON asset; search fields are derived from it in memory rather than
// being serialized a second time.
import type { CompanyEntry, EventEntry, PersonEntry } from './content.ts';
import { dateNumber, eventKindLabel, formatWhen, sortEventsNewestFirst } from './content.ts';
import { companySearchNames } from './entity-lineage.ts';

export type ExplorerContext = 'global' | 'company' | 'person';
export type ExplorerSurface = 'timeline' | 'events';

export interface ExplorerEntityRef {
  id: string;
  name: string;
  url: string;
  /** Company `aliases` and `predecessors[].name`, serialized only when present; search-only. */
  otherNames?: string[];
}

export interface ExplorerSource {
  title: string;
  url: string;
  /** Golden source kind (src/lib/source-kinds.mjs); drives the Events Source type filter. */
  kind: EventEntry['data']['sources'][number]['kind'];
  checkedAt: string;
  status: 'available' | 'unavailable';
  summary: string;
  archiveUrl: string;
}

export interface ExplorerEvent {
  id: string;
  kind: EventEntry['data']['kind'];
  kindLabel: string;
  headline: string;
  fact: string;
  start: string;
  startTimestamp: number;
  when: string;
  precision: EventEntry['data']['when']['precision'];
  companies: ExplorerEntityRef[];
  people: ExplorerEntityRef[];
  sources: ExplorerSource[];
  eventUrl: string;
}

export type ExplorerSearchFieldLabel =
  | 'headline' | 'fact' | 'source title' | 'source summary' | 'company' | 'company alias' | 'person';

export interface ExplorerSearchField {
  label: ExplorerSearchFieldLabel;
  value: string;
}

/** Searchable values of one Event, in display order; phrases never cross fields. */
export function explorerSearchFields(event: ExplorerEvent): ExplorerSearchField[] {
  return [
    { label: 'headline', value: event.headline },
    { label: 'fact', value: event.fact },
    ...event.sources.flatMap((source): ExplorerSearchField[] => [
      { label: 'source title', value: source.title },
      { label: 'source summary', value: source.summary },
    ]),
    ...event.companies.map(({ name }): ExplorerSearchField => ({ label: 'company', value: name })),
    ...event.companies.flatMap(({ otherNames = [] }) => otherNames.map((value): ExplorerSearchField => ({ label: 'company alias', value }))),
    ...event.people.map(({ name }): ExplorerSearchField => ({ label: 'person', value: name })),
  ];
}

type ContextLinked = Pick<ExplorerEvent, 'companies' | 'people'>;

/**
 * The Events a viewer context shows: every Event globally, or the Events linked to the
 * context Company or Person. Order is preserved, so the newest-first corpus stays newest-first.
 */
export function eventsForExplorerContext<T extends ContextLinked>(
  events: readonly T[],
  context: ExplorerContext,
  entityId = '',
): T[] {
  if (context === 'company') return events.filter((event) => event.companies.some(({ id }) => id === entityId));
  if (context === 'person') return events.filter((event) => event.people.some(({ id }) => id === entityId));
  return [...events];
}

/** Newest-first serialization of the Golden corpus; `path` resolves site routes under the base. */
export function serializeExplorerEvents(
  events: readonly EventEntry[],
  companies: readonly CompanyEntry[],
  people: readonly PersonEntry[],
  path: (route: string) => string,
): ExplorerEvent[] {
  const companyName = new Map(companies.map((entry) => [entry.data.id, entry.data.name]));
  const companyOtherNames = new Map(companies.map((entry) => [entry.data.id, companySearchNames(entry.data)]));
  const personName = new Map(people.map((entry) => [entry.data.id, entry.data.name]));
  return sortEventsNewestFirst(events).map((event) => ({
    id: event.data.id,
    kind: event.data.kind,
    kindLabel: eventKindLabel(event.data.kind),
    headline: event.data.headline,
    fact: event.data.fact,
    start: event.data.when.start,
    startTimestamp: dateNumber(event.data.when.start),
    when: formatWhen(event),
    precision: event.data.when.precision,
    companies: event.data.companies.map((id): ExplorerEntityRef => {
      const otherNames = companyOtherNames.get(id) ?? [];
      return {
        id,
        name: companyName.get(id) ?? id,
        url: path(`companies/${id}/`),
        ...(otherNames.length ? { otherNames } : {}),
      };
    }),
    people: event.data.people.map((id) => ({
      id,
      name: personName.get(id) ?? id,
      url: path(`people/${id}/`),
    })),
    sources: event.data.sources.map((source) => ({
      title: source.title,
      url: source.url,
      kind: source.kind,
      checkedAt: source.checkedAt,
      status: source.status ?? 'available',
      summary: source.summary,
      archiveUrl: source.archiveUrl ?? '',
    })),
    eventUrl: path(`events/${event.data.id}/`),
  }));
}
