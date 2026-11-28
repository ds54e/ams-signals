import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { sitePath } from '../lib/paths';

// Indexable HTML URLs are derived from the configured deployment target (`site` + base), never
// from a hard-coded production origin. Ordering is fixed and IDs are sorted by
// plain code-unit comparison so the output is byte-stable across environments.
const compareIds = (left: string, right: string) => (left < right ? -1 : left > right ? 1 : 0);

export const GET: APIRoute = async ({ site }) => {
  const [events, companies, people, analog, digital, lab] = await Promise.all([
    getCollection('events'),
    getCollection('companies'),
    getCollection('people'),
    getCollection('analog'),
    getCollection('digital'),
    getCollection('lab'),
  ]);

  const origin = site ?? new URL('http://localhost');
  // Empty entity views remain available to readers, but are not search results.
  const activeCompanies = new Set(events.flatMap((event) => event.data.companies));
  const activePeople = new Set(events.flatMap((event) => event.data.people));
  const ids = (entries: { data: { id: string } }[]) => entries
    .map((entry) => entry.data.id)
    .sort(compareIds);
  const slugs = (entries: { id: string }[]) => entries
    .map((entry) => entry.id)
    .sort(compareIds);

  const paths = [
    sitePath(''),
    sitePath('timeline/'),
    sitePath('events/'),
    ...ids(events).map((id) => sitePath(`events/${id}/`)),
    sitePath('analog/'),
    ...slugs(analog).map((slug) => sitePath(`analog/${slug}/`)),
    sitePath('digital/'),
    ...slugs(digital).map((slug) => sitePath(`digital/${slug}/`)),
    sitePath('lab/'),
    ...slugs(lab).map((slug) => sitePath(`lab/${slug}/`)),
    sitePath('companies/'),
    sitePath('people/'),
    ...ids(companies.filter((entry) => activeCompanies.has(entry.data.id))).map((id) => sitePath(`companies/${id}/`)),
    ...ids(people.filter((entry) => activePeople.has(entry.data.id))).map((id) => sitePath(`people/${id}/`)),
  ];

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...paths.map((entry) => `  <url><loc>${new URL(entry, origin).href}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
