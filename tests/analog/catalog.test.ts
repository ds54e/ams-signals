import { developmentEvidence, provenanceSchemaTests } from '../catalog-provenance.ts';
import { scopeItems } from '../../src/lib/catalog-scope.ts';
import { test } from 'node:test';
import { activityBand } from '../../src/lib/catalog-activity-band.ts';
import { formatDate } from '../../src/lib/date-format.ts';
import { formatWhen } from '../../src/lib/content.ts';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { parseFrontmatter } from 'astro/markdown';
import { scopeStageIds, scopeStageLabels, sortProjects } from '../../src/lib/analog/catalog.ts';
import { hasRepositoryHistory, activityMonths, countActivity, freshnessCutoff, type PublicActivity } from '../../src/lib/analog/activity.ts';
import { analogSchema, activitySchema, validateCatalog, validateActivity } from '../../src/lib/analog/schema.ts';
import { activitySchema as digitalActivitySchema } from '../../src/lib/digital/schema.ts';
import { activitySchema as labActivitySchema } from '../../src/lib/lab/schema.ts';
import { strictCatalogContract } from '../../src/lib/strict-catalog-contract.ts';


const stages = (scope: Record<string, unknown>) => Object.keys(scope).filter((stage) => stage !== 'aiDevelopment');

const valid = () => ({
  name: 'Sample', access: 'Requires Python.',
  description: 'Compares netlist connectivity and device ratios against reference circuits.',
  scope: { design: { ai: false } },
  addedAt: '2026-09-05', reviewedAt: '2026-09-05',
  sources: [
    { id: 'code', title: 'Official code', url: 'https://github.com/levantlabs/circuitrubric-bench', purpose: 'code' },
    { id: 'activity', title: 'Reviewed implementation commit', url: `https://github.com/levantlabs/circuitrubric-bench/commit/${'b'.repeat(40)}` },
  ],
});
const entry = () => ({ id: 'sample', data: valid(), body: '### Evaluation\n\nReviewed public material. [Source](#source-code)' });
const snapshot = () => ({
  reviewedAt: '2026-09-05', capturedAt: '2026-09-05T03:00:00Z', method: 'first-parent-committer-utc',
  months: ['2025-10', '2025-11', '2025-12', '2026-01', '2026-02', '2026-03', '2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09'],
  projects: { sample: {
    kind: 'github', repository: 'levantlabs/circuitrubric-bench', repositoryId: 1234, defaultBranch: 'main', headSha: 'a'.repeat(40),
    commits: [0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0], lastCommitAt: '2026-06-23', lastMeaningfulCommitAt: '2026-06-23', lastMeaningfulCommitSha: 'b'.repeat(40),
  } },
});

test('public activity sorts newest first, using paper dates and deterministic name/slug ties', () => {
  const input = [
    { id: 'old', data: { name: 'Aardvark', reviewedAt: '2026-09-05' } },
    { id: 'b', data: { name: 'Alpha', reviewedAt: '2026-09-01' } },
    { id: 'unknown', data: { name: 'First alphabetically' } },
    { id: 'paper', data: { name: 'Zeta' } },
    { id: 'a', data: { name: 'ＡＬＰＨＡ' } },
    { id: 'beta', data: { name: 'Beta' } },
    { id: 'newest', data: { name: 'Zebra' } },
  ];
  const activity: Record<string, PublicActivity> = {
    old: { kind: 'github', lastCommitAt: '2025-12-31' },
    a: { kind: 'github', lastCommitAt: '2026-08-20' },
    b: { kind: 'public-update', lastPublicUpdateAt: '2026-08-20' },
    beta: { kind: 'github', lastCommitAt: '2026-08-20' },
    paper: { kind: 'public-update', lastPublicUpdateAt: '2026-09-01' },
    unknown: { kind: 'public-update', lastPublicUpdateAt: '2000-01-01' },
    newest: { kind: 'repository', lastCommitAt: '2026-09-04' },
  };
  const before = structuredClone(input);
  const expected = ['newest', 'paper', 'a', 'b', 'beta', 'old', 'unknown'];
  assert.deepEqual(sortProjects(input, activity).map((p) => p.id), expected);
  assert.deepEqual(input, before);
  assert.deepEqual(sortProjects([...input].reverse(), activity).map((p) => p.id), expected);
  input[0].data.reviewedAt = '2026-10-01';
  assert.deepEqual(sortProjects(input, activity).map((p) => p.id), expected);
  activity.old = { kind: 'github', lastCommitAt: '2026-09-05' };
  assert.equal(sortProjects(input, activity)[0].id, 'old');
});

test('dashboard descriptions are required, concise, and free of placeholders', () => {
  for (const description of [undefined, '', ' ', 'TODO', 'x'.repeat(601)]) {
    assert.equal(analogSchema.safeParse({ ...valid(), description }).success, false);
  }
});

test('catalog schema preserves calendar dates, source protocols and source identities', () => {
  assert.ok(analogSchema.safeParse(valid()).success);
  for (const data of [
    { ...valid(), addedAt: '2026-02-30' }, { ...valid(), reviewedAt: '2025-02-29' },
    { ...valid(), sources: [] },
    ...['not a URL', 'javascript:alert(1)', 'ftp://github.com/a'].map((url) => ({ ...valid(), sources: [{ ...valid().sources[0], url }] })),
    { ...valid(), sources: [...valid().sources, { ...valid().sources[0], purpose: 'paper' }] },
    { ...valid(), sources: [...valid().sources, { ...valid().sources[0], id: 'second' }] },
  ]) assert.equal(analogSchema.safeParse(data).success, false, JSON.stringify(data));
  assert.ok(analogSchema.safeParse({ ...valid(), addedAt: '2024-02-29' }).success);
  assert.ok(analogSchema.safeParse({ ...valid(), addedAt: '2026-09-04', reviewedAt: '2026-09-04' }).success);
  assert.equal(analogSchema.safeParse({ ...valid(), reviewedAt: '2026-09-04' }).success, false, 'review cannot precede addition');
});

test('Analog requires a public Code link independently of papers, websites and results', () => {
  for (const purpose of ['paper', 'official', 'results', undefined]) {
    const project = { ...valid(), sources: [{ ...valid().sources[0], purpose }] };
    assert.equal(analogSchema.safeParse(project).success, false, String(purpose));
  }
  for (const url of ['https://codeberg.org/arpadbuermen/VACASK', 'https://www.accellera.org/images/downloads/standards/uvm/1800.2-2020.3.2%20Release.gz']) {
    assert.ok(analogSchema.safeParse({ ...valid(), sources: [{ ...valid().sources[0], url }] }).success);
  }
});

test('removed classification metadata is rejected instead of kept as hidden state', () => {
  for (const fields of [{ roles: ['benchmark'] }, { aiBuilt: true }, { ai: 'ai-enabled' }, { summary: 'Short summary.' }, { targets: 'Op-amps' }, { notice: 'Author-reported.' }]) {
    assert.equal(analogSchema.safeParse({ ...valid(), ...fields }).success, false);
  }
});

test('Analog domain membership, baseline scopes and moved provenance validate as one reviewed population', async () => {
  const directory = new URL('../../src/content/analog/', import.meta.url);
  const projects = await Promise.all((await readdir(directory)).filter((file) => file.endsWith('.md')).map(async (file) => {
    const { frontmatter, content } = parseFrontmatter(await readFile(new URL(file, directory), 'utf8'));
    return { id: file.slice(0, -3), data: analogSchema.parse(frontmatter), body: content };
  }));
  const activity = JSON.parse(await readFile(new URL('../../src/data/analog-activity.json', import.meta.url), 'utf8'));
  validateCatalog(projects); validateActivity(projects, activity);
  assert.ok(projects.length > 0);
  // Retired editorial fields leave no hidden state: the strict schema rejects them, and the unused update list is gone.
  assert.ok(!(await readdir(new URL('../../src/data/', import.meta.url))).includes('analog-updates.json'));
  assert.ok(Object.values(activity.projects).every((record: any) => !('notes' in record)));
  assert.equal(new Set(projects.map((project) => project.id)).size, projects.length);
  assert.deepEqual(Object.keys(activity.projects).sort(), projects.map((project) => project.id).sort());
  const baselines = {
    ngspice: ['simulation'], xyce: ['simulation'],
    xschem: ['design', 'simulation'],
    'openvaf-reloaded': ['simulation'],
    klayout: ['layout'], magic: ['layout'],
    align: ['layout'],
  };
  for (const [id, expectedStages] of Object.entries(baselines)) {
    const project = projects.find((p) => p.id === id)!;
    assert.ok(project, id); assert.deepEqual(stages(project.data.scope), expectedStages);
    if (id !== 'ngspice') {
      assert.equal(typeof activity.projects[id].repositoryId, 'number');
      assert.match(activity.projects[id].lastMeaningfulCommitSha, /^[a-f0-9]{40}$/);
    }
  }
  const moved = 'ngspice-openvaf-enhancements';
  assert.deepEqual(stages(projects.find((p) => p.id === moved)!.data.scope), ['design', 'simulation']);
  assert.equal(activity.projects[moved].repository, 'javaNoviceProgrammer/Ngspice_OpenVAF_Enhancements');
  assert.equal(typeof activity.projects[moved].repositoryId, 'number');
  assert.match(activity.projects[moved].lastMeaningfulCommitSha, /^[a-f0-9]{40}$/);
  const digital = await readdir(new URL('../../src/content/digital/', import.meta.url));
  assert.ok(!digital.includes(`${moved}.md`));
  const digitalActivity = JSON.parse(await readFile(new URL('../../src/data/digital-activity.json', import.meta.url), 'utf8'));
  assert.ok(!(moved in digitalActivity.projects));
  assert.equal(activity.projects.ngspice.kind, 'public-update');
  assert.match(activity.projects.ngspice.lastPublicUpdateAt, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(!('commits' in activity.projects.ngspice));
  const code = projects.find((p) => p.id === 'ngspice')!.data.sources.find((s) => s.purpose === 'code')!;
  assert.equal(new URL(code.url).hostname, 'sourceforge.net');
});

test('Analog accepts Lcapy’s verified legacy GitHub owner and still requires matching evidence', () => {
  const state = snapshot();
  const repository = 'mph-/lcapy';
  const lastMeaningfulCommitSha = 'b'.repeat(40);
  const activity = { ...state.projects.sample, repository, repositoryId: 19219468, lastMeaningfulCommitSha };
  const value = { ...state, projects: { sample: activity } };
  const item = entry();
  const project = { ...item, data: { ...item.data, sources: [
    { ...item.data.sources[0], url: `https://github.com/${repository}` },
    { id: 'activity', title: 'Reviewed implementation', url: `https://github.com/${repository}/commit/${lastMeaningfulCommitSha}` },
  ] } };
  const reviewed = validateActivity([project], value).projects.sample;
  assert.equal(reviewed.kind, 'github');
  assert.equal(reviewed.repository, repository);
  assert.throws(() => validateActivity([item], value), /primary repository must match/);
  for (const invalid of ['owner-/lcapy', 'mph-/different', 'mph-/..', '-mph/lcapy']) {
    assert.equal(activitySchema.safeParse({ ...state, projects: { sample: { ...activity, repository: invalid } } }).success, false);
  }
  // The allowance is an exact Analog-only repository, not a relaxed owner rule.
  const accepts = (schema: typeof activitySchema, repository: string) =>
    schema.safeParse({ ...state, projects: { sample: { ...activity, repository } } }).success;
  assert.ok(accepts(activitySchema, repository));
  for (const other of [digitalActivitySchema, labActivitySchema, strictCatalogContract('Other', ['design']).activitySchema]) {
    assert.equal(accepts(other as typeof activitySchema, repository), false);
  }
  const custom = strictCatalogContract('Custom', ['design'], { allowedRepositories: ['legacy-/tool'] });
  assert.ok(accepts(custom.activitySchema as typeof activitySchema, 'legacy-/tool'));
  assert.equal(accepts(custom.activitySchema as typeof activitySchema, 'legacy-/other'), false);
  assert.equal(accepts(custom.activitySchema as typeof activitySchema, repository), false);
});

test('pinned activity identity and meaningful-commit evidence are required and tied to a source', () => {
  const value = snapshot();
  const record = value.projects.sample;
  assert.ok(validateActivity([entry()], value));
  const uncited = { ...entry(), data: { ...valid(), sources: [valid().sources[0]] } };
  assert.throws(() => validateActivity([uncited], value), /meaningful commit requires/);
  for (const change of [
    { repositoryId: undefined }, { lastMeaningfulCommitSha: undefined }, { repositoryId: -1 }, { repositoryId: 0.5 },
    { lastMeaningfulCommitSha: 'branch' }, { lastMeaningfulCommitAt: '2026-05-01' }, { notes: 'Editorial explanation belongs in the project article.' },
  ]) {
    assert.equal(activitySchema.safeParse({ ...value, projects: { sample: { ...record, ...change } } }).success, false, JSON.stringify(change));
  }
  // Other capture kinds reject notes as well.
  const point = { kind: 'public-update', lastPublicUpdateType: 'paper', lastPublicUpdateAt: '2026-07-15', lastPublicUpdateSource: 'paper' };
  assert.ok(activitySchema.safeParse({ ...value, projects: { sample: point } }).success);
  assert.equal(activitySchema.safeParse({ ...value, projects: { sample: { ...point, notes: 'x' } } }).success, false);
});

test('Analog Scope reflects reviewed design, evaluation and layout operations', async () => {
  const scopes = {
    'g-diffps': ['design', 'simulation'],
    emerge: ['simulation'], lctime: ['simulation'], cobra: ['design', 'simulation'], pybert: ['design', 'simulation'],
    'klayout-tools': ['design', 'simulation', 'layout'],
    'verilog-a-sim': ['simulation'], 'rnl': ['design'],
    'razavi-bench': ['design', 'simulation'],
    'virtuoso-agent': ['design', 'simulation'],
    'virtuoso-bridge-lite': ['design', 'simulation', 'layout'],
    vcli: ['design', 'simulation', 'layout'],
    'openpcells': ['layout'], evas: ['simulation'],
  };
  for (const [id, expectedStages] of Object.entries(scopes)) {
    const { frontmatter } = parseFrontmatter(await readFile(new URL(`../../src/content/analog/${id}.md`, import.meta.url), 'utf8'));
    assert.deepEqual(stages(analogSchema.parse(frontmatter).scope), expectedStages, id);
  }
});

test('catalog rejects placeholders and coupling to factual or editorial records', () => {
  for (const data of [
    { ...valid(), description: 'TODO: add description' }, { ...valid(), relatedEvents: ['event-a'] },
    { ...valid(), companies: ['company-a'] }, { ...valid(), people: ['person-a'] }, { ...valid(), confidence: 0.9 },
    ...['https://example.com/paper', 'https://demo.invalid/', 'https://github.com/TODO/project'].map((url) => ({ ...valid(), sources: [{ ...valid().sources[0], url }] })),
  ]) assert.equal(analogSchema.safeParse(data).success, false);
  for (const body of ['TODO', '<script>bad</script>', 'https://example.com']) assert.throws(() => validateCatalog([{ ...entry(), body }], []));
  assert.throws(() => validateCatalog([{ ...entry(), body: '[Source](#source-missing)' }], []), /unknown source reference/);
});

test('stable slugs validate independently of re-review and the catalog must not be empty', () => {
  assert.doesNotThrow(() => validateCatalog([entry()]));
  assert.throws(() => validateCatalog([entry(), entry()]), /Duplicate catalog slug/);
  assert.throws(() => validateCatalog([{ ...entry(), id: 'Sample_Name' }]));
  assert.throws(() => validateCatalog([]), /must not be empty/);
});

test('Analog Scope requires stage presence and explicit AI booleans, with no strength model', () => {
  assert.deepEqual(scopeStageIds, ['design', 'simulation', 'layout']);
  assert.deepEqual(scopeStageIds.map((id) => scopeStageLabels[id]), ['Design', 'Simulation', 'Layout']);
  const stage = { ai: false };
  for (const scope of [undefined, {}, { design: undefined }, { aiBuilt: true },
    { design: 'core' }, { design: null }, { design: {} },
    ...['core', 'supporting', 'planned'].map((level) => ({ design: { ...stage, level } })),
    ...['true', 'false', 1, null].map((ai) => ({ design: { ai } })),
    { design: { ...stage, score: 1 } }, { 'verification': stage }, { 'ai-design': stage },
    ...[false, 'core', 'supporting', 'ai-built', 'traditional', null].map((aiBuilt) => ({ design: stage, aiBuilt })),
  ]) assert.equal(analogSchema.safeParse({ ...valid(), scope }).success, false, JSON.stringify(scope));
  for (const removed of ['keywords', 'workflow', 'areas', 'primary', 'flow', 'roles', 'ai', 'aiBuilt']) {
    assert.equal(analogSchema.safeParse({ ...valid(), [removed]: {} }).success, false);
  }
});

provenanceSchemaTests('Analog', analogSchema, valid, scopeStageIds);

test('Analog provenance re-review does not advance the activity snapshot', () => {
  const project = { ...entry(), data: { ...valid(), scope: { design: { ai: false }, aiDevelopment: 'assisted' }, developmentEvidence: developmentEvidence() } };
  assert.deepEqual(validateActivity([project], snapshot()), snapshot());
});

test('activity uses exactly twelve consecutive calendar months ending at the snapshot month', () => {
  assert.deepEqual(activityMonths('2026-09-05'), snapshot().months);
  assert.deepEqual(activityMonths('2024-02-29').slice(-3), ['2023-12', '2024-01', '2024-02']);
  assert.ok(activitySchema.safeParse(snapshot()).success);
  for (const months of [snapshot().months.slice(1), [...snapshot().months].reverse(), Array(12).fill('2026-09'), [...snapshot().months.slice(0, 11), '2026-13']]) {
    assert.equal(activitySchema.safeParse({ ...snapshot(), months }).success, false);
  }
});

test('activity counting uses UTC committer dates and retains an old latest date', () => {
  const result = countActivity(['2025-09-30T23:30:00-02:00', '2026-08-31T23:45:00-01:00', '2026-09-04T12:00:00Z'], '2026-09-05T03:00:00Z');
  assert.deepEqual(result.commits, [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2]);
  assert.equal(result.lastCommitAt, '2026-09-04');
  assert.deepEqual(countActivity(['2024-02-29T01:00:00Z'], '2026-09-05T03:00:00Z'), { commits: Array(12).fill(0), lastCommitAt: '2024-02-29' });
  for (const dates of [[], ['invalid'], ['2026-09-05T04:00:00Z']]) assert.throws(() => countActivity(dates, '2026-09-05T03:00:00Z'));
  assert.match(formatDate('2025-06-18'), /2025/);
});

test('activity validates identities, refs, timestamps, nonnegative integer counts, and last-date consistency', () => {
  const good = snapshot().projects.sample;
  for (const record of [
    { ...good, commits: [] }, ...[-1, 1.5, NaN, Infinity].map((count) => ({ ...good, commits: [count, ...good.commits.slice(1)] })),
    { ...good, repositoryId: undefined }, { ...good, lastMeaningfulCommitSha: undefined }, { ...good, notes: 'Editorial note.' },
    { ...good, repository: 'missing-owner' }, { ...good, repository: 'owner/..' }, { ...good, headSha: 'branch-name' },
    ...['', '-main', 'foo..bar', 'foo/bar.lock', 'a b', 'main@{1}'].map((defaultBranch) => ({ ...good, defaultBranch })),
    { ...good, lastCommitAt: '2026-02-30' }, { ...good, lastCommitAt: '2026-09-06' },
    { ...good, lastMeaningfulCommitAt: undefined }, { ...good, lastMeaningfulCommitAt: '2026-02-30' },
    { ...good, lastMeaningfulCommitAt: '2026-06-24' },
    { ...good, lastCommitAt: '2026-05-01' }, { ...good, lastCommitAt: '2026-08-01' }, { ...good, score: 99 },
  ]) assert.equal(activitySchema.safeParse({ ...snapshot(), projects: { sample: record } }).success, false, JSON.stringify(record));
  for (const override of [{ reviewedAt: '2026-02-30' }, { capturedAt: 'invalid' }, { capturedAt: '2026-09-06T00:00:00Z' }, { method: 'all-refs' }]) {
    assert.equal(activitySchema.safeParse({ ...snapshot(), ...override }).success, false);
  }
});

test('each activity record belongs to one authored project and its verified Code repository', () => {
  assert.deepEqual(validateActivity([entry()], snapshot()), snapshot());
  assert.throws(() => validateActivity([entry()], { ...snapshot(), projects: {} }), /Missing activity project/);
  assert.throws(() => validateActivity([], snapshot()), /Unknown activity project/);
  const unrelated = { ...snapshot(), projects: { sample: { ...snapshot().projects.sample, repository: 'other/repo' } } };
  assert.throws(() => validateActivity([entry()], unrelated), /verified Code source/);
});

test('point records require reviewed provenance and never store fabricated repository counts', () => {
  const projects = [{ ...entry(), data: { ...valid(), sources: [
    { id: 'code', title: 'Public source implementation', url: 'https://codeberg.org/arpadbuermen/VACASK', purpose: 'code' },
    { id: 'paper', title: 'Paper', url: 'https://arxiv.org/abs/2607.14165v1', purpose: 'paper' },
  ] } }];
  const record = { kind: 'public-update', lastPublicUpdateType: 'paper', lastPublicUpdateAt: '2026-07-15', lastPublicUpdateSource: 'paper' };
  assert.equal(hasRepositoryHistory(record), false);
  assert.throws(() => validateActivity([entry()], { ...snapshot(), projects: { sample: record } }), /GitHub Code requires repository activity/);
  assert.ok(validateActivity(projects, { ...snapshot(), projects: { sample: record } }));
  // All three reviewed public-signal types remain accepted.
  for (const type of ['paper', 'release', 'public-update']) {
    assert.ok(activitySchema.safeParse({ ...snapshot(), projects: { sample: { ...record, lastPublicUpdateType: type } } }).success, type);
  }
  for (const bad of [
    { ...record, lastPublicUpdateType: undefined }, { ...record, lastPublicUpdateType: 'commits' },
    { ...record, lastPublicUpdateAt: undefined }, { ...record, lastPublicUpdateSource: undefined },
    { ...record, lastPublicUpdateSource: 'Not_A_Valid_Slug' }, { ...record, kind: 'no-public-repo' },
    { ...record, commits: Array(12).fill(0) }, { ...record, repository: 'owner/repo' },
  ]) {
    assert.equal(activitySchema.safeParse({ ...snapshot(), projects: { sample: bad } }).success, false, JSON.stringify(bad));
  }
  assert.throws(() => validateActivity(projects, { ...snapshot(), projects: { sample: { ...record, lastPublicUpdateSource: 'missing' } } }), /unknown public update source/);
});

test('no-public-repo is no longer a valid activity kind in the schema or the checked-in Analog snapshot', async () => {
  const base = { lastPublicUpdateType: 'paper', lastPublicUpdateAt: '2026-07-15', lastPublicUpdateSource: 'paper' };
  assert.equal(activitySchema.safeParse({ ...snapshot(), projects: { sample: { kind: 'no-public-repo', ...base } } }).success, false);
  assert.ok(activitySchema.safeParse({ ...snapshot(), projects: { sample: { kind: 'public-update', ...base } } }).success);
  const activity = JSON.parse(await readFile(new URL('../../src/data/analog-activity.json', import.meta.url), 'utf8'));
  const kinds = new Set(Object.values(activity.projects).map((project: any) => project.kind));
  assert.ok(!kinds.has('no-public-repo'));
  assert.ok(kinds.has('public-update'));
});

test('reviewed monthly repository records work across hosts and retain strict identity and freshness checks', () => {
  // Synthetic fixtures exercise the same contract for different hosting platforms.
  for (const repository of ['https://gitlab.com/group/subgroup/tool', 'https://codeberg.org/group/tool']) {
    const record = { ...snapshot().projects.sample, kind: 'repository', repository, repositoryId: '123',
      capturedAt: '2026-09-05T04:00:00Z', lastMeaningfulCommitSha: 'b'.repeat(40), lastMeaningfulCommitSource: 'activity',
    };
    const sample = { ...entry(), data: { ...valid(), sources: [
      { id: 'code', title: 'Canonical repository', url: repository, purpose: 'code' },
      { id: 'activity', title: 'Reviewed implementation commit', url: `${repository}/commit/${record.lastMeaningfulCommitSha}` },
    ] } };
    const value = { ...snapshot(), projects: { sample: record } };
    assert.ok(validateActivity([sample], value));
    assert.equal(hasRepositoryHistory(record), true);
    for (const change of [
      { repositoryId: undefined }, { repository: 'https://github.com/mirror/tool' }, { capturedAt: undefined },
      { capturedAt: '2026-08-31T00:00:00Z' }, { lastMeaningfulCommitAt: '2025-09-04' },
      { commits: [] }, { commits: Array(12).fill(0) }, { lastMeaningfulCommitSha: undefined },
      { lastMeaningfulCommitSource: 'missing' }, { lastMeaningfulCommitSha: 'c'.repeat(40) },
    ]) assert.throws(() => validateActivity([sample], { ...value, projects: { sample: { ...record, ...change } } }));
    const wrongSource = { ...sample, data: { ...sample.data, sources: sample.data.sources.map((s) => s.purpose === 'code' ? { ...s, url: 'https://gitlab.com/unrelated/tool' } : s) } };
    assert.throws(() => validateActivity([wrongSource], value), /verified Code source/);
  }
});

test('rolling meaningful freshness remains inclusive independently of the displayed-window requirement', () => {
  assert.equal(freshnessCutoff('2026-09-05'), '2025-09-05');
  assert.equal(freshnessCutoff('2024-02-29'), '2023-02-28');
  assert.equal(freshnessCutoff('2025-03-01'), '2024-03-01');
  // A later ordinary commit supplies a visible signal; meaningful freshness is
  // still governed by the reviewed substantive date, inclusively.
  const record = { ...snapshot().projects.sample, lastMeaningfulCommitAt: '2025-09-05' };
  assert.ok(validateActivity([entry()], { ...snapshot(), projects: { sample: record } }));
  assert.throws(() => validateActivity([entry()], { ...snapshot(), projects: { sample: { ...record, lastMeaningfulCommitAt: '2025-09-04' } } }), /Stale meaningful activity/);
  // A recent cosmetic/bot commit may affect ordering, but cannot rescue a stale project.
  assert.throws(() => validateActivity([entry()], { ...snapshot(), projects: { sample: { ...snapshot().projects.sample, lastMeaningfulCommitAt: '2025-09-04' } } }), /Stale meaningful activity/);
  const paper = { ...entry(), data: { ...valid(), sources: [
    { id: 'code', title: 'Public source implementation', url: 'https://codeberg.org/arpadbuermen/VACASK', purpose: 'code' },
    { id: 'paper', title: 'Paper', url: 'https://arxiv.org/abs/2607.14165v1', purpose: 'paper' },
  ] } };
  const publicUpdate = { kind: 'public-update', lastPublicUpdateType: 'paper', lastPublicUpdateAt: '2025-09-05', lastPublicUpdateSource: 'paper' };
  assert.throws(() => validateActivity([paper], { ...snapshot(), projects: { sample: publicUpdate } }), /reviewed signal in the twelve displayed months/);
  assert.throws(() => validateActivity([paper], { ...snapshot(), projects: { sample: { ...publicUpdate, lastPublicUpdateAt: '2025-09-04' } } }), /Stale meaningful activity/);
  // Advancing the snapshot requires curation even if no source files changed.
  assert.throws(() => validateActivity([paper], { ...snapshot(), reviewedAt: '2026-09-06', capturedAt: '2026-09-06T03:00:00Z', projects: { sample: publicUpdate } }), /Stale meaningful activity/);
});

test('Analog removes confirmed all-zero bands while missing or malformed captures stay errors', () => {
  const outside = { ...snapshot().projects.sample, commits: Array(12).fill(0),
    lastCommitAt: '2025-09-30', lastMeaningfulCommitAt: '2025-09-30' };
  assert.ok(activitySchema.safeParse({ ...snapshot(), projects: { sample: outside } }).success);
  assert.throws(() => validateActivity([entry()], { ...snapshot(), projects: { sample: outside } }), /explicitly curate confirmed zero-activity entries/);
  assert.throws(() => validateActivity([entry()], { ...snapshot(), projects: {} }), /Missing activity project/);
  assert.throws(() => validateActivity([entry()], { ...snapshot(), projects: { sample: { ...outside, commits: [] } } }));
  // A quiet current month is not an all-zero window and must stay eligible.
  assert.equal(snapshot().projects.sample.commits.at(-1), 0);
  assert.ok(validateActivity([entry()], snapshot()));
});

test('shared calendar labels retain years, unpadded days and Event precision/ranges', () => {
  assert.equal(formatDate('2026-09-05'), 'Sep 5, 2026');
  assert.equal(formatDate('2026-08-04'), 'Aug 4, 2026');
  assert.equal(formatDate('2025-12-31'), 'Dec 31, 2025');
  assert.equal(formatDate('2024-02-29'), 'Feb 29, 2024');
  for (const [when, expected] of [
    [{ start: '2026-09-05', precision: 'day' }, 'Sep 5, 2026'],
    [{ start: '2026-08', end: '2026-09', precision: 'month' }, 'Aug 2026 – Sep 2026'],
    [{ start: '2025', precision: 'year' }, '2025'],
    [{ start: '2025-12-31', end: '2026-01-02', precision: 'day' }, 'Dec 31, 2025 – Jan 2, 2026'],
  ]) assert.equal(formatWhen({ data: { when } } as any), expected);
});

test('repository bands keep months and counts paired oldest-first without mutating snapshot data', () => {
  const months = Object.freeze(snapshot().months);
  const commits = Object.freeze([0, 1, 0, 2, 0, 3, 0, 4, 0, 5, 0, 6]);
  const record = Object.freeze({ kind: 'github' as const, repository: 'example/project', defaultBranch: 'main',
    lastCommitAt: '2026-09-05', commits });
  const band = activityBand(record, months, []);
  assert.deepEqual(band.cells.map((cell) => cell.month), [
    '2025-10', '2025-11', '2025-12', '2026-01', '2026-02', '2026-03',
    '2026-04', '2026-05', '2026-06', '2026-07', '2026-08', '2026-09',
  ]);
  assert.deepEqual(band.cells.map((cell) => cell.commits), [0, 1, 0, 2, 0, 3, 0, 4, 0, 5, 0, 6]);
  assert.equal(band.cells[0].detail, 'October 2025 · 0 default-branch commits');
  assert.equal(band.cells[11].detail, 'September 2026 · 6 default-branch commits');
  assert.equal(band.activeMonths, 6);
  assert.deepEqual(activityBand(record, months, []), band);
  assert.deepEqual(months, snapshot().months);
  assert.deepEqual(commits, [0, 1, 0, 2, 0, 3, 0, 4, 0, 5, 0, 6]);
});

test('ngspice release occupies its reviewed month without invented commit data', async () => {
  const snapshot = activitySchema.parse(JSON.parse(await readFile(new URL('../../src/data/analog-activity.json', import.meta.url), 'utf8')));
  const labels: Record<string, string> = { paper: 'paper publication', release: 'release', 'public-update': 'public update' };
  // Which project carries which reviewed point-signal type is durable identity. The date, month,
  // window index and active count are read from the current snapshot, so a routine activity
  // refresh does not require editing this test.
  const reviewedTypes: Record<string, string> = { ngspice: 'release' };
  // The record's date determines its cell; Analog's active-list validator also
  // requires the reviewed point signal to lie inside this displayed window.
  for (const [id, type] of Object.entries(reviewedTypes)) {
    const { frontmatter } = parseFrontmatter(await readFile(new URL(`../../src/content/analog/${id}.md`, import.meta.url), 'utf8'));
    const data = analogSchema.parse(frontmatter);
    const record = snapshot.projects[id], before = structuredClone(record);
    const band = activityBand(record, snapshot.months, data.sources);
    assert.equal(record.kind, 'public-update');
    assert.equal((record as any).lastPublicUpdateType, type);
    assert.match((record as any).lastPublicUpdateAt, /^\d{4}-\d{2}-\d{2}$/);
    const date: string = (record as any).lastPublicUpdateAt;
    const month = date.slice(0, 7);
    const label = labels[type];
    const monthIndex = snapshot.months.indexOf(month);
    assert.equal(band.date, date);
    assert.equal(band.cells.length, snapshot.months.length);
    assert.deepEqual(band.cells.map((cell) => cell.month), snapshot.months);
    assert.equal(band.cells.at(-1)!.month, snapshot.reviewedAt.slice(0, 7));
    assert.equal(band.cells.findIndex((cell) => cell.active), monthIndex);
    assert.equal(band.activeMonths, monthIndex >= 0 ? 1 : 0);
    assert.deepEqual(band.cells.filter((cell) => cell.active).map((cell) => cell.month), monthIndex >= 0 ? [month] : []);
    for (const cell of band.cells) {
      assert.equal(cell.signal, type);
      assert.ok(!('commits' in cell));
      assert.ok(!cell.detail.includes('commits'));
      assert.ok(cell.detail.endsWith(cell.active ? label : 'no reviewed public activity signal'));
      assert.equal(cell.source, cell.active ? (record as any).lastPublicUpdateSource : undefined);
    }
    assert.ok(band.provenance.startsWith(label + ':'));
    assert.deepEqual(record, before);
    assert.ok(!('commits' in record));
  }
});

test('generic point-signal rendering retains out-of-window evidence without clamping', () => {
  const months = Object.freeze(snapshot().months);
  const sources = [{ id: 'update', title: 'Reviewed public update' }];
  for (const lastPublicUpdateAt of ['2025-09-05', '2025-10-01', '2026-09-05']) {
    const record = { kind: 'public-update' as const, lastPublicUpdateType: 'public-update' as const,
      lastPublicUpdateAt, lastPublicUpdateSource: 'update' };
    const band = activityBand(record, months, sources);
    const expected = months.includes(lastPublicUpdateAt.slice(0, 7)) ? [lastPublicUpdateAt.slice(0, 7)] : [];
    assert.equal(band.cells.length, 12);
    assert.equal(band.cells[0].month, '2025-10');
    assert.equal(band.cells[11].month, '2026-09');
    assert.deepEqual(band.cells.filter((cell) => cell.active).map((cell) => cell.month), expected);
    assert.equal(band.activeMonths, expected.length);
    assert.ok(band.cells.every((cell) => !('commits' in cell)));
    assert.equal(band.date, lastPublicUpdateAt);
  }
});

test('Scope rendering keeps functional labels plain and development provenance distinct', () => {
  const scope = analogSchema.parse({ ...valid(), developmentEvidence: developmentEvidence(), scope: {
    aiDevelopment: 'assisted', layout: { ai: false },
    simulation: { ai: true }, design: { ai: true },
  } }).scope;
  const before = structuredClone(scope);
  assert.deepEqual(scopeItems(scope, scopeStageLabels), [
    { id: 'design', label: 'Design', ai: true },
    { id: 'simulation', label: 'Simulation', ai: true },
    { id: 'layout', label: 'Layout', ai: false },
    { id: 'aiDevelopment', label: 'AI-ASSISTED', aiDevelopment: 'assisted' },
  ]);
  assert.deepEqual(scope, before);
  const conventional = analogSchema.parse({ ...valid(), developmentEvidence: developmentEvidence(), scope: { simulation: { ai: false }, aiDevelopment: 'assisted' } }).scope;
  assert.deepEqual(scopeItems(conventional, scopeStageLabels).map((x) => x.label), ['Simulation', 'AI-ASSISTED']);
});

test('Analog AI stages distinguish runtime decisions, explicit benchmark tasks, generic tools and provenance', async () => {
  const expected = {
    openpcells: [['layout', false]], ngspice: [['simulation', false]], klayout: [['layout', false]],
    'g-diffps': [['design', true], ['simulation', false]],
    cobra: [['design', true], ['simulation', true]], emerge: [['simulation', false]], pybert: [['design', false], ['simulation', false]],
    'klayout-tools': [['design', true], ['simulation', false], ['layout', true]],
    'masala-chai': [['design', true], ['simulation', true]],
    'evo-ldo-bench': [['design', true], ['simulation', true]],
    'virtuoso-agent': [['design', true], ['simulation', true]],
    'virtuoso-bridge-lite': [['design', true], ['simulation', false], ['layout', false]], vcli: [['design', true], ['simulation', false], ['layout', false]],
    'gmoverid-skill': [['design', true], ['simulation', true]], rnl: [['design', true]],
    'behavioral-veriloga-eval': [['design', true], ['simulation', true]],
    // Benchmark purpose qualifies the tested stage, not every supporting tool.
    'analog-design-bench': [['design', true], ['simulation', false]],
    'razavi-bench': [['design', true], ['simulation', false]], evas: [['simulation', false]],
    // Model-authored physical decisions and electrical setup count even with conventional engines.
    chipjev: [['design', true], ['simulation', false], ['layout', true]], 'vibe-analog': [['design', true], ['simulation', true]],
    'verilog-a-sim': [['simulation', false]],
    // Reward/candidate ranking alone remains Design, not AI Simulation.
    'analoggym-opt': [['design', true], ['simulation', false]],
    // The enhancement tree now implements GP-guided sizing; its SPICE solver is conventional.
    'ngspice-openvaf-enhancements': [['design', true], ['simulation', false]],
  };
  for (const [id, expectedStages] of Object.entries(expected)) {
    const { frontmatter } = parseFrontmatter(await readFile(new URL(`../../src/content/analog/${id}.md`, import.meta.url), 'utf8'));
    const scope = analogSchema.parse(frontmatter).scope;
    const stages = scopeItems(scope, scopeStageLabels).filter((x) => x.id !== 'aiDevelopment');
    assert.deepEqual(stages.map(({ id, ai }) => [id, ai]), expectedStages, id);
  }
});


test('explicitly curated Analog removals leave neither articles nor activity records', async () => {
  const files = await readdir(new URL('../../src/content/analog/', import.meta.url));
  const activity = JSON.parse(await readFile(new URL('../../src/data/analog-activity.json', import.meta.url), 'utf8'));
  for (const id of ['analogagent', 'gf180-analog-agent', 'analogmaster', 'wirewright', 'ams-io-agent', 'arcs', 'analogsage']) {
    assert.ok(!files.includes(`${id}.md`), id);
    assert.ok(!(id in activity.projects), id);
  }
});
