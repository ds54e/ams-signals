// Pure URL state for the independent catalog filters: `?q=&scope=`.
// Browser- and Node-safe. Only these two parameters are catalog state; every other parameter
// (including Timeline/Events keys such as `companies` or `kind`) is dropped, and the hash is kept.

export interface CatalogQuery {
  /** Trimmed search text; empty when unset. */
  q: string;
  /** A valid stage ID of the domain; empty when unset. */
  scope: string;
}

export const emptyCatalogQuery: Readonly<CatalogQuery> = { q: '', scope: '' };

export function normalizeCatalogQuery(input: Partial<Record<keyof CatalogQuery, string | null | undefined>>, stages: readonly string[]): CatalogQuery {
  const q = (input.q ?? '').trim();
  const scope = input.scope && stages.includes(input.scope) ? input.scope : '';
  return { q, scope };
}

/** Reads catalog state from a query string (with or without the leading `?`). */
export function parseCatalogQuery(search: string, stages: readonly string[]): CatalogQuery {
  const params = new URLSearchParams(search);
  return normalizeCatalogQuery({ q: params.get('q'), scope: params.get('scope') }, stages);
}

/** Canonical query string: `?q=…&scope=…` in that order, omitting empty values; `''` when unfiltered. */
export function serializeCatalogQuery(query: CatalogQuery, stages: readonly string[]): string {
  const { q, scope } = normalizeCatalogQuery(query, stages);
  const params = new URLSearchParams();
  if (q) params.set('q', q);
  if (scope) params.set('scope', scope);
  const text = params.toString();
  return text ? `?${text}` : '';
}

/** Path, canonical query and preserved hash for `history.replaceState`. */
export function catalogUrl(location: { pathname: string; hash: string }, query: CatalogQuery, stages: readonly string[]): string {
  return `${location.pathname}${serializeCatalogQuery(query, stages)}${location.hash}`;
}
