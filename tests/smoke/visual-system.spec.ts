import { expect, test, type BrowserContext, type Page } from '@playwright/test';
const viewports = [
  { width: 1440, height: 900 }, { width: 1280, height: 800 },
  { width: 1024, height: 768 }, { width: 390, height: 844 }, { width: 320, height: 568 },
];
const catalogs = ['analog', 'digital', 'lab'];
const indexes = [...catalogs, 'events'];

async function open(page: Page, surface: string) {
  expect((await page.goto(`./${surface ? `${surface}/` : ''}`))!.ok()).toBe(true);
  await page.evaluate(() => document.fonts.ready);
  if (surface === 'events' || surface === 'timeline') await expect(page.locator('[data-status]')).toContainText('events');
}

async function expectToolbarReadingOrder(page: Page) {
  const toolbar = page.locator('.filter-toolbar');
  const geometry = await toolbar.evaluate((el) => {
    const box = (node: Element) => {
      const r = node.getBoundingClientRect();
      return { left: r.left, right: r.right, top: r.top, bottom: r.bottom };
    };
    const controls = [...el.querySelectorAll('[data-catalog-search], [data-catalog-scope], [data-search], [data-kind], [data-source-kind], [data-company-picker] > summary')];
    const count = el.querySelector('.index-count')!;
    const legend = el.querySelector('.kind-legend');
    const summary = el.querySelector('.event-filter-summary');
    const s = getComputedStyle(el);
    return { toolbar: box(el), lastControl: box(controls.at(-1)!), count: box(count), legend: legend ? box(legend) : null,
      borders: [s.borderTopWidth, s.borderBottomWidth],
      countMargin: getComputedStyle(count).marginLeft, summaryMargin: summary ? getComputedStyle(summary).marginLeft : '0px' };
  });
  expect(geometry.borders).toEqual(['0px', '0px']);
  expect(geometry.countMargin).toBe('0px'); expect(geometry.summaryMargin).toBe('0px');
  const { count, lastControl, legend } = geometry;
  if (count.top < lastControl.bottom) {
    expect(count.left - lastControl.right).toBeCloseTo(12, 1);
  } else {
    expect(count.left).toBeCloseTo(geometry.toolbar.left, 1);
  }
  if (legend) {
    if (legend.top < count.bottom) expect(legend.left).toBeGreaterThan(count.right);
    else expect(legend.left).toBeCloseTo(count.left, 1);
    expect(legend.right).toBeLessThanOrEqual(geometry.toolbar.right + 1);
  }
  expect(count.right).toBeLessThanOrEqual(geometry.toolbar.right);
}

async function indexStyles(page: Page) {
  return page.locator('.index-row').first().evaluate((row) => {
    const style = (selector: string) => {
      const s = getComputedStyle(row.querySelector(selector)!);
      return { size: parseFloat(s.fontSize), weight: s.fontWeight, line: parseFloat(s.lineHeight),
        color: s.color, font: s.fontFamily, tracking: s.letterSpacing, transform: s.textTransform, margin: parseFloat(s.marginTop) };
    };
    const s = getComputedStyle(row);
    const separator = getComputedStyle(row.nextElementSibling!);
    return {
      title: style('.index-title'), summary: style('.index-summary'), date: style('.index-date'),
      padding: [parseFloat(s.paddingTop), parseFloat(s.paddingBottom)],
      separator: [separator.borderTopWidth, separator.borderTopColor],
      border: [s.borderTopWidth, s.borderTopColor], background: s.backgroundColor, radius: s.borderRadius,
      copyWidth: row.querySelector('.index-summary')!.getBoundingClientRect().width,
    };
  });
}

async function expectSharedIndexLayout(context: BrowserContext, breakpoints: typeof viewports) {
  // Each route renders one document; these assertions exercise actual CSS
  // breakpoints, not navigation. Reuse each document instead of starting a
  // new page and reloading all surfaces at every width.
  const pages = new Map<string, Page>();
  await Promise.all([...indexes, 'timeline'].map(async (surface) => {
    const page = await context.newPage();
    await page.setViewportSize(breakpoints[0]);
    await open(page, surface);
    pages.set(surface, page);
  }));
  for (const viewport of breakpoints) await test.step(`${viewport.width}px`, async () => {
    const resize = async (surface: string) => {
      const page = pages.get(surface)!;
      await page.setViewportSize(viewport);
      await page.evaluate(() => document.fonts.ready);
      return page;
    };
    const reports = [];
    const edges = [];
    const counts = [];
    const controlAlignment = [];
    for (const surface of indexes) {
      const page = await resize(surface);
      const nav = page.getByRole('navigation', { name: 'Primary' });
      await expect(nav.getByRole('link')).toHaveText(['Home', 'Timeline', 'Events', 'Analog', 'Digital', 'Lab', 'GitHub ↗']);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
      await expect(nav.locator('[aria-current="page"]')).toHaveText(surface[0].toUpperCase() + surface.slice(1));
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
      const report = await indexStyles(page);
      reports.push(report);
      expect(report.title.size).toBe(17); expect(report.title.weight).toBe('650');
      expect(report.title.line).toBeCloseTo(17 * 1.45, 1);
      expect(report.summary.size).toBe(15); expect(report.summary.weight).toBe('400');
      expect(report.summary.line).toBeCloseTo(15 * 1.65, 1);
      expect(report.summary.margin).toBe(8);
      expect(report.date.size).toBe(12); expect(report.date.weight).toBe('400');
      expect(report.date.font).toContain('Segoe UI');
      expect(report.date.transform).toBe('none');
      expect(report.title.font).toContain('Segoe UI'); expect(report.title.font).not.toContain('Inter');
      expect(report.padding).toEqual([20, 22]); expect(report.border[0]).toBe('0px');
      expect(report.radius).toBe('0px'); expect(report.background).toBe('rgba(0, 0, 0, 0)');
      await expectToolbarReadingOrder(page);
      const h1 = page.locator('h1');
      await expect(h1).toHaveClass('visually-hidden');
      expect((await h1.boundingBox())!.height).toBeLessThanOrEqual(1);
      controlAlignment.push(await page.evaluate(() => {
        const rect = (node: Element) => { const r = node.getBoundingClientRect(); return [r.x, r.y, r.width, r.height]; };
        return { input: rect(document.querySelector('input[type="search"]')!), rule: rect(document.querySelector('.index-list')!).slice(0, 3) };
      }));
      counts.push(await page.locator('.index-count').evaluate((el) => {
        const s = getComputedStyle(el);
        return { size: s.fontSize, weight: s.fontWeight, color: s.color, line: s.lineHeight, numeric: s.fontVariantNumeric };
      }));
      const content = page.locator(catalogs.includes(surface) ? '.catalog' : '[data-event-explorer-root]');
      const max = 1200;
      const box = (await content.boundingBox())!;
      edges.push({ x: box.x, width: box.width });
      expect((await page.locator('[data-catalog-search], [data-search]').boundingBox())!.x).toBe(box.x);
      expect(box.width).toBeLessThanOrEqual(max);
      expect(box.x).toBeCloseTo((viewport.width - box.width) / 2, 1);
      if (viewport.width >= 1280) expect(box.width).toBe(max);
      const navLines = await nav.getByRole('link').evaluateAll((links) => links.map((link) => Math.round(link.getBoundingClientRect().top)));
      expect(new Set(navLines).size).toBe(1);
    }
    for (const alignment of controlAlignment.slice(1, catalogs.length)) expect(alignment).toEqual(controlAlignment[0]);
    const eventsAlignment = controlAlignment.at(-1)!;
    expect(eventsAlignment.input).toEqual(controlAlignment[0].input);
    expect([eventsAlignment.rule[0], eventsAlignment.rule[2]]).toEqual([controlAlignment[0].rule[0], controlAlignment[0].rule[2]]);
    if (viewport.width >= 1024) expect(eventsAlignment.rule[1]).toBe(controlAlignment[0].rule[1]);
    // All listing surfaces share outer edges as well as typography.
    expect(new Set(reports.map((r) => r.summary.color)).size).toBe(1);
    expect(new Set(reports.map((r) => r.title.color)).size).toBe(1);
    // Catalog and Events dates share font, size, weight, spacing, line height and muted color.
    for (const report of reports.slice(1)) expect(report.date).toEqual(reports[0].date);
    expect(new Set(reports.map((r) => r.separator.join('/'))).size).toBe(1);
    expect(reports[0].separator[0]).toBe('1px');
    expect(new Set(edges.map((r) => JSON.stringify(r))).size).toBe(1);
    expect(new Set(counts.map((r) => JSON.stringify(r))).size).toBe(1);
    expect(counts[0]).toMatchObject({ size: '12px', weight: '400', numeric: 'tabular-nums' });
    for (const report of reports.slice(1, catalogs.length)) expect(report).toEqual(reports[0]); // One Catalog presentation path.
    if (viewport.width >= 1280) {
      expect(reports[0].copyWidth).toBe(1040);
      expect(reports.at(-1)!.copyWidth).toBe(1040);
    }

    const page = await resize('timeline');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
    expect(await page.locator('.page-shell').evaluate((el) => getComputedStyle(el).maxWidth)).toBe('none');
    await expect(page.locator('[data-activity-matrix-surface]')).toBeVisible();
    await expectToolbarReadingOrder(page);
    const timelineBox = (await page.locator('[data-event-explorer-root]').boundingBox())!;
    const timelineSearch = (await page.locator('[data-search]').boundingBox())!;
    for (const edge of edges) expect(edge).toEqual({ x: timelineBox.x, width: timelineBox.width });
    expect(timelineSearch.x).toBe(timelineBox.x);
  });
}

// One test per breakpoint keeps each well inside the default timeout on 2-core CI runners.
for (const viewport of viewports) {
  test(`shared index hierarchy and functional widths at ${viewport.width}px`, async ({ context }) => {
    await expectSharedIndexLayout(context, [viewport]);
  });
}

// Headless Chromium normally hides scrollbars, masking route-height shifts.
const scrollbarTest = test.extend({ launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] } });
scrollbarTest.describe('shared shell with visible scrollbars', () => {

  for (const width of [1440, 900, 390]) {
    scrollbarTest(`shared shell remains aligned across short and long pages at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 1200 });
      const shell = () => page.evaluate(() => {
        const box = (el: Element) => {
          const r = el.getBoundingClientRect();
          return { x: r.x, y: r.y, width: r.width, height: r.height };
        };
        const main = document.querySelector('main')!;
        const r = main.getBoundingClientRect();
        const s = getComputedStyle(main);
        return {
          header: box(document.querySelector('.site-header')!),
          inner: box(document.querySelector('.header-inner')!),
          brand: box(document.querySelector('.brand')!),
          logo: box(document.querySelector('.brand svg')!),
          nav: box(document.querySelector('.site-header nav')!),
          links: [...document.querySelectorAll('.site-header nav a')].map(box),
          main: { x: r.x, y: r.y, width: r.width, padding: [s.paddingTop, s.paddingBottom] },
        };
      });
      await open(page, '');
      const reference = await shell();
      let searchReference;
      for (const surface of ['timeline', 'events', ...catalogs]) {
        await open(page, surface);
        const search = page.locator('[data-search], [data-catalog-search]');
        await expect(search).toBeVisible();
        expect(await shell(), `${surface}: initial shell`).toEqual(reference);
        const box = await search.boundingBox();
        if (searchReference) expect(box, `${surface}: Search alignment`).toEqual(searchReference);
        else searchReference = box;

        // Real filtering makes each long index short without changing its shell.
        await search.fill('__ams_alignment_no_results__');
        await expect(page.locator('.index-count')).toContainText('0 of');
        expect(await shell(), `${surface}: empty results shell`).toEqual(reference);
        expect(await search.boundingBox(), `${surface}: Search after filtering`).toEqual(searchReference);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
      }
    });
  }
});

function contrast(a: number[], b: number[]) {
  const luminance = (rgb: number[]) => rgb.slice(0, 3).map((n) => n / 255)
    .map((n) => n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)
    .reduce((sum, n, i) => sum + n * [0.2126, 0.7152, 0.0722][i], 0);
  const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (values[0] + 0.05) / (values[1] + 0.05);
}

function hue(rgb: number[]) {
  const [r, g, b] = rgb.map((n) => n / 255);
  const high = Math.max(r, g, b), low = Math.min(r, g, b), span = high - low;
  if (!span) return NaN; // A gray palette must not pass category-separation checks.
  const sector = high === r ? (g - b) / span : high === g ? (b - r) / span + 2 : (r - g) / span + 4;
  return (sector * 60 + 360) % 360;
}

for (const mode of ['light', 'dark', 'forced'] as const) {
  test(`Timeline axis and latest period use readable Home palette surfaces in ${mode} mode`, async ({ page }) => {
    await page.emulateMedia(mode === 'forced' ? { forcedColors: 'active' } : { colorScheme: mode });
    await page.setViewportSize({ width: 1440, height: 900 });
    await open(page, 'timeline');
    for (const width of [1440, 900, 390]) {
      await page.setViewportSize({ width, height: 900 });
      await page.locator('[data-timeline-scroll]').evaluate((el) => { el.scrollLeft = 0; el.dispatchEvent(new Event('scroll')); });
      const measure = () => page.evaluate(() => {
        const rgb = (color: string) => color.match(/[\d.]+/g)!.map(Number);
        const root = document.querySelector('.activity-matrix-axis')!;
        const labels = [...root.querySelectorAll('.matrix-axis-spacer, .activity-band-label')];
        const fills = ['.activity-matrix-axis-viewport', '.activity-matrix-axis', '.matrix-axis-spacer'].map((selector) => {
          const s = getComputedStyle(document.querySelector(selector)!);
          return { fill: s.backgroundColor, opacity: s.opacity };
        });
        return { fills, labels: labels.map((el) => ({ text: el.textContent, color: rgb(getComputedStyle(el).color), fill: getComputedStyle(el).backgroundColor, weight: getComputedStyle(el).fontWeight })),
          labelPosition: getComputedStyle(labels[0]).position, background: rgb(getComputedStyle(root).backgroundColor) };
      });
      const initial = await measure();
      const axisFill = mode === 'forced' ? initial.fills[0].fill : 'rgb(245, 246, 248)';
      expect(initial.fills).toEqual(Array(3).fill({ fill: axisFill, opacity: '1' }));
      if (mode !== 'forced') {
        expect(initial.labels[1]).toMatchObject({ fill: 'rgb(241, 243, 245)', color: [75, 97, 128], weight: '650' });
      }
      expect(initial.labels[0].text).toBe('Company / Person');
      expect(initial.labels.some((label) => label.text === '2026')).toBe(true);
      expect(initial.labels.some((label) => label.text === '2025')).toBe(true);
      for (const label of initial.labels) expect(contrast(label.color, label.fill === 'rgba(0, 0, 0, 0)' ? initial.background : label.fill.match(/[\d.]+/g)!.map(Number)), `${label.text} contrast`).toBeGreaterThanOrEqual(4.5);
      expect(initial.labelPosition).toBe('sticky');
      await page.locator('[data-timeline-scroll]').evaluate((el) => { el.scrollLeft = 200; el.dispatchEvent(new Event('scroll')); });
      expect(await measure()).toEqual(initial);
    }
  });
}

for (const colorScheme of ['light', 'dark'] as const) {
  test(`Catalog and Events share compact badge typography with distinct Scope colors in ${colorScheme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    const badgeStyles = async (selector: string) => page.locator(selector).evaluateAll((nodes) => nodes.map((el) => {
      const s = getComputedStyle(el);
      return {
        typography: { family: s.fontFamily, size: s.fontSize, weight: s.fontWeight, tracking: s.letterSpacing,
          line: s.lineHeight, padding: s.padding, radius: s.borderRadius },
        transform: s.textTransform,
      };
    }));
    await open(page, 'events');
    const events = await badgeStyles('[data-event-result] .category-label');
    expect(events.length).toBeGreaterThan(0);
    expect(events[0].typography).toMatchObject({ size: '11px', weight: '500', line: '15.4px', tracking: 'normal', padding: '3px 7px', radius: '0px' });
    for (const badge of events) {
      expect(badge.typography).toEqual(events[0].typography);
      expect(badge.transform).toBe('none');
    }
    const palettes: Record<string, Record<string, number[]>> = {};
    // Each catalog maps its own stages onto the shared five-color family: Design green; Simulation,
    // Verification and Acquisition blue; Synthesis and Control gold; Layout and Test rust; Lab Analysis
    // purple, which deliberately shares the provenance hue (provenance is an outline, not a fill).
    const stageSelectors: Record<string, Record<string, string>> = {
      analog: { blue: '.scope-simulation', synthesis: '.scope-synthesis', layout: '.scope-layout' },
      digital: { blue: '.scope-verification', synthesis: '.scope-synthesis', layout: '.scope-layout' },
      lab: { blue: '.scope-acquisition', synthesis: '.scope-control', layout: '.scope-test', analysis: '.scope-analysis' },
    };
    for (const surface of catalogs) {
      await open(page, surface);
      const scope = await badgeStyles('.catalog-scope .category-label:not([data-ai-development])');
      expect(scope.length).toBeGreaterThan(0);
      for (const badge of scope) {
        expect(badge.typography).toEqual(events[0].typography);
        expect(badge.transform).toBe('none');
      }
      const palette = await page.locator('.catalog').evaluate((el, selectors) => {
        const rgb = (selector: string, property: 'backgroundColor' | 'color' = 'color') => {
          const node = el.querySelector(selector);
          return node ? getComputedStyle(node)[property].match(/[\d.]+/g)!.slice(0, 3).map(Number) : null;
        };
        return Object.fromEntries(Object.entries({ design: rgb('.scope-design'),
          ...Object.fromEntries(Object.entries(selectors).map(([stage, selector]) => [stage, rgb(selector)])),
          provenance: rgb('[data-ai-development]', 'color') }).filter(([, value]) => value));
      }, stageSelectors[surface]) as Record<string, number[]>;
      palettes[surface] = palette;
      // Review the full system: green, blue, yellow-olive, copper and purple.
      // Broad hue families allow tuning without allowing the warm categories to merge.
      const families = { design: [145, 180], blue: [195, 220], synthesis: [43, 65], layout: [10, 30], analysis: [275, 295], provenance: [275, 295] };
      for (const [stage, color] of Object.entries(palette)) {
        const h = hue(color), [min, max] = families[stage as keyof typeof families];
        expect(h, `${surface} ${stage} hue`).toBeGreaterThanOrEqual(min);
        expect(h, `${surface} ${stage} hue`).toBeLessThanOrEqual(max);
      }
      const entries = Object.entries(palette).map(([stage, color]) => [stage, hue(color)] as const);
      for (let i = 0; i < entries.length; i++) for (let j = i + 1; j < entries.length; j++) {
        if ([entries[i][0], entries[j][0]].sort().join() === 'analysis,provenance') continue;
        const distance = Math.abs(entries[i][1] - entries[j][1]);
        expect(Math.min(distance, 360 - distance), `${surface} Scope hue separation: ${entries[i][0]}/${entries[j][0]}`).toBeGreaterThanOrEqual(24);
      }
    }
    // Equivalent stages use the same palette across all three catalogs, including Analog Simulation,
    // Digital Verification and Lab Acquisition.
    for (const surface of ['analog', 'lab']) {
      for (const [stage, color] of Object.entries(palettes[surface])) {
        if (stage in palettes.digital) expect(color, `${surface} ${stage}`).toEqual(palettes.digital[stage]);
      }
    }
    expect(palettes.lab.analysis).toEqual(palettes.lab.provenance);
  });

  test(`text hierarchy and quiet activity retain contrast in ${colorScheme} mode`, async ({ page }) => {
    await page.emulateMedia({ colorScheme });
    for (const surface of indexes) {
      await open(page, surface);
      const palette = await page.evaluate(() => {
        const ctx = document.createElement('canvas').getContext('2d')!;
        const rgb = (color: string) => { ctx.clearRect(0, 0, 1, 1); ctx.fillStyle = color; ctx.fillRect(0, 0, 1, 1); return [...ctx.getImageData(0, 0, 1, 1).data]; };
        const color = (selector: string, property: 'color' | 'borderColor' | 'backgroundColor' = 'color') => {
          const node = document.querySelector(selector);
          return node ? rgb(getComputedStyle(node)[property]) : null;
        };
        return { bg: rgb(getComputedStyle(document.documentElement).backgroundColor),
          title: color('.index-title'), summary: color('.index-summary'), date: color('.index-date'),
          links: color('.index-links a'),
          active: color('.activity-strip li.active', 'backgroundColor') };
      });
      for (const [key, value] of Object.entries(palette)) {
        if (!value || key === 'bg') continue;
        expect(contrast(value, palette.bg), `${surface} ${key} contrast`).toBeGreaterThanOrEqual(['active', 'inactive'].includes(key) ? 3 : 4.5);
      }
      if (catalogs.includes(surface)) {
        const styles = await page.locator('.catalog-project').first().evaluate((row) => {
          const size = (selector: string) => getComputedStyle(row.querySelector(selector)!).fontSize;
          const cells = [...row.querySelectorAll('.activity-strip li')].map((el) => {
            const r = el.getBoundingClientRect(); return { month: el.getAttribute('data-month'), x: r.x, width: r.width, height: r.height };
          });
          return { links: size('.catalog-quicklinks'), scope: size('.scope-label'), cells };
        });
        expect(styles.links).toBe('13px'); expect(styles.scope).toBe('11px');
        const badges = await page.locator('.scope-label').evaluateAll((nodes) => nodes.map((el) => {
          const s = getComputedStyle(el), rgb = (color: string) => color.match(/[\d.]+/g)!.map(Number);
          return { label: el.textContent, color: rgb(s.color), fill: rgb(s.backgroundColor) };
        }));
        for (const badge of badges) {
          // Provenance badges are transparent; measure their rendered
          // background over the page, including any partially transparent fill.
          const alpha = badge.fill[3] ?? 1;
          const background = badge.fill.slice(0, 3).map((channel, i) => channel * alpha + palette.bg[i] * (1 - alpha));
          expect(contrast(badge.color, background), `${surface} ${badge.label} badge contrast`).toBeGreaterThanOrEqual(4.5);
        }
        expect(styles.cells).toHaveLength(12);
        expect(styles.cells.map((c) => c.month)).toEqual(styles.cells.map((c) => c.month).sort());
        for (let i = 0; i < 12; i++) {
          expect(styles.cells[i].width).toBe(6); expect(styles.cells[i].height).toBe(8);
          if (i) expect(styles.cells[i].x - styles.cells[i - 1].x).toBe(8);
        }
      }
    }
  });
}

test('Events toolbar is flat and retains search and Source type controls', async ({ page }) => {
  await open(page, 'events');
  const utility = page.locator('.event-filter-utility');
  const style = await utility.evaluate((el) => {
    const s = getComputedStyle(el); return { background: s.backgroundColor, shadow: s.boxShadow, radius: s.borderRadius, top: s.borderTopWidth, side: s.borderLeftWidth };
  });
  expect(style).toEqual({ background: 'rgba(0, 0, 0, 0)', shadow: 'none', radius: '0px', top: '0px', side: '0px' });
  await expect(utility.locator('[data-kind]')).toHaveCount(0);
  for (const selector of ['[data-search]', '[data-source-kind]']) {
    const control = utility.locator(selector);
    expect((await control.boundingBox())!.height).toBeGreaterThanOrEqual(40);
    expect(await control.evaluate((el) => getComputedStyle(el).fontSize)).toBe('13px');
  }
  await page.locator('[data-search]').fill('PLL');
  await page.locator('[data-source-kind]').selectOption('paper');
  await expect(page.locator('[data-event-result]:visible').first()).toBeVisible();
  await expect(page).toHaveURL(/q=PLL/);
  await expect(page).toHaveURL(/source=paper/);
  await expect(page.locator('[data-company-picker]')).toHaveCount(0);
  await page.locator('[data-search]').focus();
  expect(await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle)).not.toBe('none');
});

for (const mode of ['light', 'dark', 'forced'] as const) {
  test(`Description surfaces preserve compact rails, white context and responsive padding in ${mode} mode`, async ({ page }) => {
    await page.emulateMedia(mode === 'forced' ? { forcedColors: 'active' } : { colorScheme: mode });
    const widths = [320, 400, 401, 760, 761, 960, 1440];
    const copyStarts = new Map<number, number>();
    // These are CSS/layout assertions, not navigation assertions. Open each
    // surface once and measure every breakpoint on the actual resized page.
    for (const surface of indexes) {
      await page.setViewportSize({ width: widths[0], height: 900 });
      await open(page, surface);
      for (const width of widths) {
        await page.setViewportSize({ width, height: 900 });
        await page.evaluate(() => document.fonts.ready);
        const geometry = await page.evaluate(() => {
          const body = document.querySelector('.result-body, .catalog-overview')!;
          const rail = document.querySelector('.result-date, .catalog-rail')!;
          const description = body.querySelector('.index-description')!;
          const list = document.querySelector('.index-list')!;
          const r = rail.getBoundingClientRect(), b = body.getBoundingClientRect();
          const s = getComputedStyle(body), d = getComputedStyle(description), paint = getComputedStyle(description, '::before');
          const rgb = (color: string) => color.match(/[\d.]+/g)!.map(Number);
          const transparent = (color: string) => { const parts = rgb(color); return parts.length === 4 && parts[3] === 0; };
          return { rail: r.width, gap: b.x - r.right, copyX: b.x + parseFloat(s.paddingLeft),
            padding: [s.paddingLeft, s.paddingRight], vertical: [d.paddingTop, d.paddingBottom],
            outset: [paint.left, paint.right], fill: paint.backgroundColor, backgroundAlpha: rgb(s.backgroundColor)[3] ?? 1,
            gradient: getComputedStyle(list).backgroundImage, pageFill: rgb(getComputedStyle(document.documentElement).backgroundColor),
            title: rgb(getComputedStyle(body.querySelector('.index-title')!).color), summary: rgb(d.color),
            contextWhite: [...body.querySelectorAll('.result-context, .catalog-title')].every(n => transparent(getComputedStyle(n).backgroundColor)),
            railBelow: r.top >= b.bottom - .1, bodyBelow: b.top >= r.bottom - .1,
            overflow: document.documentElement.scrollWidth > innerWidth || body.scrollWidth > body.clientWidth + 1 };
        });
        const inset = width <= 400 ? '8px' : width <= 760 ? '12px' : '20px';
        const vertical = width <= 400 ? '4px' : width <= 760 ? '6px' : '8px';
        const outset = width <= 400 ? '-8px' : width <= 760 ? '-12px' : '-10px';
        expect(geometry.padding).toEqual([inset, inset]);
        expect(geometry.vertical).toEqual([vertical, vertical]);
        expect(geometry.outset).toEqual([outset, outset]);
        expect(geometry.overflow).toBe(false); expect(geometry.contextWhite).toBe(true);
        expect(geometry.backgroundAlpha).toBe(0); expect(geometry.gradient).toBe('none');
        if (mode !== 'forced') expect(geometry.fill).toBe('rgb(247, 248, 250)');
        expect(contrast(geometry.title, geometry.pageFill)).toBeGreaterThanOrEqual(4.5);
        expect(contrast(geometry.summary, geometry.fill.match(/[\d.]+/g)!.map(Number))).toBeGreaterThanOrEqual(4.5);
        if (width > 760) {
          expect(geometry.rail).toBe(120); expect(geometry.gap).toBe(0);
          if (copyStarts.has(width)) expect(geometry.copyX, `${surface} at ${width}px`).toBe(copyStarts.get(width));
          else copyStarts.set(width, geometry.copyX);
        } else expect(surface === 'events' ? geometry.bodyBelow : geometry.railBelow).toBe(true);
      }
    }
  });
}

test('Description paint excludes mixed company/person links and leaves no empty surface', async ({ page }) => {
  for (const surface of indexes) {
    await open(page, surface);
    const rows = page.locator('.index-row');
    const row = surface === 'events'
      ? rows.filter({ has: page.locator('.result-context a[href*="/companies/"]') })
        .filter({ has: page.locator('.result-context a[href*="/people/"]') }).first()
      : rows.first();
    const description = row.locator('.index-description');
    await expect(description).toBeVisible();
    await expect(description).not.toHaveText('');
    if (surface === 'events') {
      await expect(row.locator('.result-context a[href*="/companies/"]').first()).toBeVisible();
      await expect(row.locator('.result-context a[href*="/people/"]').first()).toBeVisible();
      expect(await row.locator('.result-context').evaluate(n => getComputedStyle(n, '::before').content)).toBe('none');
    }
    await description.evaluate(n => { n.textContent = ''; });
    await expect(description).toBeHidden();
    await description.evaluate(n => n.remove());
    await expect(row.locator('.index-title')).toBeVisible();
    await expect(row.locator('.result-body, .catalog-overview')).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  }
});
