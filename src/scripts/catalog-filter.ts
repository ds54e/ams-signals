// Read only catalog names, authored aliases, descriptions and Scope labels in the DOM.
// No extra content index, storage, or EventExplorer dependency; matching rules are shared with
// Timeline/Events through src/lib/search.ts. The only URL state is `?q=&scope=&dev=assisted`
// (src/lib/catalog-query.ts), written with replaceState and independent of Timeline/Events.
import { createSearchIndex, searchIndexMatches, searchTerms } from '../lib/search';
import { catalogUrl, parseCatalogQuery, serializeCatalogQuery, type CatalogQuery } from '../lib/catalog-query';

export function enhanceCatalog(catalog: HTMLElement) {
  const form = catalog.querySelector<HTMLFormElement>('[data-catalog-filters]')!;
  const search = form.querySelector<HTMLInputElement>('[data-catalog-search]')!;
  const scope = form.querySelector<HTMLSelectElement>('[data-catalog-scope]')!;
  const dev = form.querySelector<HTMLSelectElement>('[data-catalog-dev]')!;
  const count = form.querySelector<HTMLElement>('[data-catalog-count]')!;
  const empty = catalog.querySelector<HTMLElement>('[data-catalog-empty]')!;
  const list = catalog.querySelector<HTMLOListElement>('.catalog-list')!;
  const projects = [...list.querySelectorAll<HTMLElement>('[data-catalog-project]')].map((row) => {
    const labels = [...row.querySelectorAll('h2, .catalog-description, [data-scope-label]')]
      .map((node) => node.textContent);
    const index = createSearchIndex([...labels, row.dataset.catalogAliases ?? '']);
    return { row, index,
      assisted: row.querySelector('[data-ai-development="assisted"]') !== null,
      stages: new Set([...row.querySelectorAll<HTMLElement>('[data-scope-item]')].map((item) => item.dataset.scopeItem)) };
  });

  const stageIds = [...scope.options].map((option) => option.value).filter(Boolean);
  const current = (): CatalogQuery => ({ q: search.value, scope: scope.value, dev: dev.value as CatalogQuery['dev'] });

  // Controls are the source of truth while typing; the URL follows them without adding history entries.
  function syncUrl() {
    const next = catalogUrl(location, current(), stageIds);
    if (next !== `${location.pathname}${location.search}${location.hash}`) history.replaceState(history.state, '', next);
  }

  function update() {
    const terms = searchTerms(search.value);
    let visible = 0;
    for (const project of projects) {
      // Short terms such as AI match words, not incidental letters in "maintains".
      const matches = (!scope.value || project.stages.has(scope.value))
        && (!dev.value || project.assisted)
        && searchIndexMatches(project.index, terms);
      project.row.hidden = !matches;
      if (matches) visible++;
    }
    const filtered = Boolean(terms.length || scope.value || dev.value);
    count.textContent = filtered ? `${visible} of ${projects.length} projects` : `${projects.length} projects`;
    list.hidden = visible === 0;
    empty.hidden = visible !== 0;
  }

  // Controls take the URL's valid values; unknown or invalid parameters are removed in place.
  function restore() {
    const query = parseCatalogQuery(location.search, stageIds);
    search.value = query.q;
    scope.value = query.scope;
    dev.value = query.dev;
    update();
    if (serializeCatalogQuery(query, stageIds) !== location.search) syncUrl();
  }
  const change = () => { update(); syncUrl(); };

  form.addEventListener('submit', (event) => { event.preventDefault(); change(); });
  search.addEventListener('input', (event) => { if (!(event instanceof InputEvent && event.isComposing)) change(); });
  search.addEventListener('compositionend', change);
  scope.addEventListener('change', change);
  dev.addEventListener('change', change);
  // Browsers may restore native form values on history navigation; the URL wins.
  window.addEventListener('pageshow', restore);
  window.addEventListener('popstate', restore);
  restore();
  form.hidden = false;
}
