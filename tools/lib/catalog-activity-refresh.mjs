// Manual capture engine. Importing this module performs no I/O or network work.
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { activityMonths, countActivity } from '../../src/lib/catalog-activity.ts';
import { isDeepStrictEqual } from 'node:util';
import {
  githubMetadata, parseConcurrency, parseRefreshArgs, planActivityRegistration, preserveUnselectedCapture, withRetry,
} from '../activity-registration.mjs';

const exec = promisify(execFile);
const runCommand = async (command, args) => (await exec(command, args, {
  timeout: 120_000, maxBuffer: 32 * 1024 * 1024, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' },
})).stdout;

async function replaceSnapshot(destination, domain, snapshot) {
  // Stage beside the destination for atomic rename; clean up only our own files.
  const staging = await mkdtemp(new URL(`.${domain}-activity-`, destination));
  try {
    const candidate = join(staging, 'snapshot.json');
    await writeFile(candidate, `${JSON.stringify(snapshot, null, 2)}\n`, { flag: 'wx' });
    await rename(candidate, destination);
  } finally {
    await rm(staging, { recursive: true, force: true });
  }
}

// Domain wrappers retain catalog/schema validation and repository/evidence policy.
// Runtime dependencies let offline tests exercise the complete capture transaction.
// Remote work runs in a bounded worker pool; results are assembled in planned registration order,
// so completion order never affects snapshot key order.
export async function refreshCatalogActivity({
  domain, projects, activitySchema, validateActivity, verifyRepository, verifyHistory, reviewMessage,
  destination = new URL(`../../src/data/${domain}-activity.json`, import.meta.url),
}, {
  args = process.argv.slice(2), now = () => new Date().toISOString(),
  fetchMetadata = githubMetadata, run = runCommand, logger = console,
  concurrency: defaultConcurrency, sleep, retryBaseDelayMs,
} = {}) {
  const { selected, concurrency } = parseRefreshArgs(args, defaultConcurrency === undefined ? undefined : parseConcurrency(defaultConcurrency));
  const previous = activitySchema.parse(JSON.parse(await readFile(destination, 'utf8')));
  if (selected.length && now().slice(0, 7) !== previous.reviewedAt.slice(0, 7)) {
    throw new Error('Month rollover requires a complete refresh, including manually captured repositories');
  }
  const registrations = planActivityRegistration(projects, previous, selected);
  validateActivity(registrations.filter(({ existing }) => existing).map(({ project }) => project), previous);
  // An unchanged head is only history-invariant while the month buckets do not move.
  const sameMonths = isDeepStrictEqual(previous.months, activityMonths(now().slice(0, 10)));
  const retried = (operation) => withRetry(operation, { sleep, baseDelayMs: retryBaseDelayMs });
  const scratch = await mkdtemp(join(tmpdir(), `${domain}-activity-`));
  try {
    const capture = async ({ project, existing: record, repository, meaningfulSha, selected: isSelected }) => {
      const id = project.id;
      if (!isSelected) return { id, record: preserveUnselectedCapture(record, previous.capturedAt) };
      // Non-GitHub history is reviewed manually; validation rejects a shifted capture month.
      if (record && record.kind !== 'github' && record.kind !== 'unfetched') return { id, record };
      const repo = record?.repository ?? repository;
      try {
        const meta = await retried(() => fetchMetadata(repo));
        verifyRepository({ id, record, repository: repo, meta });
        await run('git', ['check-ref-format', `refs/heads/${meta.default_branch}`]);
        if (sameMonths && record?.kind === 'github' && meta.default_branch === record.defaultBranch) {
          const remote = await remoteHead(repo, meta.default_branch);
          if (remote === record.headSha) {
            logger.log(`${id}: unchanged ${repo} (${meta.default_branch}) at ${remote.slice(0, 7)}; clone skipped`);
            return { id, record: { ...record }, skipped: true };
          }
        }
        const git = join(scratch, `${id}.git`);
        await retried(async () => {
          await rm(git, { recursive: true, force: true });
          return run('git', ['clone', '--quiet', '--bare', '--filter=blob:none', '--single-branch', '--branch', meta.default_branch,
            `https://github.com/${repo}.git`, git]);
        });
        const headSha = (await run('git', [`--git-dir=${git}`, 'rev-parse', 'HEAD'])).trim();
        const log = await run('git', [`--git-dir=${git}`, 'log', '--first-parent', '--format=%H\t%cI', headSha]);
        const history = log.trim().split('\n').map((line) => line.split('\t'));
        const reviewedSha = record?.lastMeaningfulCommitSha ?? meaningfulSha;
        const meaningfulDate = history.find(([sha]) => sha === reviewedSha)?.[1];
        verifyHistory({ id, record, history, reviewedSha, meaningfulDate });
        // Only mechanical fields advance; existing meaningful evidence remains manual.
        const captured = { ...(record?.kind === 'github' ? record : {
          kind: 'github', repository: repo, repositoryId: meta.id,
          lastMeaningfulCommitAt: new Date(meaningfulDate).toISOString().slice(0, 10),
          lastMeaningfulCommitSha: reviewedSha,
        }), defaultBranch: meta.default_branch, headSha };
        logger.log(`${id}: captured ${repo} (${meta.default_branch}) at ${headSha.slice(0, 7)}`);
        return { id, record: captured, dates: history.map(([, date]) => date) };
      } catch (error) {
        if (record?.kind === 'github') return { id, failure: error };
        logger.warn(`${id}: activity not fetched (${error.message}); catalog entry remains visible`);
        return { id, record: { kind: 'unfetched', repository: repo, attemptedAt: now() } };
      }
    };
    // Lightweight tip probe: any failure only forfeits the optimization, never the capture.
    const remoteHead = async (repo, branch) => {
      try {
        const out = await retried(() => run('git', ['ls-remote', `https://github.com/${repo}.git`, `refs/heads/${branch}`]));
        const [sha, ref] = out.trim().split('\n')[0]?.split(/\s+/) ?? [];
        return ref === `refs/heads/${branch}` && /^[a-f0-9]{40}$/.test(sha) ? sha : undefined;
      } catch { return undefined; }
    };

    const results = await runPool(registrations, concurrency, capture);
    // Existing good records are never skipped on failure: report every blocker, then leave the snapshot untouched.
    const failures = results.filter(({ failure }) => failure);
    if (failures.length) {
      throw new Error(`Activity refresh failed for ${failures.length} existing project(s); snapshot unchanged:\n${
        failures.map(({ id, failure }) => `- ${id}: ${failure.message}`).join('\n')}`, { cause: failures[0].failure });
    }
    const capturedAt = now();
    const reviewedAt = capturedAt.slice(0, 10);
    const months = activityMonths(reviewedAt);
    if (results.some(({ skipped }) => skipped) && !isDeepStrictEqual(months, previous.months)) {
      throw new Error('Month changed during refresh; rerun to recapture complete history');
    }
    const records = {};
    for (const { id, record, dates, skipped } of results) {
      records[id] = dates ? { ...record, ...countActivity(dates, capturedAt), capturedAt }
        : skipped ? { ...record, capturedAt } : record;
    }
    const snapshot = validateActivity(projects, {
      reviewedAt, capturedAt, method: 'first-parent-committer-utc', months, projects: records,
    });
    await replaceSnapshot(destination, domain, snapshot);
    logger.log(`Saved complete snapshot ${reviewedAt}. ${reviewMessage}`);
    return snapshot;
  } finally {
    await rm(scratch, { recursive: true, force: true });
  }
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let next = 0;
  const lane = async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await worker(items[index], index);
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, lane));
  return results;
}
