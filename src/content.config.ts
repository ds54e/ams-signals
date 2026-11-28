import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { companySchema, eventSchema, personSchema } from './lib/golden-schema.mjs';
import { analogSchema, catalogSlug } from './lib/analog/schema';
import { digitalSchema, catalogSlug as digitalSlug } from './lib/digital/schema';

import { labSchema, catalogSlug as labSlug } from './lib/lab/schema';

const events = defineCollection({
  loader: glob({
    pattern: '**/*.json',
    base: './src/data/events',
    generateId: ({ entry }) => entry.replace(/\.json$/, ''),
  }),
  schema: eventSchema,
});

const companies = defineCollection({
  loader: glob({
    pattern: '**/*.json',
    base: './src/data/companies',
    generateId: ({ entry }) => entry.replace(/\.json$/, ''),
  }),
  schema: companySchema,
});

const people = defineCollection({
  loader: glob({
    pattern: '**/*.json',
    base: './src/data/people',
    generateId: ({ entry }) => entry.replace(/\.json$/, ''),
  }),
  schema: personSchema,
});

const analog = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/analog',
    generateId: ({ entry }) => catalogSlug.parse(entry.replace(/\.md$/, '')),
  }),
  schema: analogSchema,
});

const digital = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/digital',
    generateId: ({ entry }) => digitalSlug.parse(entry.replace(/\.md$/, '')),
  }),
  schema: digitalSchema,
});

const lab = defineCollection({
  loader: glob({
    pattern: '*.md',
    base: './src/content/lab',
    generateId: ({ entry }) => labSlug.parse(entry.replace(/\.md$/, '')),
  }),
  schema: labSchema,
});

export const collections = { events, companies, people, analog, digital, lab };
