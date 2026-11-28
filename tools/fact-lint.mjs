import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Golden fact lint: wording checks the schema cannot express. Hiring detection is driven by the
// structured `sources[].kind` (src/lib/source-kinds.mjs); the historical URL/text heuristics only
// cover sources recorded before `kind` existed. Exports are pure so tests can call them directly;
// running the file lints src/data/events below the working directory.

export const inferencePatterns = [
  /\blikely\b/i,
  /\bprobably\b/i,
  /\bappears to\b/i,
  /\bseems to\b/i,
  /\bsuggests that\b/i,
  /\bmay indicate\b/i,
  /\bwe (?:believe|think)\b/i,
  /\bis (?:mature|advanced|leading)\b/i,
];

/** Words that keep a hiring fact anchored to what a job posting is: a posted or listed role. */
export const hiringModalityPattern = /\b(?:posted|posts|posting|postings|listed|lists|listing|listings|roles?|job (?:posting|description|listing)s?|positions?|careers?(?: site| page)?|internships?|co-ops?|requisitions?)\b/i;

const hiringSourceTextPatterns = [
  /\b(?:careers?|job)[ -]?(?:site|page|posting|description|listing)\b/i,
  /\b(?:recruit(?:ing|ment)|requisition|hiring)\b/i,
  /\b(?:posts?|posted|lists?|listed|advertises?|advertised|seeks?|sought)\b[^.!?\n]{0,120}\b(?:jobs?|roles?|positions?|intern(?:ship)?s?)\b/i,
];

/** Legacy URL heuristic for a source without a structured `kind`. */
export function isHiringSourceUrl(url) {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.toLowerCase();
    const pathname = decodeURIComponent(parsed.pathname).toLowerCase();

    return /(^|\.)(?:jobs|careers)\./.test(hostname)
      || hostname.includes('workdayjobs.com')
      || (hostname === 'workforcenow.adp.com' && pathname.includes('/recruitment/'))
      || /\/(?:jobs?|careers?|recruitment|requisitions?)(?:\/|$)/.test(pathname);
  } catch {
    return false;
  }
}

/** Legacy fallback: organizational Event whose untyped sources look like hiring material. */
function isLegacyHiringSignal(data, untypedSources) {
  if (data.kind !== 'organizational' || untypedSources.length === 0) return false;
  const sourceText = [
    data.headline,
    ...untypedSources.flatMap((source) => [source.title, source.summary]),
  ].filter(Boolean).join('\n');
  return hiringSourceTextPatterns.some((pattern) => pattern.test(sourceText))
    || untypedSources.some((source) => isHiringSourceUrl(source.url));
}

/**
 * Whether an Event rests on job-posting evidence. Any `kind: job-posting` source decides it;
 * typed sources of other kinds never trigger it; only sources without `kind` use the legacy
 * URL/text heuristics.
 */
export function isHiringSignal(data) {
  const sources = Array.isArray(data?.sources) ? data.sources : [];
  if (sources.some((source) => source?.kind === 'job-posting')) return true;
  return isLegacyHiringSignal(data, sources.filter((source) => !source?.kind));
}

// Date bases that only a patent record can establish.
const patentOnlyDateBases = new Set(['filed', 'granted']);

/** Every fact-lint issue of one Event record, as messages without the filename. */
export function lintEvent(data) {
  const issues = [];
  const fact = typeof data?.fact === 'string' ? data.fact : '';
  for (const pattern of inferencePatterns) {
    if (pattern.test(fact)) issues.push(`fact contains inference-like wording matching ${pattern}.`);
  }
  if (isHiringSignal(data) && !hiringModalityPattern.test(fact)) {
    issues.push('hiring facts should preserve source modality (for example, “posted a role…”).');
  }
  (Array.isArray(data?.sources) ? data.sources : []).forEach((source, index) => {
    if (patentOnlyDateBases.has(source?.dateBasis) && source?.kind !== 'patent') {
      issues.push(`source ${index} uses dateBasis ${source.dateBasis}, which only a patent source can establish.`);
    }
  });
  return issues;
}

/** Lints every Event JSON file directly inside `dir`; returns `{ files, errors }`. */
export function lintEventDirectory(dir) {
  const files = fs.readdirSync(dir).filter((name) => name.endsWith('.json')).sort();
  const errors = [];
  for (const file of files) {
    const data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    for (const issue of lintEvent(data)) errors.push(`${file}: ${issue}`);
  }
  return { files, errors };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { files, errors } = lintEventDirectory(path.join(process.cwd(), 'src/data/events'));
  if (errors.length) {
    console.error(`Fact lint failed with ${errors.length} issue(s):`);
    for (const error of errors) console.error(`- ${error}`);
    process.exit(1);
  }
  console.log(`Fact lint passed for ${files.length} events.`);
}
