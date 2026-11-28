// Deterministic `<lastmod>` values for sitemap.xml. Every value is a plain YYYY-MM-DD source date
// (never the build date or git history) so the sitemap is byte-stable. Home and the Timeline have no
// single owning record and therefore carry no `<lastmod>`.
// tools/lib/indexing.mjs derives the same values independently from the source files and audits
// the built sitemap against them; keep the two definitions in agreement.

/** Latest of the given YYYY-MM-DD dates, or undefined when there are none. */
export function maxDate(dates: readonly (string | undefined)[]): string | undefined {
  let latest: string | undefined;
  for (const date of dates) if (date && (latest === undefined || date > latest)) latest = date;
  return latest;
}

interface CheckedSources { sources: readonly { checkedAt: string }[] }

/** Event detail: the most recent source check. */
export function eventLastmod(event: CheckedSources): string | undefined {
  return maxDate(event.sources.map((source) => source.checkedAt));
}

/** Company detail: its own review date and every linked Event's latest source check. */
export function companyLastmod(company: { lastReviewed?: string }, events: readonly CheckedSources[]): string | undefined {
  return maxDate([company.lastReviewed, ...events.map(eventLastmod)]);
}

/** Person detail: the latest source check across linked Events. */
export function personLastmod(events: readonly CheckedSources[]): string | undefined {
  return maxDate(events.map(eventLastmod));
}
