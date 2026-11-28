import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { access, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { activitySchema, validateActivity } from '../../src/lib/digital/schema.ts';
import { assertRepositoryIdentity, verifyMeaningfulCommit } from '../../tools/strict-activity-support.mjs';
import { refreshCatalogActivity } from '../../tools/lib/catalog-activity-refresh.mjs';
import { isTransientError, parseRefreshArgs, withRetry } from '../../tools/activity-registration.mjs';

const exec = promisify(execFile);
const oldCapture = '2026-11-05T12:00:00.000Z';
const newCapture = '2026-11-25T12:00:00.000Z';
const months = ['2025-12', '2026-01', '2026-02', '2026-03', '2026-04', '2026-05',
  '2026-06', '2026-07', '2026-08', '2026-09', '2026-10', '2026-11'];
const oldCounts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0];
let repositoryDirectory;
let meaningfulSha;
let headSha;

before(async () => {
  repositoryDirectory = await mkdtemp(join(tmpdir(), 'catalog-refresh-history-'));
  const git = async (args, date = '2026-11-20T12:00:00Z') => (await exec('git', ['-c', 'commit.gpgsign=false', ...args], {
    cwd: repositoryDirectory,
    env: { ...process.env, GIT_AUTHOR_NAME: 'Fixture', GIT_AUTHOR_EMAIL: 'fixture@invalid.test',
      GIT_COMMITTER_NAME: 'Fixture', GIT_COMMITTER_EMAIL: 'fixture@invalid.test',
      GIT_AUTHOR_DATE: '2001-01-01T00:00:00Z', GIT_COMMITTER_DATE: date },
  })).stdout.trim();
  await git(['init', '--quiet', '--initial-branch=reviewed-main']);
  await git(['commit', '--quiet', '--allow-empty', '-m', 'Reviewed implementation'], '2026-09-30T23:30:00-02:00');
  meaningfulSha = await git(['rev-parse', 'HEAD']);
  await git(['checkout', '--quiet', '-b', 'topic']);
  await git(['commit', '--quiet', '--allow-empty', '-m', 'Side work one'], '2026-10-15T12:00:00Z');
  await git(['commit', '--quiet', '--allow-empty', '-m', 'Side work two'], '2026-11-05T12:00:00Z');
  await git(['checkout', '--quiet', 'reviewed-main']);
  await git(['commit', '--quiet', '--allow-empty', '-m', 'Routine maintenance'], '2026-11-02T12:00:00Z');
  await git(['merge', '--quiet', '--no-ff', '--no-edit', 'topic']);
  headSha = await git(['rev-parse', 'HEAD']);
});

after(async () => {
  if (repositoryDirectory) await rm(repositoryDirectory, { recursive: true, force: true });
});

function githubRecord(id, extra = {}) {
  return { kind: 'github', repository: `fixture/${id}`, repositoryId: 101,
    defaultBranch: 'reviewed-main', headSha: meaningfulSha, commits: [...oldCounts],
    lastCommitAt: '2026-10-01', lastMeaningfulCommitAt: '2026-10-01', lastMeaningfulCommitSha: meaningfulSha,
    ...extra };
}

function project(id, record = githubRecord(id)) {
  const repository = record.kind === 'repository' ? record.repository
    : record.kind === 'public-update' ? `https://codeberg.org/fixture/${id}` : `https://github.com/fixture/${id}`;
  const evidence = record.kind === 'repository' ? `${repository}/-/commit/${meaningfulSha}`
    : record.kind === 'public-update' ? `${repository}/releases/tag/v1.0` : `${repository}/commit/${meaningfulSha}`;
  return { id, data: { name: `Fixture ${id}`, description: 'Exercises a reviewed verification operation.',
    scope: { verification: { ai: false } }, access: 'Public source',
    addedAt: '2026-10-01', reviewedAt: '2026-11-05', sources: [
      { id: 'code', purpose: 'code', title: 'Implementation', url: repository },
      { id: 'activity', title: 'Reviewed activity', url: evidence },
    ] }, body: 'Reviewed [implementation evidence](#source-activity).' };
}

function manualRecord() {
  return { ...githubRecord('manual'), kind: 'repository', repository: 'https://gitlab.com/fixture/manual',
    repositoryId: 'gitlab:202', capturedAt: oldCapture, lastMeaningfulCommitSource: 'activity' };
}

async function fixture(t, records, projects = Object.entries(records).map(([id, record]) => project(id, record)), capture = oldCapture) {
  const directory = await mkdtemp(join(tmpdir(), 'catalog-refresh-output-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const destination = pathToFileURL(join(directory, 'digital-activity.json'));
  const previous = { reviewedAt: capture.slice(0, 10), capturedAt: capture,
    method: 'first-parent-committer-utc', months, projects: records };
  const original = `${JSON.stringify(previous, null, 2)}\n`;
  await writeFile(destination, original);
  const foreignCandidate = join(directory, `.digital-activity-${process.pid}.tmp`);
  await writeFile(foreignCandidate, 'Unrelated unfinished capture\n');
  const originalFiles = (await readdir(directory)).sort();
  const requests = [];
  const gitScratch = new Set();
  const messages = [];
  const warnings = [];
  const commands = [];
  const delays = [];
  const config = {
    domain: 'digital', destination, projects, activitySchema, validateActivity,
    verifyRepository({ record, repository, meta }) {
      assertRepositoryIdentity(record?.kind === 'github' ? record : { repository, repositoryId: meta.id }, meta);
    },
    verifyHistory({ id, record, history, meaningfulDate }) {
      if (record?.kind === 'github') verifyMeaningfulCommit(record, history);
      if (!meaningfulDate) throw new Error(`${id}: meaningful commit is absent from first-parent history`);
    },
    reviewMessage: 'Review meaningful activity before committing.',
  };
  const runtime = {
    args: [], now: () => newCapture, sleep: async (delay) => { delays.push(delay); }, retryBaseDelayMs: 100,
    async fetchMetadata(repository) {
      requests.push(repository);
      return { id: 101, full_name: repository, default_branch: 'reviewed-main',
        private: false, fork: false, archived: false };
    },
    async run(command, args) {
      assert.equal(command, 'git');
      const localArgs = [...args];
      commands.push(localArgs[0]);
      if (localArgs[0] === 'ls-remote') {
        assert.match(localArgs[1], /^https:\/\/github\.com\/fixture\/[a-z0-9-]+\.git$/);
        localArgs[1] = pathToFileURL(repositoryDirectory).href;
      }
      if (localArgs[0] === 'clone') {
        assert.match(localArgs.at(-2), /^https:\/\/github\.com\/fixture\/[a-z0-9-]+\.git$/);
        localArgs[localArgs.length - 2] = pathToFileURL(repositoryDirectory).href;
        gitScratch.add(dirname(localArgs.at(-1)));
      }
      return (await exec(command, localArgs, { timeout: 10_000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' } })).stdout;
    },
    logger: { log: (message) => messages.push(message), warn: (message) => warnings.push(message) },
  };
  return {
    config, runtime, original, requests, messages, warnings, commands, delays,
    async assertClean() {
      assert.deepEqual((await readdir(directory)).sort(), originalFiles, 'Only the destination may change');
      assert.equal(await readFile(foreignCandidate, 'utf8'), 'Unrelated unfinished capture\n');
      for (const scratch of gitScratch) await assert.rejects(access(scratch), { code: 'ENOENT' });
    },
  };
}

test('targeted refresh preserves reviewed evidence and manual records while registering new and retried captures', async (t) => {
  const records = {
    selected: githubRecord('selected'),
    untouched: githubRecord('untouched'),
    dated: githubRecord('dated', { capturedAt: '2026-11-02T12:00:00.000Z' }),
    manual: manualRecord(),
    point: { kind: 'public-update', lastPublicUpdateAt: '2026-11-03',
      lastPublicUpdateSource: 'activity', lastPublicUpdateType: 'release' },
    retry: { kind: 'unfetched', repository: 'fixture/retry', attemptedAt: oldCapture },
  };
  // Deliberately disagree with capture order: existing record order must be retained.
  const projects = ['added', 'point', 'manual', 'dated', 'retry', 'untouched', 'selected']
    .map((id) => project(id, records[id]));
  const f = await fixture(t, records, projects);
  const result = await refreshCatalogActivity(f.config, { ...f.runtime, args: ['--project=selected'] });
  assert.deepEqual(f.requests, ['fixture/selected', 'fixture/retry', 'fixture/added']);
  assert.deepEqual(Object.keys(result.projects), [...Object.keys(records), 'added']);
  assert.equal(result.capturedAt, newCapture);
  assert.deepEqual(result.months, months);
  for (const id of ['selected', 'retry', 'added']) {
    assert.equal(result.projects[id].headSha, headSha);
    assert.equal(result.projects[id].defaultBranch, 'reviewed-main');
    assert.equal(result.projects[id].lastMeaningfulCommitSha, meaningfulSha);
    assert.equal(result.projects[id].lastMeaningfulCommitAt, '2026-10-01');
    assert.equal(result.projects[id].lastCommitAt, '2026-11-20');
    assert.equal(result.projects[id].capturedAt, newCapture);
    // One UTC October commit, then one mainline commit and one merge in November.
    // The side commits and deliberately old author dates must not affect the counts.
    assert.deepEqual(result.projects[id].commits, [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2]);
  }
  assert.deepEqual(result.projects.untouched, { ...records.untouched, capturedAt: oldCapture });
  for (const id of ['dated', 'manual', 'point']) assert.deepEqual(result.projects[id], records[id]);
  assert.deepEqual(JSON.parse(await readFile(f.config.destination, 'utf8')), result);
  assert.deepEqual(f.warnings, []);
  await f.assertClean();
});

test('failed new and retried captures remain unfetched without invented activity', async (t) => {
  const records = { retry: { kind: 'unfetched', repository: 'fixture/retry', attemptedAt: oldCapture } };
  const f = await fixture(t, records, [project('retry', records.retry), project('added')]);
  const result = await refreshCatalogActivity(f.config, { ...f.runtime,
    fetchMetadata: async () => { throw new Error('Repository host unavailable'); },
  });
  for (const id of ['retry', 'added']) assert.deepEqual(result.projects[id], {
    kind: 'unfetched', repository: `fixture/${id}`, attemptedAt: newCapture,
  });
  assert.equal(f.warnings.length, 2);
  assert.deepEqual(JSON.parse(await readFile(f.config.destination, 'utf8')), result);
  await f.assertClean();
});

test('an existing capture failure after a success leaves the entire destination unchanged', async (t) => {
  const f = await fixture(t, { good: githubRecord('good'), broken: githubRecord('broken') });
  await assert.rejects(refreshCatalogActivity(f.config, { ...f.runtime,
    fetchMetadata: async (repository) => {
      if (repository === 'fixture/broken') throw new Error('Repository host unavailable');
      return f.runtime.fetchMetadata(repository);
    },
  }), /Repository host unavailable/);
  assert.ok(f.messages.some((message) => message.startsWith('good: captured ')));
  assert.equal(await readFile(f.config.destination, 'utf8'), f.original);
  assert.deepEqual(f.warnings, []);
  await f.assertClean();
});

test('repository and meaningful-history policy failures prevent snapshot replacement', async (t) => {
  await t.test('a changed numeric repository identity fails before Git capture', async (t) => {
    const f = await fixture(t, { selected: githubRecord('selected') });
    await assert.rejects(refreshCatalogActivity(f.config, { ...f.runtime,
      fetchMetadata: async (repository) => ({ ...await f.runtime.fetchMetadata(repository), id: 999 }),
    }), /identity\/access changed/);
    assert.equal(await readFile(f.config.destination, 'utf8'), f.original);
    await f.assertClean();
  });
  await t.test('a meaningful date inconsistent with the actual commit fails', async (t) => {
    const f = await fixture(t, { selected: githubRecord('selected', {
      lastCommitAt: '2026-10-02', lastMeaningfulCommitAt: '2026-10-02',
    }) });
    await assert.rejects(refreshCatalogActivity(f.config, f.runtime), /date differs/);
    assert.equal(await readFile(f.config.destination, 'utf8'), f.original);
    await f.assertClean();
  });
});

test('full rollover cannot publish a candidate containing an old manual repository capture', async (t) => {
  const f = await fixture(t, { selected: githubRecord('selected'), manual: manualRecord() });
  await assert.rejects(refreshCatalogActivity(f.config, { ...f.runtime, now: () => '2026-12-01T12:00:00.000Z' }),
    /Repository capture must cover the snapshot month/);
  assert.ok(f.messages.some((message) => message.startsWith('selected: captured ')));
  assert.equal(await readFile(f.config.destination, 'utf8'), f.original);
  await f.assertClean();
});

test('selection across month rollover and unknown options fail before repository access', async (t) => {
  const f = await fixture(t, { selected: githubRecord('selected') });
  await assert.rejects(refreshCatalogActivity(f.config, { ...f.runtime,
    args: ['--project=selected'], now: () => '2026-12-01T12:00:00.000Z',
  }), /Month rollover requires a complete refresh/);
  await assert.rejects(refreshCatalogActivity(f.config, { ...f.runtime, args: ['--unknown'] }), /Unknown option/);
  assert.deepEqual(f.requests, []);
  assert.equal(await readFile(f.config.destination, 'utf8'), f.original);
  await f.assertClean();
});

const currentCounts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2];
const headCapture = '2026-11-21T12:00:00.000Z';
const currentRecord = (id, extra = {}) => githubRecord(id, {
  headSha, commits: [...currentCounts], lastCommitAt: '2026-11-20', capturedAt: headCapture, ...extra,
});
const headFixture = (t, records) => fixture(t, records, undefined, headCapture);
const failure = (message, extra) => Object.assign(new Error(message), extra);
const repositories = (f) => [...f.requests];

test('parallel capture is bounded and keeps planned key order regardless of completion order', async (t) => {
  const ids = ['alpha', 'bravo', 'charlie', 'delta', 'echo', 'foxtrot', 'golf', 'hotel'];
  const records = Object.fromEntries(ids.map((id) => [id, githubRecord(id)]));
  const f = await fixture(t, records, [...ids].reverse().map((id) => project(id, records[id])));
  let active = 0;
  let peak = 0;
  const completed = [];
  const result = await refreshCatalogActivity(f.config, { ...f.runtime, args: ['--concurrency=3'],
    async fetchMetadata(repository) {
      active += 1;
      peak = Math.max(peak, active);
      // Earlier registrations finish last.
      await new Promise((resolve) => setTimeout(resolve, 5 * (ids.length - ids.indexOf(repository.split('/')[1]))));
      active -= 1;
      completed.push(repository.split('/')[1]);
      return { id: 101, full_name: repository, default_branch: 'reviewed-main', private: false, fork: false, archived: false };
    } });
  assert.equal(peak, 3);
  assert.notDeepEqual(completed, ids, 'fixture must actually reorder completions');
  assert.deepEqual(Object.keys(result.projects), ids);
  assert.deepEqual(Object.keys(JSON.parse(await readFile(f.config.destination, 'utf8')).projects), ids);
  await f.assertClean();
});

test('default concurrency is six and --concurrency is validated before any access', async (t) => {
  const ids = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const records = Object.fromEntries(ids.map((id) => [id, githubRecord(id)]));
  const f = await fixture(t, records);
  let active = 0;
  let peak = 0;
  await refreshCatalogActivity(f.config, { ...f.runtime, async fetchMetadata(repository) {
    active += 1;
    peak = Math.max(peak, active);
    await new Promise((resolve) => setTimeout(resolve, 10));
    active -= 1;
    return f.runtime.fetchMetadata(repository);
  } });
  assert.equal(peak, 6);
  assert.deepEqual(parseRefreshArgs(['--concurrency=2', '--project=x']), { selected: ['x'], concurrency: 2 });
  assert.equal(parseRefreshArgs([]).concurrency, 6);
  const g = await fixture(t, { selected: githubRecord('selected') });
  for (const value of ['0', '-1', '1.5', 'abc', '', '01', '9007199254740993']) {
    await assert.rejects(refreshCatalogActivity(g.config, { ...g.runtime, args: [`--concurrency=${value}`] }),
      /Invalid --concurrency=.*positive integer/, value);
  }
  assert.deepEqual(g.requests, []);
  assert.equal(await readFile(g.config.destination, 'utf8'), g.original);
  await g.assertClean();
});

test('transient API and clone failures retry with backoff, then succeed', async (t) => {
  const records = { api: githubRecord('api'), server: githubRecord('server'), clone: githubRecord('clone'), net: githubRecord('net') };
  const f = await fixture(t, records);
  const attempts = {};
  let cloneFailures = 0;
  const result = await refreshCatalogActivity(f.config, { ...f.runtime, concurrency: 1,
    async fetchMetadata(repository) {
      attempts[repository] = (attempts[repository] ?? 0) + 1;
      if (repository === 'fixture/api' && attempts[repository] <= 2) throw failure('HTTP 429', { status: 429, retryAfterMs: 7 });
      if (repository === 'fixture/server' && attempts[repository] <= 3) throw failure('HTTP 503', { status: 503 });
      if (repository === 'fixture/net' && attempts[repository] === 1) throw failure('fetch failed', { transient: true });
      return f.runtime.fetchMetadata(repository);
    },
    async run(command, args) {
      if (args[0] === 'clone' && args.at(-2).endsWith('/clone.git') && cloneFailures++ < 1) {
        throw failure('Command failed', { stderr: 'fatal: unable to access: Could not resolve host: github.com' });
      }
      return f.runtime.run(command, args);
    } });
  assert.deepEqual(attempts, { 'fixture/api': 3, 'fixture/server': 4, 'fixture/clone': 1, 'fixture/net': 2 });
  assert.deepEqual(f.delays, [7, 7, 100, 200, 400, 100, 100]);
  for (const id of Object.keys(records)) assert.deepEqual(result.projects[id].commits, currentCounts);
  assert.deepEqual(f.warnings, []);
  await f.assertClean();
});

test('retry gives up after three retries and permanent failures are never retried', async (t) => {
  const f = await fixture(t, { down: githubRecord('down') });
  let calls = 0;
  await assert.rejects(refreshCatalogActivity(f.config, { ...f.runtime,
    fetchMetadata: async () => { calls += 1; throw failure('HTTP 502', { status: 502 }); } }), /down: HTTP 502/);
  assert.equal(calls, 4);
  assert.deepEqual(f.delays, [100, 200, 400]);
  assert.equal(await readFile(f.config.destination, 'utf8'), f.original);

  const permanent = [
    ['private or missing repository', (meta) => failure('HTTP 404', { status: 404 }), /HTTP 404/],
    ['archived', (meta) => ({ ...meta, archived: true }), /identity\/access changed/],
    ['repository id mismatch', (meta) => ({ ...meta, id: 5 }), /identity\/access changed/],
    ['invalid branch name', (meta) => ({ ...meta, default_branch: 'bad..branch' }), /check-ref-format/],
  ];
  for (const [name, mutate, pattern] of permanent) {
    const g = await fixture(t, { one: githubRecord('one') });
    let fetches = 0;
    await assert.rejects(refreshCatalogActivity(g.config, { ...g.runtime, async fetchMetadata(repository) {
      fetches += 1;
      const outcome = mutate(await g.runtime.fetchMetadata(repository));
      if (outcome instanceof Error) throw outcome;
      return outcome;
    } }), pattern, name);
    assert.equal(fetches, 1, name);
    assert.deepEqual(g.delays, [], name);
    assert.equal(g.commands.includes('clone'), false, name);
    assert.equal(await readFile(g.config.destination, 'utf8'), g.original, name);
    await g.assertClean();
  }
  let clones = 0;
  const h = await fixture(t, { one: githubRecord('one') });
  await assert.rejects(refreshCatalogActivity(h.config, { ...h.runtime, async run(command, args) {
    if (args[0] === 'clone') { clones += 1; throw failure('Command failed', { stderr: 'remote: Repository not found.\nfatal: repository not found' }); }
    return h.runtime.run(command, args);
  } }), /Command failed/);
  assert.equal(clones, 1);
  assert.deepEqual(h.delays, []);
  await h.assertClean();
});

test('transient classification only covers communication and availability failures', () => {
  assert.equal(isTransientError(failure('x', { status: 429 })), true);
  assert.equal(isTransientError(failure('x', { status: 500 })), true);
  assert.equal(isTransientError(failure('x', { status: 404 })), false);
  assert.equal(isTransientError(failure('x', { status: 403 })), false);
  assert.equal(isTransientError(failure('x', { code: 'ECONNRESET' })), true);
  assert.equal(isTransientError(failure('x', { stderr: 'fatal: early EOF' })), true);
  assert.equal(isTransientError(failure('x', { stderr: 'fatal: unable to access: The requested URL returned error: 404' })), false);
  assert.equal(isTransientError(failure('repository identity/access changed')), false);
  assert.equal(isTransientError(undefined), false);
});

test('withRetry caps Retry-After and uses exponential delays', async () => {
  const delays = [];
  let calls = 0;
  await assert.rejects(withRetry(async () => { calls += 1; throw failure('x', { status: 429, retryAfterMs: 10 ** 9 }); },
    { sleep: async (delay) => { delays.push(delay); }, maxDelayMs: 50 }), /x/);
  assert.equal(calls, 4);
  assert.deepEqual(delays, [50, 50, 50]);
});

test('all existing-record failures are reported together and the snapshot stays byte-identical', async (t) => {
  const records = { good: githubRecord('good'), gone: githubRecord('gone'), moved: githubRecord('moved'),
    archived: githubRecord('archived'), retry: { kind: 'unfetched', repository: 'fixture/retry', attemptedAt: oldCapture } };
  const f = await fixture(t, records, [...Object.keys(records), 'fresh'].map((id) => project(id, records[id])));
  const seen = [];
  await assert.rejects(refreshCatalogActivity(f.config, { ...f.runtime, concurrency: 2,
    async fetchMetadata(repository) {
      seen.push(repository);
      const meta = await f.runtime.fetchMetadata(repository);
      if (repository === 'fixture/gone') throw failure('fixture/gone: GitHub metadata HTTP 404', { status: 404 });
      if (repository === 'fixture/moved') return { ...meta, id: 777 };
      if (repository === 'fixture/archived') return { ...meta, archived: true };
      return meta;
    } }), (error) => {
    assert.match(error.message, /3 existing project\(s\)/);
    assert.match(error.message, /- gone: fixture\/gone: GitHub metadata HTTP 404/);
    assert.match(error.message, /- moved: .*identity\/access changed/);
    assert.match(error.message, /- archived: .*identity\/access changed/);
    assert.doesNotMatch(error.message, /good|retry/);
    return true;
  });
  assert.deepEqual(seen.sort(), ['fixture/archived', 'fixture/fresh', 'fixture/gone', 'fixture/good', 'fixture/moved', 'fixture/retry']);
  assert.equal(await readFile(f.config.destination, 'utf8'), f.original);
  await f.assertClean();
});

test('an unchanged head and default branch within the same month skips the clone but still verifies the repository', async (t) => {
  const records = { same: currentRecord('same'), branch: currentRecord('branch', { defaultBranch: 'old-main' }),
    advanced: currentRecord('advanced', { headSha: meaningfulSha, commits: [...oldCounts], lastCommitAt: '2026-10-01' }) };
  const f = await headFixture(t, records);
  const result = await refreshCatalogActivity(f.config, f.runtime);
  assert.deepEqual(result.projects.same, { ...records.same, capturedAt: newCapture });
  assert.equal(result.projects.branch.defaultBranch, 'reviewed-main');
  assert.deepEqual(result.projects.advanced.commits, currentCounts);
  assert.equal(f.commands.filter((command) => command === 'clone').length, 2, 'only branch and advanced clone');
  assert.equal(f.messages.filter((message) => message.includes('clone skipped')).length, 1);
  assert.deepEqual(Object.keys(result.projects), Object.keys(records));
  await f.assertClean();

  const g = await headFixture(t, { same: currentRecord('same') });
  await assert.rejects(refreshCatalogActivity(g.config, { ...g.runtime,
    fetchMetadata: async (repository) => ({ ...await g.runtime.fetchMetadata(repository), archived: true }) }), /identity\/access changed/);
  assert.equal(g.commands.includes('ls-remote'), false);
  assert.equal(await readFile(g.config.destination, 'utf8'), g.original);

  const h = await headFixture(t, { same: currentRecord('same') });
  const probed = await refreshCatalogActivity(h.config, { ...h.runtime, async run(command, args) {
    if (args[0] === 'ls-remote') throw failure('probe failed', { stderr: 'fatal: repository not found' });
    return h.runtime.run(command, args);
  } });
  assert.equal(h.commands.includes('clone'), true, 'a failed probe falls back to full capture');
  assert.deepEqual(probed.projects.same.commits, currentCounts);
});

test('month rollover never skips an unchanged head and recounts month buckets', async (t) => {
  const f = await headFixture(t, { same: currentRecord('same') });
  const result = await refreshCatalogActivity(f.config, { ...f.runtime, now: () => '2026-12-01T12:00:00.000Z' });
  assert.equal(f.commands.includes('ls-remote'), false);
  assert.equal(f.commands.includes('clone'), true);
  assert.equal(result.months.at(-1), '2026-12');
  assert.deepEqual(result.projects.same.commits, [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 0]);
  assert.equal(result.projects.same.capturedAt, '2026-12-01T12:00:00.000Z');
  await f.assertClean();
});
