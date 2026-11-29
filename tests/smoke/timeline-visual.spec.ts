import assert from 'node:assert/strict';
import { expect, test, type Page } from '@playwright/test';
import { captureSmokeEvidence, installBrowserErrorGuards } from './release-helpers.mjs';

installBrowserErrorGuards(test);

// The viewer fetches its shared corpus asynchronously; read filtered state only once it is applied.
const expectViewerInitialized = (page: Page) => expect(page.locator('[data-event-explorer-root]'))
  .toHaveAttribute('data-initialized', 'true');

const selectionShadow = (_scheme: 'light' | 'dark') => 'rgb(255, 255, 255) 0px 0px 0px 2px, rgb(60, 101, 164) 0px 0px 0px 4px';

// The global Matrix, company lane, and person lane share glyphs but have
// different scroll geometry. Keep each surface in both palettes and at
// desktop/mobile widths without rerunning the same interaction on every
// permutation. The full Cartesian matrix remains available for visual review.
const fullMatrix = process.env.SMOKE_FULL_TIMELINE_MATRIX === '1';
const globalTimeline = 'timeline/';
const appleTimeline = 'companies/apple/';
const renesasTimeline = 'companies/renesas/';
const personTimeline = 'people/toshi-kawashima/';
const entityPair = (company: string) => [company, personTimeline];

function glyphRoutes(width: number, scheme: 'light' | 'dark') {
  if (fullMatrix || width === 1440) return [globalTimeline, appleTimeline, renesasTimeline, personTimeline];
  if (width === 390) return [globalTimeline, scheme === 'light' ? appleTimeline : renesasTimeline];
  return [globalTimeline, personTimeline];
}

function layoutRoutes(width: number, company: string) {
  return fullMatrix || width === 1440 || width === 320
    ? [globalTimeline, ...entityPair(company)]
    : [globalTimeline];
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`Events use compact, distinct semantic badges in ${colorScheme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    await page.goto('./events/');
    const badges = [];
    for (const kind of ['technical', 'organizational']) {
      const badge = page.locator(`[data-event-result]:visible .signal-type-${kind}`).first();
      await expect(badge).toBeVisible();
      await expect(badge).toHaveAttribute('data-signal-type', kind);
      const result = await badge.evaluate((el, kind) => {
        const s = getComputedStyle(el), r = el.getBoundingClientRect();
        const probe = document.createElement('span');
        probe.style.background = `var(--${kind})`; el.append(probe);
        const semantic = getComputedStyle(probe).backgroundColor; probe.remove();
        const luminance = (rgb: string) => rgb.match(/[\d.]+/g)!.slice(0, 3).map(Number)
          .map((n) => n / 255).map((n) => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)
          .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
        const [light, dark] = [luminance(s.color), luminance(s.backgroundColor)].sort((a, b) => b - a);
        return { color: s.color, background: s.backgroundColor, semantic, transform: s.textTransform,
          radius: parseFloat(s.borderRadius), height: r.height, label: el.textContent, contrast: (light + 0.05) / (dark + 0.05) };
      }, kind);
      expect(result.label!.toLowerCase()).toBe(kind);
      expect(result.color).toBe(result.semantic); expect(result.background).not.toBe(result.color);
      expect(result.transform).toBe('none'); expect(result.radius).toBe(0);
      expect(result.height).toBeGreaterThanOrEqual(18); expect(result.height).toBeLessThanOrEqual(24);
      expect(result.contrast).toBeGreaterThanOrEqual(4.5);
      badges.push(result);
    }
    expect(badges[0].background).not.toBe(badges[1].background);
    await page.getByRole('combobox', { name: 'Signal type', exact: true }).selectOption('technical');
    await expect(page.locator('[data-event-result]:visible .signal-type-organizational')).toHaveCount(0);
    await expect(page.locator('[data-event-result]:visible .signal-type-technical').first()).toBeVisible();
  });
}

for (const colorScheme of ['light', 'dark'] as const) {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
    test(`Timeline glyphs, selection and hit areas agree across global/company/person at ${viewport.width}px in ${colorScheme}`, async ({ page }, info) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      const shapes = new Map<string, string>();
      const colors = new Map<string, string>();
      for (const route of glyphRoutes(viewport.width, colorScheme)) {
        await page.goto(`./${route}`);
        await page.mouse.move(0, 0);
        await expect(page.locator('[data-status]')).toHaveText(/\d+ of \d+ events?$/);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
        const toolbar = page.locator('.filter-toolbar');
        expect(await toolbar.evaluate((el) => {
          const s = getComputedStyle(el); return [s.borderTopWidth, s.borderBottomWidth, s.boxShadow];
        })).toEqual(['0px', '0px', 'none']);
        const labels = page.locator('.matrix-entity-label, .timeline-lane > .lane-label');
        const labelColors = await labels.evaluateAll((nodes) => nodes.map((el) => ({
          type: el.closest<HTMLElement>('[data-lane-type]')!.dataset.laneType,
          color: getComputedStyle(el).color,
        })));
        expect(labelColors.length).toBeGreaterThan(0);
        for (const label of labelColors) {
          expect(['company', 'person']).toContain(label.type);
          expect(label.color).toBe(label.type === 'company' ? 'rgb(36, 43, 48)' : 'rgb(24, 117, 101)');
        }
        // The rectangle/paint contract stays exhaustive. Native inputs exercise
        // each surface in both palettes and representative desktop/mobile views,
        // not each viewport/fixture permutation.
        const interact = fullMatrix || (route === globalTimeline
          ? viewport.width !== 320
          : viewport.width !== 1440 ||
            route === (colorScheme === 'light' ? appleTimeline : renesasTimeline));
        if (interact) {
          const firstLabel = page.locator('.matrix-entity-label:visible, .timeline-lane > .lane-label:visible').first();
          const labelColor = await firstLabel.evaluate((el) => getComputedStyle(el).color);
          await firstLabel.hover();
          await expect(firstLabel).toHaveCSS('color', labelColor);
          await expect(firstLabel).toHaveCSS('text-decoration-line', 'underline');
          await page.mouse.move(0, 0);
        }
        const marks = page.locator('[data-event-mark]:visible');
        const measured = await marks.evaluateAll((nodes) => nodes.map((el) => {
          const glyph = el.querySelector<HTMLElement>('.timeline-glyph')!;
          const s = getComputedStyle(glyph), box = el.getBoundingClientRect(), g = glyph.getBoundingClientRect();
          return { hit: [box.width, box.height], glyph: [s.width, s.height], renderedWidth: g.width, radius: s.borderRadius,
            active: el.classList.contains('is-active'), border: s.borderWidth, outline: s.outlineStyle, shadow: s.boxShadow,
            kind: el.classList.contains('event-kind-technical') ? 'technical' : 'organizational',
            background: s.backgroundColor, centered: [Math.abs(g.x + g.width / 2 - box.x - box.width / 2), Math.abs(g.y + g.height / 2 - box.y - box.height / 2)] };
        }));
        expect(measured.length).toBeGreaterThan(0);
        for (const mark of measured) {
          const context = `${route}: ${mark.kind} glyph`;
          assert.deepEqual(mark.hit, [18, 18], context);
          assert.deepEqual(mark.glyph, ['9px', '9px'], context);
          assert(Math.abs(mark.renderedWidth - 9) < 0.05, context);
          assert(Math.max(...mark.centered) < 0.1, context);
          assert.equal(mark.radius, mark.kind === 'technical' ? '50%' : '0px', context);
          assert.equal(mark.background, mark.kind === 'technical' ? 'rgb(96, 137, 173)' : 'rgb(177, 122, 68)', context);
          assert.deepEqual([mark.border, mark.outline, mark.shadow], ['0px', 'none', mark.active ? selectionShadow(colorScheme) : 'none'], context);
          // Fixed exact expectations above already guarantee consistency.
          shapes.set(mark.kind, mark.radius); colors.set(mark.kind, mark.background);
        }
        for (const kind of ['technical', 'organizational']) {
          const legend = page.locator(`.legend-mark.event-kind-${kind}`);
          await expect.poll(() => legend.evaluate((el) => {
            const { backgroundColor, borderRadius, width, height, borderWidth, outlineStyle, boxShadow } = getComputedStyle(el);
            return [backgroundColor, borderRadius, width, height, borderWidth, outlineStyle, boxShadow];
          }), { message: route + ': ' + kind + ' legend style' })
            .toEqual([colors.get(kind), shapes.get(kind), '9px', '9px', '0px', 'none', 'none']);
        }
        if (!interact) continue;
        for (const kind of ['technical', 'organizational']) {
          const candidates = page.locator(`[data-event-mark].event-kind-${kind}:visible`);
          if (await candidates.count() === 0) continue;
          const mark = candidates.first();
          const id = await mark.getAttribute('data-event-id');
          const linked = page.locator(`[data-event-mark][data-event-id="${id}"]:visible`);
          if (!(await mark.evaluate((el) => el.classList.contains('is-active')))) {
            await mark.hover();
            expect((await mark.locator('.timeline-glyph').boundingBox())!.width).toBeCloseTo(10.35, 1);
          }
          await mark.click();
          await expect(mark).toHaveAttribute('aria-pressed', 'true');
          await expect.poll(() => linked.evaluateAll((nodes) => nodes.map((el) => {
            const { boxShadow, transform } = getComputedStyle(el.querySelector('.timeline-glyph')!);
            return { pressed: el.getAttribute('aria-pressed'), boxShadow, transform };
          })), { message: route + ': all linked glyphs selected for ' + id })
            .toEqual(Array.from({ length: await linked.count() }, () => ({
              pressed: 'true', boxShadow: selectionShadow(colorScheme), transform: 'none',
            })));
          await mark.hover();
          await expect(mark.locator('.timeline-glyph')).toHaveCSS('box-shadow', selectionShadow(colorScheme));
          expect((await mark.locator('.timeline-glyph').boundingBox())!.width).toBeCloseTo(9, 1);
          await page.mouse.move(0, 0);
          await mark.focus(); await page.keyboard.press('Enter');
          expect(await mark.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none');
          await expect(mark.locator('.timeline-glyph')).toHaveCSS('box-shadow', selectionShadow(colorScheme));
          await expect(page.locator('[data-detail-title]')).toBeVisible();
          await captureSmokeEvidence(page, info, `timeline-${route.replaceAll('/', '-') || 'global'}-${viewport.width}-${colorScheme}-${kind}.png`);

          const other = page.locator(`[data-event-mark]:visible:not([data-event-id="${id}"])`).first();
          if (await other.count()) {
            await other.focus(); await page.keyboard.press('Space');
            await expect(other).toHaveAttribute('aria-pressed', 'true');
            const count = await linked.count();
            expect(count).toBeGreaterThan(0);
            await expect.poll(() => linked.evaluateAll((nodes) => nodes.map((el) => [
              el.getAttribute('aria-pressed'), getComputedStyle(el.querySelector('.timeline-glyph')!).boxShadow,
            ])), { message: `${route}: deselected linked glyphs for ${id}` })
              .toEqual(Array.from({ length: count }, () => ['false', 'none']));
          }
        }
        if (fullMatrix || route === globalTimeline) {
          await page.locator('[data-search]').fill('zzzz-no-matching-selection');
          await expect(page.locator('[data-event-mark].is-active')).toHaveCount(0);
          await page.locator('[data-search]').fill('');
          await expect(page.locator('[data-event-mark].is-active').first()).toHaveAttribute('aria-pressed', 'true');
        }
      }
      expect(new Set(shapes.values()).size).toBe(2); expect(new Set(colors.values()).size).toBe(2);
    });
  }
}
test('Timeline category shapes and selection remain visible in forced colors', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'reduce' });
  const selected = [];
  for (const route of ['timeline/', 'companies/apple/', 'people/toshi-kawashima/']) {
    await page.goto(`./${route}`);
    await expect(page.locator('[data-status]')).toHaveText(/\d+ of \d+ events?$/);
    const mark = page.locator('[data-event-mark]:visible').first();
    await mark.focus(); await page.keyboard.press('Enter');
    await expect(mark).toHaveAttribute('aria-pressed', 'true');
    const colors = await mark.locator('.timeline-glyph').evaluate((el) => {
      const s = getComputedStyle(el); return { background: s.backgroundColor, border: s.borderWidth, shadow: s.boxShadow,
        width: el.getBoundingClientRect().width, outline: s.outlineStyle, outlineWidth: s.outlineWidth, offset: s.outlineOffset };
    });
    expect(colors.border).toBe('0px'); expect(colors.shadow).toBe('none');
    expect(colors.width).toBeCloseTo(9, 1);
    expect([colors.outline, colors.outlineWidth, colors.offset]).toEqual(['solid', '2px', '2px']);
    expect(await mark.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none');
    const kind = await mark.evaluate((el) => el.classList.contains('event-kind-technical') ? 'technical' : 'organizational');
    await expect(page.locator(`.legend-mark.event-kind-${kind}`)).toHaveCSS('background-color', colors.background);
    selected.push(colors);
  }
  expect(selected[0]).toEqual(selected[1]); expect(selected[1]).toEqual(selected[2]);
});

for (const colorScheme of ['light', 'dark'] as const) {
  for (const width of [1440, 390, 320]) {
    test(`Timeline selection rings fit dense marks, shared Events and scroll edges at ${width}px in ${colorScheme}`, async ({ page }, info) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.setViewportSize({ width, height: 900 });
      await page.goto('./timeline/?q=UVM-MS');
      await expectViewerInitialized(page);
      const shared = page.locator('[data-event-mark][data-event-id="ecosystem-2025-02-uvm-ms-1-standard"]:visible');
      const sharedCount = await shared.count();
      expect(sharedCount).toBeGreaterThan(1);
      await shared.first().click();
      await expect.poll(() => shared.evaluateAll((nodes) => nodes.map((el) => ({
        pressed: el.getAttribute('aria-pressed'),
        boxShadow: getComputedStyle(el.querySelector('.timeline-glyph')!).boxShadow,
      }))), { message: `all shared marks highlighted at ${width}px in ${colorScheme}` })
        .toEqual(Array.from({ length: sharedCount }, () => ({
          pressed: 'true',
          boxShadow: selectionShadow(colorScheme),
        })));
      await page.locator('[data-search]').fill('');
      const bundleIndex = await page.locator('.activity-bundle:visible').evaluateAll((nodes) =>
        nodes.reduce((best, el, i) => el.querySelectorAll('[data-event-mark]').length > nodes[best].querySelectorAll('[data-event-mark]').length ? i : best, 0));
      const dense = page.locator('.activity-bundle:visible').nth(bundleIndex);
      expect(await dense.locator('[data-event-mark]').count()).toBeGreaterThan(1);
      await dense.locator('[data-event-mark]').first().click();
      await expect(dense.locator('.is-active').first()).toHaveAttribute('aria-pressed', 'true');
      await page.mouse.move(0, 0);
      await captureSmokeEvidence(page, info, `dense-${width}-${colorScheme}.png`);

      for (const route of layoutRoutes(width, appleTimeline)) {
        if (route !== globalTimeline) await page.goto(`./${route}`);
        await expect(page.locator('[data-status]')).toHaveText(/\d+ of \d+ events?$/);
        const marks = page.locator('[data-event-mark]:visible');
        // A selected ring is 17px, so its whole painted extent remains inside
        // the original 18px target, row and track even at content boundaries.
        const issues = await marks.evaluateAll((nodes) => nodes.flatMap((el) => {
          const glyph = el.querySelector('.timeline-glyph')!.getBoundingClientRect();
          const hit = el.getBoundingClientRect();
          const row = el.closest('.activity-matrix-row, .timeline-lane')!.getBoundingClientRect();
          const track = el.closest('.activity-row-track, .lane-track')!.getBoundingClientRect();
          const painted = { left: glyph.left - 4, right: glyph.right + 4, top: glyph.top - 4, bottom: glyph.bottom + 4 };
          const inside = (outer: DOMRect) => painted.left >= outer.left - 0.1 && painted.right <= outer.right + 0.1
            && painted.top >= outer.top - 0.1 && painted.bottom <= outer.bottom + 0.1;
          return inside(hit) && inside(row) && inside(track) ? [] : [el.getAttribute('data-event-id')];
        }));
        expect(issues, `${route || 'global'} at ${width}px: unclipped ring bounds`).toEqual([]);
        const scroll = page.locator('.activity-matrix-scroll, .timeline-scroll').first();
        for (const edge of ['left', 'right']) {
          await scroll.evaluate((el, edge) => { el.scrollLeft = edge === 'left' ? 0 : el.scrollWidth; }, edge);
          const candidateIndex = await marks.evaluateAll((nodes, edge) => {
            const el = nodes[0].closest('.activity-matrix-scroll, .timeline-scroll')!;
            const viewport = el.getBoundingClientRect();
            const label = el.querySelector('.matrix-entity-label, .lane-label')!.getBoundingClientRect();
            const visible = nodes.map((node, i) => ({ i, box: node.getBoundingClientRect() }))
              .filter(({ box }) => box.left >= label.right && box.right <= viewport.right - 1);
            visible.sort((a, b) => edge === 'left' ? a.box.left - b.box.left : b.box.right - a.box.right);
            return visible[0]?.i ?? -1;
          }, edge);
          expect(candidateIndex, `${route || 'global'} ${width}px ${edge} edge`).toBeGreaterThanOrEqual(0);
          const mark = marks.nth(candidateIndex);
          await mark.click(); await page.mouse.move(0, 0);
          await expect(mark.locator('.timeline-glyph')).toHaveCSS('box-shadow', selectionShadow(colorScheme));
          await captureSmokeEvidence(page, info, `edge-${route.replaceAll('/', '-') || 'global'}-${width}-${colorScheme}-${edge}.png`);
        }
      }
    });
  }
}

for (const colorScheme of ['light', 'dark'] as const) {
  for (const viewport of [{ width: 1440, height: 900 }, { width: 1280, height: 800 }, { width: 1024, height: 768 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
    test(`Timeline opaque stripes, hover and sticky labels survive discovery at ${viewport.width}px in ${colorScheme}`, async ({ page }, info) => {
      await page.setViewportSize(viewport);
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      for (const route of layoutRoutes(viewport.width, renesasTimeline)) {
        await page.goto(`./${route}`);
        await expect(page.locator('[data-status]')).toHaveText(/\d+ of \d+ events?$/);
        const rows = page.locator('.activity-matrix-row:visible, .timeline-lane:visible');
        const originalOrder = await rows.evaluateAll((nodes) => nodes.map((el) => el.getAttribute('data-entity-id') ?? el.getAttribute('data-lane-id')));
        const stripeCheck = async (checkHover) => {
          await page.mouse.move(0, 0);
          const fills = await rows.evaluateAll((nodes) => nodes.map((el) => ({
            fill: getComputedStyle(el).backgroundColor,
            label: getComputedStyle(el.querySelector('.matrix-entity-label, .lane-label')!).backgroundColor,
            parity: [...el.parentElement!.children].filter((row) => !row.hasAttribute('hidden')).indexOf(el) % 2,
          })));
          expect(fills.length).toBeGreaterThan(0);
          for (const row of fills) {
            expect(row.fill).toBe(row.parity ? 'rgb(249, 250, 251)' : 'rgb(255, 255, 255)');
            expect(row.label).toBe(row.fill);
          }
          // Exercise both stripe parities. Hovering the fixed label must tint the entire row.
          for (const row of checkHover ? (await rows.all()).slice(0, 2) : []) {
            await row.locator('.matrix-entity-label, .lane-label').hover();
            await expect(row).toHaveCSS('background-color', 'rgb(238, 243, 248)');
            await expect(row.locator('.matrix-entity-label, .lane-label')).toHaveCSS('background-color', 'rgb(238, 243, 248)');
          }
          await page.mouse.move(0, 0);
        };
        await stripeCheck(fullMatrix || [1440, 390, 320].includes(viewport.width));
        const label = rows.first().locator('.matrix-entity-label, .lane-label');
        const before = (await label.boundingBox())!.x;
        const scroll = page.locator('.activity-matrix-scroll, .timeline-scroll').first();
        await scroll.evaluate((el) => { el.scrollLeft = 200; });
        const scrollRange = await scroll.evaluate((el) => el.scrollWidth - el.clientWidth);
        expect(await scroll.evaluate((el) => el.scrollLeft)).toBe(Math.min(200, scrollRange));
        expect((await label.boundingBox())!.x).toBeCloseTo(before, 1);
        await expect(label).toHaveCSS('position', 'sticky');
        // Fixed labels own pixels even where scrolling marks pass underneath them.
        expect(await label.evaluate((el) => {
          const box = el.getBoundingClientRect();
          const top = document.elementFromPoint(box.right - 4, box.y + box.height / 2);
          return top === el || el.contains(top);
        })).toBe(true);
        if (route === globalTimeline) {
          await expect(page.locator('.activity-matrix-shell')).toHaveCSS('overflow', 'visible');
        }
        // Re-run the filter/clear/restore sequence on desktop and touch widths,
        // not at each intermediate viewport. Basic sticky/stripe checks above
        // still cover every global viewport in both palettes.
        if (route === globalTimeline && (fullMatrix || viewport.width === 1440 || viewport.width === 390)) {
          await page.locator('[data-search]').fill('UVM');
          await stripeCheck(true);
          await page.locator('[data-search]').fill('');
          await page.locator('[data-company-picker] summary').click();
          await page.locator('[data-clear-all-companies]').click();
          await page.locator('[data-company-options] input[value="renesas"]').check();
          await page.locator('[data-company-picker] summary').click();
          await stripeCheck(true);
          await captureSmokeEvidence(page, info, `filtered-sticky-${viewport.width}-${colorScheme}.png`);
          await page.goto('./timeline/');
          await expectViewerInitialized(page);
          expect(await rows.evaluateAll((nodes) => nodes.map((el) => el.getAttribute('data-entity-id') ?? el.getAttribute('data-lane-id')))).toEqual(originalOrder);
        }
        await captureSmokeEvidence(page, info, `palette-${route.replaceAll('/', '-')}-${viewport.width}-${colorScheme}.png`, { fullPage: true });
      }
    });
  }
}
