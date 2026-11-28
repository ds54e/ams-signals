// Manual candidate-triage helper for the single maintainer. Reads feeds/queries,
// drops items the Golden corpus already cites, and flags likely duplicates and
// company mentions as hints. It never writes Golden data: output is a Markdown
// checklist on stdout or a git-ignored file under `.research/` (see docs/GOLDEN.md:
// no tracked candidate ledger, no pending records in Golden).
import fs from 'node:fs';
import path from 'node:path';

export const RESEARCH_DIR = '.research';
export const DEFAULT_DUPLICATE_THRESHOLD = 0.4;
export const DEFAULT_ARXIV_MAX = 25;

const TRACKING_PARAMS = new Set(['fbclid', 'gclid', 'dclid', 'msclkid', 'mc_cid', 'mc_eid', 'igshid', 'ref_src', 'ref_url', 'spm', 'yclid']);

export class CandidateError extends Error {
  constructor(message) {
    super(message);
    this.name = 'CandidateError';
  }
}

// ---------------------------------------------------------------- URLs

export function normalizeUrl(value) {
  let url;
  try {
    url = new URL(String(value).trim());
  } catch {
    return null;
  }
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
  url.protocol = 'https:';
  url.hash = '';
  url.hostname = url.hostname.toLowerCase();
  if (url.port === '80' || url.port === '443') url.port = '';
  const kept = [...url.searchParams.entries()]
    .filter(([key]) => !/^utm_/i.test(key) && !TRACKING_PARAMS.has(key.toLowerCase()))
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  url.search = '';
  for (const [key, val] of kept) url.searchParams.append(key, val);
  let pathname = url.pathname.replace(/\/{2,}/g, '/');
  if (pathname.length > 1) pathname = pathname.replace(/\/+$/, '');
  url.pathname = pathname || '/';
  const search = url.search;
  return `${url.protocol}//${url.host}${url.pathname === '/' && !search ? '' : url.pathname}${search}`;
}

// ---------------------------------------------------------------- output path guard

// Resolve an output path and require it to live inside `<root>/.research/`.
// Throws before anything is written or any input is read.
export function resolveResearchOutput(root, requested) {
  const researchRoot = path.resolve(root, RESEARCH_DIR);
  const target = path.resolve(root, requested);
  const rel = path.relative(researchRoot, target);
  if (!rel || rel.startsWith('..') || path.isAbsolute(rel)) {
    throw new CandidateError(`Refusing to write outside ${RESEARCH_DIR}/: ${requested}`);
  }
  // Follow symlinks on the deepest existing ancestor so a link cannot escape.
  const realResearch = realpathOfExistingPrefix(researchRoot);
  const realTarget = realpathOfExistingPrefix(target);
  const realExpected = path.join(fs.realpathSync(root), RESEARCH_DIR);
  const realRel = path.relative(realExpected, realTarget);
  if (realResearch !== realExpected || realRel.startsWith('..') || path.isAbsolute(realRel)) {
    throw new CandidateError(`Refusing to write outside ${RESEARCH_DIR}/ (symlink): ${requested}`);
  }
  return target;
}

function realpathOfExistingPrefix(target) {
  let current = target;
  const rest = [];
  while (!fs.existsSync(current)) {
    const parent = path.dirname(current);
    if (parent === current) break;
    rest.unshift(path.basename(current));
    current = parent;
  }
  return path.join(fs.realpathSync(current), ...rest);
}

// ---------------------------------------------------------------- feed parsing

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };

function decodeEntities(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, body) => {
    if (body[0] === '#') {
      const code = body[1].toLowerCase() === 'x' ? parseInt(body.slice(2), 16) : parseInt(body.slice(1), 10);
      try { return String.fromCodePoint(code); } catch { return match; }
    }
    return ENTITIES[body.toLowerCase()] ?? match;
  });
}

function cleanText(raw) {
  if (raw == null) return '';
  let text = raw;
  const cdata = text.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/);
  if (cdata) text = cdata[1];
  else text = decodeEntities(text);
  // Summaries may carry escaped HTML; strip tags after decoding.
  text = text.replace(/<[^>]*>/g, ' ');
  return decodeEntities(text).replace(/\s+/g, ' ').trim();
}

function tagContent(block, name) {
  const match = block.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, 'i'));
  return match ? match[1] : null;
}

function atomLink(block) {
  const links = [...block.matchAll(/<link\b([^>]*?)\/?>/gi)].map((m) => m[1]);
  const attr = (attrs, key) => attrs.match(new RegExp(`\\b${key}\\s*=\\s*["']([^"']*)["']`, 'i'))?.[1];
  const alternate = links.find((attrs) => {
    const rel = attr(attrs, 'rel');
    return (!rel || rel === 'alternate') && attr(attrs, 'href');
  });
  const chosen = alternate ?? links.find((attrs) => attr(attrs, 'href'));
  return chosen ? decodeEntities(attr(chosen, 'href')) : null;
}

function isoDate(raw) {
  if (!raw) return undefined;
  const text = cleanText(raw);
  const time = Date.parse(text);
  if (Number.isNaN(time)) return undefined;
  return new Date(time).toISOString().slice(0, 10);
}

// Parse Atom (<entry>) or RSS 2.0 (<item>) text into normalized items.
export function parseFeedXml(xml, fallbackSource = 'feed') {
  const body = xml.replace(/<!--[\s\S]*?-->/g, '');
  const isAtom = /<feed\b/i.test(body);
  const blockName = isAtom ? 'entry' : 'item';
  const feedHead = body.split(new RegExp(`<${blockName}\\b`, 'i'))[0];
  const feedTitle = cleanText(tagContent(feedHead, 'title')) || fallbackSource;
  const blocks = [...body.matchAll(new RegExp(`<${blockName}\\b[^>]*>([\\s\\S]*?)</${blockName}>`, 'gi'))].map((m) => m[1]);
  const items = [];
  for (const block of blocks) {
    const title = cleanText(tagContent(block, 'title'));
    const url = isAtom ? atomLink(block) ?? cleanText(tagContent(block, 'id')) : cleanText(tagContent(block, 'link')) || cleanText(tagContent(block, 'guid'));
    if (!title || !url) continue;
    const summary = cleanText(isAtom ? tagContent(block, 'summary') ?? tagContent(block, 'content') : tagContent(block, 'description'));
    const publishedAt = isoDate(isAtom ? tagContent(block, 'published') ?? tagContent(block, 'updated') : tagContent(block, 'pubDate') ?? tagContent(block, 'dc:date'));
    items.push({ title, url, summary, publishedAt, source: feedTitle });
  }
  return items;
}

// Parse a local JSON array: [{ title, url, summary?, publishedAt?, source? }].
export function parseFeedJson(text, fallbackSource = 'json') {
  let data;
  try {
    data = JSON.parse(text);
  } catch (error) {
    throw new CandidateError(`Invalid JSON feed (${fallbackSource}): ${error.message}`);
  }
  if (!Array.isArray(data)) throw new CandidateError(`JSON feed must be an array: ${fallbackSource}`);
  return data.flatMap((entry) => {
    if (!entry || typeof entry.title !== 'string' || typeof entry.url !== 'string') return [];
    return [{
      title: entry.title.trim(),
      url: entry.url.trim(),
      summary: typeof entry.summary === 'string' ? entry.summary.trim() : '',
      publishedAt: typeof entry.publishedAt === 'string' ? entry.publishedAt.trim() : undefined,
      source: typeof entry.source === 'string' && entry.source.trim() ? entry.source.trim() : fallbackSource,
    }];
  });
}

export function parseFeedText(text, fallbackSource) {
  return /^\s*[[{]/.test(text) ? parseFeedJson(text, fallbackSource) : parseFeedXml(text, fallbackSource);
}

export function buildArxivUrl(query, max = DEFAULT_ARXIV_MAX) {
  const params = new URLSearchParams({
    search_query: query,
    start: '0',
    max_results: String(max),
    sortBy: 'submittedDate',
    sortOrder: 'descending',
  });
  return `https://export.arxiv.org/api/query?${params}`;
}

// Load one feed spec (http(s) URL via the injected fetch, or a local file path).
export async function loadFeed(spec, { fetchImpl, root = process.cwd() } = {}) {
  if (/^https?:\/\//i.test(spec)) {
    if (typeof fetchImpl !== 'function') throw new CandidateError(`No fetch implementation available for ${spec}`);
    const response = await fetchImpl(spec, { signal: AbortSignal.timeout(20000), headers: { accept: 'application/atom+xml, application/rss+xml, application/xml, application/json, text/xml' } });
    if (!response?.ok) throw new CandidateError(`Fetch failed for ${spec}: HTTP ${response?.status ?? 'unknown'}`);
    return parseFeedText(await response.text(), new URL(spec).hostname);
  }
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(spec)) throw new CandidateError(`Unsupported feed scheme: ${spec}`);
  const file = path.resolve(root, spec);
  let text;
  try {
    text = fs.readFileSync(file, 'utf8');
  } catch (error) {
    throw new CandidateError(`Cannot read feed file ${spec}: ${error.message}`);
  }
  return parseFeedText(text, path.basename(file));
}

// ---------------------------------------------------------------- corpus + triage

export function loadCorpus(root) {
  const readDir = (name) => {
    const dir = path.join(root, 'src/data', name);
    if (!fs.existsSync(dir)) return [];
    return fs.readdirSync(dir).filter((file) => file.endsWith('.json')).sort()
      .map((file) => JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8')));
  };
  const events = readDir('events');
  const companies = readDir('companies').filter((company) => company?.id && company?.name);
  const people = readDir('people');
  const citedUrls = new Map();
  for (const record of [...events, ...companies, ...people]) {
    for (const source of record.sources ?? []) {
      const key = source?.url && normalizeUrl(source.url);
      if (key && !citedUrls.has(key)) citedUrls.set(key, record.id);
    }
  }
  return { events, companies, citedUrls };
}

const tokens = (text) => new Set(text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').split(/\s+/).filter((token) => token.length > 2));

export function jaccard(a, b) {
  const left = tokens(a);
  const right = tokens(b);
  if (!left.size || !right.size) return 0;
  let intersection = 0;
  for (const token of left) if (right.has(token)) intersection += 1;
  return intersection / new Set([...left, ...right]).size;
}

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function findMentionedCompanies(text, companies) {
  const haystack = text.normalize('NFKC');
  return companies.filter((company) => {
    const name = company.name.normalize('NFKC').trim();
    if (name.length < 2) return false;
    return new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegExp(name)}(?![\\p{L}\\p{N}])`, 'iu').test(haystack);
  }).map((company) => company.id);
}

export function triageCandidates(items, corpus, { threshold = DEFAULT_DUPLICATE_THRESHOLD } = {}) {
  const candidates = [];
  const excludedCited = [];
  const excludedInput = [];
  const invalid = [];
  const seen = new Set();
  for (const item of items) {
    const key = normalizeUrl(item.url);
    if (!key) { invalid.push(item); continue; }
    const citedBy = corpus.citedUrls.get(key);
    if (citedBy) { excludedCited.push({ item, citedBy }); continue; }
    if (seen.has(key)) { excludedInput.push(item); continue; }
    seen.add(key);
    const text = `${item.title} ${item.summary ?? ''}`;
    let best = null;
    for (const event of corpus.events) {
      const score = Math.max(jaccard(text, `${event.headline} ${event.fact}`), jaccard(item.title, event.headline));
      if (score >= threshold && (!best || score > best.score)) best = { id: event.id, score };
    }
    candidates.push({
      ...item,
      normalizedUrl: key,
      mentionedCompanies: findMentionedCompanies(text, corpus.companies),
      possibleDuplicateOf: best ? { id: best.id, similarity: Number(best.score.toFixed(2)) } : null,
    });
  }
  return { candidates, excludedCited, excludedInput, invalid };
}

// ---------------------------------------------------------------- report

const oneLine = (text, max = 220) => {
  const flat = String(text ?? '').replace(/\s+/g, ' ').trim();
  return flat.length > max ? `${flat.slice(0, max - 1)}…` : flat;
};
const linkText = (text) => oneLine(text, 160).replace(/([[\]])/g, '\\$1');

export function renderReport({ date, inputs, total, result }) {
  const { candidates, excludedCited, excludedInput, invalid } = result;
  const flagged = candidates.filter((candidate) => candidate.possibleDuplicateOf).length;
  const lines = [
    `# Candidate triage ${date}`,
    '',
    'Manual research aid. These are unverified leads, not Golden records; triage them against `docs/GOLDEN.md`. Do not commit this file or add pending records to Golden.',
    '',
    '## Summary',
    '',
    `- Inputs: ${inputs.length ? inputs.map((input) => `\`${input}\``).join(', ') : 'none'}`,
    `- Items read: ${total}`,
    `- Excluded, URL already cited in Golden: ${excludedCited.length}`,
    `- Excluded, repeated within inputs: ${excludedInput.length}`,
    `- Excluded, invalid URL: ${invalid.length}`,
    `- Candidates: ${candidates.length} (possible duplicates: ${flagged})`,
    '',
    '## Candidates',
    '',
  ];
  if (!candidates.length) lines.push('_None._', '');
  for (const candidate of candidates) {
    lines.push(`- [ ] [${linkText(candidate.title)}](${candidate.url})`);
    lines.push(`  - Date: ${candidate.publishedAt ?? 'unknown'} · Source: ${oneLine(candidate.source, 80)}`);
    if (candidate.mentionedCompanies.length) lines.push(`  - Mentioned companies (hint only): ${candidate.mentionedCompanies.join(', ')}`);
    if (candidate.possibleDuplicateOf) lines.push(`  - ⚠ Possible duplicate of event \`${candidate.possibleDuplicateOf.id}\` (similarity ${candidate.possibleDuplicateOf.similarity.toFixed(2)})`);
    if (candidate.summary) lines.push(`  - ${oneLine(candidate.summary)}`);
  }
  if (excludedCited.length) {
    lines.push('', '## Excluded: already cited', '');
    for (const { item, citedBy } of excludedCited) lines.push(`- ${item.url} (cited by \`${citedBy}\`)`);
  }
  lines.push('');
  return lines.join('\n');
}

// ---------------------------------------------------------------- CLI

export const USAGE = `Usage: node tools/candidates.mjs [options]

  --feed=<url|file>        Atom/RSS XML or local JSON array (repeatable)
  --arxiv-query=<query>    Query the arXiv Atom API (explicit opt-in network use)
  --arxiv-max=<n>          Max arXiv results (default ${DEFAULT_ARXIV_MAX})
  --threshold=<0-1>        Duplicate similarity threshold (default ${DEFAULT_DUPLICATE_THRESHOLD})
  --dry-run                Print the report to stdout only (default)
  --write                  Also write .research/candidates-<YYYY-MM-DD>.md
  --out=<path>             With --write: alternate file; must resolve inside .research/
  --help                   Show this help
`;

export function parseArgs(argv) {
  const options = { feeds: [], arxivQueries: [], arxivMax: DEFAULT_ARXIV_MAX, threshold: DEFAULT_DUPLICATE_THRESHOLD, write: false, dryRun: false, out: null, help: false };
  for (const arg of argv) {
    const [flag, ...rest] = arg.split('=');
    const value = rest.join('=');
    const needValue = () => { if (!value) throw new CandidateError(`${flag} requires a value`); return value; };
    switch (flag) {
      case '--feed': options.feeds.push(needValue()); break;
      case '--arxiv-query': options.arxivQueries.push(needValue()); break;
      case '--arxiv-max': {
        const max = Number(needValue());
        if (!Number.isInteger(max) || max < 1 || max > 200) throw new CandidateError('--arxiv-max must be an integer from 1 to 200');
        options.arxivMax = max;
        break;
      }
      case '--threshold': {
        const threshold = Number(needValue());
        if (!(threshold > 0 && threshold <= 1)) throw new CandidateError('--threshold must be a number above 0 and at most 1');
        options.threshold = threshold;
        break;
      }
      case '--dry-run': options.dryRun = true; break;
      case '--write': options.write = true; break;
      case '--out': options.out = needValue(); break;
      case '--help': case '-h': options.help = true; break;
      default: throw new CandidateError(`Unknown argument: ${arg}`);
    }
  }
  if (options.write && options.dryRun) throw new CandidateError('--write and --dry-run are mutually exclusive');
  if (options.out && !options.write) throw new CandidateError('--out requires --write');
  return options;
}

// Returns the report text; writes only with options.write, after the path guard.
export async function runCandidates(argv, { root, fetchImpl = globalThis.fetch, now = new Date(), stdout = process.stdout } = {}) {
  const options = parseArgs(argv);
  if (options.help) { stdout.write(USAGE); return { report: '', outputPath: null }; }
  if (!options.feeds.length && !options.arxivQueries.length) throw new CandidateError(`No input: pass --feed=<url|file> or --arxiv-query=<query>\n\n${USAGE}`);
  const date = now.toISOString().slice(0, 10);
  // Guard first: nothing is read or fetched when the destination is unacceptable.
  const outputPath = options.write ? resolveResearchOutput(root, options.out ?? path.join(RESEARCH_DIR, `candidates-${date}.md`)) : null;

  const specs = [...options.feeds, ...options.arxivQueries.map((query) => buildArxivUrl(query, options.arxivMax))];
  const items = [];
  for (const spec of specs) items.push(...await loadFeed(spec, { fetchImpl, root }));
  const result = triageCandidates(items, loadCorpus(root), { threshold: options.threshold });
  const report = renderReport({ date, inputs: [...options.feeds, ...options.arxivQueries.map((query) => `arxiv:${query}`)], total: items.length, result });
  if (outputPath) {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, report);
    stdout.write(`Wrote ${path.relative(root, outputPath)} (${result.candidates.length} candidates)\n`);
  } else {
    stdout.write(report);
  }
  return { report, outputPath, result };
}
