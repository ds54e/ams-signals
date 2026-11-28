import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { EVENTS_FEED_LIMIT, renderAtomFeed, sortEventsForFeed } from '../../lib/feeds';
import { sitePath } from '../../lib/paths';

// Atom 1.0 feed of the newest Golden Events by `addedAt` (the date each entered the corpus).
export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL('http://localhost');
  const absolute = (path: string) => new URL(sitePath(path), origin).href;
  const events = sortEventsForFeed(await getCollection('events')).slice(0, EVENTS_FEED_LIMIT);

  const body = renderAtomFeed({
    id: absolute('feeds/events.xml'),
    title: 'AMS Signals — Events',
    subtitle: `The ${EVENTS_FEED_LIMIT} most recently added public AMS and mixed-signal verification, analog modeling and AI-assisted analog design Events.`,
    selfHref: absolute('feeds/events.xml'),
    alternateHref: absolute('events/'),
    entries: events.map(({ data }) => ({
      id: absolute(`events/${data.id}/`),
      title: data.headline,
      href: absolute(`events/${data.id}/`),
      published: data.addedAt,
      updated: data.addedAt,
      summary: data.fact,
    })),
  });

  return new Response(body, { headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' } });
};
