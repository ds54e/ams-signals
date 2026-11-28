// `/search/` behavior. The static index is fetched only when the reader focuses or types in the
// search field, or arrives with `?q=`; it is fetched once and indexed once in memory with the
// shared rules (src/lib/site-search.ts → src/lib/search.ts). The only URL state is `?q=`, written
// with replaceState; every other parameter is removed. Results keep each section's own order.
import {
  parseSiteSearchQuery,
  prepareSiteSearch,
  searchSite,
  serializeSiteSearchQuery,
  type PreparedSiteSearch,
  type SiteSearchData,
  type SiteSearchGroupResult,
  type SiteSearchHit,
} from '../lib/site-search';

const IDLE_STATUS = 'Enter a term to search every section.';

const element = <K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

const plural = (count: number, one: string, many: string) => `${count} ${count === 1 ? one : many}`;

function renderHit(hit: SiteSearchHit) {
  const item = element('li', 'index-row site-search-hit');
  item.dataset.searchHit = hit.id;
  const title = element('h3', 'index-title');
  const link = element('a', undefined, hit.title);
  link.href = hit.url;
  title.append(link);
  item.append(title);
  if (hit.meta) item.append(element('p', 'index-meta site-search-meta', hit.meta));
  if (hit.excerpt) item.append(element('p', 'index-summary site-search-excerpt', hit.excerpt));
  if (hit.matched.length) {
    const note = hit.matched.map(({ label, value }) => `${label} ${value}`).join(' · ');
    item.append(element('p', 'index-meta site-search-matched', `Matched ${note}`));
  }
  return item;
}

function renderGroup(group: SiteSearchGroupResult, query: string, continueHref?: string) {
  const headingId = `site-search:${group.id}`;
  const section = element('section', 'site-search-group');
  section.dataset.searchGroup = group.id;
  section.setAttribute('aria-labelledby', headingId);
  const head = element('div', 'site-search-group-head');
  const heading = element('h2', undefined, `${group.label} (${group.hits.length})`);
  heading.id = headingId;
  head.append(heading);
  if (continueHref) {
    const link = element('a', 'site-search-continue', `Open in ${group.label}`);
    link.href = `${continueHref}${serializeSiteSearchQuery(query)}`;
    head.append(link);
  }
  const list = element('ol', 'index-list site-search-list');
  list.setAttribute('aria-label', `${group.label} results`);
  list.append(...group.hits.map(renderHit));
  section.append(head, list);
  return section;
}

export function enhanceSiteSearch(root: HTMLElement) {
  const form = root.querySelector<HTMLFormElement>('[data-site-search-form]')!;
  const input = form.querySelector<HTMLInputElement>('[data-site-search-input]')!;
  const status = form.querySelector<HTMLElement>('[data-site-search-status]')!;
  const results = root.querySelector<HTMLElement>('[data-site-search-results]')!;
  const src = root.dataset.searchIndexSrc!;
  const continueWith: Record<string, string> = JSON.parse(root.dataset.searchContinue ?? '{}');
  let prepared: PreparedSiteSearch | undefined;
  let loading: Promise<void> | undefined;

  function render() {
    const query = input.value.trim();
    if (!query) {
      results.replaceChildren();
      status.textContent = IDLE_STATUS;
      return;
    }
    if (!prepared) {
      results.replaceChildren();
      status.textContent = root.dataset.state === 'error' ? 'The search index could not be loaded.' : 'Loading the search index…';
      return;
    }
    const { total, groups } = searchSite(prepared, query);
    const matched = groups.filter((group) => group.hits.length);
    status.textContent = total
      ? `${plural(total, 'result', 'results')} for “${query}”: ${matched.map((group) => `${group.label} ${group.hits.length}`).join(', ')}`
      : `No results for “${query}”.`;
    results.replaceChildren(...matched.map((group) => renderGroup(group, query, continueWith[group.id])));
  }

  // Fetched at most once per page; a failed load may be retried by the next focus or input.
  function load() {
    if (prepared || loading) return;
    root.dataset.state = 'loading';
    loading = fetch(src)
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<SiteSearchData>;
      })
      .then((data) => {
        prepared = prepareSiteSearch(data);
        root.dataset.state = 'ready';
      })
      .catch(() => {
        root.dataset.state = 'error';
        loading = undefined;
      })
      .finally(render);
    render();
  }

  // The field is the source of truth while typing; the URL follows without adding history entries.
  function syncUrl() {
    const next = `${location.pathname}${serializeSiteSearchQuery(input.value)}${location.hash}`;
    if (next !== `${location.pathname}${location.search}${location.hash}`) history.replaceState(history.state, '', next);
  }

  function change() {
    if (input.value.trim()) load();
    render();
    syncUrl();
  }

  // The URL wins over browser-restored form values; unknown parameters are removed in place.
  function restore() {
    input.value = parseSiteSearchQuery(location.search);
    change();
  }

  form.addEventListener('submit', (event) => { event.preventDefault(); change(); });
  input.addEventListener('focus', load);
  input.addEventListener('input', (event) => { if (!(event instanceof InputEvent && event.isComposing)) change(); });
  input.addEventListener('compositionend', change);
  window.addEventListener('pageshow', restore);
  window.addEventListener('popstate', restore);
  form.hidden = false;
  restore();
}
