import { readFile } from 'node:fs/promises';
import { readCatalogProjects } from './lib/catalog-input.mjs';
import { readGoldenCompanyIds } from './lib/golden-company-ids.mjs';
import { validateCatalogRelations } from '../src/lib/catalog-relations.ts';
import { validateCatalog, validateActivity } from '../src/lib/lab/schema.ts';

const projects = await readCatalogProjects(new URL('../src/content/lab/', import.meta.url), { recursive: true });
validateCatalog(projects);
const relationCount = validateCatalogRelations('lab', projects, await readGoldenCompanyIds());
const activity = validateActivity(projects, JSON.parse(await readFile(new URL('../src/data/lab-activity.json', import.meta.url), 'utf8')));
console.log(`Validated ${projects.length} independent Lab projects; activity snapshot ${activity.reviewedAt} covers twelve months; ${relationCount} source-grounded Company relations.`);
