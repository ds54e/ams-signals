// Atom 1.0 (RFC 4287) feed construction shared by /feeds/events.xml and /feeds/catalog.xml.
// Dates are fixed source dates (Event/catalog `addedAt`), rendered as midnight UTC, so output is
// byte-stable. `reviewedAt` and source `checkedAt` are routine review churn and never drive
// ordering or `<updated>`, which keeps readers from re-surfacing unchanged entries.

/** Maximum Events carried by the Events feed (newest additions first). */
export const EVENTS_FEED_LIMIT = 50;

export const compareText = (left: string, right: string): number => (left < right ? -1 : left > right ? 1 : 0);

export interface AtomEntry {
  id: string;
  title: string;
  href: string;
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD */
  updated: string;
  summary: string;
  category?: string;
}

export interface AtomFeed {
  id: string;
  title: string;
  subtitle: string;
  selfHref: string;
  alternateHref: string;
  entries: readonly AtomEntry[];
}

const CONTROL = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\uFFFE\uFFFF]/g;

export function xmlEscape(value: string): string {
  return value
    .replace(CONTROL, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const atomTimestamp = (date: string): string => `${date}T00:00:00Z`;

/** Sort key that orders mixed-precision Golden dates (`2026`, `2026-05`, `2026-05-03`) correctly. */
const startKey = (start: string): string => {
  const [year, month = '01', day = '01'] = start.split('-');
  return `${year}-${month}-${day}`;
};

interface FeedEvent { data: { id: string; addedAt: string; when: { start: string } } }

/** Newest additions first; ties by Event start (newest first) and then id (ascending). */
export function sortEventsForFeed<T extends FeedEvent>(events: readonly T[]): T[] {
  return [...events].sort((a, b) =>
    compareText(b.data.addedAt, a.data.addedAt)
    || compareText(startKey(b.data.when.start), startKey(a.data.when.start))
    || compareText(a.data.id, b.data.id));
}

interface FeedCatalogProject { domain: string; slug: string; addedAt: string }

/** Newest additions first; ties by domain and then slug (ascending). */
export function sortCatalogForFeed<T extends FeedCatalogProject>(projects: readonly T[]): T[] {
  return [...projects].sort((a, b) =>
    compareText(b.addedAt, a.addedAt)
    || compareText(a.domain, b.domain)
    || compareText(a.slug, b.slug));
}

export function renderAtomFeed(feed: AtomFeed): string {
  // An empty feed still needs a deterministic `<updated>`; the Unix epoch is the neutral value.
  const updated = feed.entries.reduce((latest, entry) => (entry.updated > latest ? entry.updated : latest), '1970-01-01');
  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<feed xmlns="http://www.w3.org/2005/Atom" xml:lang="en">',
    `  <id>${xmlEscape(feed.id)}</id>`,
    `  <title>${xmlEscape(feed.title)}</title>`,
    `  <subtitle>${xmlEscape(feed.subtitle)}</subtitle>`,
    `  <updated>${atomTimestamp(updated)}</updated>`,
    `  <link rel="self" type="application/atom+xml" href="${xmlEscape(feed.selfHref)}" />`,
    `  <link rel="alternate" type="text/html" href="${xmlEscape(feed.alternateHref)}" />`,
    '  <author><name>AMS Signals</name></author>',
  ];
  for (const entry of feed.entries) {
    lines.push(
      '  <entry>',
      `    <id>${xmlEscape(entry.id)}</id>`,
      `    <title>${xmlEscape(entry.title)}</title>`,
      `    <link rel="alternate" type="text/html" href="${xmlEscape(entry.href)}" />`,
      `    <published>${atomTimestamp(entry.published)}</published>`,
      `    <updated>${atomTimestamp(entry.updated)}</updated>`,
      ...(entry.category ? [`    <category term="${xmlEscape(entry.category)}" />`] : []),
      `    <summary type="text">${xmlEscape(entry.summary)}</summary>`,
      '  </entry>',
    );
  }
  lines.push('</feed>', '');
  return lines.join('\n');
}
