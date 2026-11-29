// An allowlist, not an exclusion list: unknown paths, unavailable history and
// ambiguous changes always require the full browser regression.
import { execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const catalogRecord = /^src\/content\/(analog|digital|lab)\/(?!AGENTS\.md$|README\.md$)[^/]+\.md$/;
const catalogActivity = /^src\/data\/(analog|digital|lab)-activity\.json$/;
const goldenRecord = /^src\/data\/(?:events|companies|people)\/[^/]+\.json$/;
const docsPatterns = [
  /^(?:AGENTS|PROJECT_CONTEXT|README|RELEASING)\.md$/,
  /^docs\/(?:[^/]+\/)*[^/]+\.md$/,
  /^src\/(?:data|lib\/(?:analog|digital|lab))\/AGENTS\.md$/,
  /^\.agents\/skills\/[^/]+\/SKILL\.md$/,
];

export function contentAreas(paths) {
  const areas = new Set();
  for (const path of paths) {
    const area = catalogRecord.exec(path)?.[1] ?? catalogActivity.exec(path)?.[1]
      ?? (goldenRecord.test(path) ? 'golden' : null);
    if (!area) return null;
    areas.add(area);
  }
  return areas.size > 0 ? [...areas].sort() : null;
}

export function docsOnly(paths) {
  return paths.length > 0 && paths.every((path) => docsPatterns.some((pattern) => pattern.test(path)));
}

function changedPathsForBase(base, diff = execFileSync) {
  if (!/^[a-f0-9]{40}$/.test(base ?? '') || /^0+$/.test(base)) return null;
  try {
    const output = diff('git', ['diff', '--name-only', '--no-renames', '-z', base, 'HEAD'], {
      encoding: 'utf8',
      maxBuffer: 8 * 1024 * 1024,
      stdio: ['ignore', 'pipe', 'ignore'],
    });
    if (!output.endsWith('\0')) return null;
    const paths = output.slice(0, -1).split('\0').filter(Boolean);
    return paths.length > 0 ? paths : null;
  } catch {
    return null;
  }
}

export function coreAreasForBase(base, diff = execFileSync) {
  const paths = changedPathsForBase(base, diff);
  return paths ? contentAreas(paths) : null;
}

export function impactForBase(base, diff = execFileSync) {
  const paths = changedPathsForBase(base, diff);
  if (!paths) return { mode: 'full', areas: null };
  if (docsOnly(paths)) return { mode: 'docs', areas: null };
  const areas = contentAreas(paths);
  if (areas) return { mode: 'core', areas };
  return { mode: 'full', areas: null };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { mode, areas } = impactForBase(process.argv[2]);
  console.log(`scope=${mode}`);
  console.log(`docs_only=${mode === 'docs'}`);
  console.log(`core_only=${mode === 'core'}`);
  if (mode === 'core' && areas) console.log(`core_grep=@core-(common|${areas.join('|')})(?:$|\\s)`);
}
