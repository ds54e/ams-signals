import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { readCatalogProjects } from '../../tools/lib/catalog-input.mjs';
import { catalogDomains } from '../../src/lib/catalog-domains.ts';
import { catalogSlug } from '../../src/lib/strict-catalog-contract.ts';
import { activityMonths } from '../../src/lib/catalog-activity-window.ts';
import * as analogCatalog from '../../src/lib/analog/catalog.ts';
import * as digitalCatalog from '../../src/lib/digital/catalog.ts';
import * as labCatalog from '../../src/lib/lab/catalog.ts';
import * as analogSchema from '../../src/lib/analog/schema.ts';
import * as digitalSchema from '../../src/lib/digital/schema.ts';
import * as labSchema from '../../src/lib/lab/schema.ts';

// One place for the invariants every catalog shares. Each assertion runs against Analog, Digital and Lab
// through the same code path, so a fourth domain or a changed rule cannot silently skip one catalog.
// Domain-specific curation (which projects exist, which stages they claim) stays in tests/<domain>/.

type Schema = {
  schema: { parse(input: unknown): any };
  activitySchema: { parse(input: unknown): any };
  validateCatalog(projects: readonly { id: string; data: unknown; body?: string }[]): void;
  validateActivity(projects: readonly { id: string; data: unknown }[], value: unknown): any;
};
const domains = {
  analog: { catalog: analogCatalog, contract: { ...analogSchema, schema: analogSchema.analogSchema } as Schema },
  digital: { catalog: digitalCatalog, contract: { ...digitalSchema, schema: digitalSchema.digitalSchema } as Schema },
  lab: { catalog: labCatalog, contract: { ...labSchema, schema: labSchema.labSchema } as Schema },
} as const;
type Domain = keyof typeof domains;

const text = (path: string) => readFile(new URL(`../../${path}`, import.meta.url), 'utf8');
const loaded = Object.fromEntries(await Promise.all(catalogDomains.map(async (domain) => [domain, {
  projects: await readCatalogProjects(new URL(`../../src/content/${domain}/`, import.meta.url)),
  activity: JSON.parse(await text(`src/data/${domain}-activity.json`)),
}]))) as Record<Domain, { projects: { id: string; data: any; body: string }[]; activity: any }>;

// Retired or placeholder vocabulary that must never reach authored public text.
const placeholder = /\b(?:TODO|TBD|FIXME|PLACEHOLDER|lorem ipsum)\b/iu;
const retiredLabels = /AI[- ]BUILT|AI Build\b|AI Development\b|AI Runtime\b|AI-powered|AI-enabled|Design Agent|Traditional|[●○◐]/u;
const cjk = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u;
const publicStrings = (data: any): string[] => [
  data.name, ...data.aliases ?? [], data.description, data.access, data.developmentEvidence?.summary,
  ...data.sources.map((source: { title: string }) => source.title),
].filter((value) => value !== undefined);

test('the catalog registry covers exactly the three independent domains with complete artifacts', async () => {
  assert.deepEqual([...catalogDomains], ['analog', 'digital', 'lab']);
  assert.deepEqual(Object.keys(domains), [...catalogDomains]);
  for (const domain of catalogDomains) {
    const { catalog } = domains[domain];
    assert.deepEqual(Object.keys(catalog.scopeStageLabels), [...catalog.scopeStageIds], `${domain}: labels cover every stage in order`);
    assert(catalog.scopeStageIds.length > 0, domain);
    for (const artifact of [`src/pages/${domain}/index.astro`, `src/pages/${domain}/[slug].astro`, `tests/${domain}/catalog.test.ts`, `tests/smoke/${domain}.spec.ts`]) {
      assert((await text(artifact)).length > 0, `${domain}: ${artifact}`);
    }
  }
});

for (const domain of catalogDomains) {
  const { catalog, contract } = domains[domain];
  const { projects, activity } = loaded[domain];

  test(`${domain}: every record satisfies the shared strict frontmatter, slug and source contract`, () => {
    assert(projects.length > 0, domain);
    contract.validateCatalog(projects);
    const ids = new Set<string>();
    for (const { id, data } of projects) {
      assert(catalogSlug.safeParse(id).success, `${domain}/${id}: slug`);
      assert(!ids.has(id), `${domain}/${id}: duplicate slug`);
      ids.add(id);
      const parsed = contract.schema.parse(data);
      // Scope is functional-only: the domain's stages plus the separate provenance key.
      const stages = Object.keys(parsed.scope).filter((key) => key !== 'aiDevelopment');
      assert(stages.length > 0, `${domain}/${id}: at least one functional stage`);
      for (const stage of stages) assert((catalog.scopeStageIds as readonly string[]).includes(stage), `${domain}/${id}: unknown stage ${stage}`);
      assert.equal(Boolean(parsed.scope.aiDevelopment), Boolean(parsed.developmentEvidence), `${domain}/${id}: provenance label and evidence are paired`);
      if (parsed.developmentEvidence) {
        const sourceIds = parsed.sources.map((source: { id: string }) => source.id);
        for (const source of parsed.developmentEvidence.sources) assert(sourceIds.includes(source), `${domain}/${id}: evidence source ${source}`);
      }
      assert(parsed.sources.length > 0, `${domain}/${id}: sources`);
      assert.equal(new Set(parsed.sources.map((source: { id: string }) => source.id)).size, parsed.sources.length, `${domain}/${id}: unique source ids`);
      const purposes = parsed.sources.flatMap((source: { purpose?: string }) => source.purpose ? [source.purpose] : []);
      assert.equal(new Set(purposes).size, purposes.length, `${domain}/${id}: unique source purposes`);
      assert(purposes.includes('code'), `${domain}/${id}: canonical Code source`);
      for (const { url } of parsed.sources) {
        const parsedUrl = new URL(url);
        assert(['http:', 'https:'].includes(parsedUrl.protocol) && !parsedUrl.username && !parsedUrl.password, `${domain}/${id}: public source ${url}`);
      }
      assert(parsed.addedAt <= parsed.reviewedAt, `${domain}/${id}: review follows addition`);
    }
  });

  test(`${domain}: public text and Markdown notes contain no placeholder, retired vocabulary, URLs or CJK text`, () => {
    for (const { id, data, body } of projects) {
      for (const value of publicStrings(data)) {
        assert.doesNotMatch(value, placeholder, `${domain}/${id}: placeholder in "${value}"`);
        assert.doesNotMatch(value, retiredLabels, `${domain}/${id}: retired vocabulary in "${value}"`);
        assert.doesNotMatch(value, cjk, `${domain}/${id}: non-English text in "${value}"`);
      }
      for (const value of [data.name, data.description]) assert.doesNotMatch(value, /[\r\n]/u, `${domain}/${id}: one paragraph`);
      assert(data.description.length <= 600, `${domain}/${id}: concise description`);
      assert.doesNotMatch(body, placeholder, `${domain}/${id}: placeholder note`);
      assert.doesNotMatch(body, /https?:\/\/|<\/?[a-z][\s\S]*?>/iu, `${domain}/${id}: URLs belong in sources`);
      const sourceIds = new Set(data.sources.map((source: { id: string }) => source.id));
      for (const [, reference] of body.matchAll(/\]\(#source-([^)]+)\)/g)) assert(sourceIds.has(reference), `${domain}/${id}: source reference ${reference}`);
    }
    for (const label of Object.values(catalog.scopeStageLabels) as string[]) {
      assert.doesNotMatch(label, /core|supporting|[●○◐]/iu, `${domain}: Scope label ${label}`);
    }
  });

  test(`${domain}: the activity snapshot covers exactly the catalog over the shared twelve-month window`, () => {
    const snapshot = contract.validateActivity(projects, activity);
    assert.deepEqual(Object.keys(snapshot.projects).sort(), projects.map(({ id }) => id).sort(), `${domain}: one record per project`);
    assert.equal(snapshot.months.length, 12);
    assert.deepEqual(snapshot.months, activityMonths(snapshot.reviewedAt), `${domain}: window ends in the review month`);
    assert.equal(snapshot.capturedAt.slice(0, 10), snapshot.reviewedAt, `${domain}: capture date matches review date`);
    assert.equal(snapshot.method, 'first-parent-committer-utc');
    for (const { id, data } of projects) {
      const record = snapshot.projects[id];
      assert(data.reviewedAt <= snapshot.reviewedAt, `${domain}/${id}: review is not after the snapshot`);
      if (record.kind === 'github' || record.kind === 'repository') {
        assert.equal(record.commits.length, 12, `${domain}/${id}: twelve commit buckets`);
        assert(record.lastMeaningfulCommitAt <= record.lastCommitAt, `${domain}/${id}: meaningful commit is not newer than the last commit`);
      } else if (record.kind === 'public-update') {
        assert(data.sources.some((source: { id: string }) => source.id === record.lastPublicUpdateSource), `${domain}/${id}: public update source`);
      }
    }
  });
}

test('the same stage id carries the same public label in every catalog that uses it', () => {
  const labels = new Map<string, string>();
  for (const domain of catalogDomains) {
    for (const [stage, label] of Object.entries(domains[domain].catalog.scopeStageLabels) as [string, string][]) {
      assert.equal(labels.get(stage) ?? label, label, `${domain}: ${stage}`);
      labels.set(stage, label);
    }
  }
});

test('every stage of every catalog resolves to a shared category token without hard-coded colors', async () => {
  const [foundation, catalog] = await Promise.all([text('src/styles/foundation.css'), text('src/styles/catalog.css')]);
  const tokens = new Set(['green', 'blue', 'gold', 'rust', 'purple']);
  for (const color of tokens) {
    assert.match(foundation, new RegExp(`--category-${color}:\\s*#[0-9a-f]{6};`, 'iu'), `${color} text token`);
    if (color !== 'purple') assert.match(foundation, new RegExp(`--category-${color}-soft:\\s*#[0-9a-f]{6};`, 'iu'), `${color} fill token`);
  }
  assert.match(foundation, /--category-purple-soft:\s*#f2ecf7;/iu, 'Lab Analysis fill token');
  const rules = [...catalog.matchAll(/^((?:\.scope-[a-z]+(?:,\s*)?)+)\s*\{([^}]*)\}/gmu)]
    .flatMap(([, selectors, body]) => selectors.split(',').map((selector) => [selector.trim().slice('.scope-'.length), body] as const));
  for (const [, body] of rules) {
    assert.doesNotMatch(body, /#[0-9a-f]{3,8}\b/iu, `Scope palette must use foundation tokens: ${body.trim()}`);
    for (const [, name] of body.matchAll(/var\(--category-([a-z-]+)\)/gu)) assert(tokens.has(name.replace(/-soft$/u, '')), name);
  }
  const styled = new Set(rules.map(([stage]) => stage));
  for (const domain of catalogDomains) {
    for (const stage of domains[domain].catalog.scopeStageIds) assert(styled.has(stage), `${domain}: .scope-${stage} palette rule`);
  }
});

test('Playwright catalog suites cover all three domains through one shared assertion path', async () => {
  const [index, presentation, palette, visual] = await Promise.all([
    text('tests/smoke/catalog-index.ts'), text('tests/smoke/catalog-presentation.ts'),
    text('tests/smoke/category-palette.spec.ts'), text('tests/smoke/visual-system.spec.ts'),
  ]);
  const stageLabels = new Set<string>();
  for (const domain of catalogDomains) {
    const { scopeStageIds, scopeStageLabels } = domains[domain].catalog;
    const spec = await text(`tests/smoke/${domain}.spec.ts`);
    assert.match(spec, new RegExp(`catalogFixture\\('${domain}'\\)`, 'u'), `${domain}: fixture`);
    const call = spec.match(/catalogIndexTests\(fixture,\s*\{([^}]*)\}/u);
    assert(call, `${domain}: calls the shared catalogIndexTests`);
    assert.deepEqual([...call[1].matchAll(/(\w+):\s*'([^']+)'/gu)].map(([, stage, label]) => [stage, label]),
      scopeStageIds.map((stage) => [stage, scopeStageLabels[stage as keyof typeof scopeStageLabels]]), `${domain}: Scope stages`);
    assert.match(index, new RegExp(`${domain}:\\s*\\{ label: '[A-Z][a-z]+', placeholder:`, 'u'), `${domain}: shared dictionary entry`);
    assert.match(palette, new RegExp(`'${domain}/'`, 'u'), `${domain}: palette route`);
    assert.match(visual, new RegExp(`'${domain}'`, 'u'), `${domain}: visual-system surface`);
    for (const stage of scopeStageIds) assert.match(palette, new RegExp(`\\b${stage}:\\s*'(?:green|blue|gold|rust|purple)'`, 'u'), `${domain}: ${stage} palette color`);
    for (const label of Object.values(scopeStageLabels) as string[]) stageLabels.add(label);
  }
  const accepted = presentation.match(/assert\.match\(item\.text, \/\^\(\?:([^)]*)\)\$\//u);
  assert(accepted, 'Scope label presentation check');
  assert.deepEqual(accepted[1].split('|').sort(), [...stageLabels].sort(), 'presentation accepts every catalog stage label and nothing else');
});
