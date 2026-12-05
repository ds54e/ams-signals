import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Warning-only lint for Markdown body headings of the Analog, Digital and Lab catalogs.
// Repository review notes keep a consistent structure, so every body heading must be one of
// the standard `###` headings, appear at most once per article and never be a dated review title.

export const DOMAINS = ['analog', 'digital', 'lab'];
export const STANDARD_HEADINGS = [
  'Scope and limits',
  'Implementation',
  'Maintenance evidence',
  'Development provenance',
  'Selection boundary',
];
export const STANDARD_LEVEL = 3;

const MONTHS = 'January|February|March|April|May|June|July|August|September|October|November|December';
const DATED_HEADING = new RegExp(`\\b(?:${MONTHS})\\b|\\b20\\d{2}(?:-\\d{2}(?:-\\d{2})?)?\\b`);

export function isStandardHeading(text) {
  return STANDARD_HEADINGS.includes(text);
}

export function isDatedHeading(text) {
  return DATED_HEADING.test(text);
}

export function bodyOf(markdown) {
  const match = markdown.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/);
  return match ? markdown.slice(match[0].length) : markdown;
}

export function extractHeadings(markdown) {
  const headings = [];
  let fence = null;
  for (const [index, line] of bodyOf(markdown).split(/\r?\n/).entries()) {
    const marker = line.match(/^\s*(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence = marker[1][0];
      else if (marker[1][0] === fence) fence = null;
      continue;
    }
    if (fence) continue;
    const heading = line.match(/^(#{1,6})[ \t]+(.*?)[ \t#]*$/);
    if (heading) headings.push({ level: heading[1].length, text: heading[2], line: index + 1 });
  }
  return headings;
}

export function lintHeadings(markdown) {
  const warnings = [];
  const seen = new Map();
  for (const { level, text } of extractHeadings(markdown)) {
    if (isDatedHeading(text)) warnings.push(`dated review heading "${text}"`);
    else if (!isStandardHeading(text)) warnings.push(`non-standard heading "${text}"`);
    if (level !== STANDARD_LEVEL) warnings.push(`heading level ${level} for "${text}" (expected ${STANDARD_LEVEL})`);
    if (seen.has(text)) warnings.push(`duplicate heading "${text}"`);
    seen.set(text, true);
  }
  return warnings;
}

export function lintCatalogHeadings(root = process.cwd()) {
  const results = [];
  for (const domain of DOMAINS) {
    const dir = path.join(root, 'src/content', domain);
    for (const name of fs.readdirSync(dir).filter((file) => file.endsWith('.md')).sort()) {
      const file = path.join('src/content', domain, name);
      const markdown = fs.readFileSync(path.join(root, file), 'utf8');
      for (const message of lintHeadings(markdown)) results.push({ file, message });
    }
  }
  return results;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const strict = process.argv.includes('--strict');
  const results = lintCatalogHeadings();
  for (const { file, message } of results) console.warn(`warning: ${file}: ${message}`);
  console.log(`catalog heading lint: ${results.length} warnings`);
  if (strict && results.length) process.exit(1);
}
