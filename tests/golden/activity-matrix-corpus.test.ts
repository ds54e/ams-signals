import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ACTIVITY_MATRIX_BASE_ROW_HEIGHT,
  ACTIVITY_MATRIX_BUNDLE_PROXIMITY,
  ACTIVITY_MATRIX_MAX_BUNDLE_COLUMNS,
  ACTIVITY_MATRIX_RECENT_MAX_BUNDLE_COLUMNS,
  buildActivityMatrixGeometry,
  orderEntitiesByRecentActivity,
  type ActivityMatrixGeometry,
} from '../../src/lib/activityMatrix.ts';
import { loadGoldenCorpus } from './corpus.ts';

type Geometry = ActivityMatrixGeometry;

const yearOf = (start: string): number => Number(start.slice(0, 4));

const buildCurrentGeometry = async (): Promise<{ geometry: Geometry; corpus: Awaited<ReturnType<typeof loadGoldenCorpus>> }> => {
  const corpus = await loadGoldenCorpus();
  return {
    geometry: buildActivityMatrixGeometry(corpus.events, corpus.companies, corpus.people),
    corpus,
  };
};

const laneKey = (row: Geometry['companyRows'][number]): string => `${row.entityType}:${row.entity.data.id}`;

// Independently project source dates; do not infer expectations from rendered marks.
function expectedPlacement(event: Geometry['companyRows'][number]['events'][number], geometry: Geometry) {
  const { start, precision } = event.data.when;
  const [year, month = 1, day = 1] = start.split('-').map(Number);
  const periodStart = precision === 'year' ? Date.UTC(year, 0, 1) : Date.UTC(year, month - 1, 1);
  const periodEnd = precision === 'year' ? Date.UTC(year + 1, 0, 1) : Date.UTC(year, month, 1);
  const placementTimestamp = precision === 'day'
    ? Date.UTC(year, month - 1, day, 12)
    : periodStart + ((periodEnd - periodStart) / 2);
  const band = geometry.timeBands.find(({ startYear, endYear }) => (
    startYear === undefined ? year <= endYear : year >= startYear && year <= endYear
  ));
  assert.ok(band, `${event.data.id} must belong to a time band`);
  const yearStart = Date.UTC(year, 0, 1);
  const yearEnd = Date.UTC(year + 1, 0, 1);
  const xPx = band.startPx + (band.resolution === 'continuous'
    ? (1 - ((placementTimestamp - yearStart) / (yearEnd - yearStart))) * band.widthPx
    : band.widthPx / 2);
  return { x: (xPx / geometry.trackWidth) * 100, xPx, placementTimestamp,
    band: band.key, zone: band.zone, resolution: band.resolution };
}

/** Order-independent projection of the geometry used to compare two builds. */
const projection = (geometry: Geometry) => ({
  domain: geometry.domain,
  trackWidth: geometry.trackWidth,
  timeBands: geometry.timeBands,
  boundaries: geometry.boundaries,
  rows: [...geometry.companyRows, ...geometry.peopleRows].map((row) => ({
    lane: laneKey(row),
    visualRowCount: row.visualRowCount,
    height: row.height,
    eventIds: row.events.map(({ data }) => data.id),
    stats: row.stats,
    bundles: row.bundles.map((bundle) => ({
      key: bundle.key,
      xPx: bundle.xPx,
      rowStart: bundle.rowStart,
      rowEnd: bundle.rowEnd,
      mode: bundle.mode,
      timeBandKeys: bundle.timeBandKeys,
      eventIds: bundle.eventIds,
    })),
  })),
});

test('the Matrix corpus domain is derived from the oldest and newest Golden Event years', async () => {
  const { geometry, corpus } = await buildCurrentGeometry();
  const years = corpus.events.map(({ data }) => yearOf(data.when.start));

  assert.deepEqual(geometry.domain, { oldestYear: Math.min(...years), latestYear: Math.max(...years) });
  assert.ok(geometry.trackWidth > 0);
  assert.equal(geometry.trackWidth, geometry.timeBands.at(-1)?.endPx);
  assert.deepEqual(
    geometry.boundaries,
    geometry.timeBands.slice(0, -1).map((band) => ({ key: `${band.key}-end`, xPx: band.endPx })),
  );
});

test('every representable Event appears in at least one lane and zero-entity Events never do', async () => {
  const { geometry, corpus } = await buildCurrentGeometry();

  const represented = new Set<string>();
  for (const row of [...geometry.companyRows, ...geometry.peopleRows]) {
    for (const bundle of row.bundles) {
      for (const { eventId } of bundle.members) represented.add(eventId);
    }
  }

  const representable = corpus.events.filter((event) => (
    event.data.companies.length + event.data.people.length > 0
  ));
  assert.ok(representable.length > 0);

  const missing = representable.map(({ data }) => data.id).filter((id) => !represented.has(id));
  assert.deepEqual(missing, [], 'every Event with an entity lane must be represented in the geometry');

  // Ecosystem Events name no Company and no Person: they are viewer records, not Matrix marks.
  const zeroEntity = corpus.events.filter((event) => (
    event.data.companies.length === 0 && event.data.people.length === 0
  ));
  for (const event of zeroEntity) {
    assert.equal(represented.has(event.data.id), false, `${event.data.id} must not create a Matrix mark`);
  }
});

test('each Event keeps one precise projection across every lane where it appears', async () => {
  const { geometry } = await buildCurrentGeometry();
  const seen = new Map<string, ReturnType<typeof expectedPlacement>>();

  for (const row of [...geometry.companyRows, ...geometry.peopleRows]) {
    for (const bundle of row.bundles) {
      for (const member of bundle.members) {
        const current = {
          x: member.originalX,
          xPx: member.originalXPx,
          placementTimestamp: member.placementTimestamp,
          band: member.timeBandKey,
          zone: member.timeZone,
          resolution: member.timeResolution,
        };
        assert.deepEqual(current, expectedPlacement(member.event, geometry), `${member.eventId} source-date projection`);
        const previous = seen.get(member.eventId);
        if (previous === undefined) {
          seen.set(member.eventId, current);
        } else {
          assert.deepEqual(current, previous, `${member.eventId} must project identically in every lane`);
        }
      }
    }
  }

  assert.ok(seen.size > 0);
});

test('every row reports at least one visual row and a valid packed height', async () => {
  const { geometry } = await buildCurrentGeometry();
  const rows = [...geometry.companyRows, ...geometry.peopleRows];

  assert.ok(rows.length > 0);
  for (const row of rows) {
    assert.ok(row.visualRowCount >= 1, `${laneKey(row)} must occupy at least one visual row`);
    assert.ok(row.height >= ACTIVITY_MATRIX_BASE_ROW_HEIGHT);
    assert.ok(row.bundles.length >= 1, `${laneKey(row)} must hold at least one bundle`);
    assert.ok(row.events.length >= 1);
    assert.equal(row.visualRowCount, Math.max(...row.bundles.map(({ rowEnd }) => rowEnd), 1));
  }
});

test('every bundle member belongs to the Company or Person entity that owns the row', async () => {
  const { geometry, corpus } = await buildCurrentGeometry();

  for (const row of [...geometry.companyRows, ...geometry.peopleRows]) {
    for (const bundle of row.bundles) {
      for (const member of bundle.members) {
        const laneIds = row.entityType === 'company'
          ? member.event.data.companies
          : member.event.data.people;
        assert.ok(
          laneIds.includes(row.entity.data.id),
          `${member.eventId} does not reference ${laneKey(row)}`,
        );
      }
      assert.deepEqual(
        [...bundle.eventIds].sort(),
        bundle.members.map(({ eventId }) => eventId).sort(),
      );
    }
    // The row carries exactly the events linked to its own entity.
    const linkedEventIds = corpus.events.filter(({ data }) => (
      (row.entityType === 'company' ? data.companies : data.people).includes(row.entity.data.id)
    )).map(({ data }) => data.id).sort();
    assert.deepEqual(
      row.events.map(({ data }) => data.id).sort(), linkedEventIds,
      `${laneKey(row)} must include every linked source Event exactly once`,
    );
    assert.deepEqual(row.bundles.flatMap((bundle) => bundle.eventIds).sort(), linkedEventIds,
      `${laneKey(row)} bundles must include every linked source Event exactly once`);
  }
});

test('recent bundles use proximity semantics and earlier bundles use period semantics', async () => {
  const { geometry } = await buildCurrentGeometry();

  let proximityBundles = 0;
  let periodBundles = 0;

  for (const row of [...geometry.companyRows, ...geometry.peopleRows]) {
    // Bundles are laid out newest-first inside a lane.
    const recentBundles = row.bundles.filter(({ mode }) => mode === 'proximity');
    const periodBundlesInRow = row.bundles.filter(({ mode }) => mode === 'period');

    assert.equal(new Set(periodBundlesInRow.map(({ timeBandKeys }) => timeBandKeys[0])).size,
      periodBundlesInRow.length, `${laneKey(row)} must have exactly one bundle per earlier period`);

    for (const bundle of row.bundles) {
      const ordered = [...bundle.members].sort((left, right) => (
        right.placementTimestamp - left.placementTimestamp || left.eventId.localeCompare(right.eventId, 'en')
      ));
      assert.deepEqual(bundle.eventIds, ordered.map(({ eventId }) => eventId), `${bundle.key} member order`);
      const meanXPx = bundle.members.reduce((sum, member) => sum + member.originalXPx, 0) / bundle.members.length;
      const halfWidthPx = bundle.bundleWidthPx / 2;
      const expectedXPx = geometry.trackWidth > bundle.bundleWidthPx
        ? Math.min(Math.max(meanXPx, halfWidthPx), geometry.trackWidth - halfWidthPx)
        : geometry.trackWidth / 2;
      assert.equal(bundle.xPx, expectedXPx);
      assert.ok(bundle.xPx - halfWidthPx >= 0, `${bundle.key} must not overflow the left track edge`);
      assert.ok(bundle.xPx + halfWidthPx <= geometry.trackWidth, `${bundle.key} must not overflow the right track edge`);
      // Packing uses the fewest columns that still achieve the minimum row count.
      const maxCols = bundle.mode === 'proximity'
        ? ACTIVITY_MATRIX_RECENT_MAX_BUNDLE_COLUMNS
        : ACTIVITY_MATRIX_MAX_BUNDLE_COLUMNS;
      assert.ok(bundle.columnCount >= 1 && bundle.columnCount <= maxCols);
      assert.equal(bundle.rowCount, Math.ceil(bundle.members.length / maxCols));
      assert.equal(Math.ceil(bundle.members.length / bundle.columnCount), bundle.rowCount);
      if (bundle.columnCount > 1) assert.ok(Math.ceil(bundle.members.length / (bundle.columnCount - 1)) > bundle.rowCount);
      assert.equal(bundle.bundleWidthPx, (bundle.columnCount * 18) + ((bundle.columnCount - 1) * 2));
      assert.equal(bundle.collisionWidthPx, bundle.bundleWidthPx);
    }

    // Together with bounded spans and complete lane membership, this rejects split
    // proximity groups without duplicating the production grouping algorithm.
    for (let index = 1; index < recentBundles.length; index += 1) {
      const previousAnchor = Math.min(...recentBundles[index - 1].members.map(({ originalXPx }) => originalXPx));
      for (const member of recentBundles[index].members) {
        assert.ok(member.originalXPx - previousAnchor > ACTIVITY_MATRIX_BUNDLE_PROXIMITY,
          `${laneKey(row)} splits a member still inside the previous 32px window`);
      }
    }

    for (const bundle of recentBundles) {
      proximityBundles += 1;
      assert.equal(bundle.timeZone, 'recent');
      assert.equal(bundle.timeResolution, 'continuous');
      for (const member of bundle.members) {
        assert.equal(member.timeZone, 'recent');
        assert.equal(member.timeResolution, 'continuous');
      }
      // Proximity grouping keeps every member within the proximity window of the group anchor.
      const anchor = bundle.members[0].originalXPx;
      const span = Math.max(...bundle.members.map(({ originalXPx }) => originalXPx)) - anchor;
      assert.ok(span <= ACTIVITY_MATRIX_BUNDLE_PROXIMITY, `${bundle.key} exceeds the proximity window`);
    }

    for (const bundle of periodBundlesInRow) {
      periodBundles += 1;
      assert.equal(bundle.timeZone, 'earlier');
      assert.equal(bundle.timeResolution, 'bucket');
      assert.equal(bundle.timeBandKeys.length, 1, 'a period bundle must stay inside one period band');
      for (const member of bundle.members) {
        assert.equal(member.timeZone, 'earlier');
        assert.equal(member.timeResolution, 'bucket');
        assert.equal(member.timeBandKey, bundle.timeBandKeys[0]);
      }
      // Distinct period bands never share a bundle.
      const bandCounts = new Map<string, number>();
      for (const member of bundle.members) {
        bandCounts.set(member.timeBandKey, (bandCounts.get(member.timeBandKey) ?? 0) + 1);
      }
      assert.equal(bandCounts.size, 1);
    }
  }

  assert.ok(proximityBundles > 0, 'the corpus must exercise recent proximity bundles');
  assert.ok(periodBundles > 0, 'the corpus must exercise earlier period bundles');
});

test('packed bundle rectangles never overlap illegally inside a lane', async () => {
  const { geometry } = await buildCurrentGeometry();
  let compared = 0;

  for (const row of [...geometry.companyRows, ...geometry.peopleRows]) {
    for (let left = 0; left < row.bundles.length; left += 1) {
      for (let right = left + 1; right < row.bundles.length; right += 1) {
        const first = row.bundles[left];
        const second = row.bundles[right];
        const verticalOverlap = first.rowStart < second.rowEnd && second.rowStart < first.rowEnd;
        if (!verticalOverlap) continue;
        compared += 1;

        const separation = Math.abs(first.xPx - second.xPx)
          - ((first.collisionWidthPx + second.collisionWidthPx) / 2);
        assert.ok(
          separation >= 0,
          `${laneKey(row)} overlaps full hit-target rectangles for ${first.key} and ${second.key}`,
        );
      }
    }
  }

  assert.ok(compared > 0, 'the corpus must exercise visual-row collision packing');
});

test('row order matches the activity order derived from the same source Events', async () => {
  const { geometry, corpus } = await buildCurrentGeometry();

  assert.deepEqual(
    geometry.companyRows.map(({ entity }) => entity.data.id),
    orderEntitiesByRecentActivity(corpus.companies, corpus.events, 'company')
      .map(({ entity }) => entity.data.id),
  );
  assert.deepEqual(
    geometry.peopleRows.map(({ entity }) => entity.data.id),
    orderEntitiesByRecentActivity(corpus.people, corpus.events, 'person')
      .map(({ entity }) => entity.data.id),
  );
  assert.equal(geometry.combinedRows.length, geometry.companyRows.length + geometry.peopleRows.length);
});

test('geometry and lane order are deterministic under reversed input', async () => {
  const { geometry, corpus } = await buildCurrentGeometry();
  const reversed = buildActivityMatrixGeometry(
    [...corpus.events].reverse(),
    [...corpus.companies].reverse(),
    [...corpus.people].reverse(),
  );

  assert.deepEqual(projection(reversed), projection(geometry));
  assert.deepEqual(
    reversed.combinedRows.map(({ entity, entityType }) => `${entityType}:${entity.data.id}`),
    geometry.combinedRows.map(({ entity, entityType }) => `${entityType}:${entity.data.id}`),
  );
  assert.deepEqual(projection(buildActivityMatrixGeometry(corpus.events, corpus.companies, corpus.people)), projection(geometry));
});
