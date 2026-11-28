import { expect, test, type Page } from '@playwright/test';
import { readFile, readdir } from 'node:fs/promises';
import { parseFrontmatter } from 'astro/markdown';
import { expectScopeLabels, expectActivityBands, expectActivityGeometry, expectTitleAndIndexGeometry, expectCompleteDescriptions } from './catalog-presentation';
import { captureSmokeEvidence, basePath } from './release-helpers.mjs';
import { isAnalyticsRequest } from '../../src/lib/analytics.mjs';

const linkLabels = { official: 'Website', paper: 'Paper', code: 'Code', results: 'Results' };
type CatalogDomain = 'analog' | 'digital' | 'lab';
// One entry per catalog: the shared suite below reads every domain-specific literal from here, so a
// new catalog assertion is symmetric across Analog, Digital and Lab by construction.
const catalogDomains: Record<CatalogDomain, { label: string; placeholder: string; searchTarget: string; searchWord: string }> = {
  analog: { label: 'Analog', placeholder: 'Design, Simulation, AI', searchTarget: 'ngspice', searchWord: 'device-model' },
  digital: { label: 'Digital', placeholder: 'Design, Verification, AI', searchTarget: 'surfer', searchWord: 'transaction' },
  lab: { label: 'Lab', placeholder: 'Control, Analysis, Test', searchTarget: 'kibot', searchWord: 'fabrication' },
};
export async function catalogFixture(domain: CatalogDomain) {
  const directory = new URL(`../../src/content/${domain}/`, import.meta.url);
  const projects = await Promise.all((await readdir(directory)).filter((file) => file.endsWith('.md')).map(async (file) => ({
    id: file.slice(0, -3), ...parseFrontmatter(await readFile(new URL(file, directory), 'utf8')).frontmatter,
  })));
  const activity = JSON.parse(await readFile(new URL(`../../src/data/${domain}-activity.json`, import.meta.url), 'utf8'));
  const date = (id: string) => activity.projects[id].lastCommitAt ?? activity.projects[id].lastPublicUpdateAt ?? '';
  const key = (name: string) => name.normalize('NFKC').toLowerCase().trim();
  const compare = (a: string, b: string) => a < b ? -1 : a > b ? 1 : 0;
  const ordered = [...projects].sort((a, b) => compare(date(b.id), date(a.id)) || compare(key(a.name), key(b.name)) || compare(a.id, b.id));
  const attribute = 'data-catalog-project';
  return { domain, attribute, projects, ordered, activity,
    rows: (page: Page) => page.locator(`[${attribute}]`),
    row: (page: Page, id: string) => page.locator(`[${attribute}="${id}"]`),
  };
}

export function catalogSearchRegression(fixture: Awaited<ReturnType<typeof catalogFixture>>, queries: Record<string, string[]>) {
  test(`${fixture.domain} descriptions keep identifying technical terms discoverable`, async ({ page }) => {
    await page.goto(`./${fixture.domain}/`);
    const search = page.getByRole('searchbox', { name: 'Search projects' });
    for (const [query, ids] of Object.entries(queries)) {
      await test.step(query, async () => {
        await search.fill(query);
        // Read the same rendered rows in one browser round trip per query.
        // Keep every authored query and every expected project ID.
        await expect.poll(async () => {
          const snapshot = await fixture.rows(page).filter({ visible: true }).evaluateAll((nodes, attribute) => ({
            ids: nodes.map((node) => node.getAttribute(attribute)),
            firstRule: nodes.length ? getComputedStyle(nodes[0]).borderTopWidth : null,
          }), fixture.attribute);
          const count = snapshot.ids.length;
          const status = (await page.getByRole('status').textContent())?.replace(/\s+/g, ' ').trim();
          return {
            missing: ids.filter((id) => !snapshot.ids.includes(id)),
            validCount: count >= ids.length && count < fixture.projects.length,
            statusMatches: status === `${count} of ${fixture.projects.length} projects`,
            // Filtering a later row into first position must not restore a top rule.
            firstRule: snapshot.firstRule,
          };
        }, { message: `${fixture.domain}: ${query}` }).toEqual({
          missing: [], validCount: true, statusMatches: true, firstRule: '0px',
        });
      });
    }
  });
}

// Verilog-A spelled with a hyphen or slash (any word may precede it), or as VerilogA.
export const VERILOG_A_MENTION = /verilog[-/]a(?![\p{L}\p{N}])|(?<![\p{L}\p{N}])veriloga(?![\p{L}\p{N}])/u;

interface ExactSearchCase { query: string; mentions: RegExp; includes?: string[]; excludes?: string[] }

// Exact result sets for compound and partial-word queries, derived from authored name, aliases and
// description. `includes`/`excludes` pin durable positive and negative examples of the rule.
export function catalogExactSearch(fixture: Awaited<ReturnType<typeof catalogFixture>>, cases: ExactSearchCase[]) {
  test(`${fixture.domain} compound and partial-word searches find exactly the projects naming them`, async ({ page }) => {
    await page.goto(`./${fixture.domain}/`);
    const search = page.getByRole('searchbox', { name: 'Search projects' });
    const text = (project: Record<string, unknown>) => [project.name, ...((project.aliases as string[] | undefined) ?? []), project.description]
      .join(' ').normalize('NFKC').toLocaleLowerCase('en').replace(/[\u2010\u2011]/gu, '-');
    for (const { query, mentions, includes = [], excludes = [] } of cases) {
      await test.step(query, async () => {
        const expected = fixture.projects.filter((project) => mentions.test(text(project))).map(({ id }) => id).sort();
        expect(expected).toEqual(expect.arrayContaining(includes));
        for (const id of excludes) expect(expected).not.toContain(id);
        await search.fill(query);
        await expect.poll(async () => (await fixture.rows(page).filter({ visible: true }).evaluateAll(
          (nodes, attribute) => nodes.map((node) => node.getAttribute(attribute)), fixture.attribute,
        )).sort(), { message: `${fixture.domain}: ${query}` }).toEqual(expected);
      });
    }
  });
}

export function catalogIndexTests(fixture: Awaited<ReturnType<typeof catalogFixture>>, scopeStageLabels: Record<string, string>, inspect: string[]) {
  const { domain, attribute, projects, ordered, activity, rows, row } = fixture;
  const { label, placeholder, searchTarget, searchWord } = catalogDomains[domain];
  const core = `@core-${domain}`;
  const open = (page: Page) => page.goto(`./${domain}/`);
  const noOverflow = async (page: Page) => expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  test(`${label} starts with one sparse, activity-ordered project index`, { tag: core }, async ({ page }) => {
    expect((await open(page))!.ok()).toBe(true);
    const nav = page.getByRole('navigation', { name: 'Primary' });
    await expect(nav.getByRole('link')).toHaveText(['Home', 'Timeline', 'Events', 'Analog', 'Digital', 'Lab', 'Search', 'GitHub ↗']);
    await expect(page.locator('[data-catalog-search]')).toHaveAttribute('placeholder', placeholder);
    await expect(nav.locator('[aria-current="page"]')).toHaveText(label);
    for (const [text, route] of [['Analog', 'analog'], ['Digital', 'digital'], ['Lab', 'lab']]) {
      await expect(nav.getByRole('link', { name: text, exact: true })).toHaveAttribute('href', `${basePath}${route}/`);
    }
    await expect(page).toHaveTitle(`${label} · AMS Signals`);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'index, follow');
    const h1 = page.getByRole('heading', { level: 1 });
    await expect(h1).toHaveText(label); await expect(h1).toHaveClass('visually-hidden');
    expect((await h1.boundingBox())!.width).toBeLessThanOrEqual(1);
    const catalog = page.locator(`[data-catalog="${domain}"]`);
    expect(await catalog.evaluate((el) => [...el.children].map((x) => x.tagName))).toEqual(['H1', 'SECTION']);
    await expect(catalog.getByRole('search')).toBeVisible();
    await expect(catalog.getByRole('status')).toHaveText(`${projects.length} projects`);
    await expect(catalog.locator('table, [role="columnheader"], .catalog-columns')).toHaveCount(0);
    await expect(catalog.locator('form + [data-catalog-empty] + ol')).toHaveCount(1);
    await expect(catalog.locator('table, button:not([data-provenance-toggle]), details, summary, [role="region"], [tabindex]')).toHaveCount(0);
    await expect(catalog.locator('[data-provenance-toggle]')).toHaveCount(projects.filter((p) => p.scope.aiDevelopment).length);
    const text = await catalog.textContent();
    expect(text).not.toMatch(/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u);
    const indexText = await catalog.evaluate((el) => {
      const clone = el.cloneNode(true) as HTMLElement;
      // Check interface labels without banning words inside authored names or descriptions.
      clone.querySelectorAll('[data-provenance-panel], .catalog-title h2, .catalog-description').forEach((node) => node.remove());
      return clone.textContent;
    });
    for (const forbidden of ['Flow', 'AI Build', 'AI Development', 'AI Runtime', 'AI-powered', 'Keywords', 'Type / Links', 'Traditional', 'AI-enabled', 'Design Agent', 'Landscape', 'Recent additions', 'Methodology', 'What it does', 'Primary sources', 'A–Z', '◐']) expect(indexText).not.toContain(forbidden);
    await expect(catalog.locator('[data-tag-kind], [data-level], .scope-mark, .activity-summary')).toHaveCount(0);
    const rendered = await rows(page).evaluateAll((nodes, attribute) => nodes.map((el) => ({
      id: el.getAttribute(attribute), rowId: el.id,
      name: el.querySelector('h2')!.textContent, nameLinks: el.querySelectorAll('h2 a').length,
      nameHref: el.querySelector<HTMLAnchorElement>('h2 a')?.getAttribute('href'),
      description: el.querySelector(`.catalog-description`)!.textContent,
      descriptions: el.querySelectorAll(`.catalog-description`).length,
      title: el.querySelector<HTMLElement>(`.catalog-title`)!.innerText.replace(/\s+/g, ' ').trim(),
      titleChildren: [...el.querySelector(`.catalog-title`)!.children].map((x) => x.tagName),
      links: [...el.querySelectorAll<HTMLAnchorElement>(`.catalog-title .catalog-quicklinks a`)].map((x) => ({ label: x.textContent, href: x.getAttribute('href') })),
      linkCount: el.querySelectorAll('a').length,
    })), attribute);
    expect(rendered).toEqual(ordered.map((p) => {
      const links = p.sources.filter((s: any) => s.purpose).sort((a: any, b: any) => Object.keys(linkLabels).indexOf(a.purpose) - Object.keys(linkLabels).indexOf(b.purpose))
        .map((s: any) => ({ label: linkLabels[s.purpose as keyof typeof linkLabels], href: s.url }));
      return { id: p.id, rowId: '', name: p.name, nameLinks: 1, nameHref: `${basePath}${domain}/${p.id}/`, description: p.description, descriptions: 1,
        title: [p.name, ...links.map((link: { label: string }) => link.label)].join(' '), titleChildren: ['H2', 'UL'],
        links, linkCount: 1 + links.length + (p.developmentEvidence?.sources.length ?? 0) };
    }));
    const ids = await page.locator('[id]').evaluateAll((nodes) => nodes.map((el) => el.id));
    expect(new Set(ids).size).toBe(ids.length);
    await expect(catalog.locator('a[href^="#"], a[href*="/analog/#"], a[href*="/digital/#"], a[href*="/lab/#"]')).toHaveCount(0);
    expect(await catalog.locator('ol, ul').evaluateAll((nodes) => nodes.every((el) => getComputedStyle(el).listStyleType === 'none'))).toBe(true);
  });

  test(`${label} Search uses public project text and aliases with Unicode normalization`, { tag: core }, async ({ page }) => {
    await open(page);
    const search = page.getByRole('searchbox', { name: 'Search projects' });
    const visibleIds = () => rows(page).filter({ visible: true }).evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-catalog-project')));
    const publicText = (p: any) => [p.name, ...(p.aliases ?? []), p.description,
      ...Object.entries(scopeStageLabels).filter(([id]) => p.scope[id]).map(([, name]) => name),
      p.scope.aiDevelopment ? `AI-${p.scope.aiDevelopment.toUpperCase()}` : '',
    ].join(' ');
    const aiProjects = ordered.filter((p) => /\bAI\b/i.test(publicText(p))).map((p) => p.id);
    expect(aiProjects.length).toBeGreaterThan(0); expect(aiProjects.length).toBeLessThan(projects.length);
    await search.fill('  ＡＩ　');
    await expect.poll(visibleIds).toEqual(aiProjects);
    await expect(page.getByRole('status')).toHaveText(`${aiProjects.length} of ${projects.length} projects`);
    await expect(row(page, aiProjects[0])).toBeVisible();
    const nonAiProject = ordered.find((p) => !aiProjects.includes(p.id))!;
    await expect(row(page, nonAiProject.id)).toBeHidden();

    await search.fill('AI Design');
    const combinedWords = ordered.filter((p) => aiProjects.includes(p.id) && /design/i.test(publicText(p))).map((p) => p.id);
    expect(combinedWords.length).toBeGreaterThan(0);
    await expect.poll(visibleIds).toEqual(combinedWords);
    await search.fill('AI DESIGN');
    await expect.poll(visibleIds).toEqual(combinedWords);
    await search.fill('ＡＩ　 ｄｅｓｉｇｎ');
    await expect.poll(visibleIds).toEqual(combinedWords);
    const beforeEnter = page.url();
    const historyLength = await page.evaluate(() => history.length);
    await search.press('Enter');
    expect(page.url()).toBe(beforeEnter);
    expect(new URL(page.url()).searchParams.get('q')).toBe('ＡＩ　 ｄｅｓｉｇｎ');
    expect(await page.evaluate(() => history.length)).toBe(historyLength);

    // Names and descriptions are searchable; hidden evidence is not.
    const target = ordered.find((p) => p.id === searchTarget)!;
    await search.fill(target.name); await expect(row(page, target.id)).toBeVisible();
    await search.fill(searchWord); await expect(row(page, target.id)).toBeVisible();
    await search.fill('Defining AI development provenance');
    await expect(rows(page).filter({ visible: true })).toHaveCount(0);
    await expect(page.getByRole('status')).toHaveText(`0 of ${projects.length} projects`);
    await expect(page.getByText('No projects match.', { exact: true })).toBeVisible();
    await search.fill('　 ');
    await expect.poll(visibleIds).toEqual(ordered.map((p) => p.id));
    await expect(page.getByRole('status')).toHaveText(`${projects.length} projects`);
    await expect(page.getByText('No projects match.', { exact: true })).toBeHidden();
    expect(new URL(page.url()).search).toBe('');
  });

  test(`${label} Scope matches each stage independently of AI classification and combines with Search using AND`, { tag: core }, async ({ page }) => {
    await open(page);
    const filter = page.getByRole('combobox', { name: 'Scope', exact: true });
    const search = page.getByRole('searchbox', { name: 'Search projects' });
    const visibleIds = () => rows(page).filter({ visible: true }).evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-catalog-project')));
    await expect(filter.locator('option')).toHaveText(['All scopes', ...Object.values(scopeStageLabels)]);
    for (const stage of Object.keys(scopeStageLabels)) {
      await filter.selectOption(stage);
      const expected = ordered.filter((p) => p.scope[stage]).map((p) => p.id);
      await expect.poll(visibleIds).toEqual(expected);
      await expect(page.getByRole('status')).toHaveText(`${expected.length} of ${projects.length} projects`);
    }
    await filter.selectOption(''); await search.fill('AI');
    const ai = await visibleIds();
    await filter.selectOption('design');
    const expected = ordered.filter((p) => ai.includes(p.id) && p.scope.design).map((p) => p.id);
    expect(expected.length).toBeGreaterThan(0); expect(expected.length).toBeLessThan(ai.length);
    await expect.poll(visibleIds).toEqual(expected);
    await expect(row(page, expected[0])).toBeVisible();
    await expect(row(page, ai.find((id) => !expected.includes(id))!)).toBeHidden();
    await search.fill('no-matching-project-92741');
    await expect(page.getByText('No projects match.', { exact: true })).toBeVisible();
    await filter.selectOption(''); await search.fill('');
    await expect.poll(visibleIds).toEqual(ordered.map((p) => p.id));
  });

  test(`${label} Development filter matches AI-ASSISTED provenance and combines with Scope and Search using AND`, { tag: core }, async ({ page }) => {
    await open(page);
    const dev = page.getByRole('combobox', { name: 'Development', exact: true });
    const scope = page.getByRole('combobox', { name: 'Scope', exact: true });
    const search = page.getByRole('searchbox', { name: 'Search projects' });
    const visibleIds = () => rows(page).filter({ visible: true }).evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-catalog-project')));
    await expect(dev.locator('option')).toHaveText(['All development', 'AI-assisted']);

    const assisted = ordered.filter((p) => p.scope.aiDevelopment === 'assisted').map((p) => p.id);
    expect(assisted.length).toBeGreaterThan(0); expect(assisted.length).toBeLessThan(projects.length);
    await dev.selectOption('assisted');
    await expect.poll(visibleIds).toEqual(assisted);
    await expect(page.getByRole('status')).toHaveText(`${assisted.length} of ${projects.length} projects`);
    expect(new URL(page.url()).search).toBe('?dev=assisted');

    const assistedDesign = ordered.filter((p) => p.scope.aiDevelopment === 'assisted' && p.scope.design);
    expect(assistedDesign.length).toBeGreaterThan(0); expect(assistedDesign.length).toBeLessThan(assisted.length);
    await scope.selectOption('design');
    await expect.poll(visibleIds).toEqual(assistedDesign.map((p) => p.id));
    await expect(page.getByRole('status')).toHaveText(`${assistedDesign.length} of ${projects.length} projects`);
    expect(new URL(page.url()).search).toBe('?scope=design&dev=assisted');

    const target = assistedDesign[0];
    await search.fill(target.name);
    await expect(row(page, target.id)).toBeVisible();
    const narrowed = await visibleIds();
    expect(narrowed).toContain(target.id);
    expect(narrowed.every((id) => assistedDesign.some((p) => p.id === id))).toBe(true);
    await expect(page.getByRole('status')).toHaveText(`${narrowed.length} of ${projects.length} projects`);
    const params = new URL(page.url()).searchParams;
    expect([...params.entries()]).toEqual([['q', target.name], ['scope', 'design'], ['dev', 'assisted']]);

    await dev.selectOption(''); await scope.selectOption(''); await search.fill('');
    await expect.poll(visibleIds).toEqual(ordered.map((p) => p.id));
    await expect(page.getByRole('status')).toHaveText(`${projects.length} projects`);
    expect(new URL(page.url()).search).toBe('');
  });

  test(`${label} URL query state restores filters on load, reload, pageshow and popstate and strips unknown parameters`, { tag: core }, async ({ page }) => {
    const dev = page.getByRole('combobox', { name: 'Development', exact: true });
    const scope = page.getByRole('combobox', { name: 'Scope', exact: true });
    const search = page.getByRole('searchbox', { name: 'Search projects' });
    const visibleIds = () => rows(page).filter({ visible: true }).evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-catalog-project')));
    const assistedDesign = ordered.filter((p) => p.scope.aiDevelopment === 'assisted' && p.scope.design);
    const target = assistedDesign[0];
    const hash = `#${target.id}--name`;

    await page.goto(`./${domain}/?q=${encodeURIComponent(target.name)}&scope=design&dev=assisted${hash}`);
    await expect(search).toHaveValue(target.name);
    await expect(scope).toHaveValue('design');
    await expect(dev).toHaveValue('assisted');
    await expect(row(page, target.id)).toBeVisible();
    const matched = await visibleIds();
    expect(matched).toContain(target.id);
    expect(matched.every((id) => assistedDesign.some((p) => p.id === id))).toBe(true);
    await expect(page.getByRole('status')).toHaveText(`${matched.length} of ${projects.length} projects`);
    expect(new URL(page.url()).hash).toBe(hash);

    await page.reload();
    await expect(search).toHaveValue(target.name);
    await expect(scope).toHaveValue('design');
    await expect(dev).toHaveValue('assisted');
    await expect.poll(visibleIds).toEqual(matched);
    expect(new URL(page.url()).hash).toBe(hash);

    // Unknown or invalid parameters (including Timeline/Events keys) are stripped in place while keeping valid state and hash.
    await page.goto(`./${domain}/?companies=apple&kind=organizational&foo=bar&scope=invalid-stage&dev=runtime&q=AI${hash}`);
    await expect(search).toHaveValue('AI');
    await expect(scope).toHaveValue('');
    await expect(dev).toHaveValue('');
    expect(new URL(page.url()).search).toBe('?q=AI');
    expect(new URL(page.url()).hash).toBe(hash);
    await expect(page.getByRole('status')).toContainText(`of ${projects.length} projects`);

    await page.goto(`./${domain}/?companies=apple&kind=technical&foo=1&scope=bogus&dev=nope`);
    expect(new URL(page.url()).search).toBe('');
    await expect(search).toHaveValue('');
    await expect(scope).toHaveValue('');
    await expect(dev).toHaveValue('');
    await expect.poll(visibleIds).toEqual(ordered.map((p) => p.id));
    await expect(page.getByRole('status')).toHaveText(`${projects.length} projects`);

    // pageshow and popstate reconcile controls and rows against the URL.
    await page.goto(`./${domain}/?scope=design&dev=assisted`);
    await expect.poll(visibleIds).toEqual(assistedDesign.map((p) => p.id));
    await page.evaluate(() => {
      document.querySelector<HTMLInputElement>('[data-catalog-search]')!.value = 'stale';
      document.querySelector<HTMLSelectElement>('[data-catalog-scope]')!.value = '';
      document.querySelector<HTMLSelectElement>('[data-catalog-dev]')!.value = '';
      window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
    });
    await expect(search).toHaveValue('');
    await expect(scope).toHaveValue('design');
    await expect(dev).toHaveValue('assisted');
    await expect.poll(visibleIds).toEqual(assistedDesign.map((p) => p.id));

    await page.evaluate(() => {
      history.pushState(null, '', `${location.pathname}?dev=assisted`);
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
    const assisted = ordered.filter((p) => p.scope.aiDevelopment === 'assisted').map((p) => p.id);
    await expect(scope).toHaveValue('');
    await expect(dev).toHaveValue('assisted');
    await expect.poll(visibleIds).toEqual(assisted);
    await expect(page.getByRole('status')).toHaveText(`${assisted.length} of ${projects.length} projects`);
  });

  test(`${label} search waits for composed text and keeps focus while updating`, async ({ page }) => {
    await open(page);
    const search = page.getByRole('searchbox', { name: 'Search projects' });
    await search.focus();
    await search.evaluate((input: HTMLInputElement) => {
      input.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true }));
      input.value = 'ＡＩ';
      input.dispatchEvent(new InputEvent('input', { bubbles: true, isComposing: true }));
    });
    await expect(rows(page).filter({ visible: true })).toHaveCount(projects.length);
    await search.dispatchEvent('compositionend');
    await expect(page.getByRole('status')).toContainText(`of ${projects.length} projects`);
    await expect(search).toBeFocused();
    await search.fill('');
    await expect(rows(page).filter({ visible: true })).toHaveCount(projects.length);
  });

  test(`${label} Scope labels stay plain for every stage and preserve separate AI provenance`, { tag: core }, async ({ page }) => {
    await open(page);
    const scopes = await rows(page).getByRole('list').filter({ has: page.locator('[data-scope-item]') }).evaluateAll((lists) =>
      lists.map((list) => ({
        id: list.closest('[data-catalog-project]')!.getAttribute('data-catalog-project'),
        name: list.getAttribute('aria-label'),
        cells: [...list.querySelectorAll('li')].map((el) => ({
          stage: el.getAttribute('data-scope-item'), ai: el.getAttribute('data-ai'), text: el.textContent?.trim(),
        })),
      })));
    const scopesById = new Map(scopes.map((scope) => [scope.id, scope]));
    expect(scopes.length).toBe(projects.length);
    expect(scopesById.size).toBe(projects.length);
    for (const p of projects) {
      const expected: { stage: string; ai: string | null; text: string }[] = Object.entries(scopeStageLabels).filter(([stage]) => p.scope[stage]).map(([stage, label]) => {
        const { ai } = p.scope[stage];
        return { stage, ai: String(ai), text: label };
      });
      if (p.scope.aiDevelopment) expected.push({ stage: 'aiDevelopment', ai: null, text: 'AI-' + p.scope.aiDevelopment.toUpperCase() });
      expect(scopesById.get(p.id), p.id).toEqual({ id: p.id, name: p.name + ' Scope', cells: expected });
      expect(new Set(expected.map((cell) => cell.stage)).size).toBe(expected.length);
      expect(expected.length).toBeGreaterThan(0);
    }
    await expectScopeLabels(page.locator(`.catalog-scope`));
  });

  test(`${label} every row preserves twelve month/value pairs from oldest left to newest right`, { tag: core }, async ({ page }) => {
    await open(page); await expectActivityBands(rows(page), `.catalog-activity`, activity);
  });

  test(`${label} provenance badges disclose specific evidence with keyboard state and working source links`, async ({ page }, info) => {
    await open(page);
    const originalUrl = page.url();
    // Verify all evidence rows, not only the representative interactive row.
    const expectedIds = ordered.filter((p) => p.scope.aiDevelopment).map((p) => p.id);
    await expect.poll(() => rows(page).evaluateAll((nodes, ids) => {
      const expected = new Set(ids);
      return nodes.filter((node) => expected.has(node.getAttribute('data-catalog-project'))).map((node) => {
        const panels = node.querySelectorAll('[data-provenance-panel]');
        const panel = panels[0];
        const toggles = node.querySelectorAll('[data-provenance-toggle]');
        const visible = panel && getComputedStyle(panel).visibility === 'visible'
          && panel.getBoundingClientRect().width > 0 && panel.getBoundingClientRect().height > 0;
        return {
          id: node.getAttribute('data-catalog-project'),
          badges: node.querySelectorAll('[data-ai-development]').length,
          panels: panels.length,
          visible: Boolean(visible),
          toggles: toggles.length,
          expanded: toggles[0]?.getAttribute('aria-expanded'),
        };
      });
    }, expectedIds), { message: `${label}: all provenance rows start collapsed` }).toEqual(
      expectedIds.map((id) => ({ id, badges: 1, panels: 1, visible: false, toggles: 1, expanded: 'false' })),
    );
    for (const level of ['assisted']) {
      const labeled = ordered.filter((p) => p.scope.aiDevelopment === level);
      await expect(page.locator(`[data-ai-development="${level}"]`)).toHaveCount(labeled.length);
      const project = labeled[0];
      if (!project) continue;
      const item = row(page, project.id), button = item.locator('[data-provenance-toggle]');
      const panel = item.locator('[data-provenance-panel]');
      await expect(button).toHaveText(`AI-${level.toUpperCase()}`);
      await expect(button).toHaveAccessibleName(`AI-${level.toUpperCase()}: development provenance for ${project.name}`);
      await expect(button).toHaveAttribute('aria-controls', (await panel.getAttribute('id'))!);
      await button.focus();
      await expect(button).toBeFocused();
      await expect(button).toHaveCSS('outline-style', 'solid');
      await expect(button).toHaveCSS('outline-width', '3px');
      await button.press('Enter');
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await expect(panel).toBeVisible();
      await expect(panel.locator('.catalog-provenance-heading')).toHaveText('Development provenance');
      await expect(panel.locator('.catalog-provenance-summary')).toHaveText(project.developmentEvidence.summary);
      const sources = project.developmentEvidence.sources.map((id: string) => project.sources.find((s: any) => s.id === id));
      expect(await panel.locator('a').evaluateAll((links) => links.map((a) => ({ text: a.textContent, url: a.getAttribute('href') }))))
        .toEqual(sources.map((source: any) => ({ text: source.title, url: source.url })));
      await expect(button).toBeFocused();
      await expect(page).toHaveURL(originalUrl);
      await noOverflow(page);
      await item.scrollIntoViewIfNeeded();
      await captureSmokeEvidence(page, info, `${domain}-${level}-evidence-keyboard.png`);
      await button.press('Space');
      await expect(button).toHaveAttribute('aria-expanded', 'false');
      await expect(panel).toBeHidden();
      await button.press('Enter');
      const sourceLink = panel.locator('a').first(), href = sources[0].url;
      await page.route(href, (route) => route.fulfill({ contentType: 'text/html', body: '<h1>Development evidence destination</h1>' }));
      await sourceLink.focus(); await page.keyboard.press('Enter');
      await expect(page).toHaveURL(href);
      await page.goBack();
      await expect(rows(page)).toHaveCount(projects.length);
    }
  });

  test(`${label} the AI-ASSISTED label is searchable and remain independent of functional filters`, async ({ page }) => {
    await open(page);
    const search = page.getByRole('searchbox', { name: 'Search projects' });
    const filter = page.getByRole('combobox', { name: 'Scope', exact: true });
    const visibleIds = () => rows(page).filter({ visible: true }).evaluateAll((nodes) => nodes.map((node) => node.getAttribute('data-catalog-project')));
    const publicText = (p: any) => [p.name, ...(p.aliases ?? []), p.description,
      ...Object.entries(scopeStageLabels).filter(([id]) => p.scope[id]).map(([, name]) => name),
      p.scope.aiDevelopment ? `AI-${p.scope.aiDevelopment}` : '',
    ].join(' ').normalize('NFKC').toLowerCase().replace(/[\p{P}\p{S}]+/gu, ' ');
    for (const level of ['assisted']) {
      const expected = ordered.filter((p) => /\bai\b/.test(publicText(p)) && publicText(p).includes(level));
      for (const query of [`AI-${level.toUpperCase()}`, `ai ${level}`]) {
        await search.fill(query);
        await expect.poll(visibleIds).toEqual(expected.map((p) => p.id));
      }
      const project = expected.find((p) => p.scope.aiDevelopment === level);
      const button = project ? row(page, project.id).locator('[data-provenance-toggle]') : undefined;
      if (button) {
        await button.click();
        await expect(button).toHaveAttribute('aria-expanded', 'true');
      } else {
        await expect(page.locator(`[data-ai-development="${level}"]`)).toHaveCount(0);
      }
      if (!expected.length) await expect(page.getByText('No projects match.', { exact: true })).toBeVisible();
      for (const stage of Object.keys(scopeStageLabels)) {
        await filter.selectOption(stage);
        await expect.poll(visibleIds).toEqual(expected.filter((p) => p.scope[stage]).map((p) => p.id));
      }
      await filter.selectOption('');
      if (button) {
        await expect(button).toHaveAttribute('aria-expanded', 'true');
        await button.click(); await expect(button).toHaveAttribute('aria-expanded', 'false');
      }
      await expect.poll(visibleIds).toEqual(expected.map((p) => p.id));
    }
    await search.fill('Development provenance');
    await expect(rows(page).filter({ visible: true })).toHaveCount(0);
    await search.fill('');
    await expect.poll(visibleIds).toEqual(ordered.map((p) => p.id));
  });

  test(`${label} provenance disclosures work by touch at narrow widths`, async ({ browser, baseURL }, info) => {
    const context = await browser.newContext({ baseURL, hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    await open(page);
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      for (const level of ['assisted']) {
        const labeled = ordered.filter((p) => p.scope.aiDevelopment === level);
        await expect(page.locator(`[data-ai-development="${level}"]`)).toHaveCount(labeled.length);
        const project = labeled[0];
        if (!project) continue;
        const item = row(page, project.id), button = item.locator('[data-provenance-toggle]');
        const panel = item.locator('[data-provenance-panel]');
        await button.tap();
        await expect(button).toHaveAttribute('aria-expanded', 'true');
        await expect(panel).toBeVisible();
        const bounds = await item.evaluate((el) => {
          const panel = el.querySelector<HTMLElement>('[data-provenance-panel]')!, button = el.querySelector('button')!;
          const row = el.getBoundingClientRect(), box = panel.getBoundingClientRect(), target = button.getBoundingClientRect();
          const extension = getComputedStyle(button, '::after');
          return { left: box.left >= row.left, right: box.right <= row.right,
            width: box.width, targetHeight: target.height - parseFloat(extension.top) - parseFloat(extension.bottom) };
        });
        expect(bounds.left && bounds.right).toBe(true);
        expect(bounds.width).toBeGreaterThan(250);
        expect(bounds.targetHeight).toBeGreaterThanOrEqual(24);
        await noOverflow(page);
        await item.evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
        await captureSmokeEvidence(page, info, `${domain}-${level}-evidence-touch-${width}.png`);
        await button.tap(); await expect(button).toHaveAttribute('aria-expanded', 'false');
        await expect(panel).toBeHidden();
      }
    }
    await context.close();
  });

  test(`${label} keyboard navigation reaches filters, provenance and useful external actions`, async ({ page }) => {
    await open(page);
    const search = page.getByRole('searchbox', { name: 'Search projects' });
    const mastheadActions = page.locator('.site-header .brand, .site-header nav[aria-label="Primary"] a');
    for (const action of await mastheadActions.all()) {
      await page.keyboard.press('Tab');
      await expect(action).toBeFocused();
    }
    await page.keyboard.press('Tab');
    await expect(search).toBeFocused();
    expect(await search.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none');
    await page.keyboard.press('Tab'); await expect(page.getByRole('combobox', { name: 'Scope', exact: true })).toBeFocused();
    await page.keyboard.press('Tab'); await expect(page.getByRole('combobox', { name: 'Development', exact: true })).toBeFocused();
    await page.keyboard.press('Tab');
    const actions = rows(page).locator('[data-provenance-toggle], h2 a, .catalog-quicklinks a');
    await expect(actions.first()).toBeFocused();
    const detailLink = rows(page).first().locator('h2 a');
    const first = rows(page).first().locator(`.catalog-quicklinks a`).first();
    // A provenance button precedes the H2 detail link and quick links when the first row has a label.
    if (ordered[0].scope.aiDevelopment) await page.keyboard.press('Tab');
    await expect(detailLink).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(first).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(actions.nth(ordered[0].scope.aiDevelopment ? 3 : 2)).toBeFocused();
    await page.keyboard.press('Shift+Tab'); await expect(first).toBeFocused();
    const href = (await first.getAttribute('href'))!;
    await page.route(href, (route) => route.fulfill({ contentType: 'text/html', body: '<h1>Primary source destination</h1>' }));
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(href);
    await page.goBack(); await expect(rows(page)).toHaveCount(projects.length);
  });

  test(`${label} descriptions, Scope, activity and external links work without JavaScript`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const page = await context.newPage(); await open(page);
    await expect(page.getByRole('searchbox')).toHaveCount(0);
    await expect(page.locator('[data-catalog-filters]')).toBeHidden();
    await expect(rows(page).filter({ visible: true })).toHaveCount(projects.length);
    await expect(rows(page)).toHaveCount(projects.length);
    await expect(rows(page).locator(`.catalog-description`)).toHaveText(ordered.map((p) => p.description));
    await expectCompleteDescriptions(rows(page).locator(`.catalog-description`));
    await expectScopeLabels(page.locator(`.catalog-scope`));
    await expectActivityBands(rows(page), `.catalog-activity`, activity);
    await expect(rows(page).locator('[data-provenance-toggle]')).toHaveCount(0);
    const labeled = ordered.filter((p) => p.scope.aiDevelopment);
    const panels = rows(page).locator('[data-provenance-panel]');
    await expect(panels).toHaveCount(labeled.length);
    await expect(panels.filter({ visible: true })).toHaveCount(labeled.length);
    expect(await panels.evaluateAll((nodes) => nodes.map((panel) => ({
      project: panel.closest('[data-catalog-project]')!.getAttribute('data-catalog-project'),
      summary: panel.querySelector('.catalog-provenance-summary')!.textContent!.replace(/\s+/g, ' ').trim(),
      links: [...panel.querySelectorAll('a')].map((link) => link.getAttribute('href')),
    })))).toEqual(labeled.map((project) => ({
      project: project.id, summary: project.developmentEvidence.summary.replace(/\s+/g, ' ').trim(),
      links: project.developmentEvidence.sources.map((id: string) => project.sources.find((s: any) => s.id === id).url),
    })));
    const last = rows(page).last().locator(`.catalog-quicklinks a`).first();
    await last.scrollIntoViewIfNeeded(); await expect(last).toBeInViewport();
    const href = (await last.getAttribute('href'))!;
    await page.route(href, (route) => route.fulfill({ contentType: 'text/html', body: '<h1>Primary source destination</h1>' }));
    await last.click(); await expect(page).toHaveURL(href);
    await page.goBack(); await page.reload(); await expect(rows(page)).toHaveCount(projects.length);
    await context.close();
  });

  test(`${label} full descriptions remain readable across the desktop breakpoint`, async ({ page }) => {
    await open(page);
    for (const width of [1440, 1280, 1024, 761, 760, 390, 320]) {
      await test.step(`${width}px`, async () => {
        await page.setViewportSize({ width, height: 900 });
        await expectCompleteDescriptions(rows(page).locator('.catalog-description'));
        await noOverflow(page);
      });
    }
  });

  for (const [width, height] of [[1440, 900], [1280, 800], [1024, 768], [390, 844], [320, 568]]) {
    test(`${label} compact index fits ${width}px without overflow or overlapping content`, { tag: width === 390 ? core : [] }, async ({ page }, info) => {
      await page.setViewportSize({ width, height }); await open(page); await noOverflow(page);
      await expectTitleAndIndexGeometry(rows(page), width);
      await expectActivityGeometry(rows(page), `.catalog-activity`, activity);
      await expect(page.locator('.catalog-columns')).toHaveCount(0);
      const toolbar = page.locator('[data-catalog-filters]');
      const geometry = await toolbar.evaluate((el) => {
        const s = getComputedStyle(el);
        const rect = (selector: string) => { const r = el.querySelector(selector)!.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom, width: r.width, height: r.height }; };
        return { borders: [s.borderTopWidth, s.borderBottomWidth], shadow: s.boxShadow,
          search: rect('[data-catalog-search]'), scope: rect('[data-catalog-scope]'), dev: rect('[data-catalog-dev]'), count: rect('[role="status"]') };
      });
      expect(geometry.borders).toEqual(['0px', '0px']); expect(geometry.shadow).toBe('none');
      expect(geometry.search.height).toBeGreaterThanOrEqual(40);
      expect(geometry.scope.height).toBeGreaterThanOrEqual(40);
      expect(geometry.dev.height).toBeGreaterThanOrEqual(40);
      expect(Math.abs(geometry.scope.height - geometry.dev.height)).toBeLessThanOrEqual(1);
      if (width >= 1024) {
        expect(geometry.search.width).toBe(328); expect(geometry.scope.width).toBe(160); expect(geometry.dev.width).toBe(160);
        expect(Math.abs(geometry.search.top - geometry.scope.top)).toBeLessThanOrEqual(1);
        expect(Math.abs(geometry.scope.top - geometry.dev.top)).toBeLessThanOrEqual(1);
        expect(geometry.dev.left - geometry.scope.right).toBeCloseTo(12, 1);
        expect(geometry.count.left - geometry.dev.right).toBeCloseTo(12, 1);
      } else {
        expect(geometry.search.bottom).toBeLessThan(geometry.scope.top);
        expect(geometry.search.left).toBe(geometry.scope.left);
        if (geometry.dev.top < geometry.scope.bottom) {
          expect(geometry.dev.left - geometry.scope.right).toBeCloseTo(12, 1);
        } else {
          expect(geometry.scope.bottom).toBeLessThan(geometry.dev.top);
          expect(geometry.dev.left).toBe(geometry.search.left);
        }
        if (geometry.count.top < geometry.dev.bottom) {
          expect(geometry.count.left - geometry.dev.right).toBeCloseTo(12, 1);
        } else {
          expect(geometry.dev.bottom).toBeLessThan(geometry.count.top);
          expect(geometry.count.left).toBeCloseTo(geometry.search.left, 1);
        }
      }
      await captureSmokeEvidence(page, info, `${domain}-index-${width}.png`);
      if (width < 1024) {
        await page.getByRole('searchbox', { name: 'Search projects' }).fill('AI');
        await page.getByRole('combobox', { name: 'Scope', exact: true }).selectOption('design');
        await page.getByRole('combobox', { name: 'Development', exact: true }).selectOption('assisted');
        await noOverflow(page);
        await expect(page.getByRole('status')).toHaveText(`${await rows(page).filter({ visible: true }).count()} of ${projects.length} projects`);
        await expect(page.getByRole('status')).toBeInViewport();
        await captureSmokeEvidence(page, info, `${domain}-filtered-${width}.png`);
        await page.getByRole('searchbox', { name: 'Search projects' }).fill('');
        await page.getByRole('combobox', { name: 'Scope', exact: true }).selectOption('');
        await page.getByRole('combobox', { name: 'Development', exact: true }).selectOption('');
      }
      const selected = new Set([ordered[0].id, ordered[Math.floor(projects.length / 2)].id, ordered.at(-1)!.id, ...inspect]);
      for (const id of selected) {
        await row(page, id).evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
        await noOverflow(page);
        await captureSmokeEvidence(page, info, `${domain}-row-${width}-${id}.png`);
      }
    });
  }

  test(`${label} introduces no storage or unexpected external requests and preserves viewer/navigation isolation`, async ({ page }) => {
    await page.goto('./events/?q=PLL&kind=organizational&companies=apple');
    const nav = page.getByRole('navigation', { name: 'Primary' });
    const link = nav.getByRole('link', { name: label, exact: true });
    await expect(link).not.toHaveAttribute('data-filter-view-link');
    await expect(link).not.toHaveAttribute('data-filter-surface');
    const before = await page.evaluate(() => Object.entries(localStorage));
    const external: string[] = [];
    page.on('request', (request) => { if (new URL(request.url()).origin !== new URL(page.url()).origin) external.push(request.url()); });
    await link.click(); await expect(rows(page)).toHaveCount(projects.length);
    await page.getByRole('searchbox', { name: 'Search projects' }).fill('AI');
    await page.getByRole('combobox', { name: 'Scope', exact: true }).selectOption('design');
    await page.getByRole('combobox', { name: 'Development', exact: true }).selectOption('assisted');
    expect(new URL(page.url()).search).toBe('?q=AI&scope=design&dev=assisted');
    expect(await page.evaluate(() => Object.entries(localStorage))).toEqual(before);
    // The shared layout deliberately adds the Cloudflare Web Analytics beacon on
    // the production target, so its own requests are expected during a
    // navigation. Only those exact origins are tolerated; any other cross-origin
    // request still fails, and catalog filtering above must add none.
    const unexpectedExternalRequests = external.filter((url) => !isAnalyticsRequest(url));
    expect(
      unexpectedExternalRequests,
      `unexpected cross-origin requests: ${unexpectedExternalRequests.join(', ')}`,
    ).toEqual([]);
    for (const name of ['Timeline', 'Events']) {
      await nav.getByRole('link', { name, exact: true }).click();
      await expect(nav.locator('[aria-current="page"]')).toHaveText(name);
      expect(new URL(page.url()).search).toBe('');
      await expect(page.locator('[data-search]')).toHaveValue('');
      await page.goBack();
      await expect(rows(page)).toHaveCount(projects.length);
      expect(new URL(page.url()).search).toBe('?q=AI&scope=design&dev=assisted');
      await expect(page.getByRole('searchbox', { name: 'Search projects' })).toHaveValue('AI');
      await expect(page.getByRole('combobox', { name: 'Scope', exact: true })).toHaveValue('design');
      await expect(page.getByRole('combobox', { name: 'Development', exact: true })).toHaveValue('assisted');
    }
  });

  test(`${label} Scope and binary activity remain distinct in forced colors`, async ({ page }) => {
    await page.emulateMedia({ forcedColors: 'active' }); await open(page);
    await expectScopeLabels(page.locator(`.catalog-scope`), true);
    await expectActivityGeometry(rows(page), `.catalog-activity`, activity, true);
  });
}
