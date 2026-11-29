import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { coreAreasForBase, contentAreas, docsOnly, impactForBase } from '../../tools/ci-impact.mjs';
import { auditDocs } from '../../tools/check-docs.mjs';

const data = [
  'src/content/analog/ngspice.md',
  'src/content/digital/xezim.md',
  'src/content/lab/example.md',
  'src/data/events/example.json',
  'src/data/companies/example.json',
  'src/data/people/example.json',
  'src/data/analog-activity.json',
  'src/data/digital-activity.json',
  'src/data/lab-activity.json',
];

const docs = [
  'README.md',
  'AGENTS.md',
  'PROJECT_CONTEXT.md',
  'RELEASING.md',
  'docs/TESTING.md',
  'docs/catalog/CONTRACT.md',
  'src/data/AGENTS.md',
  'src/lib/analog/AGENTS.md',
  '.agents/skills/ams-signals-analytics/SKILL.md',
];

test('only known factual data and catalog records qualify for core regression', () => {
  assert.deepEqual(contentAreas(data), ['analog', 'digital', 'golden', 'lab']);
  assert.deepEqual(contentAreas([data[0], data[6], data[8]]), ['analog', 'lab']);
  assert.deepEqual(contentAreas([data[3], data[4]]), ['golden']);
  assert.equal(contentAreas([]), null);
  for (const candidate of [
    'src/content.config.ts', 'src/content/analog/AGENTS.md',
    'src/content/analog/subdir/example.md', 'src/data/events/README.md',
    'src/scripts/catalog.ts', 'src/pages/index.astro', 'src/styles/global.css',
    'src/pages/analog/[slug].astro', 'src/components/CatalogProject.astro',
    'package-lock.json', '.github/workflows/ci.yml', 'docs/TESTING.md',
    'tests/smoke/catalog-index.ts', 'public/example.json', 'tools/ci-impact.mjs',
  ]) {
    assert.equal(contentAreas([...data, candidate]), null, candidate);
  }
});

test('only non-build documentation and guidance files qualify for docs-only checks', () => {
  assert.equal(docsOnly(docs), true);
  assert.equal(docsOnly([]), false);
  for (const candidate of [
    'src/content/analog/ngspice.md',
    'src/content/analog/AGENTS.md',
    'src/content/digital/README.md',
    'src/data/events/example.json',
    'src/lib/source-kinds.mjs',
    '.github/workflows/ci.yml',
    'package.json',
    'docs/TESTING.txt',
    'tools/check-docs.mjs',
  ]) {
    assert.equal(docsOnly([...docs, candidate]), false, candidate);
  }
  const base = 'c'.repeat(40);
  assert.deepEqual(impactForBase(base, () => docs.join('\0') + '\0'), { mode: 'docs', areas: null });
  assert.deepEqual(impactForBase(base, () => `${docs[0]}\0${data[0]}\0`), { mode: 'full', areas: null });
  assert.deepEqual(impactForBase(base, () => `${data[0]}\0`), { mode: 'core', areas: ['analog'] });
});

test('auditDocs catches broken local links, missing anchors and trailing whitespace', () => {
  const dir = mkdtempSync(path.join(tmpdir(), 'ams-docs-audit-'));
  try {
    mkdirSync(path.join(dir, 'docs'), { recursive: true });
    writeFileSync(path.join(dir, 'README.md'), '# Top\n\nSee [Guide](docs/GUIDE.md#valid-section).\n');
    writeFileSync(path.join(dir, 'docs/GUIDE.md'), '# Guide\n\n## Valid section\n\nBody.\n');
    assert.deepEqual(auditDocs(dir, ['README.md', 'docs/GUIDE.md']).errors, []);

    writeFileSync(path.join(dir, 'README.md'), '# Top\n\n[Missing](docs/NOPE.md) [BadAnchor](docs/GUIDE.md#nope) \n');
    const { errors } = auditDocs(dir, ['README.md', 'docs/GUIDE.md']);
    assert.ok(errors.some((e) => e.includes('broken local link')), errors.join('\n'));
    assert.ok(errors.some((e) => e.includes('missing heading anchor')), errors.join('\n'));
    assert.ok(errors.some((e) => e.includes('trailing whitespace')), errors.join('\n'));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('empty history, missing base, invalid base and diff failure select full regression', () => {
  const base = 'a'.repeat(40);
  assert.deepEqual(coreAreasForBase(base, () => data.join('\0') + '\0'), ['analog', 'digital', 'golden', 'lab']);
  assert.equal(coreAreasForBase(base, () => ''), null);
  assert.equal(coreAreasForBase(base, () => data[0]), null);
  assert.equal(coreAreasForBase(base, () => { throw new Error('shallow history'); }), null);
  assert.equal(coreAreasForBase('0'.repeat(40)), null);
  assert.equal(coreAreasForBase(undefined), null);
  assert.equal(coreAreasForBase('--help'), null);
});

test('diff is NUL-delimited and renames are checked as additions and deletions', () => {
  const base = 'b'.repeat(40);
  const diff = (command, args) => {
    assert.equal(command, 'git');
    assert.deepEqual(args, ['diff', '--name-only', '--no-renames', '-z', base, 'HEAD']);
    return 'src/content/analog/old.md\0src/pages/new.astro\0';
  };
  assert.equal(coreAreasForBase(base, diff), null);
});
