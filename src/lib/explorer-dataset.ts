// Build-time source of the shared Event Explorer corpus asset. Timeline, Events, Company and
// Person viewers reference one content-hashed, same-origin static JSON file, so browsers fetch
// and cache it once instead of parsing a copy inlined into every page.
import { createHash } from 'node:crypto';
import { getCollection } from 'astro:content';
import { serializeExplorerEvents } from './explorer-events.ts';
import { sitePath } from './paths.ts';

export interface ExplorerDataset {
  /** Serialized newest-first Golden corpus. */
  body: string;
  /** Output route below the configured base, e.g. `_astro/golden-events.<hash>.json`. */
  route: string;
  /** Public same-origin URL including the configured base. */
  url: string;
}

let cached: Promise<ExplorerDataset> | undefined;

async function buildExplorerDataset(): Promise<ExplorerDataset> {
  const [events, companies, people] = await Promise.all([
    getCollection('events'),
    getCollection('companies'),
    getCollection('people'),
  ]);
  const body = JSON.stringify(serializeExplorerEvents(events, companies, people, sitePath));
  const hash = createHash('sha256').update(body).digest('hex').slice(0, 12);
  const route = `_astro/golden-events.${hash}.json`;
  return { body, route, url: sitePath(route) };
}

/** Resolved once per build; the dev server rebuilds it so content edits are never stale. */
export function explorerDataset(): Promise<ExplorerDataset> {
  if (import.meta.env.DEV) return buildExplorerDataset();
  cached ??= buildExplorerDataset();
  return cached;
}
