# Timeline and Events contract

This document owns the current viewer behavior. [Product Context](../PROJECT_CONTEXT.md) owns the research and factual boundaries; [the visual system](VISUAL_SYSTEM.md) owns typography, palette and hit-target dimensions. These views consume the Golden corpus, not the independent catalogs.

## Surfaces

Timeline (`/timeline/`) is the global progressive-time Activity Matrix: a pattern-discovery overview of recurring public activity and trajectories. It interleaves Companies and People in one temporal field. They remain distinct factual entity types; shared placement neither merges them nor implies causation.

Events is the complete chronological textual record within the selected Golden scope, with stable Event permalinks and representative evidence. The Evidence Inspector supports direct examination from Timeline. Company and Person detail pages retain their segmented, chronologically packed context Timelines rather than inheriting global Matrix geometry.

The Company (`/companies/`) and Person (`/people/`) directories list every Company or Person in the Golden corpus in deterministic name order (`compareByNameThenId`), including entities with zero indexed Events. They never default to Event-count order, so the listing is not read as a ranking. Each row shows the entity link, Event count (`0 events` when empty), latest linked Event date when present, and Company `Last researched` date when present, paired with a note that counts reflect publicly observable source material rather than total activity. Primary navigation stays unchanged: entity detail pages link back to their directory, and Timeline and Events include quiet directory links. Directory index pages emit `index, follow` and appear in the sitemap; empty Company/Person detail pages retain their `noindex, follow` empty state.

## Stable row order and discovery

The global Matrix uses one deterministic full-corpus recent-public-record ordering: latest three years, then latest five years, then latest record and lifetime count. Company/Person labels use restrained, distinct treatments without giving either entity type an ordering advantage. Filtering may hide marks and empty rows but does not reorder survivors or derive new geometry from the filtered subset.

Ordinary browsing shows entities linked to at least two full-corpus Golden Events. This is a density rule for minimal trajectories, not a quality, confidence, importance, maturity or capability judgment. A nonempty Search or narrowed Company filter reveals matching singleton entities in their immutable full-corpus order. Their evidence always remains in Events and Company/Person/Event pages.

## Time projection and bundles

Global Matrix time runs newest-left through a full-corpus projection anchored to the latest indexed Event year. The latest three corpus years retain continuous calendar placement within deterministic widths derived from complete-corpus row density. Earlier Events occupy deterministic period buckets sized for readable labels and bundles.

Recent Events can bundle by fixed temporal proximity; all earlier Events for one entity in a period form one period bundle. Each member retains its Technical/Organizational shape, exact placement timestamp and direct interaction. Widths, bundles, collision slots and row order are not recomputed from filtered results. Individual factual dates remain available through the Inspector and Events.

Vertical packing reuses the first available rows, reserving each bundle's complete hit-target rectangle. The cell gap spaces members inside a bundle; it is not an extra collision margin between separate bundles. Touching or separated rectangles can share rows, while any horizontal overlap requires disjoint row ranges.

Projection, chronological packing, bundle membership and visual collision handling are presentation mechanics. They create no new Golden entity or export field and never rewrite an Event's timing. Context Company/Person Timelines remain a separate geometry contract.

## Filters and state

Timeline always shows the combined Company + Person Matrix and both Technical and Organizational kinds. It exposes Search and Company filter only; mark shape communicates kind. Do not restore an entity-type selector or a hidden kind filter to the global overview.

Events exposes Search, Signal type and Source type for complete factual reading. Source type (`?source=`) narrows to Events with at least one source in the chosen group of structured source kinds (`src/lib/source-kinds.mjs`: Job posting, Paper / Proceedings, Patent, Press / News, Company page, Standard, Thesis, Repository, Other); `All sources` and unsupported values never narrow the record and are removed from the URL. Source type exists only on Events: Timeline and Company/Person Timelines never show it, links targeting Timeline drop `source` together with `kind`, and a `source` parameter on Timeline is removed without filtering. Search includes Company names and canonical predecessor names; there is no Company picker on this surface. Unsupported `companies` parameters, including `companies=none`, are removed on Events and from links targeting Events. They must never silently narrow its records. Shared navigation state must not carry controls that the destination does not support. Normalize supported URL aliases and preserve company predecessor search, one-record handling of shared Events and inspector selection. Catalog Search/Scope remains entirely independent.

Search on both surfaces requires every term across an Event's headline, fact, source titles and summaries, and linked Company/Person names. It shares tokenization and matching with the catalogs through `src/lib/search.ts`, as defined in [catalog Search](catalog/CONTRACT.md#search-and-scope-filtering): compound terms such as `Verilog-A` stay whole, so the article "a" never matches, one/two-character terms match whole words and longer terms match inside words. Result match notes and Inspector excerpts name only fields that match under the same rule; phrases never cross fields.

## Cross-site Search

`/search/` searches one static build-time index, `search-index.json`, covering every Golden Event, Company and Person and every Analog, Digital and Lab project. Matching is the shared `src/lib/search.ts` rule: every term must match across one record's fields, which are an Event's headline, fact and linked Company/Person names; a Company or Person name; and a catalog project's name, aliases, description and Scope labels (the catalog filter's own fields). Event source titles and summaries are not indexed, so `/events/?q=` can find additional source-text matches; the Events and catalog result sections link to their own page with the same `q`, while the Company and Person directories have no search parameter. Catalog Search/Scope state and Timeline/Events state remain independent of `/search/`.

Results are grouped as Events, Companies, People, Analog, Digital and Lab, each heading with its count, and each group keeps its own page order: Events newest-first, Companies and People by name, catalogs by their activity-then-name order. There is no relevance score, ranking or cross-group ordering; an empty query shows no results. Each hit links to its detail page with its section context (Event date and Signal type, Event count or Scope labels), a fact or description excerpt around the first match, and a note naming other matching fields such as a Company, Person, alias or Scope.

The index holds only displayed and searchable fields, without derived tokens. The page fetches it only when the search field gains focus or input, or when the URL has `?q=`, at most once per page, then indexes it once in memory. The only URL state is `?q=`, written with `replaceState`; other parameters are removed, `pageshow`/`popstate` restore the field from the URL and Enter never submits. Primary navigation includes `Search`. The page emits `noindex, follow`, stays out of the sitemap and lists every section index in its no-JavaScript fallback.

`src/lib/site-search.ts` owns the index shape, ordering, size budget, matching, hit text and query parsing; `src/pages/search-index.json.ts` emits the index; `src/pages/search/index.astro`, `src/scripts/site-search.ts` and `src/styles/site-search.css` own the page. `tools/lib/search-index-audit.mjs` audits the built index on every build.

## Terminology

An **Event** is one factual indexed occurrence. **Signal type** is its coarse Technical or Organizational classification. **Evidence** means the supporting public sources; one **source** is a supporting item with availability metadata. An **Entity** is a Company or Person. **Record** refers naturally to the complete factual corpus, not a competing name for each clickable Event.

Golden `kind: technical` covers principally technical and standards milestones; `organizational` covers principally organization, business and workforce milestones. This is a source-signal distinction, not a technology taxonomy or score. Optional `affiliationChange` metadata is independent of `kind`.

## Interaction and narrow screens

Desktop is the reference experience. Keep the horizontal spatial Timeline and Evidence Inspector; Events owns textual chronological reading. Narrow viewports may scroll the visualization locally, without a separate mobile-only chronology or a demand for full feature parity. Avoid broken rendering and inaccessible evidence.

Individual and bundled marks remain directly selectable with keyboard focus, meaningful kind shape and the shared hit geometry. Sticky labels occlude scrolling marks without clearing selection. Timeline Company filter popovers must actually own overlapping pixels rather than merely declaring a larger z-index. Changes preserve plain factual detail pages and explicit source availability. Event pages and the Evidence Inspector show each source's kind as a quiet label above its title.

The global Matrix frame shows the first 25 currently matching entity rows, or 10 at widths up to 760px. Its height is measured from complete rendered rows, including variable bundle packing, and recalculated after filtering and size changes. All remaining rows stay in the same locally scrollable region; the limit never narrows data, search, ordering or geometry. Filter changes return vertical scrolling to the first matching row while retaining horizontal position. The time heading stays above the scrolling rows. Scrollbars are hidden, with native wheel, touch and keyboard scrolling retained through the focusable region. A subtle bottom fade indicates more rows below and disappears at the bottom or when all rows fit.

## Implementation and verification

`src/components/EventExplorer.astro` owns the viewer frame (filter bar, layout and corpus reference). Its surfaces are owned by `src/components/explorer/`: `ActivityMatrix.astro` (global Matrix), `ContextTimeline.astro` (Company/Person Timeline), `EventResultList.astro` (Events list) and `EvidenceInspector.astro`. `src/scripts/event-explorer.ts` owns viewer behavior; `src/lib/explorer-events.ts` owns the serialized Event shape (each source carries its `kind`), in-memory search fields and context narrowing; `src/lib/source-kinds.mjs` owns source-kind labels and Source type groups; `src/lib/explorer-dataset.ts` and `src/pages/[...explorerAsset].ts` emit the corpus asset. `src/lib/activityMatrix.ts` owns global Matrix geometry; `src/styles/event-explorer.css` owns explorer layout. `src/lib/entity-directory.ts`, `src/components/EntityDirectory.astro` and `src/pages/{companies,people}/index.astro` own the server-rendered Company and Person directories.

Every viewer references one content-hashed, same-origin static JSON asset (`_astro/golden-events.<hash>.json`) through `data-events-src`; pages never inline the corpus. The viewer fetches it once, builds every search index in memory with `src/lib/search.ts`, then applies URL state and the initial scroll before setting `data-initialized="true"` (`"error"` when the asset cannot load). Server-rendered content is complete without JavaScript: `/events/`, `/companies/` and `/people/` list every entry and Company/Person detail pages keep their `<noscript>` Event list. Matrix geometry reaches the DOM only through CSS custom properties (band-boundary guides once per Matrix as `--guide-N`); marks carry selection/filtering hooks and one `aria-label`, without geometry debug attributes. Use [test ownership](TESTING.md#where-a-new-browser-assertion-belongs) for the affected behavior. Deterministic projection/order/bundle logic belongs in Node contracts; browser tests verify serialization wiring, interaction, layout, accessibility and state transitions. Derive mutable corpus expectations from source inputs.
