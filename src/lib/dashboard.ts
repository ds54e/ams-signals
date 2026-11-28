import { activityMonths } from './catalog-activity-window.ts';

type DatedEvent = { data: { when: { start: string; precision: string } } };
type ActivitySnapshot = {
  months: readonly string[];
  projects: Readonly<Record<string,
    | { kind: 'github' | 'repository'; commits: readonly number[] }
    | { kind: 'public-update'; lastPublicUpdateAt?: string }
    | { kind: 'unfetched' }
  >>;
};

/** Count reviewed active projects, never commits, against their captured month keys.
 * Missing snapshot months contribute no reviewed signals; history is not extrapolated.
 */
function activeProjects(snapshot: ActivitySnapshot, month: string): number {
  const index = snapshot.months.indexOf(month);
  return Object.values(snapshot.projects).filter((record) => record.kind === 'unfetched' ? false
    : record.kind === 'public-update' ? record.lastPublicUpdateAt?.slice(0, 7) === month
    : index !== -1 && record.commits[index] > 0).length;
}

/** A build-time view only. Event ranges count once at their supported start month;
 * year-only records cannot be assigned to a month. No factual records are changed.
 */
export function dashboardActivity(
  events: readonly DatedEvent[], analog: ActivitySnapshot, digital: ActivitySnapshot, lab: ActivitySnapshot, buildDate: string,
) {
  return activityMonths(buildDate).map((month) => ({
    month,
    events: events.filter(({ data: { when } }) => when.precision !== 'year' && when.start.slice(0, 7) === month).length,
    analog: activeProjects(analog, month),
    digital: activeProjects(digital, month),
    lab: activeProjects(lab, month),
  }));
}

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

function isCalendarDate(value: unknown): value is string {
  if (typeof value !== 'string' || !ISO_DATE.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

type BuildDateEvent = { data: { when: { start: string }; sources?: readonly { checkedAt?: string }[] } };

/** Deterministic Home reference date. `AMS_BUILD_DATE` (YYYY-MM-DD) wins; otherwise the latest
 * reviewed or checked day-precision date in the Golden Events and the three catalog snapshots.
 * Never reads the system clock, so rebuilding unchanged data cannot move the activity window.
 */
export function resolveDashboardBuildDate({ events, analog, digital, lab, env }: {
  events: readonly BuildDateEvent[];
  analog: { reviewedAt?: string };
  digital: { reviewedAt?: string };
  lab: { reviewedAt?: string };
  env?: Readonly<Record<string, string | undefined>>;
}): string {
  const override = env?.AMS_BUILD_DATE;
  if (override !== undefined && override !== '') {
    if (!isCalendarDate(override)) throw new Error(`AMS_BUILD_DATE must be a valid YYYY-MM-DD date, received "${override}".`);
    return override;
  }
  const candidates: unknown[] = [analog.reviewedAt, digital.reviewedAt, lab.reviewedAt];
  for (const { data } of events) {
    candidates.push(data.when.start);
    for (const source of data.sources ?? []) candidates.push(source.checkedAt);
  }
  const dates = candidates.filter(isCalendarDate).sort();
  if (dates.length === 0) throw new Error('Cannot resolve a dashboard build date: no reviewed or checked dates found and AMS_BUILD_DATE is unset.');
  return dates.at(-1)!;
}
