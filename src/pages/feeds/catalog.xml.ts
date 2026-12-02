import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { renderAtomFeed, sortCatalogForFeed } from '../../lib/feeds';
import { sitePath } from '../../lib/paths';

const DOMAINS = ['analog', 'digital', 'lab'] as const;
const DOMAIN_TITLES = { analog: 'Analog', digital: 'Digital', lab: 'Lab' } as const;

// Atom 1.0 feed of every Analog, Digital and Lab catalog project by `addedAt`. `reviewedAt` is
// routine review churn, so it is neither a sort key nor the entry `<updated>` value.
export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL('http://localhost');
  const absolute = (path: string) => new URL(sitePath(path), origin).href;
  const collections = await Promise.all(DOMAINS.map((domain) => getCollection(domain)));
  const projects = sortCatalogForFeed(DOMAINS.flatMap((domain, index) => collections[index].map((entry) => ({
    domain,
    slug: entry.id,
    addedAt: entry.data.addedAt,
    name: entry.data.name,
    description: entry.data.description,
  }))));

  const body = renderAtomFeed({
    id: absolute('feeds/catalog.xml'),
    title: 'AMS Signals — Catalog',
    subtitle: 'Projects newly added to the Analog, Digital and Lab catalogs.',
    selfHref: absolute('feeds/catalog.xml'),
    alternateHref: absolute(''),
    entries: projects.map((project) => ({
      id: absolute(`${project.domain}/#${project.slug}--name`),
      title: `${project.name} · ${DOMAIN_TITLES[project.domain]}`,
      href: absolute(`${project.domain}/#${project.slug}--name`),
      published: project.addedAt,
      updated: project.addedAt,
      summary: project.description,
      category: project.domain,
    })),
  });

  return new Response(body, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
};
