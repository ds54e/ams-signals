// Read only catalog names, authored aliases, descriptions and Scope labels in the DOM.
// No extra content index, URL state, storage, or EventExplorer dependency; matching rules are
// shared with Timeline/Events through src/lib/search.ts.
import { createSearchIndex, searchIndexMatches, searchTerms } from '../lib/search';

export function enhanceCatalog(catalog: HTMLElement) {
  const form = catalog.querySelector<HTMLFormElement>('[data-catalog-filters]')!;
  const search = form.querySelector<HTMLInputElement>('[data-catalog-search]')!;
  const scope = form.querySelector<HTMLSelectElement>('[data-catalog-scope]')!;
  const count = form.querySelector<HTMLElement>('[data-catalog-count]')!;
  const empty = catalog.querySelector<HTMLElement>('[data-catalog-empty]')!;
  const list = catalog.querySelector<HTMLOListElement>('.catalog-list')!;
  const projects = [...list.querySelectorAll<HTMLElement>('[data-catalog-project]')].map((row) => {
    const labels = [...row.querySelectorAll('h2, .catalog-description, [data-scope-label]')]
      .map((node) => node.textContent);
    const index = createSearchIndex([...labels, row.dataset.catalogAliases ?? '']);
    return { row, index,
      stages: new Set([...row.querySelectorAll<HTMLElement>('[data-scope-item]')].map((item) => item.dataset.scopeItem)) };
  });

  function update() {
    const terms = searchTerms(search.value);
    let visible = 0;
    for (const project of projects) {
      // Short terms such as AI match words, not incidental letters in "maintains".
      const matches = (!scope.value || project.stages.has(scope.value))
        && searchIndexMatches(project.index, terms);
      project.row.hidden = !matches;
      if (matches) visible++;
    }
    const filtered = Boolean(terms.length || scope.value);
    count.textContent = filtered ? `${visible} of ${projects.length} projects` : `${projects.length} projects`;
    list.hidden = visible === 0;
    empty.hidden = visible !== 0;
  }

  form.addEventListener('submit', (event) => { event.preventDefault(); update(); });
  search.addEventListener('input', (event) => { if (!(event instanceof InputEvent && event.isComposing)) update(); });
  search.addEventListener('compositionend', update);
  scope.addEventListener('change', update);
  // Browsers may restore native form values on history navigation.
  window.addEventListener('pageshow', update);
  update();
  form.hidden = false;
}
