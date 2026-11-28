import { readdir, readFile } from 'node:fs/promises';

// Canonical Golden Company IDs, read directly from the factual corpus (never modified by catalog work).
export async function readGoldenCompanyIds() {
  const directory = new URL('../../src/data/companies/', import.meta.url);
  const files = (await readdir(directory)).filter((file) => file.endsWith('.json'));
  return Promise.all(files.map(async (file) => JSON.parse(await readFile(new URL(file, directory), 'utf8')).id));
}
