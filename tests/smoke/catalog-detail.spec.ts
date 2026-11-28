import { expect, test, type Page } from '@playwright/test';
import { catalogFixture } from './catalog-index';
import { expectScopeLabels } from './catalog-presentation';
import { basePath, installBrowserErrorGuards } from './release-helpers.mjs';
import { scopeStageLabels as analogStages } from '../../src/lib/analog/catalog';
import { scopeStageLabels as digitalStages } from '../../src/lib/digital/catalog';
import { scopeStageLabels as labStages } from '../../src/lib/lab/catalog';

installBrowserErrorGuards(test);

const linkLabels = { official: 'Website', paper: 'Paper', code: 'Code', results: 'Results' } as const;
const purposeOrder = Object.keys(linkLabels) as (keyof typeof linkLabels)[];

const domains = [
  { domain: 'analog' as const, label: 'Analog', stages: analogStages as Record<string, string> },
  { domain: 'digital' as const, label: 'Digital', stages: digitalStages as Record<string, string> },
  { domain: 'lab' as const, label: 'Lab', stages: labStages as Record<string, string> },
];

const fixtures = Object.fromEntries(
  await Promise.all(domains.map(async ({ domain }) => [domain, await catalogFixture(domain)])),
) as Record<'analog' | 'digital' | 'lab', Awaited<ReturnType<typeof catalogFixture>>>;

function selectRepresentatives(
  ordered: readonly any[],
  stages: Record<string, string>,
) {
  const stageKeys = Object.keys(stages);
  const picks = [
    ordered[0],
    ordered[Math.floor(ordered.length / 2)],
    ordered.at(-1),
    ordered.find((p) => stageKeys.filter((s) => Boolean(p.scope[s])).length > 1),
    ordered.find((p) => Boolean(p.scope.aiDevelopment)),
    ordered.find((p) => stageKeys.some((s) => p.scope[s]?.ai === true)),
    ordered.find((p) => stageKeys.every((s) => !p.scope[s]?.ai)),
  ].filter(Boolean);
  const seen = new Set<string>();
  return picks.filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
}

async function assertDetailContent(
  page: Page,
  domain: 'analog' | 'digital' | 'lab',
  label: string,
  stages: Record<string, string>,
  project: any,
) {
  const article = page.locator(`[data-catalog-detail="${domain}"][data-catalog-project="${project.id}"]`);
  await expect(article).toBeVisible();
  await expect(article.getByRole('heading', { level: 1 })).toHaveText(project.name);

  // Heading hierarchy: exactly one H1, starts with H1, no skipped levels.
  const levels = await page.locator('h1, h2, h3, h4, h5, h6').evaluateAll(
    (nodes) => nodes.map((node) => Number(node.tagName.slice(1))),
  );
  expect(levels.filter((level) => level === 1)).toHaveLength(1);
  expect(levels[0]).toBe(1);
  for (let i = 1; i < levels.length; i++) {
    expect(levels[i]).toBeLessThanOrEqual(levels[i - 1] + 1);
  }

  // Primary nav highlights the owning domain; breadcrumb returns to its index.
  await expect(page.getByRole('navigation', { name: 'Primary' }).locator('[aria-current="page"]')).toHaveText(label);
  const backLink = article.locator('.catalog-detail-back');
  await expect(backLink).toHaveText(`← All ${label} projects`);
  await expect(backLink).toHaveAttribute('href', `${basePath}${domain}/`);

  // Description, quicklinks in order, activity strip, access, dates.
  await expect(article.locator('.catalog-detail-description')).toHaveText(project.description);
  const expectedQuickLinks = project.sources
    .filter((s: any) => s.purpose)
    .sort((a: any, b: any) => purposeOrder.indexOf(a.purpose) - purposeOrder.indexOf(b.purpose))
    .map((s: any) => ({ label: linkLabels[s.purpose as keyof typeof linkLabels], href: s.url }));
  expect(await article.locator('.catalog-detail-quicklinks a').evaluateAll(
    (links) => links.map((a) => ({ label: a.textContent, href: a.getAttribute('href') })),
  )).toEqual(expectedQuickLinks);
  await expect(article.locator('.activity-strip li')).toHaveCount(12);
  await expect(article.locator('[data-catalog-access]')).toHaveText(project.access);
  await expect(article.locator('.catalog-detail-dates time')).toHaveCount(2);

  // Runtime AI factual note appears iff at least one stage has ai: true.
  const aiStages = Object.entries(stages).filter(([id]) => project.scope[id]?.ai === true).map(([, name]) => name);
  if (aiStages.length > 0) {
    await expect(article.locator('[data-runtime-ai-note]')).toHaveText(`Runtime AI in ${aiStages.join(', ')}.`);
  } else {
    await expect(article.locator('[data-runtime-ai-note]')).toHaveCount(0);
  }

  // Development provenance section appears iff developmentEvidence is present.
  if (project.developmentEvidence) {
    const provenance = article.locator('[data-detail-provenance]');
    await expect(provenance).toBeVisible();
    await expect(provenance.locator('.catalog-detail-provenance-summary')).toHaveText(project.developmentEvidence.summary);
  } else {
    await expect(article.locator('[data-detail-provenance]')).toHaveCount(0);
  }

  // Review notes + all declared sources rendered with #source-<id> targets.
  await expect(article.locator('.catalog-detail-prose h3').first()).toBeVisible();
  await expect(article.locator('.catalog-detail-sources > li')).toHaveCount(project.sources.length);
  for (const source of project.sources) {
    const item = article.locator(`#source-${source.id}`);
    await expect(item).toHaveCount(1);
    await expect(item.locator('.catalog-detail-source-link')).toHaveAttribute('href', source.url);
  }
}

for (const { domain, label, stages } of domains) {
  const fixture = fixtures[domain];
  const representatives = selectRepresentatives(fixture.ordered, stages);

  test(`${label} index H2 links open project detail pages with working #source-* anchors`, { tag: `@core-${domain}` }, async ({ page }) => {
    await page.goto(`./${domain}/`);
    const first = fixture.ordered[0];
    const h2Link = fixture.row(page, first.id).locator('h2 a');
    await expect(h2Link).toHaveAttribute('href', `${basePath}${domain}/${first.id}/`);
    await h2Link.click();
    await expect(page).toHaveURL(new RegExp(`${domain}/${first.id}/$`));
    await assertDetailContent(page, domain, label, stages, first);

    // Clicking an in-page #source-* link jumps to its matching source item.
    const anchor = page.locator('.catalog-detail-prose a[href^="#source-"]').first();
    await expect(anchor).toBeVisible();
    const hash = (await anchor.getAttribute('href'))!;
    await anchor.click();
    await expect(page).toHaveURL(new RegExp(`${hash.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
    await expect(page.locator(hash)).toBeVisible();

    // Back link returns to the domain index.
    await page.locator('.catalog-detail-back').click();
    await expect(page).toHaveURL(new RegExp(`${domain}/$`));
  });

  test(`${label} representative detail pages cover first/middle/last, multi-stage, provenance and runtime AI`, async ({ page }) => {
    for (const project of representatives) {
      await test.step(project.id, async () => {
        expect((await page.goto(`./${domain}/${project.id}/`))?.status()).toBe(200);
        await assertDetailContent(page, domain, label, stages, project);
        const anchor = page.locator('.catalog-detail-prose a[href^="#source-"]').first();
        if (await anchor.count()) {
          const hash = (await anchor.getAttribute('href'))!;
          await expect(page.locator(hash)).toHaveCount(1);
        }
      });
    }
  });
}

test('catalog detail pages remain complete and navigable without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  try {
    for (const { domain, label, stages } of domains) {
      const fixture = fixtures[domain];
      const project = fixture.ordered.find((p) => Boolean(p.scope.aiDevelopment)) ?? fixture.ordered[0];
      expect((await page.goto(`./${domain}/${project.id}/`))?.status()).toBe(200);
      await assertDetailContent(page, domain, label, stages, project);
      const anchor = page.locator('.catalog-detail-prose a[href^="#source-"]').first();
      if (await anchor.count()) {
        const hash = (await anchor.getAttribute('href'))!;
        await anchor.click();
        await expect(page).toHaveURL(new RegExp(`${hash.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`));
        await expect(page.locator(hash)).toBeVisible();
      }
    }
  } finally {
    await context.close();
  }
});

test('catalog detail pages stay legible in forced colors and fit narrow and desktop viewports', async ({ page }) => {
  for (const { domain, stages } of domains) {
    const project = selectRepresentatives(fixtures[domain].ordered, stages)[0];
    await page.setViewportSize({ width: 1280, height: 800 });
    expect((await page.goto(`./${domain}/${project.id}/`))?.status()).toBe(200);

    // Desktop uses the 800px reading measure (--layout-reading).
    const box = await page.locator('.catalog-detail').boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeLessThanOrEqual(800.5);

    // Narrow viewports must have zero horizontal overflow, including on :target source items.
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      const anchor = page.locator('.catalog-detail-prose a[href^="#source-"]').first();
      if (await anchor.count()) {
        await anchor.click();
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      }
    }
  }

  // Forced colors preserve Scope labels and binary activity strip distinction.
  await page.emulateMedia({ forcedColors: 'active' });
  await page.setViewportSize({ width: 1280, height: 800 });
  for (const { domain } of domains) {
    const project = fixtures[domain].ordered.find((p) => Boolean(p.scope.aiDevelopment)) ?? fixtures[domain].ordered[0];
    await page.goto(`./${domain}/${project.id}/`);
    await expectScopeLabels(page.locator('.catalog-detail-scope'), true);
    const cells = await page.locator('.activity-strip li').evaluateAll((nodes) => nodes.map((li) => {
      const style = getComputedStyle(li);
      return { active: li.classList.contains('active'), bg: style.backgroundColor, border: style.borderWidth };
    }));
    expect(cells).toHaveLength(12);
    expect(cells.every((c) => c.border === '1px')).toBe(true);
    if (cells.some((c) => c.active) && cells.some((c) => !c.active)) {
      expect(cells.find((c) => c.active)!.bg).not.toBe(cells.find((c) => !c.active)!.bg);
    }
  }
});
