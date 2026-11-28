// Manual research helper: triage feed items against the Golden corpus.
// Default is a stdout dry run; --write saves to the git-ignored .research/ only.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CandidateError, runCandidates } from './lib/candidates.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

try {
  await runCandidates(process.argv.slice(2), { root });
} catch (error) {
  console.error(error instanceof CandidateError ? `candidates: ${error.message}` : error);
  process.exitCode = 1;
}
