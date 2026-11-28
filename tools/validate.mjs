import fs from 'node:fs';
import path from 'node:path';
import { validateGoldenCorpus } from '../src/lib/golden-schema.mjs';

const root = process.cwd();
const errors = [];
const readJsonDir = (relative) => {
  const dir = path.join(root, relative);
  if (!fs.existsSync(dir)) return [];
  // Astro's recursive glob must not admit records that the flat CLI readers skip.
  const rejectNestedJson = (directory) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const filename = path.join(directory, entry.name);
      if (entry.isDirectory()) rejectNestedJson(filename);
      else if (directory !== dir && entry.name.endsWith('.json')) {
        errors.push(`${path.relative(root, filename)}: Golden JSON records must be directly inside ${relative}.`);
      }
    }
  };
  rejectNestedJson(dir);
  return fs.readdirSync(dir)
    .filter((name) => name.endsWith('.json'))
    .map((name) => ({ name, data: JSON.parse(fs.readFileSync(path.join(dir, name), 'utf8')) }));
};

const companies = readJsonDir('src/data/companies');
const people = readJsonDir('src/data/people');
const events = readJsonDir('src/data/events');
errors.push(...validateGoldenCorpus({ companies, people, events }));

if (errors.length) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`Validated ${events.length} events, ${companies.length} companies, and ${people.length} people.`);
