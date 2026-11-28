import assert from 'node:assert/strict';
import test from 'node:test';
import { dashboardActivity, resolveDashboardBuildDate } from '../../src/lib/dashboard.ts';
import { dashboardSeriesPercentages, dashboardTrend } from '../../src/lib/dashboard-presentation.ts';

const event = (start: string, precision = 'day', end?: string) => ({ data: { when: { start, precision, end } } });
const empty = { months: [], projects: {} };

test('dashboard percentages use each displayed series maximum, including unequal peaks in different months', () => {
  const counts = [
    { events: 2, analog: 40, digital: 0, lab: 8 },
    { events: 4, analog: 10, digital: 1, lab: 2 },
    { events: 0, analog: 20, digital: 2, lab: 0 },
  ];
  const original = structuredClone(counts);
  assert.deepEqual(dashboardSeriesPercentages(counts), [
    { events: 50, analog: 100, digital: 0, lab: 100 },
    { events: 100, analog: 25, digital: 50, lab: 25 },
    { events: 0, analog: 50, digital: 100, lab: 0 },
  ]);
  assert.deepEqual(counts, original);
  // An out-of-window peak must not influence the scale of the displayed slice.
  assert.deepEqual(dashboardSeriesPercentages(counts.slice(1)), [
    { events: 100, analog: 50, digital: 50, lab: 100 },
    { events: 0, analog: 100, digital: 100, lab: 0 },
  ]);
});

test('dashboard percentages preserve mixed zero buckets and entirely zero series without invalid geometry', () => {
  assert.deepEqual(dashboardSeriesPercentages([
    { events: 0, analog: 0, digital: 3, lab: 0 },
    { events: 6, analog: 0, digital: 0, lab: 0 },
    { events: 0, analog: 0, digital: 1, lab: 0 },
  ]), [
    { events: 0, analog: 0, digital: 100, lab: 0 },
    { events: 100, analog: 0, digital: 0, lab: 0 },
    { events: 0, analog: 0, digital: 1 / 3 * 100, lab: 0 },
  ]);
  const zero = Array.from({ length: 12 }, () => ({ events: 0, analog: 0, digital: 0, lab: 0 }));
  assert.deepEqual(dashboardSeriesPercentages(zero), zero);
  assert.deepEqual(dashboardSeriesPercentages([]), []);
});

test('dashboard trend geometry preserves independent peaks, real zero points and straight paths', () => {
  const counts = [{ events: 2, analog: 40, digital: 0, lab: 0 }, { events: 4, analog: 10, digital: 0, lab: 0 }, { events: 0, analog: 20, digital: 0, lab: 0 }];
  const original = structuredClone(counts);
  const trend = dashboardTrend(counts);
  assert.deepEqual(trend.monthPositions, [50, 292, 534]);
  assert.deepEqual(trend.ticks, [{ percent: 0, y: 242 }, { percent: 25, y: 187.5 }, { percent: 50, y: 133 }, { percent: 75, y: 78.5 }, { percent: 100, y: 24 }]);
  assert.deepEqual(trend.series, [
    { key: 'events', line: 'M50,133 L292,24 L534,242', area: 'M50,133 L292,24 L534,242 L534,242 L50,242 Z' },
    { key: 'analog', line: 'M50,24 L292,187.5 L534,133', area: 'M50,24 L292,187.5 L534,133 L534,242 L50,242 Z' },
    { key: 'digital', line: 'M50,242 L292,242 L534,242', area: 'M50,242 L292,242 L534,242 L534,242 L50,242 Z' },
    { key: 'lab', line: 'M50,242 L292,242 L534,242', area: 'M50,242 L292,242 L534,242 L534,242 L50,242 Z' },
  ]);
  assert.deepEqual(counts, original);
  assert.deepEqual(dashboardTrend([]).monthPositions, []);
  assert(dashboardTrend([]).series.every(({ line, area }) => line === '' && area === ''));
  assert.equal(dashboardTrend([{ events: 0, analog: 1, digital: 0 }]).series[1].line, 'M50,24');
});

test('dashboard uses twelve calendar months ending at the build month, including year rollover', () => {
  const rows = dashboardActivity([], empty, empty, empty, '2027-02-03');
  assert.equal(rows.length, 12);
  assert.equal(rows[0].month, '2026-03');
  assert.equal(rows.at(-1)!.month, '2027-02');
  assert(rows.every((row) => row.events === 0 && row.analog === 0 && row.digital === 0 && row.lab === 0));
});

test('Events count once at their supported start month; year precision and dates outside the window are excluded', () => {
  const events = [event('2026', 'year'), event('2026-10', 'month'), event('2026-10-18'),
    event('2026-09', 'month', '2026-10'), event('2025-10-31'), event('2026-11-01')];
  const original = structuredClone(events);
  const rows = dashboardActivity(events, empty, empty, empty, '2026-10-18');
  assert.equal(rows.at(-1)!.events, 2);
  assert.equal(rows.at(-2)!.events, 1);
  assert.equal(rows.reduce((sum, row) => sum + row.events, 0), 3);
  assert.deepEqual(events, original);
});

test('repository counts become distinct active projects; snapshot months align by key and points activate only their date', () => {
  const analog = { months: ['2026-09', '2026-10'], projects: {
    first: { kind: 'github' as const, commits: [100, 0] },
    second: { kind: 'repository' as const, commits: [2, 6] },
    paper: { kind: 'public-update' as const, lastPublicUpdateAt: '2026-09-20' },
    old: { kind: 'public-update' as const, lastPublicUpdateAt: '2024-09-20' },
    missing: { kind: 'unfetched' as const },
  } };
  const digital = { months: ['2026-08', '2026-09'], projects: {
    first: { kind: 'github' as const, commits: [4, 7] },
    release: { kind: 'public-update' as const, lastPublicUpdateAt: '2026-10-01' },
  } };
  const original = structuredClone({ analog, digital });
  const rows = dashboardActivity([], analog, digital, empty, '2026-10-18');
  assert.deepEqual(rows.at(-3), { month: '2026-08', events: 0, analog: 0, digital: 1, lab: 0 });
  assert.deepEqual(rows.at(-2), { month: '2026-09', events: 0, analog: 3, digital: 1, lab: 0 });
  assert.deepEqual(rows.at(-1), { month: '2026-10', events: 0, analog: 1, digital: 1, lab: 0 });
  assert.deepEqual({ analog, digital }, original);
  // A later build neither shifts captured buckets nor extends an active project into unknown months.
  const later = dashboardActivity([], analog, digital, empty, '2027-01-01');
  assert.deepEqual(later.find((row) => row.month === '2026-09'), rows.at(-2));
  assert.deepEqual(later.at(-1), { month: '2027-01', events: 0, analog: 0, digital: 0, lab: 0 });
});

const dated = (start: string, ...checkedAt: string[]) => ({ data: { when: { start }, sources: checkedAt.map((value) => ({ checkedAt: value })) } });
const reviewed = (reviewedAt: string) => ({ reviewedAt });

test('build date is the latest reviewed or checked day across catalogs and Events, independent of the clock', () => {
  const input = {
    events: [dated('2026-09', '2026-10-05'), dated('2026', '2026-11-02'), dated('2026-11-20')],
    analog: reviewed('2026-11-28'), digital: reviewed('2026-11-10'), lab: reviewed('2026-11-27'),
  };
  assert.equal(resolveDashboardBuildDate(input), '2026-11-28');
  assert.equal(resolveDashboardBuildDate({ ...input, env: {} }), '2026-11-28');
  assert.equal(resolveDashboardBuildDate({ ...input, events: [dated('2026-12-01', '2026-12-03')] }), '2026-12-03');
  assert.equal(resolveDashboardBuildDate({ ...input, events: [dated('2026-12-01', 'not-a-date', '2026-13-40')] }), '2026-12-01');
  assert.equal(resolveDashboardBuildDate({ ...input }), resolveDashboardBuildDate({ ...input, events: [...input.events].reverse() }));
});

test('AMS_BUILD_DATE overrides the derived date and is validated', () => {
  const input = { events: [dated('2026-11-20')], analog: reviewed('2026-11-28'), digital: reviewed('2026-11-10'), lab: reviewed('2026-11-27') };
  assert.equal(resolveDashboardBuildDate({ ...input, env: { AMS_BUILD_DATE: '2027-01-31' } }), '2027-01-31');
  assert.equal(resolveDashboardBuildDate({ ...input, env: { AMS_BUILD_DATE: '' } }), '2026-11-28');
  for (const bad of ['2027-1-31', '2027-02-30', '20270131', 'today']) {
    assert.throws(() => resolveDashboardBuildDate({ ...input, env: { AMS_BUILD_DATE: bad } }), /AMS_BUILD_DATE/);
  }
  assert.throws(() => resolveDashboardBuildDate({ events: [], analog: {}, digital: {}, lab: {} }), /no reviewed or checked dates/);
});

test('derived build date does not move across a month boundary of the wall clock', (t) => {
  const input = { events: [dated('2026-11-20')], analog: reviewed('2026-11-28'), digital: reviewed('2026-11-10'), lab: reviewed('2026-11-27') };
  const baseline = resolveDashboardBuildDate(input);
  t.mock.timers.enable({ apis: ['Date'], now: new Date('2026-12-01T00:00:00Z') });
  const december = resolveDashboardBuildDate(input);
  t.mock.timers.setTime(new Date('2027-03-15T12:00:00Z').getTime());
  const later = resolveDashboardBuildDate(input);
  assert.deepEqual([december, later], [baseline, baseline]);
  assert.equal(dashboardActivity([], empty, empty, empty, later).at(-1)!.month, '2026-11');
});
