import assert from 'node:assert/strict';
import test from 'node:test';
import { readFile } from 'node:fs/promises';
import { parseFrontmatter } from 'astro/markdown';
import { planActivityRegistration, preserveUnselectedCapture } from '../../tools/activity-registration.mjs';
import { activityBand } from '../../src/lib/catalog-activity-band.ts';
import { validateActivity } from '../../src/lib/analog/schema.ts';
import { assertRepositoryIdentity } from '../../tools/strict-activity-support.mjs';

const old = { id: 'old', data: { sources: [{ purpose: 'code', url: 'https://github.com/owner/old' }] } };
const added = { id: 'added', data: { sources: [
  { purpose: 'code', url: 'https://github.com/owner/added' },
  { id: 'activity', url: `https://github.com/owner/added/commit/${'a'.repeat(40)}` },
] } };
const snapshot = { capturedAt: '2026-10-18T01:00:00Z', projects: { old: { kind: 'github', repository: 'owner/old' } } };

test('the catalog registers new articles and retains existing captures', () => {
  const planned = planActivityRegistration([added, old], snapshot, ['old']);
  assert.deepEqual(planned.map(({ project }) => project.id), ['old', 'added']);
  assert.equal(planned[0].existing, snapshot.projects.old);
  assert.equal(planned[1].repository, 'owner/added');
  assert.equal(planned[1].meaningfulSha, 'a'.repeat(40));
  assert.deepEqual(preserveUnselectedCapture(snapshot.projects.old, snapshot.capturedAt), {
    ...snapshot.projects.old, capturedAt: snapshot.capturedAt,
  });
});

test('existing reviewed activity stays independent of the original registration source', () => {
  const record = { kind: 'github', repository: 'owner/added', lastMeaningfulCommitSha: 'b'.repeat(40) };
  const existing = { ...snapshot, projects: { added: record } };
  const project = { ...added, data: { sources: [...added.data.sources,
    { id: 'later-review', url: `https://github.com/owner/added/commit/${record.lastMeaningfulCommitSha}` },
  ] } };
  const [planned] = planActivityRegistration([project], existing);
  assert.equal(planned.existing, record);
  assert.equal(planned.meaningfulSha, undefined);
  assert.equal(planned.selected, true);
});

test('removed and renamed articles require explicit curation', () => {
  assert.throws(() => planActivityRegistration([added], snapshot), /Removed or renamed/);
  assert.throws(() => planActivityRegistration([old], snapshot, ['unknown']), /Unknown selected/);
  assert.throws(() => planActivityRegistration([old, { ...added, data: { sources: added.data.sources.slice(0, 1) } }], snapshot), /explicit activity commit/);
});

test('a failed new capture is displayed as unfetched without zero commits', () => {
  const band = activityBand({ kind: 'unfetched', repository: 'owner/added', attemptedAt: '2026-10-20T09:00:00Z' }, ['2026-10'], []);
  assert.equal(band.date, '');
  assert.equal(band.activeMonths, 0);
  assert.equal(band.cells[0].signal, 'unfetched');
  assert.equal(band.cells[0].commits, undefined);
  assert.match(band.provenance, /Activity not fetched/);
});

test('an unfetched catalog entry validates without inventing a public activity date', async () => {
  const article = parseFrontmatter(await readFile(new URL('../../src/content/analog/rnl.md', import.meta.url), 'utf8'));
  const capturedAt = '2026-10-20T09:00:00Z';
  const record = { kind: 'unfetched', repository: 'rich-netlist/rnl', attemptedAt: capturedAt };
  const snapshot = { reviewedAt: '2026-10-20', capturedAt, method: 'first-parent-committer-utc',
    months: ['2025-11','2025-12','2026-01','2026-02','2026-03','2026-04','2026-05','2026-06','2026-07','2026-08','2026-09','2026-10'],
    projects: { rnl: record } };
  assert.equal(validateActivity([{ id: 'rnl', data: article.frontmatter }], snapshot).projects.rnl.kind, 'unfetched');
  assert.throws(() => validateActivity([{ id: 'rnl', data: article.frontmatter }], {
    ...snapshot, projects: { rnl: { ...record, commits: Array(12).fill(0) } },
  }));
});

test('Analog registers Lcapy’s hyphenated GitHub owner like any canonical Code source', () => {
  const lcapy = { id: 'lcapy', data: { sources: [
    { purpose: 'code', url: 'https://github.com/mph-/lcapy' },
    { id: 'activity', url: `https://github.com/mph-/lcapy/commit/${'c'.repeat(40)}` },
  ] } };
  const [planned] = planActivityRegistration([lcapy], { capturedAt: snapshot.capturedAt, projects: {} });
  assert.equal(planned.repository, 'mph-/lcapy');
  assert.equal(planned.meaningfulSha, 'c'.repeat(40));
});

test('Analog manual refresh and validation use the shared strict catalog entrypoints', async () => {
  const [refresh, validate] = await Promise.all(['refresh-analog-activity', 'validate-analog'].map(
    (name) => readFile(new URL(`../../tools/${name}.mjs`, import.meta.url), 'utf8'),
  ));
  assert.match(refresh, /refreshStrictCatalog\(\{\s*\.\.\.contract,\s*domain: 'analog'/);
  assert.match(refresh, /src\/lib\/analog\/schema\.ts/);
  assert.doesNotMatch(`${refresh}\n${validate}`, /analog-updates|updates/);
});

test('reviewed canonical pybis2spice fork exception is bound to exact public repository identity', async () => {
  const analogSnapshot = JSON.parse(await readFile(new URL('../../src/data/analog-activity.json', import.meta.url), 'utf8'));
  const record = analogSnapshot.projects.pybis2spice;
  const meta = { id: record.repositoryId, full_name: record.repository, default_branch: record.defaultBranch, private: false, archived: false, fork: true };
  assert.throws(() => assertRepositoryIdentity(record, meta), /identity/);
  assert.doesNotThrow(() => assertRepositoryIdentity(record, meta, { allowFork: true }));
  assert.throws(() => assertRepositoryIdentity(record, { ...meta, id: 1 }, { allowFork: true }), /identity/);
});
