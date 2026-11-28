import { expect, test } from '@playwright/test';
import { catalogExactSearch, catalogFixture, catalogIndexTests, catalogSearchRegression, VERILOG_A_MENTION } from './catalog-index';
import { installBrowserErrorGuards } from './release-helpers.mjs';

installBrowserErrorGuards(test);

const fixture = await catalogFixture('analog');
catalogIndexTests(fixture, { design: 'Design', simulation: 'Simulation', layout: 'Layout' },
  ['ngspice', 'klayout-tools', 'analoggym-opt', 'ngspice-openvaf-enhancements', 'xschem', 'gmoverid-skill', 'cobra', 'emerge', 'klayout',
    'klayout-pex', 'pyopus', 'scikit-rf', 'qucs-s', 'verilog-a-sim']);

catalogSearchRegression(fixture, {
  ngspice: ['ngspice', 'analog-design-bench', 'analoggym-opt'],
  Virtuoso: ['virtuoso-agent', 'virtuoso-bridge-lite', 'vcli'],
  Spectre: ['virtuoso-bridge-lite', 'vcli', 'virtuoso-agent'],
  'Verilog-A': ['evas', 'openvaf-reloaded', 'verilog-a-sim'],
  'verilog-a-sim': ['verilog-a-sim'],
  SKY130: ['analog-design-bench', 'gmoverid-skill'],
  AI: ['analog-design-bench', 'gmoverid-skill'],
  layout: ['klayout', 'magic'],
  sizing: ['klayout-tools', 'gmoverid-skill', 'pyopus'],
  'KLayout-PEX': ['klayout-pex'],
  parasitic: ['klayout-pex'],
  PEX: ['klayout-pex'],
  PyOPUS: ['pyopus'],
  corner: ['pyopus'],
  'scikit-rf': ['scikit-rf'],
  'S-parameter': ['scikit-rf'],
  SPICE: ['ngspice', 'scikit-rf', 'qucs-s'],
  'Qucs-S': ['qucs-s'],
  EMerge: ['emerge'],
  PyBERT: ['pybert'],
  sp2bool: ['lctime'],
  Xyce: ['xyce', 'qucs-s'],
});

// Verilog-A is one term: no article "a" matches and no Verilog-AMS-only project. spice also finds
// HSPICE/ngspice/LTspice spellings inside longer words.
catalogExactSearch(fixture, [
  { query: 'Verilog-A', mentions: VERILOG_A_MENTION, includes: ['evas', 'openvaf-reloaded', 'verilog-a-sim'], excludes: ['gnucap-modelgen-verilog'] },
  { query: 'ｖｅｒｉｌｏｇ－ａ', mentions: VERILOG_A_MENTION, includes: ['evas'] },
  { query: 'spice', mentions: /spice/u, includes: ['ngspice', 'analog-design-bench', 'spicebind'] },
]);

test('Analog search matches authored aliases without changing the displayed names', async ({ page }) => {
  await page.goto('./analog/');
  const search = page.getByRole('searchbox', { name: 'Search projects' });
  for (const [query, project, name] of [
    ['ＫＬａｙｏｕｔ－ＰＥＸ', 'klayout-pex', 'KPEX'],
    ['skrf', 'scikit-rf', 'scikit-rf'],
  ]) {
    await search.fill(query);
    const row = fixture.row(page, project);
    await expect(row).toBeVisible();
    await expect(row.getByRole('heading', { name, exact: true })).toHaveCount(1);
  }
});

test('ngspice maps its reviewed release to its month without fabricated repository history', async ({ page }) => {
  await page.goto('./analog/');
  const signalLabels: Record<string, string> = { paper: 'paper publication', release: 'release', 'public-update': 'public update' };
  // Which reviewed project carries which point-signal type is durable identity. The date, month,
  // window index and counts are read from the current activity snapshot, not pinned here.
  const reviewedTypes: Record<string, string> = { ngspice: 'release' };
  const months: string[] = fixture.activity.months;
  const renderedDate = (date: string) => new Intl.DateTimeFormat('en-US', {
    month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${date}T00:00:00Z`));

  // Rendering follows the reviewed date; the Analog active-list validator also
  // requires at least one reviewed signal inside the displayed window.

  for (const [id, type] of Object.entries(reviewedTypes)) {
    const record = fixture.activity.projects[id];
    const date = record.lastPublicUpdateAt;
    const month = date.slice(0, 7);
    const monthIndex = months.indexOf(month);
    const activeCount = monthIndex >= 0 ? 1 : 0;
    const label = signalLabels[record.lastPublicUpdateType];

    expect(record.kind).toBe('public-update');
    expect(record.lastPublicUpdateType).toBe(type);
    expect(Object.keys(signalLabels)).toContain(record.lastPublicUpdateType);

    const row = fixture.row(page, id);
    // The strip is exactly the snapshot window, dated from the reviewed record.
    await expect(row.locator('.activity-strip > li')).toHaveCount(months.length);
    await expect(row.locator('.activity-latest')).toHaveText(renderedDate(date));
    expect(await row.locator('.activity-latest time').innerText()).toBe(renderedDate(date));
    await expect(row.locator('.activity-latest time')).toHaveAttribute('title', new RegExp(`^${label}:`));
    await expect(row.locator('.activity-latest a')).toHaveCount(0);
    await expect(row.locator('.activity-summary')).toHaveCount(0);

    // The reviewed month is the only active cell, and only while it lies inside the window.
    await expect(row.locator('.activity-strip .active')).toHaveCount(activeCount);
    expect(await row.locator('.activity-strip li.active').evaluateAll(
      (nodes) => nodes.map((node) => node.getAttribute('data-month')),
    )).toEqual(monthIndex >= 0 ? [month] : []);
    if (monthIndex >= 0) {
      const active = row.locator('.activity-strip .active');
      await expect(active).toHaveAttribute('data-month', month);
      await expect(active).toHaveAttribute('data-signal', record.lastPublicUpdateType);
      await expect(active).toHaveAttribute('title', new RegExp(`${label}$`));
      await expect(row.locator('.activity-strip > li').nth(monthIndex)).toHaveClass('active');
    }

    // Point signals never fabricate repository history.
    await expect(row.locator('[data-commits], .activity-repository')).toHaveCount(0);

    // Inactive cells still describe the absence of a reviewed public activity signal.
    await expect(row.locator('.activity-strip li:not(.active)')).toHaveCount(months.length - activeCount);
    const inactiveTitles = await row.locator('.activity-strip li:not(.active)').evaluateAll(
      (nodes) => nodes.map((node) => node.getAttribute('title')),
    );
    expect(inactiveTitles).toHaveLength(months.length - activeCount);
    for (const title of inactiveTitles) {
      expect(title).toContain('no reviewed public activity signal');
      expect(title).not.toContain('commits');
    }
    await expect(row.locator('.catalog-quicklinks a')).not.toHaveCount(0);
  }
});

test('Analog retains the moved enhancement project exactly once with its primary Code link', async ({ page }) => {
  await page.goto('./analog/');
  await expect(fixture.rows(page)).toHaveCount(fixture.projects.length);
  const moved = fixture.row(page, 'ngspice-openvaf-enhancements');
  await expect(moved).toHaveCount(1);
  await expect(moved.getByRole('link', { name: 'Code', exact: true })).toHaveAttribute('href', 'https://github.com/javaNoviceProgrammer/Ngspice_OpenVAF_Enhancements');
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Digital', exact: true }).click();
  await expect(page.locator('[data-catalog-project="ngspice-openvaf-enhancements"]')).toHaveCount(0);
});
