import { compareByNameThenId, sortEventsNewestFirst } from './content.ts';
import { formatDate } from './date-format.ts';

export type DirectoryKind = 'companies' | 'people';

export interface DirectoryEntity {
  data: { id: string; name: string; lastReviewed?: string };
}

export interface DirectoryEvent {
  data: {
    id: string;
    companies: readonly string[];
    people: readonly string[];
    when: { start: string; precision: 'year' | 'month' | 'day' };
  };
}

export interface DirectoryRow {
  id: string;
  name: string;
  eventCount: number;
  /** ISO start of the most recent linked Event, when there is one. */
  latestStart?: string;
  /** Display label for `latestStart` at the Event's own precision. */
  latestLabel?: string;
  lastReviewed?: string;
}

/**
 * One row per Company or Person, including entities with no linked Event, in name order
 * (then id). The order is deliberately independent of Event counts so the directory
 * is never read as a ranking.
 */
export function buildEntityDirectory(
  kind: DirectoryKind,
  entities: readonly DirectoryEntity[],
  events: readonly DirectoryEvent[],
): DirectoryRow[] {
  const linked = new Map<string, DirectoryEvent[]>();
  for (const event of events) {
    for (const id of new Set(event.data[kind])) {
      const list = linked.get(id);
      if (list) list.push(event); else linked.set(id, [event]);
    }
  }
  return entities
    .map(({ data }): DirectoryRow => {
      const own = linked.get(data.id) ?? [];
      const latest = sortEventsNewestFirst(own)[0];
      return {
        id: data.id,
        name: data.name,
        eventCount: own.length,
        ...(latest && {
          latestStart: latest.data.when.start,
          latestLabel: formatDate(latest.data.when.start, latest.data.when.precision),
        }),
        ...(data.lastReviewed && { lastReviewed: data.lastReviewed }),
      };
    })
    .sort(compareByNameThenId);
}

export const eventCountLabel = (count: number): string => `${count} ${count === 1 ? 'event' : 'events'}`;
