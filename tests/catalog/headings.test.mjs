import assert from 'node:assert/strict';
import test from 'node:test';
import { spawnSync } from 'node:child_process';
import {
  STANDARD_HEADINGS,
  extractHeadings,
  isDatedHeading,
  isStandardHeading,
  lintCatalogHeadings,
  lintHeadings,
} from '../../tools/lint-catalog-headings.mjs';

const article = (body) => `---\nname: "Example"\n---\n\n${body}\n`;

test('standard headings are the five public detail-page sections', () => {
  assert.deepEqual(STANDARD_HEADINGS, ['Scope and limits', 'Implementation', 'Maintenance evidence', 'Development provenance', 'Selection boundary']);
  for (const heading of STANDARD_HEADINGS) assert.equal(isStandardHeading(heading), true);
  assert.equal(isStandardHeading('Reviewed maintenance'), false);
  assert.equal(isStandardHeading('scope and limits'), false);
});

test('dated review headings are detected', () => {
  assert.equal(isDatedHeading('November 28, 2026 implementation review'), true);
  assert.equal(isDatedHeading('Reviewed implementation update, November 25, 2026'), true);
  assert.equal(isDatedHeading('November implementation review'), true);
  assert.equal(isDatedHeading('Review of limits 2026-11-28'), true);
  assert.equal(isDatedHeading('Maintenance evidence'), false);
});

test('a clean article produces no warnings and body without headings is tolerated', () => {
  assert.deepEqual(lintHeadings(article('### Scope and limits\n\nText.\n\n### Implementation\n\nText.')), []);
  assert.deepEqual(lintHeadings(article('Plain body [Evidence](#source-code).')), []);
});

test('non-standard, dated, wrong-level and duplicate headings warn', () => {
  const warnings = lintHeadings(article([
    '## Scope and limits', '', 'A.', '',
    '### Reviewed maintenance', '', 'B.', '',
    '### November 28, 2026 implementation review', '', 'C.', '',
    '### Scope and limits', '', 'D.',
  ].join('\n')));
  assert.deepEqual(warnings, [
    'heading level 2 for "Scope and limits" (expected 3)',
    'non-standard heading "Reviewed maintenance"',
    'dated review heading "November 28, 2026 implementation review"',
    'duplicate heading "Scope and limits"',
  ]);
});

test('frontmatter and fenced code are not scanned for headings', () => {
  const markdown = '---\nname: "# Not a heading"\n---\n\n```\n### Fake\n```\n\n### Implementation\n\nText.\n';
  assert.deepEqual(extractHeadings(markdown).map((heading) => heading.text), ['Implementation']);
});

test('current catalog has no heading warnings and --strict exits 0', () => {
  assert.deepEqual(lintCatalogHeadings(), []);
  const result = spawnSync(process.execPath, ['tools/lint-catalog-headings.mjs', '--strict'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.match(result.stdout, /0 warnings/);
});
