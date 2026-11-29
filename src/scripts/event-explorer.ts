// Event viewer behavior for Timeline, Events and Company/Person context pages.
//
// The server-rendered markup is complete without JavaScript. This module fetches the shared,
// content-hashed corpus asset named by `data-events-src` (one same-origin request the browser
// caches across pages), builds every search index once in memory with src/lib/search.ts, and
// then filters marks/results, maintains URL state and fills the Evidence Inspector.
//
// `data-initialized="true"` is set only after the corpus has loaded, the first filter pass has
// run and the initial Timeline scroll has completed; a failed load sets `data-initialized="error"`
// and reports it in the status line while the server-rendered content stays usable.
import {
  eventsForExplorerContext,
  explorerSearchFields,
  type ExplorerContext,
  type ExplorerEntityRef,
  type ExplorerEvent,
  type ExplorerSearchField,
  type ExplorerSource,
} from '../lib/explorer-events';
import {
  createSearchIndex,
  normalizeSearchText,
  searchIndexHasTerm,
  searchIndexMatches,
  searchSnippet,
  searchTerms,
  type SearchIndex,
} from '../lib/search';
import { sourceKindLabel, sourcesMatchKindFilter } from '../lib/source-kinds.mjs';

interface IndexedField extends ExplorerSearchField {
  index: SearchIndex;
}

interface IndexedEvent {
  event: ExplorerEvent;
  /** All fields together: the filtering index. */
  index: SearchIndex;
  /** Each field alone: attribution for "Why this matched" and result notes. */
  fields: IndexedField[];
}

const LEGACY_KIND_ALIASES = new Map([
  ['publication', 'technical'],
  ['conference', 'technical'],
  ['hiring', 'organizational'],
  ['affiliation_change', 'organizational'],
  ['organization', 'organizational'],
  ['business', 'organizational'],
]);

const CONTEXTS: readonly ExplorerContext[] = ['global', 'company', 'person'];

/** Loads the shared corpus and returns the Events of this viewer's context, newest first. */
export async function loadExplorerEvents(root: HTMLElement): Promise<ExplorerEvent[]> {
  const src = root.dataset.eventsSrc;
  if (!src) throw new Error('Event viewer has no data-events-src.');
  const response = await fetch(src, { credentials: 'same-origin' });
  if (!response.ok) throw new Error(`Event data request failed with HTTP ${response.status}.`);
  const corpus = await response.json() as ExplorerEvent[];
  const context = CONTEXTS.find((value) => value === root.dataset.context) ?? 'global';
  return eventsForExplorerContext(corpus, context, root.dataset.contextId);
}

const indexEvent = (event: ExplorerEvent): IndexedEvent => {
  const fields = explorerSearchFields(event).map((field) => ({ ...field, index: createSearchIndex(field.value) }));
  return { event, index: createSearchIndex(fields.map(({ value }) => value)), fields };
};

const matchingFields = (indexed: IndexedEvent | undefined, terms: readonly string[]): IndexedField[] => (
  indexed && terms.length
    ? indexed.fields.filter(({ index }) => terms.some((term) => searchIndexHasTerm(index, term)))
    : []
);

const nextFrame = () => new Promise<void>((resolve) => { requestAnimationFrame(() => resolve()); });

const all = <T extends Element>(scope: ParentNode, selector: string) => [...scope.querySelectorAll<T>(selector)];

export async function enhanceEventExplorer(root: HTMLElement): Promise<void> {
  if (root.hasAttribute('data-initialized')) return;
  root.setAttribute('data-initialized', 'loading');
  root.setAttribute('aria-busy', 'true');
  const status = root.querySelector<HTMLElement>('[data-status]');

  let events: ExplorerEvent[];
  try {
    events = await loadExplorerEvents(root);
  } catch {
    if (status) status.textContent = 'Event data could not be loaded. Every Event remains listed on its page.';
    root.removeAttribute('aria-busy');
    root.setAttribute('data-initialized', 'error');
    return;
  }

  await startExplorer(root, events);
  root.removeAttribute('aria-busy');
  root.setAttribute('data-initialized', 'true');
}

async function startExplorer(root: HTMLElement, events: ExplorerEvent[]): Promise<void> {
  const indexed = new Map(events.map((event) => [event.id, indexEvent(event)]));
  const byId = new Map(events.map((event) => [event.id, event]));
  const context = root.dataset.context ?? 'global';
  const isTimeline = root.dataset.surface === 'timeline';
  const isActivityMatrix = root.hasAttribute('data-activity-matrix');
  const search = root.querySelector<HTMLInputElement>('[data-search]')!;
  const kind = root.querySelector<HTMLSelectElement>('[data-kind]');
  const sourceKind = root.querySelector<HTMLSelectElement>('[data-source-kind]');
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const companyChecks = all<HTMLInputElement>(root, '[data-company-options] input[type="checkbox"]');
  const companyOptions = all<HTMLElement>(root, '[data-company-option]');
  const companySearch = root.querySelector<HTMLInputElement>('[data-company-search]');
  const companyOptionsEmpty = root.querySelector<HTMLElement>('[data-company-options-empty]');
  const companySummary = root.querySelector<HTMLElement>('[data-company-summary]');
  const companyPicker = root.querySelector<HTMLDetailsElement>('[data-company-picker]');
  const supportsCompanyFilter = context === 'global' && !!companyPicker;
  const resultEmpty = root.querySelector<HTMLElement>('[data-filtered-empty]');
  const detail = root.querySelector<HTMLElement>('[data-detail]');
  const timelineScroll = root.querySelector<HTMLElement>('[data-timeline-scroll]');
  const activityAxis = root.querySelector<HTMLElement>('[data-activity-axis]');
  const matrixShell = root.querySelector<HTMLElement>('.activity-matrix-shell');
  const matrix = root.querySelector<HTMLElement>('[data-activity-matrix-surface]');
  const matrixRows = all<HTMLElement>(root, '[data-matrix-row]');
  const marks = all<HTMLButtonElement>(root, '[data-event-mark]');
  const matrixMarks = marks.filter((mark) => mark.hasAttribute('data-matrix-mark'));
  const bundles = all<HTMLElement>(root, '[data-matrix-bundle]');
  const lanes = all<HTMLElement>(root, '[data-lane]');
  const results = all<HTMLElement>(root, '[data-event-result]');
  let activeId: string | null = null;
  let activeMark: HTMLElement | null = null;
  let visibleIds = new Set<string>();
  let representedTimelineIds = new Set<string>();

  const unique = <T>(values: T[]) => [...new Set(values)];
  const precisionLabel = (precision: string) => `${precision.charAt(0).toUpperCase()}${precision.slice(1)} precision`;
  const markEventId = (mark: Element) => mark.getAttribute('data-event-id') ?? '';
  const visibleEventIdsForMark = (mark: HTMLElement) => (mark.hidden ? [] : [markEventId(mark)].filter(Boolean));
  const sortEventIds = (ids: string[]) => [...ids].sort((left, right) => (
    (byId.get(right)?.startTimestamp ?? 0) - (byId.get(left)?.startTimestamp ?? 0)
    || left.localeCompare(right, 'en')
  ));
  const markIsRendered = (mark: HTMLElement | null): mark is HTMLElement => Boolean(mark)
    && !mark!.hidden
    && !mark!.closest<HTMLElement>('[data-matrix-bundle]')?.hidden
    && !mark!.closest<HTMLElement>('[data-lane]')?.hidden
    && !mark!.closest<HTMLElement>('[data-group]')?.hidden;
  const renderedMarkFor = (id: string | null, candidates: HTMLElement[] = marks) => (
    id ? candidates.find((mark) => markIsRendered(mark) && visibleEventIdsForMark(mark).includes(id)) ?? null : null
  );

  const syncActivityAxis = () => {
    if (activityAxis && timelineScroll) {
      activityAxis.style.setProperty('--matrix-scroll-left', `${timelineScroll.scrollLeft}px`);
    }
  };
  const syncMatrixFade = () => {
    if (!matrixShell || !timelineScroll) return;
    matrixShell.toggleAttribute('data-more-rows',
      timelineScroll.scrollHeight - timelineScroll.clientHeight - timelineScroll.scrollTop > 1);
  };
  const updateMatrixViewport = () => {
    if (!matrixShell || !matrix || !timelineScroll) return;
    const rowLimit = Number.parseInt(getComputedStyle(matrixShell).getPropertyValue('--matrix-visible-rows'), 10);
    const rows = matrixRows.filter((row) => !row.hidden);
    const lastRow = rows[Math.min(rowLimit, rows.length) - 1];
    // Measure complete rendered rows: bundle packing gives each entity a different height.
    const height = lastRow
      ? `${lastRow.getBoundingClientRect().bottom - matrix.getBoundingClientRect().top}px`
      : 'none';
    if (timelineScroll.style.getPropertyValue('--matrix-viewport-height') !== height) {
      timelineScroll.style.setProperty('--matrix-viewport-height', height);
    }
    syncMatrixFade();
  };
  let matrixResizeFrame = 0;
  const scheduleMatrixViewport = () => {
    if (matrixResizeFrame) return;
    matrixResizeFrame = requestAnimationFrame(() => {
      matrixResizeFrame = 0;
      updateMatrixViewport();
    });
  };

  const addLinkedNames = (container: Element, entries: ExplorerEntityRef[]) => {
    container.replaceChildren();
    entries.forEach((entry, index) => {
      const link = document.createElement('a');
      link.href = entry.url;
      link.textContent = entry.name;
      container.append(link);
      if (index < entries.length - 1) container.append(document.createTextNode(' · '));
    });
  };

  const renderSources = (container: Element, sources: ExplorerSource[]) => {
    container.replaceChildren();
    sources.forEach((source) => {
      const card = document.createElement('article');
      card.className = 'detail-source';

      const kindLabel = document.createElement('span');
      kindLabel.className = 'source-kind';
      kindLabel.dataset.sourceKindLabel = source.kind;
      kindLabel.textContent = sourceKindLabel(source.kind);
      card.append(kindLabel);

      const heading = document.createElement('h4');
      if (source.status === 'available') {
        const link = document.createElement('a');
        link.href = source.url;
        link.target = '_blank';
        link.rel = 'noreferrer';
        link.textContent = `${source.title} ↗`;
        heading.append(link);
      } else {
        heading.textContent = source.title;
      }
      card.append(heading);

      const sourceStatus = document.createElement('p');
      sourceStatus.className = `source-availability ${source.status}`;
      sourceStatus.textContent = source.status === 'available'
        ? `Available · checked ${source.checkedAt}`
        : `Original URL unavailable · checked ${source.checkedAt}`;
      card.append(sourceStatus);

      const summary = document.createElement('p');
      summary.textContent = source.summary;
      card.append(summary);

      if (source.archiveUrl) {
        const archive = document.createElement('a');
        archive.className = 'archive-link';
        archive.href = source.archiveUrl;
        archive.target = '_blank';
        archive.rel = 'noreferrer';
        archive.textContent = 'Open archived source ↗';
        card.append(archive);
      }
      container.append(card);
    });
  };

  const renderMatch = (panel: HTMLElement, event: ExplorerEvent, terms: string[]) => {
    const match = panel.querySelector<HTMLElement>('[data-detail-match]')!;
    const list = panel.querySelector<HTMLElement>('[data-detail-match-list]')!;
    list.replaceChildren();
    if (!terms.length) {
      match.hidden = true;
      return;
    }

    const shown: string[] = [];
    matchingFields(indexed.get(event.id), terms).forEach((field) => {
      const labelKey = `${field.label}:${field.value}`;
      if (shown.includes(labelKey) || shown.length >= 4) return;
      shown.push(labelKey);
      const item = document.createElement('li');
      const label = document.createElement('strong');
      label.textContent = `${field.label}: `;
      item.append(label, document.createTextNode(searchSnippet(field.value, terms)));
      list.append(item);
    });
    match.hidden = shown.length === 0;
  };

  const renderDetail = (event: ExplorerEvent | undefined, terms: string[]) => {
    if (!event || !detail) return;
    const part = <T extends HTMLElement = HTMLElement>(selector: string) => detail.querySelector<T>(selector)!;
    part('[data-detail-placeholder]').hidden = true;
    part('[data-detail-content]').hidden = false;
    part('[data-detail-meta]').textContent = `${event.when} · ${event.kindLabel} · ${precisionLabel(event.precision)}`;
    part('[data-detail-title]').textContent = event.headline;
    part('[data-detail-fact]').textContent = event.fact;
    addLinkedNames(part('[data-detail-context]'), [...event.companies, ...event.people]);

    const shared = part('[data-detail-shared]');
    shared.hidden = event.companies.length <= 1;
    if (!shared.hidden) {
      shared.textContent = `One factual Event linked to ${event.companies.length} companies. Every visible mark opens this same Event.`;
    }

    renderMatch(detail, event, terms);
    part('[data-detail-sources-heading]').textContent = `Evidence · ${event.sources.length} ${event.sources.length === 1 ? 'source' : 'sources'}`;
    renderSources(part('[data-detail-sources]'), event.sources);
    part<HTMLAnchorElement>('[data-detail-event]').href = event.eventUrl;
  };

  const showPlaceholder = () => {
    if (!detail) return;
    detail.querySelector<HTMLElement>('[data-detail-placeholder]')!.hidden = false;
    detail.querySelector<HTMLElement>('[data-detail-content]')!.hidden = true;
  };

  const updateActiveMarks = () => {
    marks.forEach((mark) => {
      const active = markIsRendered(mark) && activeId !== null && visibleEventIdsForMark(mark).includes(activeId);
      mark.classList.toggle('is-active', active);
      mark.setAttribute('aria-pressed', String(active));
    });
  };

  const setActive = (id: string | null, sourceMark: HTMLElement | null = activeMark) => {
    const eligibleIds = isActivityMatrix ? representedTimelineIds : visibleIds;
    if (!id || !eligibleIds.has(id)) return;
    activeId = id;
    activeMark = sourceMark && markIsRendered(sourceMark) && visibleEventIdsForMark(sourceMark).includes(id)
      ? sourceMark
      : renderedMarkFor(id);
    renderDetail(byId.get(id), searchTerms(search.value));
    updateActiveMarks();
  };

  const selectedCompanyIds = () => new Set(companyChecks.filter((check) => check.checked).map((check) => check.value));

  const updateCompanySummary = (selected: Set<string>) => {
    if (!companySummary) return;
    if (selected.size === companyChecks.length) {
      companySummary.textContent = `All ${companyChecks.length}`;
    } else if (selected.size === 0) {
      companySummary.textContent = 'None';
    } else {
      companySummary.textContent = `${selected.size} selected`;
    }
  };

  const filterCompanyOptions = () => {
    const query = normalizeSearchText(companySearch?.value);
    let visibleCount = 0;
    companyOptions.forEach((option) => {
      const names = [option.getAttribute('data-company-name'), ...(option.dataset.companyOtherNames?.split('|') ?? [])];
      const matches = !query || names.some((name) => normalizeSearchText(name).includes(query));
      option.hidden = !matches;
      if (matches) visibleCount += 1;
    });
    if (companyOptionsEmpty) companyOptionsEmpty.hidden = visibleCount !== 0;
  };

  const updateSurfaceLinks = (params: URLSearchParams) => {
    document.querySelectorAll('[data-filter-view-link]').forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;
      const url = new URL(href, window.location.href);
      const targetParams = new URLSearchParams(params);
      targetParams.delete('view');
      // Timeline supports neither Signal type nor Source type; Events supports Source type only.
      targetParams.delete('kind');
      if (link.getAttribute('data-filter-surface') === 'timeline') {
        targetParams.delete('source');
      } else targetParams.delete('companies');
      url.search = targetParams.toString();
      link.setAttribute('href', `${url.pathname}${url.search}${url.hash}`);
    });
  };

  const updateUrl = (selected: Set<string>, kindValue: string, sourceValue: string) => {
    const params = new URLSearchParams(window.location.search);
    const query = search.value.trim();
    if (query) params.set('q', query);
    else params.delete('q');
    if (kind && kindValue !== 'all') params.set('kind', kindValue);
    else params.delete('kind');
    if (sourceKind && sourceValue !== 'all') params.set('source', sourceValue);
    else params.delete('source');
    params.delete('view');

    if (supportsCompanyFilter) {
      if (selected.size === companyChecks.length) {
        params.delete('companies');
      } else if (selected.size === 0) {
        params.set('companies', 'none');
      } else {
        params.set('companies', [...selected].sort().join(','));
      }
    } else params.delete('companies');

    const next = params.toString();
    history.replaceState(null, '', `${location.pathname}${next ? `?${next}` : ''}`);
    updateSurfaceLinks(params);
  };

  // A bundle is hidden once filtering hides all of its members; its geometry never changes.
  const updateMatrixBundles = () => {
    bundles.forEach((bundle) => {
      bundle.hidden = !all<HTMLElement>(bundle, '[data-matrix-mark]').some((member) => !member.hidden);
    });
  };

  const firstVisibleMatrixSelection = () => {
    const visibleGroup = all<HTMLElement>(root, '[data-group]').find((group) => !group.hidden);
    if (!visibleGroup) return null;
    for (const lane of all<HTMLElement>(visibleGroup, '[data-lane]').filter((row) => !row.hidden)) {
      const laneMarks = all<HTMLElement>(lane, '[data-matrix-mark]').filter(markIsRendered);
      const candidateIds = sortEventIds(laneMarks.flatMap(visibleEventIdsForMark));
      if (candidateIds.length === 0) continue;
      const id = candidateIds[0];
      return { id, mark: laneMarks.find((mark) => visibleEventIdsForMark(mark).includes(id)) ?? null };
    }
    return null;
  };

  const apply = () => {
    const terms = searchTerms(search.value);
    const kindValue = kind?.value || 'all';
    const sourceValue = sourceKind?.value || 'all';
    const selected = selectedCompanyIds();
    const allCompaniesSelected = selected.size === companyChecks.length;
    const visibleEvents = events.filter((event) => {
      const matchesText = searchIndexMatches(indexed.get(event.id)!.index, terms);
      const matchesKind = kindValue === 'all' || event.kind === kindValue;
      const matchesSource = sourceValue === 'all' || sourcesMatchKindFilter(event.sources, sourceValue);
      const matchesCompany = !supportsCompanyFilter
        || (event.companies.length === 0
          ? allCompaniesSelected
          : event.companies.some((company) => selected.has(company.id)));
      return matchesText && matchesKind && matchesSource && matchesCompany;
    });
    visibleIds = new Set(visibleEvents.map((event) => event.id));

    marks.forEach((mark) => {
      const lane = mark.closest('[data-lane]');
      const selectedLane = !supportsCompanyFilter
        || lane?.getAttribute('data-lane-type') !== 'company'
        || selected.has(lane.getAttribute('data-entity-id') ?? '');
      mark.hidden = !visibleIds.has(markEventId(mark)) || !selectedLane;
    });
    if (isActivityMatrix) updateMatrixBundles();
    results.forEach((result) => {
      const id = result.getAttribute('data-event-id') ?? '';
      result.hidden = !visibleIds.has(id);
      const matchNote = result.querySelector<HTMLElement>('[data-result-match]');
      if (!matchNote) return;
      if (terms.length && visibleIds.has(id)) {
        const fields = matchingFields(indexed.get(id), terms);
        const labels = unique(fields.map((field) => field.label));
        matchNote.textContent = `Matched in ${labels.join(', ')}: ${searchSnippet(fields[0]?.value || '', terms)}`;
        matchNote.hidden = false;
      } else {
        matchNote.hidden = true;
      }
    });

    const explicitDiscovery = terms.length > 0 || selected.size !== companyChecks.length;
    lanes.forEach((lane) => {
      const hasVisibleMark = all<HTMLElement>(lane, '[data-event-mark]').some((mark) => !mark.hidden);
      const suppressSingleton = isActivityMatrix
        && lane.getAttribute('data-singleton') === 'true'
        && !explicitDiscovery;
      lane.hidden = !hasVisibleMark || suppressSingleton;
    });
    if (matrixShell && timelineScroll) {
      timelineScroll.scrollTop = 0;
      updateMatrixViewport();
    }

    representedTimelineIds = isActivityMatrix
      ? new Set(matrixMarks.filter(markIsRendered).map(markEventId).filter(Boolean))
      : new Set(visibleIds);

    const statusIds = isActivityMatrix ? representedTimelineIds : visibleIds;
    status.textContent = `${statusIds.size} of ${events.length} ${events.length === 1 ? 'event' : 'events'}`;
    if (resultEmpty) resultEmpty.hidden = visibleIds.size !== 0;
    updateCompanySummary(selected);
    updateUrl(selected, kindValue, sourceValue);

    if (isTimeline) {
      if (isActivityMatrix) {
        if (!activeId || !representedTimelineIds.has(activeId)) {
          const selection = firstVisibleMatrixSelection();
          activeId = selection?.id ?? null;
          activeMark = selection?.mark ?? null;
        } else if (!activeMark || !markIsRendered(activeMark) || !visibleEventIdsForMark(activeMark).includes(activeId)) {
          activeMark = renderedMarkFor(activeId, matrixMarks);
        }
      } else if (!activeId || !visibleIds.has(activeId)) {
        activeId = visibleEvents[0]?.id || null;
        activeMark = activeId
          ? root.querySelector<HTMLElement>(`[data-event-mark][data-event-id="${CSS.escape(activeId)}"]:not([hidden])`)
          : null;
      }
      if (activeId) renderDetail(byId.get(activeId), terms);
      else showPlaceholder();
      updateActiveMarks();
    }
  };

  // Horizontal centre of a mark within its track, in pixels from the track's left edge.
  const markTrackX = (mark: HTMLElement) => {
    if (!isActivityMatrix) return Number(mark.getAttribute('data-event-x'));
    const bundle = mark.closest<HTMLElement>('[data-matrix-bundle]');
    const track = mark.closest<HTMLElement>('.activity-row-track');
    const percent = Number.parseFloat(bundle?.style.getPropertyValue('--bundle-x') ?? '');
    return Number.isFinite(percent) ? (percent / 100) * (track?.clientWidth ?? 0) : 0;
  };

  const revealInitialSelection = () => {
    if (!timelineScroll) return;
    timelineScroll.scrollLeft = 0;
    const mark = renderedMarkFor(activeId);
    if (mark && activeId) {
      const markBounds = mark.getBoundingClientRect();
      const scrollBounds = timelineScroll.getBoundingClientRect();
      const timeline = timelineScroll.querySelector('.desktop-timeline, .activity-matrix');
      const laneLabelWidth = timeline
        ? Number.parseFloat(getComputedStyle(timeline).getPropertyValue(
            isActivityMatrix ? '--matrix-label-width' : '--lane-label-width',
          )) || 0
        : 0;
      const availableTrackWidth = Math.max(timelineScroll.clientWidth - laneLabelWidth, 0);
      const obscuredLeft = scrollBounds.left + laneLabelWidth;
      const outsideInitialViewport = markBounds.left < obscuredLeft || markBounds.right > scrollBounds.right;
      if (outsideInitialViewport && timelineScroll.scrollWidth > timelineScroll.clientWidth) {
        const maximum = Math.max(timelineScroll.scrollWidth - timelineScroll.clientWidth, 0);
        timelineScroll.scrollLeft = Math.min(Math.max(markTrackX(mark) - (availableTrackWidth / 2), 0), maximum);
        timelineScroll.setAttribute('data-initial-reveal', activeId);
      }
    }
    syncActivityAxis();
    timelineScroll.setAttribute('data-initial-scroll', 'complete');
  };

  const params = new URLSearchParams(window.location.search);
  const query = params.get('q');
  if (query) search.value = query;
  const requestedKind = params.get('kind');
  const canonicalKind = (requestedKind && LEGACY_KIND_ALIASES.get(requestedKind)) || requestedKind;
  if (kind && [...kind.options].some((option) => option.value === canonicalKind)) kind.value = canonicalKind!;
  const requestedSource = params.get('source');
  if (sourceKind && [...sourceKind.options].some((option) => option.value === requestedSource)) {
    sourceKind.value = requestedSource!;
  }

  const rawCompanies = params.get('companies');
  if (supportsCompanyFilter && rawCompanies !== null) {
    const requested = rawCompanies === 'none' ? new Set<string>() : new Set(rawCompanies.split(',').filter(Boolean));
    const validRequested = new Set([...requested].filter((id) => companyChecks.some((check) => check.value === id)));
    if (rawCompanies === 'none' || validRequested.size > 0) {
      companyChecks.forEach((check) => { check.checked = validRequested.has(check.value); });
    }
  }

  marks.forEach((button) => {
    button.addEventListener('click', () => setActive(button.getAttribute('data-event-id'), button));
  });
  search.addEventListener('input', apply);
  kind?.addEventListener('change', apply);
  sourceKind?.addEventListener('change', apply);
  companySearch?.addEventListener('input', filterCompanyOptions);
  companyChecks.forEach((check) => check.addEventListener('change', apply));
  root.querySelector('[data-select-all-companies]')?.addEventListener('click', () => {
    companyChecks.forEach((check) => { check.checked = true; });
    apply();
  });
  root.querySelector('[data-clear-all-companies]')?.addEventListener('click', () => {
    companyChecks.forEach((check) => { check.checked = false; });
    apply();
  });
  timelineScroll?.addEventListener('scroll', () => {
    syncActivityAxis();
    syncMatrixFade();
  }, { passive: true });
  if (matrixShell && matrix && timelineScroll) {
    const matrixResizeObserver = new ResizeObserver(scheduleMatrixViewport);
    [matrix, timelineScroll, ...matrixRows].forEach((node) => matrixResizeObserver.observe(node));
    window.addEventListener('resize', scheduleMatrixViewport, { passive: true });
  }
  companyPicker?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      companyPicker.open = false;
      companyPicker.querySelector('summary')?.focus();
    }
  });

  filterCompanyOptions();
  apply();
  if (isTimeline && timelineScroll) {
    await nextFrame();
    revealInitialSelection();
  }
}
