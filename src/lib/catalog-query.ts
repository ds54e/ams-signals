// Pure URL state for the independent catalog filters: `?q=&scope=&dev=assisted`.
// Browser- and Node-safe. Only these three parameters are catalog state; every other parameter
// (including Timeline/Events keys such as `companies` or `kind`) is dropped, and the hash is kept.

export const CATALOG_DEVELOPMENT_VALUES = ['assisted'] as const;
export type CatalogDevelopment = typeof CATALOG_DEVELOPMENT_VALUES[number];

export interface CatalogQuery {
  /** Trimmed search text; empty when unset. */
  q: string;
  /** A valid stage ID of the domain; empty when unset. */
  scope: string;
  /** Development provenance filter; empty when unset. */
  dev: CatalogDevelopment | '';
}

export const emptyCatalogQuery: Readonly<CatalogQuery> = { q: '', scope: '', dev: '' };

export function normalizeCatalogQuery(input: Partial<Record<keyof CatalogQuery, string | null | undefined>>, stages: readonly string[]): CatalogQuery {
  const q = (input.q ?? '').trim();
  const scope = input.scope && stages.includes(input.scope) ? input.scope : '';
  const dev = (CATALOG_DEVELOPMENT_VALUES as readonly string[]).includes(input.dev ?? '') ? input.dev as CatalogDevelopment : '';
  return { q, scope, dev };
}

/** Reads catalog state from a query string (with or without the leading `?`). */
export function parseCatalogQuery(search: string, stages: readonly string[]): CatalogQuery {
  const params = new URLSearchParams(search);
  return normalizeCatalogQuery({ q: params.get('q'), scope: params.get('scope'), dev: params.get('dev') }, stages);
}

/** Canonical query string: `?q=…&scope=…&dev=…` in that order, omitting empty values; `''` when unfiltered. */
export function serializeCatalogQuery(query: CatalogQuery, stages: readonly string[]): string {
  const { q, scope, dev } = normalizeCatalogQuery(query, stages);
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (scope) params.set('scope', scope);
  if (dev) params.set('dev', dev);
  const text = params.toString();
  return text ? `?${text}` : '';
}

/** Path, canonical query and preserved hash for `history.replaceState`. */
export function catalogUrl(location: { pathname: string; hash: string }, query: CatalogQuery, stages: readonly string[]): string {
  return `${location.pathname}${serializeCatalogQuery(query, stages)}${location.hash}`;
}
