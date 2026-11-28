// Catalog articles own registration; the snapshot owns only captured activity.
export function planActivityRegistration(projects, snapshot, selected = []) {
  const byId = new Map(projects.map((project) => [project.id, project]));
  if (byId.size !== projects.length) throw new Error('Duplicate catalog slug');
  for (const id of Object.keys(snapshot.projects)) {
    if (!byId.has(id)) throw new Error(`Removed or renamed catalog project ${id}: curate its activity record explicitly`);
  }
  for (const id of selected) {
    if (!byId.has(id)) throw new Error(`Unknown selected catalog project: ${id}`);
  }
  const targets = selected.length ? new Set(selected) : new Set(byId.keys());
  const ordered = [
    ...Object.keys(snapshot.projects).map((id) => byId.get(id)),
    ...projects.filter((project) => !snapshot.projects[project.id]),
  ];
  return ordered.map((project) => {
    const existing = snapshot.projects[project.id];
    if (existing?.kind !== 'unfetched' && existing) return { project, existing, selected: targets.has(project.id) };
    const code = project.data.sources?.find((source) => source.purpose === 'code');
    const url = code && new URL(code.url);
    const repository = url?.hostname === 'github.com' && !url.search && !url.hash
      ? url.pathname.replace(/^\/+|\/+$/g, '') : '';
    if (!/^[\w.-]+\/[\w.-]+$/.test(repository)) {
      throw new Error(`${project.id}: new registration needs a canonical GitHub Code source; curate other hosts manually`);
    }
    const activity = project.data.sources.find((source) => source.id === 'activity');
    const meaningfulSha = activity?.url.match(new RegExp(`^https://github\\.com/${repository.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}/commit/([a-f0-9]{40})$`, 'i'))?.[1];
    if (!meaningfulSha) throw new Error(`${project.id}: new registration needs an explicit activity commit source`);
    return { project, existing, repository, meaningfulSha, selected: true };
  });
}

export function preserveUnselectedCapture(record, snapshotCapturedAt) {
  return record.kind === 'github' && !record.capturedAt
    ? { ...record, capturedAt: snapshotCapturedAt } : record;
}

export const DEFAULT_CONCURRENCY = 6;
export const MAX_RETRIES = 3;

// Option grammar shared by the manual capture entrypoints; invalid values fail before any I/O.
export function parseRefreshArgs(args, defaultConcurrency = DEFAULT_CONCURRENCY) {
  const selected = [];
  let concurrency = defaultConcurrency;
  for (const arg of args) {
    if (arg.startsWith('--project=')) selected.push(arg.slice('--project='.length));
    else if (arg.startsWith('--concurrency=')) concurrency = parseConcurrency(arg.slice('--concurrency='.length));
    else throw new Error(`Unknown option: ${arg}`);
  }
  return { selected, concurrency: parseConcurrency(concurrency) };
}

export function parseConcurrency(value) {
  const text = String(value);
  if (!/^[1-9]\d*$/.test(text) || !Number.isSafeInteger(Number(text))) {
    throw new Error(`Invalid --concurrency=${text}: expected a positive integer`);
  }
  return Number(text);
}

const transientCodes = new Set(['ECONNRESET', 'ETIMEDOUT', 'ECONNREFUSED', 'EAI_AGAIN', 'EPIPE', 'ENETUNREACH', 'EHOSTUNREACH',
  'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_SOCKET', 'UND_ERR_HEADERS_TIMEOUT', 'UND_ERR_BODY_TIMEOUT']);
const permanentGit = /repository not found|not found|authentication failed|could not read username|permission denied|access denied|returned error: (?:401|403|404|410)|invalid refspec|not a valid ref/i;
const transientGit = /could not resolve host|unable to access|early eof|rpc failed|remote end hung up|connection (?:reset|timed out|refused)|timed out|tls|ssl|temporary failure|returned error: (?:429|5\d\d)|the remote end|unexpected disconnect|http(?:\/\d)? (?:429|5\d\d)/i;

// Only communication failures and rate/availability responses are retryable. Repository
// contract violations (404, identity, archive, history, ref-name) must surface immediately.
export function isTransientError(error) {
  if (!error || typeof error !== 'object') return false;
  if (error.transient === true) return true;
  if (error.transient === false) return false;
  if (typeof error.status === 'number') return error.status === 429 || error.status >= 500;
  if (typeof error.code === 'string' && transientCodes.has(error.code)) return true;
  if (error.killed === true) return true;
  const stderr = typeof error.stderr === 'string' ? error.stderr : '';
  if (stderr) return !permanentGit.test(stderr) && transientGit.test(stderr);
  return false;
}

const defaultSleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

// Up to `retries` additional attempts with exponential backoff; Retry-After wins when supplied.
export async function withRetry(operation, {
  retries = MAX_RETRIES, sleep = defaultSleep, baseDelayMs = 1_000, maxDelayMs = 60_000, onRetry = () => {},
} = {}) {
  for (let attempt = 0; ; attempt += 1) {
    try {
      return await operation(attempt);
    } catch (error) {
      if (attempt >= retries || !isTransientError(error)) throw error;
      const requested = Number.isFinite(error.retryAfterMs) ? error.retryAfterMs : baseDelayMs * 2 ** attempt;
      const delay = Math.max(0, Math.min(requested, maxDelayMs));
      onRetry({ attempt: attempt + 1, delay, error });
      await sleep(delay);
    }
  }
}

function retryAfterMilliseconds(value) {
  if (!value) return undefined;
  if (/^\d+$/.test(value.trim())) return Number(value) * 1_000;
  const date = Date.parse(value);
  return Number.isNaN(date) ? undefined : Math.max(0, date - Date.now());
}

export async function githubMetadata(repository) {
  const headers = { 'User-Agent': 'ams-signals-activity-refresh', Accept: 'application/vnd.github+json' };
  if (process.env.GH_TOKEN) headers.Authorization = `Bearer ${process.env.GH_TOKEN}`;
  let response;
  try {
    response = await fetch(`https://api.github.com/repos/${repository}`, { headers, signal: AbortSignal.timeout(30_000) });
  } catch (cause) {
    throw Object.assign(new Error(`${repository}: GitHub metadata network error (${cause.cause?.code ?? cause.message})`), { transient: true, cause });
  }
  if (!response.ok) {
    const retryAfterMs = retryAfterMilliseconds(response.headers.get('retry-after'));
    const rateLimited = response.status === 403 && (retryAfterMs !== undefined || response.headers.get('x-ratelimit-remaining') === '0');
    throw Object.assign(new Error(`${repository}: GitHub metadata HTTP ${response.status}`), {
      status: response.status, retryAfterMs, ...(rateLimited ? { transient: true } : {}),
    });
  }
  return response.json();
}
