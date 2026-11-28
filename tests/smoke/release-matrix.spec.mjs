// Browser contracts for the global Activity Matrix: progressive time bands, bundle
// membership, packing and projection, activity row order, sticky-label paint order, and the
// invariant that filtering never recomputes geometry. Corpus geometry and ordering
// themselves are owned by tests/golden/activity-matrix*.test.ts and activity-order.test.ts.
// The served Matrix exposes geometry only through CSS custom properties, so these tests
// compare those inputs with the source geometry and measure the painted rectangles.
//
// Surface rendering lives in release-surfaces.spec.mjs, discovery controls in
// release-discovery.spec.mjs, and cross-surface navigation in release-navigation.spec.mjs.

import { expect, test } from '@playwright/test';
import { buildActivityMatrixGeometry } from '../../src/lib/activityMatrix.ts';
import { explorerSearchFields } from '../../src/lib/explorer-events.ts';
import { createSearchIndex, searchIndexMatches, searchTerms } from '../../src/lib/search.ts';
import { loadGoldenCorpus } from '../golden/corpus.ts';
import {
  captureSmokeEvidence,
  basePath,
  ensureScrollableStickyCandidate,
  expectExplorerReady,
  expectStickyLabelToOccludeActiveMark,
  installBrowserErrorGuards,
  servedExplorerCorpus,
  viewerCorpus,
} from './release-helpers.mjs';

installBrowserErrorGuards(test);

async function goldenGeometry() {
  const corpus = await loadGoldenCorpus();
  return buildActivityMatrixGeometry(corpus.events, corpus.companies, corpus.people);
}

// A bundle is addressed by its row and its position in that row, mirroring the source geometry.
function matrixBundle(page, { row, index }) {
  const [entityType, entityId] = row.split(':');
  return page.locator(`[data-group="both"] [data-matrix-row][data-entity-type="${entityType}"][data-entity-id="${entityId}"]`)
    .locator('[data-matrix-bundle]').nth(index);
}

function visibleMemberIds(bundle) {
  return bundle.evaluate((node) => [...node.querySelectorAll('[data-matrix-mark]:not([hidden])')]
    .map((mark) => mark.getAttribute('data-event-id')));
}

// Painted packing: members per painted row (columns) and the number of painted rows.
function paintedBundleGrid(bundle) {
  return bundle.evaluate((node) => {
    const bounds = node.getBoundingClientRect();
    const perRow = new Map();
    for (const mark of node.querySelectorAll('[data-matrix-mark]')) {
      const top = Math.round(mark.getBoundingClientRect().top);
      perRow.set(top, (perRow.get(top) ?? 0) + 1);
    }
    return { width: bounds.width, height: bounds.height, rows: perRow.size, columns: Math.max(...perRow.values()) };
  });
}

// Count entity rows, not packing slots or an assumed uniform pixel height.
async function expectMatrixRowWindow(page, limit) {
  await expect.poll(() => page.locator('.activity-matrix-scroll').evaluate((scroller, count) => {
    const rows = [...scroller.querySelectorAll('[data-matrix-row]')].filter((row) => !row.hidden);
    const expected = rows.slice(0, count).reduce((height, row) => height + row.getBoundingClientRect().height, 0);
    return Math.abs(scroller.clientHeight - expected);
  }, limit)).toBeLessThanOrEqual(1);
}

test('Matrix row window measures variable rows across resize and full-corpus filtering', async ({ page }) => {
  await page.goto('./timeline/');
  await expectExplorerReady(page);
  const scroller = page.locator('.activity-matrix-scroll');
  const shell = page.locator('.activity-matrix-shell');
  const rowKeys = () => page.locator('[data-matrix-row]').evaluateAll((rows) => rows.map((row) => (
    `${row.dataset.entityType}:${row.dataset.entityId}`
  )));
  const originalOrder = await rowKeys();
  const explorerRoot = page.locator('[data-event-explorer-root]');
  const eventsSrc = await explorerRoot.getAttribute('data-events-src');
  const fullCorpus = await servedExplorerCorpus(page);

  for (const [width, height] of [[1440, 900], [1280, 800], [1024, 768], [390, 844], [320, 568], [760, 844], [761, 844]]) {
    await page.setViewportSize({ width, height });
    const limit = width <= 760 ? 10 : 25;
    await expectMatrixRowWindow(page, limit);
    await expect(shell).toHaveAttribute('data-more-rows', '');
    const dimensions = await scroller.evaluate((node, count) => {
      const rows = [...node.querySelectorAll('[data-matrix-row]')].filter((row) => !row.hidden);
      const top = node.getBoundingClientRect().top;
      return {
        heights: rows.slice(0, count).map((row) => row.getBoundingClientRect().height),
        nextRowOffset: rows[count].getBoundingClientRect().top - top,
        height: node.clientHeight,
        overflow: node.scrollHeight > node.clientHeight,
        scrollbar: getComputedStyle(node).scrollbarWidth,
        webkitScrollbar: getComputedStyle(node, '::-webkit-scrollbar').display,
        pageOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    }, limit);
    expect(new Set(dimensions.heights).size).toBeGreaterThan(1);
    expect(dimensions.nextRowOffset).toBeCloseTo(dimensions.height, 0);
    expect(dimensions.overflow).toBe(true);
    expect(dimensions.scrollbar).toBe('none');
    expect(dimensions.webkitScrollbar).toBe('none');
    expect(dimensions.pageOverflow).toBe(0);
    expect(await rowKeys()).toEqual(originalOrder);
  }

  // A late row remains searchable even though it starts outside either row window.
  const lateCompany = await page.locator('[data-matrix-row]:not([hidden])[data-entity-type="company"]')
    .evaluateAll((rows) => rows.at(-1).dataset.entityId);
  const companyName = await page.locator(`[data-company-option] input[value="${lateCompany}"]`)
    .locator('..').locator('span').textContent();
  await scroller.evaluate((node) => { node.scrollTop = node.scrollHeight; });
  await page.locator('[data-search]').fill(companyName);
  await expect(page.locator(`[data-matrix-row][data-entity-id="${lateCompany}"]`)).toBeVisible();
  await expectMatrixRowWindow(page, 25);
  expect(await scroller.evaluate((node) => node.scrollTop)).toBe(0);

  // Narrow to one Company: all of its records, including singletons, remain discoverable.
  await page.locator('[data-search]').fill('');
  await page.locator('[data-company-picker] summary').click();
  await page.locator('[data-clear-all-companies]').click();
  await expect(shell).not.toHaveAttribute('data-more-rows');
  await page.locator(`[data-company-options] input[value="${lateCompany}"]`).check();
  await page.locator('[data-company-picker] summary').click();
  await expectMatrixRowWindow(page, 25);
  await expect(shell).not.toHaveAttribute('data-more-rows');
  const matchingIds = await scroller.locator('[data-matrix-mark]:visible').evaluateAll((marks) => (
    [...new Set(marks.map((mark) => mark.dataset.eventId))].sort()
  ));
  const expectedIds = fullCorpus.filter((event) => event.companies.some(({ id }) => id === lateCompany))
    .map(({ id }) => id).sort();
  expect(matchingIds).toEqual(expectedIds);

  await page.locator('[data-search]').fill('zzzznomatchtimeline');
  await expect(shell).not.toHaveAttribute('data-more-rows');
  expect(await scroller.evaluate((node) => node.scrollHeight - node.clientHeight)).toBe(0);
  await page.locator('[data-search]').fill('');
  await page.locator('[data-company-picker] summary').click();
  await page.locator('[data-select-all-companies]').click();
  await page.locator('[data-company-picker] summary').click();
  await expectMatrixRowWindow(page, 25);
  await expect(shell).toHaveAttribute('data-more-rows', '');

  // ResizeObserver also catches a row-height change without a window resize.
  await scroller.locator('[data-matrix-row]:visible').first().evaluate((row) => {
    row.style.height = `${row.getBoundingClientRect().height + 37}px`;
  });
  await expectMatrixRowWindow(page, 25);
  expect(await rowKeys()).toEqual(originalOrder);
  await expect(explorerRoot).toHaveAttribute('data-events-src', eventsSrc);
  expect(await servedExplorerCorpus(page)).toEqual(fullCorpus);
});

for (const [label, viewport] of [['PC', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
  test.describe(`Matrix ${label} native scrolling`, () => {
    test.use({ viewport, hasTouch: label === 'mobile' });
    test('keeps its heading and fade correct', async ({ page, context }, testInfo) => {
      await page.goto('./timeline/');
      await expectExplorerReady(page);
      await expectMatrixRowWindow(page, label === 'mobile' ? 10 : 25);
      const scroller = page.locator('.activity-matrix-scroll');
      const shell = page.locator('.activity-matrix-shell');
      // A scrollend event is not guaranteed for a clamped or interrupted native
      // scroll. Require the real input to reach its expected position and settle
      // before issuing the next input; do not wait on an unbounded event promise.
      const scrollPosition = () => scroller.evaluate((node) => ({
        top: node.scrollTop,
        remaining: node.scrollHeight - node.clientHeight - node.scrollTop,
      }));
      const nativeScroll = async (gesture, input, reached) => {
        const before = await scrollPosition();
        await input();
        let last = before;
        let stableSince = performance.now();
        await expect.poll(async () => {
          const current = await scrollPosition();
          if (current.top !== last.top || current.remaining !== last.remaining) {
            last = current;
            stableSince = performance.now();
          }
          return reached(current, before) && performance.now() - stableSince >= 150;
        }, {
          message: `${label} ${gesture} reaches the expected scroll position and settles (started at ${before.top})`,
          intervals: [50],
        }).toBe(true);
      };
      await captureSmokeEvidence(page, testInfo, `timeline-${label}-top.png`, {
        fullPage: true, attachment: `timeline-${label}-top`,
      });
      await scroller.focus();
      await nativeScroll('PageDown', () => scroller.press('PageDown'), (current, before) => current.top > before.top);
      await expect.poll(() => scroller.evaluate((node) => node.scrollTop)).toBeGreaterThan(0);
      await nativeScroll('Home', () => scroller.press('Home'), ({ top }) => top === 0);
      await expect.poll(() => scroller.evaluate((node) => node.scrollTop)).toBe(0);

      // Position the frame before hit-testing, not between mouse movement and
      // wheel input. Locator hover waits for the scroller to receive the point
      // in the committed viewport instead of guessing from a stale box.
      await shell.evaluate((node) => node.scrollIntoView({ block: 'start', behavior: 'instant' }));
      const position = { x: 72, y: 180 };
      await scroller.hover({ position });
      const heading = await page.locator('.activity-matrix-axis-viewport').boundingBox();
      const { x, y } = await scroller.evaluate((node, offset) => {
        const bounds = node.getBoundingClientRect();
        return { x: bounds.left + offset.x, y: bounds.top + offset.y };
      }, position);
      expect(await scroller.evaluate((node, point) => node.contains(document.elementFromPoint(point.x, point.y)), { x, y }))
        .toBe(true);
      // Two real wheel ticks form one bounded gesture. Verify actual inner
      // scrolling; do not substitute a synthetic scrollTop or retry the test.
      await nativeScroll('wheel', async () => {
        await page.mouse.wheel(0, 75);
        await page.mouse.wheel(0, 75);
      }, (current, before) => current.top > before.top);
      await expect(shell).toHaveAttribute('data-more-rows', '');
      expect((await page.locator('.activity-matrix-axis-viewport').boundingBox()).y).toBe(heading.y);

      if (label === 'mobile') {
        const touch = await context.newCDPSession(page);
        const before = await scroller.evaluate((node) => node.scrollTop);
        await nativeScroll('touch', async () => {
          await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y, id: 1 }] });
          for (let step = 1; step <= 6; step += 1) {
            await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: y - step * 20, id: 1 }] });
          }
          await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
        }, (current, start) => current.top > start.top);
        await expect.poll(() => scroller.evaluate((node) => node.scrollTop)).toBeGreaterThan(before);
        await touch.detach();
      }

      await scroller.focus();
      await nativeScroll('End', () => scroller.press('End'), ({ remaining }) => remaining <= 1);
      await expect.poll(() => scroller.evaluate((node) => node.scrollHeight - node.clientHeight - node.scrollTop)).toBeLessThanOrEqual(1);
      await expect(shell).not.toHaveAttribute('data-more-rows');
      expect(await shell.evaluate((node) => getComputedStyle(node, '::after').opacity)).toBe('0');
      expect((await page.locator('.activity-matrix-axis-viewport').boundingBox()).y).toBe(heading.y);
      await captureSmokeEvidence(page, testInfo, `timeline-${label}-bottom.png`, {
        fullPage: true, attachment: `timeline-${label}-bottom`,
      });
      await nativeScroll('Home', () => scroller.press('Home'), ({ top }) => top === 0);
      await expect(shell).toHaveAttribute('data-more-rows', '');
      expect(await shell.evaluate((node) => getComputedStyle(node, '::after').pointerEvents)).toBe('none');
    });
  });
}

test('Event bundles retain direct Event interaction and reduce cleanly under filtering', async ({ page }) => {
  await page.goto('./timeline/');
  await expectExplorerReady(page);
  const corpus = await viewerCorpus(page);
  const geometry = await goldenGeometry();
  const eventById = new Map(corpus.events.map((event) => [event.id, event]));
  // The viewer's own shared search module derives filtering expectations; nothing is pinned.
  const matchesTerm = (id, term) => searchIndexMatches(
    createSearchIndex(explorerSearchFields(eventById.get(id)).map((field) => field.value)),
    [term],
  );

  // The bundle fixture is derived from the rendered Matrix and the source geometry it renders:
  // bundle membership, packing and band sizing are owned by the Node geometry contracts.
  const renderedBundles = await page.locator('[data-group="both"] [data-matrix-row]').evaluateAll((rows) => (
    rows.flatMap((row) => [...row.querySelectorAll('[data-matrix-bundle]')].map((bundle, index) => ({
      row: `${row.dataset.entityType}:${row.dataset.entityId}`,
      index,
      eventIds: [...bundle.querySelectorAll('[data-matrix-mark]')].map((mark) => mark.dataset.eventId),
    })))
  ));
  const sourceBundles = geometry.combinedRows.flatMap((row) => row.bundles.map((bundle, index) => ({
    row: `${row.entityType}:${row.entity.data.id}`,
    index,
    eventIds: bundle.eventIds,
    source: bundle,
  })));
  expect(renderedBundles).toEqual(sourceBundles.map(({ row, index, eventIds }) => ({ row, index, eventIds })));
  const fixture = sourceBundles.find(({ source }) => source.mode === 'period' && source.eventIds.length >= 3);
  expect(fixture, 'the corpus must supply a multi-member period bundle').toBeTruthy();

  const bundle = matrixBundle(page, fixture);
  const bundledIds = fixture.eventIds;
  await expect(bundle).toBeVisible();
  expect(await visibleMemberIds(bundle)).toEqual(bundledIds);
  await expect(bundle.locator('[data-matrix-mark]')).toHaveCount(bundledIds.length);
  await expect(page.locator('[data-cluster-count], [data-detail-cluster], .is-cluster, .is-mixed')).toHaveCount(0);

  // A period bundle sits inside the bucket band that contains every member year: in the source
  // geometry, and in the painted Matrix, where its centre falls inside that band's axis label.
  const bundledYears = bundledIds.map((id) => Number(eventById.get(id).start.slice(0, 4)));
  const containingBand = geometry.timeBands.find(({ startYear, endYear }) => (startYear === undefined
    ? bundledYears.every((year) => year <= endYear)
    : bundledYears.every((year) => year >= startYear && year <= endYear)));
  expect(containingBand, `no current band contains ${bundledYears.join(', ')}`).toBeTruthy();
  expect(fixture.source.timeBandKeys).toEqual([containingBand.key]);
  const bandBounds = await page.locator(`[data-activity-time-band][data-time-band="${containingBand.key}"]`).boundingBox();
  const bundleBounds = await bundle.boundingBox();
  const bundleCentre = bundleBounds.x + (bundleBounds.width / 2);
  expect(bundleCentre, 'period bundle centre lies inside its band').toBeGreaterThanOrEqual(bandBounds.x - 1);
  expect(bundleCentre, 'period bundle centre lies inside its band').toBeLessThanOrEqual(bandBounds.x + bandBounds.width + 1);

  // The painted members form the packed grid at the shared design constants (18px cells, 2px gaps).
  const painted = await paintedBundleGrid(bundle);
  expect(painted.columns).toBe(fixture.source.columnCount);
  expect(painted.rows).toBe(fixture.source.rowCount);
  expect(painted.rows).toBe(Math.ceil(bundledIds.length / painted.columns));
  expect(Math.abs(painted.width - ((painted.columns * 18) + ((painted.columns - 1) * 2)))).toBeLessThanOrEqual(0.5);

  const memberKinds = bundledIds.map((id) => eventById.get(id).kind);
  await expect(bundle.locator('[data-matrix-mark].event-kind-technical'))
    .toHaveCount(memberKinds.filter((kind) => kind === 'technical').length);
  await expect(bundle.locator('[data-matrix-mark].event-kind-organizational'))
    .toHaveCount(memberKinds.filter((kind) => kind === 'organizational').length);
  const bundleKindShapes = await page.locator('[data-group="both"]').evaluate((group) => {
    const technical = group.querySelector('[data-matrix-mark].event-kind-technical .timeline-glyph');
    const organizational = group.querySelector('[data-matrix-mark].event-kind-organizational .timeline-glyph');
    return {
      technicalRadius: getComputedStyle(technical).borderRadius,
      organizationalRadius: getComputedStyle(organizational).borderRadius,
    };
  });
  expect(bundleKindShapes.technicalRadius).not.toBe(bundleKindShapes.organizationalRadius);

  // Every bundle member stays directly selectable.
  for (const id of bundledIds) {
    const member = bundle.locator(`[data-matrix-mark][data-event-id="${id}"]`);
    await member.click();
    await expect(member).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-detail-event]')).toHaveAttribute('href', `${basePath}events/${id}/`);
  }

  // CSS geometry inputs plus the painted rectangle relative to the bundle's own track.
  const bundleGeometry = () => bundle.evaluate((node) => {
    const bounds = node.getBoundingClientRect();
    const track = node.closest('.activity-row-track').getBoundingClientRect();
    const round = (value) => Math.round(value * 100) / 100;
    return {
      style: node.getAttribute('style'),
      painted: [bounds.left - track.left, bounds.top - track.top, bounds.width, bounds.height].map(round),
    };
  });
  const immutableGeometry = await bundleGeometry();

  // Filtering reduces the bundle to exactly the matching members, and to one member — centred
  // in its bundle — for a term only that member carries.
  const isolating = bundledIds
    .flatMap((id) => searchTerms(`${eventById.get(id).headline} ${eventById.get(id).fact}`)
      .filter((token) => token.length >= 8)
      .map((token) => ({ token, id })))
    .find(({ token }) => bundledIds.filter((other) => matchesTerm(other, token)).length === 1);
  expect(isolating, 'the fixture bundle must expose a term that isolates one member').toBeTruthy();

  await page.locator('[data-search]').fill(isolating.token);
  await expect.poll(() => visibleMemberIds(bundle)).toEqual([isolating.id]);
  await expect(bundle.locator('[data-matrix-mark]:visible')).toHaveCount(1);
  expect(await bundleGeometry()).toEqual(immutableGeometry);
  const centeredSingle = await bundle.evaluate((node) => {
    const bundleBounds = node.getBoundingClientRect();
    const memberBounds = node.querySelector('[data-matrix-mark]:not([hidden])').getBoundingClientRect();
    return Math.abs((bundleBounds.left + bundleBounds.width / 2) - (memberBounds.left + memberBounds.width / 2));
  });
  expect(centeredSingle).toBeLessThanOrEqual(1);

  const absentToken = ['nomatchprobezz', 'qzqxqzqx', 'zxzxzxzx']
    .find((candidate) => bundledIds.every((id) => !matchesTerm(id, candidate)));
  expect(absentToken, 'a term absent from the bundle must exist').toBeTruthy();
  await page.locator('[data-search]').fill(absentToken);
  await expect.poll(() => visibleMemberIds(bundle)).toEqual([]);
  await expect(bundle.locator('[data-matrix-mark]:visible')).toHaveCount(0);
  await expect(bundle).toBeHidden();
  expect((await bundleGeometry()).style).toBe(immutableGeometry.style);

  await page.locator('[data-search]').fill('');
  await expect(bundle).toBeVisible();
  expect(await bundleGeometry()).toEqual(immutableGeometry);
  const sharedEventId = (await Promise.all(corpus.events
    .filter((event) => event.companies.length + event.people.length > 1)
    .map(async ({ id }) => ((await page.locator(`[data-matrix-mark][data-event-id="${id}"]:visible`).count()) > 1
      ? id
      : null))))
    .find(Boolean);
  expect(sharedEventId, 'the corpus must render a shared Event in more than one lane').toBeTruthy();
  const containingMarks = page.locator(`[data-matrix-mark][data-event-id="${sharedEventId}"]:visible`);
  expect(await containingMarks.count()).toBeGreaterThan(1);
  await containingMarks.first().click();
  await expect.poll(() => containingMarks.evaluateAll((marks) => (
    marks.every((mark) => mark.getAttribute('aria-pressed') === 'true')
  ))).toBe(true);

  const independentKindShapes = await bundle.evaluate((node) => {
    const members = [...node.querySelectorAll('[data-matrix-mark]')];
    members[1].classList.remove('event-kind-technical');
    members[1].classList.add('event-kind-organizational');
    return members.map((member) => {
      const glyphStyle = getComputedStyle(member.querySelector('.timeline-glyph'));
      return {
        borderRadius: glyphStyle.borderRadius,
        background: glyphStyle.backgroundColor,
      };
    });
  });
  expect(independentKindShapes[0]).not.toEqual(independentKindShapes[1]);
});

test('recent-activity row ordering and alphabetical Company picker stay filter-stable', async ({ page }) => {
  const golden = await loadGoldenCorpus();
  const { companies } = golden;
  const geometry = buildActivityMatrixGeometry(golden.events, golden.companies, golden.people);
  await page.goto('./timeline/');
  await expectExplorerReady(page);
  const viewerEvents = (await viewerCorpus(page)).events.map((event) => ({
    id: event.id,
    when: { start: event.start },
    companies: event.companies.map(({ id }) => id),
    people: event.people.map(({ id }) => id),
    peopleWithNames: event.people,
  }));
  const viewerPeople = [...new Map(viewerEvents.flatMap((event) => event.peopleWithNames)
    .map((person) => [person.id, person])).values()];
  const latestYear = Math.max(...viewerEvents.map((event) => Number(event.when.start.slice(0, 4))));
  const startTimestamp = (value) => {
    const [year, month = '01', day = '01'] = value.split('-').map(Number);
    return Date.UTC(year, month - 1, day);
  };
  const compareActivity = (left, right) => (
    right.recent3 - left.recent3
    || right.recent5 - left.recent5
    || right.latestTimestamp - left.latestTimestamp
    || right.total - left.total
    || left.name.localeCompare(right.name, 'en')
    || left.id.localeCompare(right.id, 'en')
    || left.entityType.localeCompare(right.entityType, 'en')
  );
  const expectedCompanies = companies.map(({ data: company }) => {
    const linked = viewerEvents.filter((event) => event.companies.includes(company.id)).sort((left, right) => (
      startTimestamp(right.when.start) - startTimestamp(left.when.start) || left.id.localeCompare(right.id, 'en')
    ));
    return {
      id: company.id,
      name: company.name,
      entityType: 'company',
      count: String(linked.length),
      recent3: linked.filter((event) => Number(event.when.start.slice(0, 4)) >= latestYear - 2).length,
      recent5: linked.filter((event) => Number(event.when.start.slice(0, 4)) >= latestYear - 4).length,
      latest: linked[0]?.when.start ?? '',
      latestTimestamp: linked[0] ? startTimestamp(linked[0].when.start) : Number.NEGATIVE_INFINITY,
      total: linked.length,
    };
  }).filter(({ total }) => total > 0).sort(compareActivity);
  const expectedPicker = expectedCompanies
    .map(({ id, name, count }) => ({ id, name, count }))
    .sort((left, right) => left.name.localeCompare(right.name, 'en') || left.id.localeCompare(right.id, 'en'));
  const expectedIds = expectedCompanies.map(({ id }) => id);
  // Comparator correctness and rank ordering are owned by tests/golden/activity-order.test.ts.
  expect(expectedIds, 'the corpus must supply active Companies').not.toHaveLength(0);
  const expectedPeople = viewerPeople.map((person) => {
    const linked = viewerEvents.filter((event) => event.people.includes(person.id)).sort((left, right) => (
      startTimestamp(right.when.start) - startTimestamp(left.when.start) || left.id.localeCompare(right.id, 'en')
    ));
    return {
      id: person.id,
      name: person.name,
      entityType: 'person',
      recent3: linked.filter((event) => Number(event.when.start.slice(0, 4)) >= latestYear - 2).length,
      recent5: linked.filter((event) => Number(event.when.start.slice(0, 4)) >= latestYear - 4).length,
      latest: linked[0]?.when.start ?? '',
      latestTimestamp: linked[0] ? startTimestamp(linked[0].when.start) : Number.NEGATIVE_INFINITY,
      total: linked.length,
    };
  }).filter(({ total }) => total > 0).sort(compareActivity);
  const expectedCombined = [...expectedCompanies, ...expectedPeople].sort(compareActivity);
  expect(expectedPeople.length, 'the corpus must supply active People').toBeGreaterThan(0);

  const pickerOrder = () => page.locator('[data-company-options] label').evaluateAll((labels) => labels.map((label) => ({
    id: label.querySelector('input')?.value,
    name: label.querySelector('span')?.textContent?.trim(),
    count: label.querySelector('small')?.textContent?.trim(),
  })));

  for (const path of ['./timeline/', './events/']) {
    await page.goto(path);
    await expectExplorerReady(page, path.includes('events') ? 'events' : 'timeline');
    expect(await pickerOrder()).toEqual(path.includes('events') ? [] : expectedPicker);
    await expect(page.locator('.company-records')).toHaveCount(0);

    await page.locator('[data-search]').fill('RNM');
    await expect.poll(() => new URL(page.url()).searchParams.get('q')).toBe('RNM');
    expect(await pickerOrder()).toEqual(path.includes('events') ? [] : expectedPicker);
  }

  await page.goto('./timeline/');
  await expectExplorerReady(page);
  const combinedRows = page.locator('[data-group="both"] [data-matrix-row]');
  const combinedRowData = await combinedRows.evaluateAll((nodes) => nodes.map((node) => ({
    id: node.getAttribute('data-entity-id'),
    entityType: node.getAttribute('data-entity-type'),
  })));
  expect(combinedRowData).toEqual(expectedCombined.map(({ id, entityType }) => ({ id, entityType })));
  // The ranking statistics are not echoed into the served markup. The geometry that renders this
  // order must report exactly the statistics derived independently from the served corpus.
  expect(geometry.combinedRows.map(({ entity, entityType, stats }) => ({
    id: entity.data.id,
    entityType,
    recent3: stats.recent3,
    recent5: stats.recent5,
    latest: stats.latestStart,
    total: stats.total,
  }))).toEqual(expectedCombined.map(({
    id, entityType, recent3, recent5, latest, total,
  }) => ({ id, entityType, recent3, recent5, latest, total })));
  expect(new Set(combinedRowData.map(({ entityType }) => entityType))).toEqual(new Set(['company', 'person']));
  expect(combinedRowData.filter(({ entityType }) => entityType === 'company').map(({ id }) => id)).toEqual(expectedIds);
  expect(combinedRowData.filter(({ entityType }) => entityType === 'person').map(({ id }) => id))
    .toEqual(expectedPeople.map(({ id }) => id));

  const expectedRecurringCombinedKeys = expectedCombined
    .filter(({ total }) => total >= 2)
    .map(({ entityType, id }) => `${entityType}:${id}`);
  const defaultVisibleCombinedKeys = await page.locator('[data-group="both"] [data-matrix-row]:visible')
    .evaluateAll((nodes) => nodes.map((node) => (
      `${node.getAttribute('data-entity-type')}:${node.getAttribute('data-entity-id')}`
    )));
  expect(defaultVisibleCombinedKeys).toEqual(expectedRecurringCombinedKeys);

  await page.locator('[data-search]').fill('RNM');
  const visibleAfterSearch = await page.locator('[data-group="both"] [data-matrix-row]:visible')
    .evaluateAll((nodes) => nodes.map((node) => (
      `${node.getAttribute('data-entity-type')}:${node.getAttribute('data-entity-id')}`
    )));
  const expectedCombinedKeys = expectedCombined.map(({ entityType, id }) => `${entityType}:${id}`);
  expect(visibleAfterSearch).toEqual(expectedCombinedKeys.filter((key) => visibleAfterSearch.includes(key)));

  await page.locator('[data-search]').fill('');
  await page.locator('[data-search]').fill('verification');
  const visiblePeople = await page.locator('[data-group="both"] [data-matrix-row][data-entity-type="person"]:visible')
    .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-entity-id')));
  expect(visiblePeople).toEqual(expectedPeople.map(({ id }) => id).filter((id) => visiblePeople.includes(id)));
});

test('global Activity Matrix renders the validated geometry without visual bundle overlaps', { tag: '@core-golden' }, async ({ page }) => {
  const corpus = await loadGoldenCorpus();
  const geometry = buildActivityMatrixGeometry(corpus.events, corpus.companies, corpus.people);
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('./timeline/');
  await expectExplorerReady(page);

  // Node contracts own projection, boundary grouping and packing (including member placement,
  // bundle windows, displacement and collision widths). This checks the integration boundary:
  // source geometry reaches the served CSS inputs intact and the browser paints it as modeled.
  const percent = (pixels) => (pixels / geometry.trackWidth) * 100;
  const close = (actual, expected, label) => expect(Math.abs(actual - expected), label).toBeLessThanOrEqual(1e-9);
  const shell = await page.locator('.activity-matrix-shell').evaluate((node, count) => ({
    trackWidth: node.style.getPropertyValue('--matrix-track-min-width').trim(),
    guides: Array.from({ length: count }, (_, index) => (
      Number.parseFloat(node.style.getPropertyValue(`--guide-${index + 1}`))
    )),
  }), geometry.boundaries.length);
  expect(shell.trackWidth).toBe(`${geometry.trackWidth}px`);
  shell.guides.forEach((value, index) => close(value, percent(geometry.boundaries[index].xPx), `guide ${index}`));
  await expect(page.locator('[data-timeline-segment]')).toHaveCount(0);

  const axis = await page.locator('.activity-axis-track').evaluate((track) => {
    const frame = track.getBoundingClientRect();
    return {
      width: frame.width,
      bands: [...track.querySelectorAll('[data-activity-time-band]')].map((node) => {
        const bounds = node.getBoundingClientRect();
        return {
          key: node.dataset.timeBand,
          label: node.textContent,
          ariaLabel: node.title,
          start: Number.parseFloat(node.style.getPropertyValue('--band-start')),
          width: Number.parseFloat(node.style.getPropertyValue('--band-width')),
          paintedLeft: bounds.left - frame.left,
          paintedWidth: bounds.width,
        };
      }),
      guides: [...track.querySelectorAll('.activity-guides span')].map((guide) => guide.getBoundingClientRect().left - frame.left),
    };
  });
  expect(axis.bands.map(({ key, label, ariaLabel }) => ({ key, label, ariaLabel })))
    .toEqual(geometry.timeBands.map(({ key, label, ariaLabel }) => ({ key, label, ariaLabel })));
  axis.bands.forEach((band, index) => {
    const source = geometry.timeBands[index];
    close(band.start, percent(source.startPx), `${band.key} start input`);
    close(band.width, percent(source.widthPx), `${band.key} width input`);
    expect(Math.abs(band.paintedLeft - ((percent(source.startPx) / 100) * axis.width)), `${band.key} painted left`).toBeLessThanOrEqual(1);
    expect(Math.abs(band.paintedWidth - ((percent(source.widthPx) / 100) * axis.width)), `${band.key} painted width`).toBeLessThanOrEqual(1);
  });
  expect(axis.guides).toHaveLength(geometry.boundaries.length);
  axis.guides.forEach((left, index) => {
    expect(Math.abs(left - ((percent(geometry.boundaries[index].xPx) / 100) * axis.width)), `guide ${index} painted`).toBeLessThanOrEqual(1);
  });
  await expect(page.locator('.activity-axis-track .activity-guides .is-zone-boundary, .activity-zone-label')).toHaveCount(0);
  await expect(page.locator('.activity-axis-track')).toHaveAttribute('aria-label',
    `Activity Matrix time bands: ${geometry.timeBands.map(({ ariaLabel }) => ariaLabel).join(', ')}. Newest is left.`);

  const rows = await page.locator('[data-matrix-row]').evaluateAll((nodes) => nodes.map((node) => {
    const track = node.querySelector('.activity-row-track');
    const frame = track.getBoundingClientRect();
    const visible = !node.hidden;
    return {
      lane: `${node.getAttribute('data-lane-type')}:${node.getAttribute('data-entity-id')}`,
      visible,
      height: Number.parseFloat(node.style.getPropertyValue('--matrix-row-height')),
      paintedHeight: node.getBoundingClientRect().height,
      borderBottom: getComputedStyle(node).borderBottomWidth,
      baselineContent: getComputedStyle(track, '::before').content,
      trackWidth: frame.width,
      bundles: [...node.querySelectorAll('[data-matrix-bundle]')].map((bundle) => {
        const bounds = bundle.getBoundingClientRect();
        const marks = [...bundle.querySelectorAll('[data-matrix-mark]')];
        const perRow = new Map();
        const memberOutside = marks.some((mark) => {
          const rect = mark.getBoundingClientRect();
          const top = Math.round(rect.top);
          perRow.set(top, (perRow.get(top) ?? 0) + 1);
          return rect.left < bounds.left - 0.5 || rect.right > bounds.right + 0.5
            || rect.top < bounds.top - 0.5 || rect.bottom > bounds.bottom + 0.5;
        });
        return {
          ids: marks.map((mark) => mark.getAttribute('data-event-id')),
          x: Number.parseFloat(bundle.style.getPropertyValue('--bundle-x')),
          top: Number.parseFloat(bundle.style.getPropertyValue('--bundle-top')),
          height: Number.parseFloat(bundle.style.getPropertyValue('--bundle-height')),
          width: Number.parseFloat(bundle.style.getPropertyValue('--bundle-width')),
          painted: visible ? {
            centre: bounds.left + (bounds.width / 2) - frame.left,
            top: bounds.top - frame.top,
            width: bounds.width,
            height: bounds.height,
            columns: Math.max(...perRow.values()),
            rows: perRow.size,
            memberOutside,
          } : null,
        };
      }),
    };
  }));
  expect(rows.map(({ lane, height, borderBottom, baselineContent, bundles }) => ({
    lane,
    height,
    borderBottom,
    baselineContent,
    bundles: bundles.map(({ ids, top, height: bundleHeight, width }) => ({ ids, top, height: bundleHeight, width })),
  }))).toEqual(geometry.combinedRows.map((row) => ({
    lane: `${row.entityType}:${row.entity.data.id}`,
    height: row.height,
    borderBottom: '1px',
    baselineContent: 'none',
    bundles: row.bundles.map((bundle) => ({
      ids: bundle.eventIds, top: bundle.top, height: bundle.height, width: bundle.bundleWidthPx,
    })),
  })));

  let paintedBundles = 0;
  rows.forEach((row, rowIndex) => {
    const sourceRow = geometry.combinedRows[rowIndex];
    if (row.visible) expect(Math.abs(row.paintedHeight - sourceRow.height), `${row.lane} painted height`).toBeLessThanOrEqual(0.5);
    row.bundles.forEach((bundle, bundleIndex) => {
      const source = sourceRow.bundles[bundleIndex];
      const label = `${row.lane} bundle ${bundleIndex}`;
      close(bundle.x, source.x, `${label} x input`);
      if (!bundle.painted) return;
      paintedBundles += 1;
      expect(Math.abs(bundle.painted.centre - ((source.x / 100) * row.trackWidth)), `${label} painted centre`).toBeLessThanOrEqual(1);
      expect(Math.abs(bundle.painted.top - source.top), `${label} painted top`).toBeLessThanOrEqual(0.5);
      expect(Math.abs(bundle.painted.width - source.bundleWidthPx), `${label} painted width`).toBeLessThanOrEqual(0.5);
      expect(Math.abs(bundle.painted.height - source.height), `${label} painted height`).toBeLessThanOrEqual(0.5);
      expect(bundle.painted.columns, `${label} painted columns`).toBe(source.columnCount);
      expect(bundle.painted.rows, `${label} painted rows`).toBe(source.rowCount);
      expect(bundle.painted.memberOutside, `${label} members stay inside the bundle`).toBe(false);
    });
  });
  expect(paintedBundles, 'the default Matrix paints bundles').toBeGreaterThan(0);

  const visualOverlaps = await page.locator('[data-group="both"] [data-matrix-row]:visible').evaluateAll((nodes) => (
    nodes.flatMap((row) => {
      const bundles = [...row.querySelectorAll('[data-matrix-bundle]:not([hidden])')]
        .map((bundle) => bundle.getBoundingClientRect());
      const overlaps = [];
      for (let left = 0; left < bundles.length; left += 1) {
        for (let right = left + 1; right < bundles.length; right += 1) {
          if (bundles[left].left < bundles[right].right - 0.5
            && bundles[left].right > bundles[right].left + 0.5
            && bundles[left].top < bundles[right].bottom - 0.5
            && bundles[left].bottom > bundles[right].top + 0.5) {
            overlaps.push(row.getAttribute('data-entity-id'));
          }
        }
      }
      return overlaps;
    })
  ));
  expect(visualOverlaps).toEqual([]);

  // The served Matrix carries only the hooks needed for selection, filtering and accessibility;
  // geometry reaches the DOM through CSS custom properties, never debug attributes.
  const attributes = await page.locator('[data-activity-matrix-surface]').evaluate((surface) => {
    const names = (selector) => [...new Set([...document.querySelectorAll(selector)]
      .flatMap((node) => node.getAttributeNames()))].filter((name) => name !== 'hidden').sort();
    return {
      bands: names('[data-activity-time-band]'),
      rows: names('[data-matrix-row]'),
      labels: names('.matrix-entity-label'),
      bundles: names('[data-matrix-bundle]'),
      marks: names('[data-matrix-mark]'),
      hiddenDuplicates: surface.querySelectorAll('[data-matrix-mark] .visually-hidden').length,
    };
  });
  expect(attributes).toEqual({
    bands: ['class', 'data-activity-time-band', 'data-time-band', 'style', 'title'],
    rows: ['class', 'data-entity-id', 'data-entity-type', 'data-lane', 'data-lane-type', 'data-matrix-row', 'data-singleton', 'style'],
    labels: ['aria-label', 'class', 'href', 'title'],
    bundles: ['class', 'data-matrix-bundle', 'style'],
    marks: ['aria-label', 'aria-pressed', 'class', 'data-event-id', 'data-event-mark', 'data-matrix-mark', 'type'],
    hiddenDuplicates: 0,
  });

  // Each mark's accessible name is its own aria-label, derived from the served Event.
  const served = new Map((await viewerCorpus(page)).events.map((event) => [event.id, event]));
  const markLabels = await page.locator('[data-matrix-mark]').evaluateAll((marks) => marks.map((mark) => ({
    id: mark.getAttribute('data-event-id'),
    label: mark.getAttribute('aria-label'),
  })));
  expect(markLabels.length).toBeGreaterThan(0);
  for (const { id, label } of markLabels) {
    const event = served.get(id);
    expect(label, `${id} accessible name`).toBe(`${event.when} · ${event.kindLabel} · ${event.headline}`);
  }
  const sample = markLabels[0];
  await expect(page.getByRole('button', { name: sample.label, exact: true }).first()).toHaveAttribute('data-event-id', sample.id);
});

test('global Matrix uses the corpus domain while context Timelines retain derived historical ranges', async ({ page }) => {
  await page.goto('./timeline/');
  await expectExplorerReady(page);
  const globalCorpus = await viewerCorpus(page);
  // The Matrix domain is projected in Node from the source corpus; it must span exactly the
  // served corpus years.
  expect((await goldenGeometry()).domain)
    .toEqual({ oldestYear: globalCorpus.oldestYear, latestYear: globalCorpus.latestYear });
  // The progressive band labels are derived from the current latest corpus year.
  await expect(page.locator('[data-activity-time-band]')).toHaveText([
    String(globalCorpus.latestYear),
    String(globalCorpus.latestYear - 1),
    String(globalCorpus.latestYear - 2),
    String(globalCorpus.latestYear - 3),
    `${globalCorpus.latestYear - 6}–${globalCorpus.latestYear - 4}`,
    `${globalCorpus.latestYear - 11}–${globalCorpus.latestYear - 7}`,
    `≤${globalCorpus.latestYear - 12}`,
  ]);

  await page.goto('./companies/apple/');
  await expectExplorerReady(page);
  await expect(page.locator('.desktop-timeline')).toBeVisible();
  await expect(page.locator('[data-activity-matrix-surface]')).toHaveCount(0);
  // A context Timeline derives its historical segment label from its own Events.
  const contextCorpus = await viewerCorpus(page);
  const historicalCutoff = 2020;
  const oldestHistoricalYear = Math.min(
    ...contextCorpus.events.map((event) => Number(event.start.slice(0, 4))).filter((year) => year <= historicalCutoff),
  );
  const expectedHistoricalLabel = oldestHistoricalYear < historicalCutoff
    ? `${historicalCutoff}–${oldestHistoricalYear}`
    : String(historicalCutoff);
  await expect(page.locator('[data-timeline-segment][data-segment-key="through-2020"]'))
    .toHaveAttribute('data-segment-label', expectedHistoricalLabel);
});

test('Search and Company filter never change Matrix geometry or row order', async ({ page }) => {
  await page.goto('./timeline/');
  await expectExplorerReady(page);

  // CSS geometry inputs for every node, plus painted rectangles relative to their own track
  // for nodes that remain rendered. Filtering may hide nodes but never moves or resizes them.
  const geometry = () => page.locator('[data-timeline-root]').evaluate((root) => {
    const round = (value) => Math.round(value * 100) / 100;
    const relative = (node, frame) => {
      if (node.closest('[hidden]')) return null;
      const bounds = node.getBoundingClientRect();
      const origin = frame.getBoundingClientRect();
      return [bounds.left - origin.left, bounds.top - origin.top, bounds.width, bounds.height].map(round);
    };
    const axis = root.querySelector('.activity-axis-track');
    return {
      shell: root.querySelector('.activity-matrix-shell').getAttribute('style'),
      axisWidth: round(axis.getBoundingClientRect().width),
      bands: [...root.querySelectorAll('[data-activity-time-band]')].map((band) => ({
        key: band.getAttribute('data-time-band'),
        style: band.getAttribute('style'),
        painted: relative(band, axis),
      })),
      boundaries: [...axis.querySelectorAll('.activity-guides span')].map((boundary) => relative(boundary, axis)),
      lanes: [...root.querySelectorAll('[data-lane]')].map((lane) => ({
        key: `${lane.getAttribute('data-lane-type')}:${lane.getAttribute('data-entity-id')}`,
        style: lane.getAttribute('style'),
        painted: lane.hidden ? null : round(lane.getBoundingClientRect().height),
        guides: [...lane.querySelectorAll('.activity-guides span')]
          .map((guide) => relative(guide, lane.querySelector('.activity-row-track'))),
      })),
      bundles: [...root.querySelectorAll('[data-matrix-bundle]')].map((bundle) => ({
        lane: bundle.closest('[data-lane]')?.getAttribute('data-entity-id'),
        style: bundle.getAttribute('style'),
        members: [...bundle.querySelectorAll('[data-matrix-mark]')].map((member) => member.getAttribute('data-event-id')),
        painted: relative(bundle, bundle.closest('.activity-row-track')),
      })),
    };
  });
  // Compare painted values only where both states render the node; count what was compared.
  const comparable = (state, other) => {
    const both = (value, otherValue) => (value === null || otherValue === null ? null : value);
    const guides = (values, otherValues) => values.map((value, index) => both(value, otherValues[index]));
    return {
      ...state,
      lanes: state.lanes.map((lane, index) => ({
        ...lane,
        painted: both(lane.painted, other.lanes[index].painted),
        guides: guides(lane.guides, other.lanes[index].guides),
      })),
      bundles: state.bundles.map((bundle, index) => ({ ...bundle, painted: both(bundle.painted, other.bundles[index].painted) })),
    };
  };
  const expectInvariantGeometry = async (label) => {
    const current = await geometry();
    expect(comparable(current, initial), `${label}: geometry`).toEqual(comparable(initial, current));
    const compared = comparable(current, initial).bundles.filter(({ painted }) => painted !== null).length;
    expect(compared, `${label}: painted bundles compared`).toBeGreaterThan(0);
  };
  const initial = await geometry();
  const fullCombinedOrder = await page.locator('[data-group="both"] [data-matrix-row]')
    .evaluateAll((rows) => rows.map((row) => (
      `${row.getAttribute('data-entity-type')}:${row.getAttribute('data-entity-id')}`
    )));
  const expectStableCombinedSurvivors = async () => {
    const visible = await page.locator('[data-group="both"] [data-matrix-row]:visible')
      .evaluateAll((rows) => rows.map((row) => (
        `${row.getAttribute('data-entity-type')}:${row.getAttribute('data-entity-id')}`
      )));
    expect(visible).toEqual(fullCombinedOrder.filter((key) => visible.includes(key)));
  };

  expect(initial.bundles.every(({ painted }) => painted === null || painted.every(Number.isFinite))).toBe(true);

  await page.locator('[data-search]').fill('RNM');
  await expectInvariantGeometry('RNM');
  await expectStableCombinedSurvivors();
  await page.locator('[data-search]').fill('PLL');
  await expectInvariantGeometry('PLL');
  await expectStableCombinedSurvivors();

  await page.locator('[data-company-picker] summary').click();
  await page.locator('[data-company-options] input[value="apple"]').uncheck();
  await expectInvariantGeometry('without Apple');
  await expectStableCombinedSurvivors();
});

test('Activity Matrix axis and rows share temporal-track geometry at every responsive width', async ({ page }) => {
  const measure = () => page.locator('.activity-matrix-shell').evaluate((shell) => {
    const axisTrack = shell.querySelector('.activity-axis-track').getBoundingClientRect();
    const row = shell.querySelector('[data-group="both"] [data-matrix-row]:not([hidden])');
    const rowTrack = row.querySelector('.activity-row-track').getBoundingClientRect();
    const label = row.querySelector('.matrix-entity-label').getBoundingClientRect();
    const newestBand = shell.querySelector('[data-activity-time-band][data-time-band="year-2026"]').getBoundingClientRect();
    const axisGuides = [...shell.querySelectorAll('.activity-axis-track .activity-guides span')]
      .map((guide) => guide.getBoundingClientRect().left);
    const rowGuides = [...row.querySelectorAll('.activity-guides span')]
      .map((guide) => guide.getBoundingClientRect().left);
    return {
      axisLeft: axisTrack.left,
      axisWidth: axisTrack.width,
      rowLeft: rowTrack.left,
      rowWidth: rowTrack.width,
      labelRight: label.right,
      newestBandLeft: newestBand.left,
      axisHeight: axisTrack.height,
      axisGuides,
      rowGuides,
      documentClientWidth: document.documentElement.clientWidth,
      documentScrollWidth: document.documentElement.scrollWidth,
    };
  });
  const expectAligned = (geometry, label) => {
    expect(Math.abs(geometry.axisLeft - geometry.rowLeft), `${label} track left`).toBeLessThanOrEqual(1);
    expect(Math.abs(geometry.axisWidth - geometry.rowWidth), `${label} track width`).toBeLessThanOrEqual(1);
    expect(geometry.axisGuides).toHaveLength(geometry.rowGuides.length);
    geometry.axisGuides.forEach((axisGuide, index) => {
      expect(Math.abs(axisGuide - geometry.rowGuides[index]), `${label} guide ${index}`).toBeLessThanOrEqual(1);
    });
    expect(geometry.documentScrollWidth, `${label} page overflow`).toBe(geometry.documentClientWidth);
  };
  let referenceBundles;

  for (const viewport of [
    { width: 1440, height: 1000 },
    { width: 1280, height: 800 },
    { width: 390, height: 844 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto('./timeline/');
    await expectExplorerReady(page);
    const bundles = await page.locator('[data-group="both"] [data-matrix-bundle]').evaluateAll((nodes) => (
      nodes.map((bundle) => ({
        entity: bundle.closest('[data-matrix-row]').getAttribute('data-entity-id'),
        eventIds: [...bundle.querySelectorAll('[data-matrix-mark]')].map((mark) => mark.getAttribute('data-event-id')),
        style: bundle.getAttribute('style'),
      }))
    ));
    if (!referenceBundles) referenceBundles = bundles;
    else expect(bundles, `${viewport.width}px bundle geometry`).toEqual(referenceBundles);
    // Painted bundles sit at their proportional track position at every width.
    const misplaced = await page.locator('[data-group="both"] [data-matrix-row]:visible').evaluateAll((rows) => (
      rows.flatMap((row) => {
        const track = row.querySelector('.activity-row-track').getBoundingClientRect();
        return [...row.querySelectorAll('[data-matrix-bundle]:not([hidden])')].flatMap((bundle) => {
          const bounds = bundle.getBoundingClientRect();
          const expected = (Number.parseFloat(bundle.style.getPropertyValue('--bundle-x')) / 100) * track.width;
          const centre = bounds.left + (bounds.width / 2) - track.left;
          return Math.abs(centre - expected) > 1 ? [row.getAttribute('data-entity-id')] : [];
        });
      })
    ));
    expect(misplaced, `${viewport.width}px painted bundle positions`).toEqual([]);
    const initial = await measure();
    expectAligned(initial, `${viewport.width}px initial`);
    expect(initial.newestBandLeft, `${viewport.width}px 2026 band clears label column`)
      .toBeGreaterThanOrEqual(initial.labelRight - 1);
    expect(initial.axisHeight, `${viewport.width}px compact axis height`).toBe(36);


    if (viewport.width === 390) {
      const overlappingControls = await page.locator('[data-group="both"] [data-matrix-bundle]:visible')
        .evaluateAll((bundleNodes) => bundleNodes.flatMap((bundle) => {
          const controls = [...bundle.querySelectorAll('[data-matrix-mark]:not([hidden])')]
            .map((member) => member.getBoundingClientRect());
          const overlaps = [];
          for (let left = 0; left < controls.length; left += 1) {
            for (let right = left + 1; right < controls.length; right += 1) {
              if (controls[left].left < controls[right].right
                && controls[left].right > controls[right].left
                && controls[left].top < controls[right].bottom
                && controls[left].bottom > controls[right].top) overlaps.push(bundle.closest('[data-matrix-row]').getAttribute('data-entity-id'));
            }
          }
          return overlaps;
        }));
      expect(overlappingControls).toEqual([]);
      await page.locator('[data-timeline-scroll]').evaluate((scroller) => {
        scroller.scrollLeft = 200;
        scroller.dispatchEvent(new Event('scroll'));
      });
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => resolve())));
      expectAligned(await measure(), '390px scrolled');
    }
  }
});

test('Matrix fills available width, scrolls only its derived excess locally, and preserves initial-lens reveal behavior', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('./timeline/');
  await expectExplorerReady(page);

  const scroller = page.locator('[data-timeline-scroll]');
  await expect(scroller).toHaveAttribute('data-initial-scroll', 'complete');
  const initial = await scroller.evaluate((node) => ({
    clientWidth: node.clientWidth,
    scrollWidth: node.scrollWidth,
    scrollLeft: node.scrollLeft,
  }));
  expect(Math.abs(initial.scrollWidth - initial.clientWidth)).toBeLessThanOrEqual(1);
  expect(initial.scrollLeft).toBe(0);
  const bandVisibility = await page.locator('.activity-matrix-shell').evaluate((node) => {
    const scroller = node.getBoundingClientRect();
    return [...node.querySelectorAll('[data-activity-time-band]')].map((band) => {
      const bounds = band.getBoundingClientRect();
      return bounds.left >= scroller.left && bounds.right <= scroller.right;
    });
  });
  expect(bandVisibility.every(Boolean)).toBe(true);
  expect(await page.locator('[data-timeline-scroll] [data-detail]').count()).toBe(0);
  await expect(page.locator('[data-detail]')).toBeVisible();

  const documentWidth = await page.evaluate(() => ({
    clientWidth: document.documentElement.clientWidth,
    scrollWidth: document.documentElement.scrollWidth,
  }));
  expect(documentWidth.scrollWidth).toBe(documentWidth.clientWidth);

  // A bounded Matrix can make the document too short to scroll its heading to y=0.
  const expectedStickyTop = await page.locator('.activity-matrix-shell').evaluate((node) => {
    document.documentElement.style.scrollBehavior = 'auto';
    const documentTop = node.getBoundingClientRect().top + window.scrollY;
    const maximumScroll = document.documentElement.scrollHeight - window.innerHeight;
    window.scrollTo(0, 800);
    return Math.max(documentTop - Math.min(800, maximumScroll), 0);
  });
  await expect.poll(() => page.locator('.activity-matrix-axis-viewport').evaluate((node, expected) => (
    Math.abs(node.getBoundingClientRect().top - expected)
  ), expectedStickyTop)).toBeLessThanOrEqual(1);
  const stickyAxis = await page.locator('.activity-matrix-axis-viewport').evaluate((node) => ({
    position: getComputedStyle(node).position,
    top: node.getBoundingClientRect().top,
  }));
  expect(stickyAxis.position).toBe('sticky');
  expect(Math.abs(stickyAxis.top - expectedStickyTop)).toBeLessThanOrEqual(1);
  await page.evaluate(() => scrollTo(0, 0));

  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('./timeline/');
  await expectExplorerReady(page);
  const medium = await scroller.evaluate((node) => {
    const shell = node.closest('.activity-matrix-shell');
    const labelWidth = Number.parseFloat(getComputedStyle(shell).getPropertyValue('--matrix-label-width'));
    const trackWidth = Number.parseFloat(shell.style.getPropertyValue('--matrix-track-min-width'));
    return {
      localOverflow: node.scrollWidth - node.clientWidth,
      expectedDerivedOverflow: Math.max(0, (labelWidth + trackWidth) - node.clientWidth),
      pageClientWidth: document.documentElement.clientWidth,
      pageScrollWidth: document.documentElement.scrollWidth,
    };
  });
  expect(medium.localOverflow).toBe(medium.expectedDerivedOverflow);
  expect(medium.pageScrollWidth).toBe(medium.pageClientWidth);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('./timeline/');
  await expectExplorerReady(page);
  const narrow = await scroller.evaluate((node) => ({ clientWidth: node.clientWidth, scrollWidth: node.scrollWidth }));
  expect(narrow.scrollWidth).toBeGreaterThan(narrow.clientWidth);
  const label = page.locator('[data-group="both"] [data-matrix-row]:visible').first().locator('.matrix-entity-label');
  const labelLeft = (await label.boundingBox()).x;
  const userPosition = await scroller.evaluate((node) => {
    node.scrollLeft = Math.max((node.scrollWidth - node.clientWidth) / 2, 1);
    return node.scrollLeft;
  });
  expect(userPosition).toBeGreaterThan(0);
  expect(Math.abs((await label.boundingBox()).x - labelLeft)).toBeLessThanOrEqual(1);
  await page.locator('[data-search]').fill('RNM');
  expect(Math.abs(await scroller.evaluate((node) => node.scrollLeft) - userPosition)).toBeLessThanOrEqual(1);
  await page.locator('[data-company-picker] summary').click();
  await page.locator('[data-company-options] input[value="apple"]').uncheck();
  expect(Math.abs(await scroller.evaluate((node) => node.scrollLeft) - userPosition)).toBeLessThanOrEqual(1);

  await page.goto('./timeline/?q=Bringing%20Continuous%20Domain');
  await expectExplorerReady(page);
  await expect(page.locator('[data-timeline-scroll]')).toHaveAttribute(
    'data-initial-reveal',
    'cadence-2012-real-valued-systemverilog-coverage',
  );
  expect(await page.locator('[data-timeline-scroll]').evaluate((node) => node.scrollLeft)).toBeGreaterThan(0);
});

test('global Matrix sticky labels occlude active marks without clearing selection', async ({ page }) => {
  await page.setViewportSize({ width: 800, height: 900 });
  await page.goto('./timeline/');
  await expectExplorerReady(page);

  // The lane under test is derived: the contract needs a mark whose current position can
  // actually be scrolled behind its sticky label, which depends on corpus density.
  const stickyRow = await ensureScrollableStickyCandidate(page, {
    labelSelector: '.matrix-entity-label',
    markSelector: '[data-matrix-mark]',
  });
  expect(stickyRow, 'a lane must expose a mark that can be scrolled behind its sticky label').toBeTruthy();

  await expectStickyLabelToOccludeActiveMark(page, {
    rowSelector: stickyRow.rowSelector,
    labelSelector: '.matrix-entity-label',
    markSelector: '[data-matrix-mark]',
  });

  const axisPaintOrder = await page.locator('.activity-matrix-shell').evaluate(async (shell) => {
    const axis = shell.querySelector('.activity-matrix-axis-viewport');
    const axisMask = shell.querySelector('.matrix-axis-spacer');
    const rowLabel = shell.querySelector('[data-matrix-row][data-entity-id="apple"] .matrix-entity-label');
    const rowDocumentTop = window.scrollY + rowLabel.getBoundingClientRect().top;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, rowDocumentTop);
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

    const axisBounds = axisMask.getBoundingClientRect();
    const labelBounds = rowLabel.getBoundingClientRect();
    const overlap = {
      left: Math.max(axisBounds.left, labelBounds.left),
      right: Math.min(axisBounds.right, labelBounds.right),
      top: Math.max(axisBounds.top, labelBounds.top),
      bottom: Math.min(axisBounds.bottom, labelBounds.bottom),
    };
    const point = {
      x: (overlap.left + overlap.right) / 2,
      y: (overlap.top + overlap.bottom) / 2,
    };
    const topmost = document.elementFromPoint(point.x, point.y);
    return {
      axisPosition: getComputedStyle(axis).position,
      overlapWidth: overlap.right - overlap.left,
      overlapHeight: overlap.bottom - overlap.top,
      topmostIsAxis: topmost === axisMask || axisMask.contains(topmost),
    };
  });
  expect(axisPaintOrder.axisPosition).toBe('sticky');
  expect(axisPaintOrder.overlapWidth).toBeGreaterThan(0);
  expect(axisPaintOrder.overlapHeight).toBeGreaterThan(0);
  expect(axisPaintOrder.topmostIsAxis, 'sticky Matrix axis remains above sticky row labels').toBe(true);
});

test('global Matrix is one accessible interleaved view with restrained entity colors', async ({ page }) => {
  await page.goto('./timeline/');
  await expectExplorerReady(page);

  await expect(page.locator('[data-view]')).toHaveCount(0);
  await expect(page.locator('[data-group="both"]')).toBeVisible();
  await expect(page.locator('.activity-matrix-group')).toHaveCount(1);
  await expect(page.locator('[data-group="companies"], [data-group="people"]')).toHaveCount(0);
  await expect(page.locator('.lane-group-row, .lane-group-label, [data-group-label]')).toHaveCount(0);
  const visualGrammar = await page.locator('[data-group="both"] [data-matrix-row]:visible').first().evaluate((row) => {
    const rowStyle = getComputedStyle(row);
    const trackStyle = getComputedStyle(row.querySelector('.activity-row-track'), '::before');
    const guideStyle = getComputedStyle(row.querySelector('.activity-guides span'));
    const labelStyle = getComputedStyle(row.querySelector('.matrix-entity-label'));
    const mark = row.querySelector('[data-matrix-mark]');
    const glyph = mark.querySelector('.timeline-glyph');
    return {
      rowHeight: row.getBoundingClientRect().height,
      rowBorder: rowStyle.borderBottomWidth,
      baselineContent: trackStyle.content,
      guideBorder: guideStyle.borderLeftWidth,
      guideStyle: guideStyle.borderLeftStyle,
      labelWhiteSpace: labelStyle.whiteSpace,
      labelOverflow: labelStyle.overflow,
      labelTextOverflow: labelStyle.textOverflow,
      hitWidth: mark.getBoundingClientRect().width,
      glyphWidth: parseFloat(getComputedStyle(glyph).width),
    };
  });
  expect(visualGrammar.rowHeight).toBeGreaterThanOrEqual(28);
  expect(visualGrammar.rowBorder).toBe('1px');
  expect(visualGrammar.baselineContent).toBe('none');
  expect(visualGrammar.guideBorder).toBe('1px');
  expect(visualGrammar.guideStyle).toBe('solid');
  expect(visualGrammar.labelWhiteSpace).toBe('nowrap');
  expect(visualGrammar.labelOverflow).toBe('hidden');
  expect(visualGrammar.labelTextOverflow).toBe('ellipsis');
  expect(visualGrammar.hitWidth).toBe(18);
  expect(visualGrammar.glyphWidth).toBe(9);
  const longLabel = page.locator('[data-group="both"] [data-matrix-row][data-entity-id="cadence"] .matrix-entity-label');
  await expect(longLabel).toHaveText('Cadence');
  await expect(longLabel).toHaveAttribute('title', 'Cadence');
  for (const [id, name] of [
    ['texas-instruments', 'Texas Instruments'],
    ['nxp', 'NXP'],
    ['analog-devices', 'Analog Devices'],
    ['stmicroelectronics', 'STMicroelectronics'],
    ['sony-semiconductor-solutions', 'Sony Semiconductor'],
    ['toshiba-electronic-devices-storage', 'Toshiba'],
  ]) {
    await expect(page.locator(
      `[data-group="both"] [data-matrix-row][data-entity-id="${id}"] .matrix-entity-label`,
    )).toHaveText(name);
  }

  const companyLabel = page.locator('[data-group="both"] [data-matrix-row][data-entity-type="company"]:visible')
    .first().locator('.matrix-entity-label');
  const personLabel = page.locator('[data-group="both"] [data-matrix-row][data-entity-type="person"]:visible')
    .first().locator('.matrix-entity-label');
  await expect(companyLabel).toHaveClass(/(^|\s)matrix-entity-company(\s|$)/);
  await expect(companyLabel).toHaveAttribute('aria-label', /^Company: /);
  await expect(companyLabel).toHaveAttribute('href', /\/companies\//);
  await expect(personLabel).toHaveClass(/(^|\s)matrix-entity-person(\s|$)/);
  await expect(personLabel).toHaveAttribute('aria-label', /^Person: /);
  await expect(personLabel).toHaveAttribute('href', /\/people\//);

  for (const colorScheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme });
    const colors = await page.locator('[data-group="both"]').evaluate((group) => {
      const company = group.querySelector('[data-matrix-row][data-entity-type="company"]:not([hidden]) .matrix-entity-label');
      const person = group.querySelector('[data-matrix-row][data-entity-type="person"]:not([hidden]) .matrix-entity-label');
      const technical = document.querySelector('.legend-mark.event-kind-technical');
      const organizational = document.querySelector('.legend-mark.event-kind-organizational');
      const parse = (value) => value.match(/[\d.]+/g).slice(0, 3).map(Number);
      const luminance = (value) => {
        const channels = parse(value).map((channel) => {
          const normalized = channel / 255;
          return normalized <= 0.03928 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
        });
        return (0.2126 * channels[0]) + (0.7152 * channels[1]) + (0.0722 * channels[2]);
      };
      const personColor = getComputedStyle(person).color;
      const personBackground = getComputedStyle(person).backgroundColor;
      const foreground = luminance(personColor);
      const background = luminance(personBackground);
      return {
        company: getComputedStyle(company).color,
        person: personColor,
        technical: getComputedStyle(technical).backgroundColor,
        organizational: getComputedStyle(organizational).backgroundColor,
        contrast: (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05),
      };
    });
    expect(colors.person, `${colorScheme} Person versus Company`).not.toBe(colors.company);
    expect(colors.company).toBe('rgb(36, 43, 48)');
    expect(colors.person).toBe('rgb(24, 117, 101)');
    expect(colors.person, `${colorScheme} Person versus Organizational`).not.toBe(colors.organizational);
    expect(colors.contrast, `${colorScheme} Person label contrast`).toBeGreaterThanOrEqual(4.5);
  }
});
