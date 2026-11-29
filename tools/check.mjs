// Deterministic check orchestrator for `npm run check`.
// Runs independent read-only validators and post-build audits in parallel without
// dropping or reordering any required verification stage.
import { spawn } from 'node:child_process';
import path from 'node:path';

const astroBin = path.join(process.cwd(), 'node_modules', '.bin', 'astro');

function runTask(label, command, args) {
  return new Promise((resolve) => {
    const child = spawn(command, args, {
      env: process.env,
      stdio: ['ignore', 'pipe', 'pipe'],
    });
    const out = [];
    const err = [];
    child.stdout.on('data', (chunk) => out.push(chunk));
    child.stderr.on('data', (chunk) => err.push(chunk));
    child.on('error', (error) => {
      resolve({ label, code: 1, stdout: Buffer.concat(out).toString('utf8'), stderr: `${Buffer.concat(err).toString('utf8')}\n${error.message}` });
    });
    child.on('close', (code) => {
      resolve({ label, code: code ?? 1, stdout: Buffer.concat(out).toString('utf8'), stderr: Buffer.concat(err).toString('utf8') });
    });
  });
}

async function runParallel(tasks) {
  const results = await Promise.all(tasks.map(([label, cmd, args]) => runTask(label, cmd, args)));
  let failed = false;
  for (const result of results) {
    if (result.stdout) process.stdout.write(result.stdout);
    if (result.stderr) process.stderr.write(result.stderr);
    if (result.code !== 0) {
      console.error(`Check failed: ${result.label} (exit ${result.code})`);
      failed = true;
    }
  }
  if (failed) process.exit(1);
}

function runStreaming(label, command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { env: process.env, stdio: 'inherit' });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${label} failed with exit code ${code}`));
    });
  });
}

// Stage 1: Independent read-only corpus and catalog validators.
await runParallel([
  ['validate', process.execPath, ['tools/validate.mjs']],
  ['fact-lint', process.execPath, ['tools/fact-lint.mjs']],
  ['duplicate-check', process.execPath, ['tools/duplicate-check.mjs']],
  ['validate-analog', process.execPath, ['tools/validate-analog.mjs']],
  ['validate-digital', process.execPath, ['tools/validate-digital.mjs']],
  ['validate-lab', process.execPath, ['tools/validate-lab.mjs']],
  ['check-docs', process.execPath, ['tools/check-docs.mjs']],
]);

// Stage 2: Deterministic Node contract suite.
await runStreaming('test:contracts', process.execPath, ['--test', 'tests/**/*.test.{ts,mjs}']);

// Stage 3: Static site build.
await runStreaming('astro build', astroBin, ['build']);

// Stage 4: Independent read-only post-build audits over dist/.
await runParallel([
  ['internal-link-check', process.execPath, ['tools/internal-link-check.mjs']],
  ['check-indexing', process.execPath, ['tools/check-indexing.mjs']],
  ['check-analytics', process.execPath, ['tools/check-analytics.mjs']],
]);
