import assert from 'node:assert/strict';
import test from 'node:test';
import { readdir, readFile } from 'node:fs/promises';
import { readCatalogProjects } from '../../tools/lib/catalog-input.mjs';
import { readGoldenCompanyIds } from '../../tools/lib/golden-company-ids.mjs';
import { catalogDomains } from '../../src/lib/catalog-domains.ts';
import {
  companyCatalogLinks, maxRelationsPerProject, projectRelationViews, relationDisclaimer, relationKinds, validateCatalogRelations,
  type CatalogRelation, type RelationProject,
} from '../../src/lib/catalog-relations.ts';
import { analogSchema } from '../../src/lib/analog/schema.ts';
import { digitalSchema } from '../../src/lib/digital/schema.ts';
import { labSchema } from '../../src/lib/lab/schema.ts';

const schemas = { analog: analogSchema, digital: digitalSchema, lab: labSchema } as const;
const loaded = Object.fromEntries(await Promise.all(catalogDomains.map(async (domain) => [domain,
  await readCatalogProjects(new URL(`../../src/content/${domain}/`, import.meta.url))]))) as
  Record<typeof catalogDomains[number], { id: string; data: any; body: string }[]>;
const companyIds = new Set<string>(await readGoldenCompanyIds());
const base = loaded.lab.find((project) => project.id === 'libiio')!;
const withRelations = (relations: unknown) => ({ ...base.data, relations });
const valid: CatalogRelation = { company: 'analog-devices', kind: 'maintained-by', source: 'code' };

test('relations are optional, one-way and strictly shaped', () => {
  assert.ok(labSchema.parse(withRelations([valid])).relations);
  assert.equal(labSchema.parse({ ...base.data, relations: undefined }).relations, undefined);
  assert.deepEqual([...relationKinds], ['developed-by', 'maintained-by', 'organization-named-in-source']);
  assert.throws(() => labSchema.parse(withRelations([{ ...valid, kind: 'adopted-by' }])));
  assert.throws(() => labSchema.parse(withRelations([{ ...valid, event: 'analog-devices-2024-ai-assisted-ams-verification' }])), 'no Event links');
  assert.throws(() => labSchema.parse(withRelations([{ company: 'analog-devices', kind: 'maintained-by' }])));
  const many = Array.from({ length: maxRelationsPerProject + 1 }, (_, index) => ({ ...valid, company: `company-${index}` }));
  assert.throws(() => labSchema.parse(withRelations(many)));
});

test('a relation source must be one of the project sources', () => {
  assert.throws(() => labSchema.parse(withRelations([{ ...valid, source: 'no-such-source' }])), /Relation source must be one of the project sources/);
});

test('(company, kind) pairs are unique within a project', () => {
  assert.throws(() => labSchema.parse(withRelations([valid, valid])), /Duplicate relation company and kind/);
  assert.ok(labSchema.parse(withRelations([valid, { ...valid, kind: 'developed-by' }])));
});

test('relation companies must be canonical Golden Company IDs', () => {
  const project = { id: 'x', data: { relations: [{ ...valid, company: 'not-a-golden-company' }] } };
  assert.throws(() => validateCatalogRelations('lab', [project], companyIds), /unknown Golden Company ID not-a-golden-company/);
  assert.equal(validateCatalogRelations('lab', [{ id: 'x', data: { relations: [valid] } }], companyIds), 1);
});

test('every authored relation validates against its domain schema, sources and the Golden corpus', () => {
  let total = 0;
  for (const domain of catalogDomains) {
    for (const project of loaded[domain]) {
      const data = schemas[domain].parse(project.data);
      for (const relation of data.relations ?? []) {
        assert.ok(data.sources.some((source) => source.id === relation.source), `${domain}/${project.id}: ${relation.source}`);
        assert.ok(companyIds.has(relation.company), `${domain}/${project.id}: ${relation.company}`);
        total += 1;
      }
    }
    validateCatalogRelations(domain, loaded[domain], companyIds);
  }
  assert.ok(total >= 10, 'the pilot keeps a meaningful, source-grounded sample');
});

const catalogs = (): Record<typeof catalogDomains[number], RelationProject[]> => ({
  analog: [],
  digital: [
    { id: 'zeta', data: { name: 'Zeta', sources: [{ id: 'code', title: 'Zeta code' }], relations: [{ company: 'google', kind: 'organization-named-in-source', source: 'code' }] } },
    { id: 'alpha', data: { name: 'Alpha', sources: [{ id: 'code', title: 'Alpha code' }], relations: [{ company: 'google', kind: 'developed-by', source: 'code' }] } },
    { id: 'other', data: { name: 'Other', sources: [{ id: 'code', title: 'Other code' }], relations: [{ company: 'meta', kind: 'developed-by', source: 'code' }] } },
  ],
  lab: [
    { id: 'mid', data: { name: 'Mid', sources: [{ id: 'code', title: 'Mid code' }], relations: [{ company: 'google', kind: 'maintained-by', source: 'code' }] } },
  ],
});

test('Company links group by domain and sort by project name, never by count or activity', () => {
  const groups = companyCatalogLinks('google', catalogs());
  assert.deepEqual(groups.map((group) => group.domain), ['digital', 'lab']);
  assert.deepEqual(groups[0].items.map((item) => item.name), ['Alpha', 'Zeta']);
  const reversed = catalogs();
  reversed.digital.reverse();
  assert.deepEqual(companyCatalogLinks('google', reversed), groups);
  assert.deepEqual(companyCatalogLinks('nvidia', catalogs()), []);
});

test('project relation views are ordered by Company name then kind and tolerate absence', () => {
  const companies = [{ data: { id: 'google', name: 'Google' } }, { data: { id: 'amd', name: 'AMD' } }];
  const sources = [{ id: 'code', title: 'Canonical code' }];
  const views = projectRelationViews([
    { company: 'google', kind: 'maintained-by', source: 'code' },
    { company: 'amd', kind: 'developed-by', source: 'code' },
  ], companies, sources);
  assert.deepEqual(views.map((view) => view.companyName), ['AMD', 'Google']);
  assert.equal(views[0].sourceTitle, 'Canonical code');
  assert.deepEqual(projectRelationViews(undefined, companies, sources), []);
  assert.match(relationDisclaimer, /does not indicate company adoption, Event causation, or internal capability\.$/);
});

test('the Golden corpus records carry no catalog relations field', async () => {
  for (const segment of ['companies', 'events', 'people']) {
    const directory = new URL(`../../src/data/${segment}/`, import.meta.url);
    for (const file of (await readdir(directory)).filter((name) => name.endsWith('.json'))) {
      const text = await readFile(new URL(file, directory), 'utf8');
      assert.ok(!('relations' in JSON.parse(text)), `${segment}/${file}`);
    }
  }
});
