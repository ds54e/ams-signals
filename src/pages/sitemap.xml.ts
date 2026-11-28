import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { companyLastmod, eventLastmod, maxDate, personLastmod } from '../lib/lastmod';
import { sitePath } from '../lib/paths';

// Indexable HTML URLs are derived from the configured deployment target (`site` + base), never
// from a hard-coded production origin. Ordering is fixed and IDs are sorted by
// plain code-unit comparison so the output is byte-stable across environments. Each `<lastmod>` is a
// deterministic source date (see src/lib/lastmod.ts), never the build time.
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
  const eventsFor = (field: 'companies' | 'people', id: string) =>
    events.filter((event) => event.data[field].includes(id));
  const byId = <T extends { data: { id: string } }>(entries: T[]) => [...entries]
    .sort((left, right) => compareIds(left.data.id, right.data.id));
  const bySlug = <T extends { id: string }>(entries: T[]) => [...entries]
    .sort((left, right) => compareIds(left.id, right.id));

  type Item = { path: string; lastmod?: string };
  const listing = (path: string, children: Item[]): Item[] => [
    { path, lastmod: maxDate(children.map((child) => child.lastmod)) },
    ...children,
  ];
  const eventItems = byId(events).map((event) => ({
    path: sitePath(`events/${event.data.id}/`),
    lastmod: eventLastmod(event.data),
  }));
  const catalogItems = (domain: string, entries: { id: string; data: { reviewedAt: string } }[]) =>
    listing(sitePath(`${domain}/`), bySlug(entries).map((entry) => ({
      path: sitePath(`${domain}/${entry.id}/`),
      lastmod: entry.data.reviewedAt,
    })));
  const companyItems = byId(companies)
    .map((company) => ({ company, linked: eventsFor('companies', company.data.id) }))
    .filter(({ linked }) => linked.length > 0)
    .map(({ company, linked }) => ({
      path: sitePath(`companies/${company.data.id}/`),
      lastmod: companyLastmod(company.data, linked.map((event) => event.data)),
    }));
  const personItems = byId(people)
    .map((person) => ({ person, linked: eventsFor('people', person.data.id) }))
    .filter(({ linked }) => linked.length > 0)
    .map(({ person, linked }) => ({
      path: sitePath(`people/${person.data.id}/`),
      lastmod: personLastmod(linked.map((event) => event.data)),
    }));

  // Home and the Timeline have no single owning record, so they carry no `<lastmod>`.
  const items: Item[] = [
    { path: sitePath('') },
    { path: sitePath('timeline/') },
    ...listing(sitePath('events/'), eventItems),
    ...catalogItems('analog', analog),
    ...catalogItems('digital', digital),
    ...catalogItems('lab', lab),
    // Directory pages come before their detail pages in the existing order.
    { path: sitePath('companies/'), lastmod: maxDate(companyItems.map((item) => item.lastmod)) },
    { path: sitePath('people/'), lastmod: maxDate(personItems.map((item) => item.lastmod)) },
    ...companyItems,
    ...personItems,
  ];

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...items.map(({ path, lastmod }) => `  <url><loc>${new URL(path, origin).href}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
