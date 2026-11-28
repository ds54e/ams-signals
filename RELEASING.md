# Release and production verification

Production is `https://ams-signals.com/`. GitHub Pages uses the manual-only [Deploy GitHub Pages (manual)](.github/workflows/pages.yml) workflow; normal CI does not publish. A user request can authorize merge and deployment together. Account settings, visibility, licensing, domain/DNS, analytics/Search Console configuration and tags/Releases need their own authorization.

## Publication

1. Confirm the intended main revision and authorized scope. Preserve unrelated changes. Run the relevant local gates in [Testing](docs/TESTING.md), then integrate the verified temporary branch. When PRs are disabled, push the authorized integration directly to main without rewriting history.
2. Confirm that exact main SHA's **Validate and test** CI gate succeeded. The gate requires the root-domain shape, deterministic checks, and the selected core or full browser scope against the audited fallback build. Success for another revision is insufficient. Core-only CI does not satisfy the full-regression release gate.
3. Read the current Pages source, custom domain, HTTPS state and Actions Variables. Production uses GitHub Actions with `SITE=https://ams-signals.com` and `BASE_URL=/`. Missing variables select the workflow fallback `https://ds54e.github.io/ams-signals/`; do not silently change settings to match this document.
4. Dispatch **Deploy GitHub Pages (manual)** on main. Verify the run's actual `head_sha` matches the validated revision and the artifact build, the full Chromium regression and deployment succeed. If main moved, reconcile and validate the intended revision before publishing.
5. Run the delivery-only deployed-site suite. Supply the full prior production SHA (not a guessed parent), expected deployed SHA, and successful manual deployment run ID. The config checks checkout/build inputs and the successful exact-SHA main deployment via read-only `gh run view`; it never deploys or starts a local server. It does not prove the served SHA by itself, so inspect the run and changed-page results together:

   ```bash
   SITE=https://ams-signals.com BASE_URL=/ PLAYWRIGHT_BASE_URL=https://ams-signals.com/ \
   LIVE_EXPECTED_SHA=<full-deployed-sha> LIVE_PREVIOUS_SHA=<prior-production-sha> \
   LIVE_DEPLOY_RUN_ID=<successful-manual-run-id> npm run test:live
   ```

6. Inspect HTTPS, Home, Timeline, Events, Analog, Digital, Lab, Search, Event-to-source navigation and narrow-screen display. Verify indexing and analytics markup below. Report the deployed SHA, CI/deploy run URLs, local/live results and any unperformed confirmation separately.

Documentation-only changes outside build inputs normally need no deployment. Tags/Releases are not part of routine publication. During authorized branch cleanup, check that each temporary branch is fully contained in main and has no unrelated uncommitted work before deletion.

## Public routes and indexing

The HTML routes are `/`, `/timeline/`, `/events/`, `/events/<id>/`, `/analog/`, `/analog/<slug>/`, `/digital/`, `/digital/<slug>/`, `/lab/`, `/lab/<slug>/`, `/companies/`, `/companies/<id>/`, `/people/`, `/people/<id>/` and `/search/`. Every page emits one robots directive and one self-canonical URL derived from the configured origin/base. Company and Person detail pages without a linked Golden Event retain their HTTP 200 empty state for readers, emit `noindex, follow`, and are omitted from the sitemap. The cross-site search utility `/search/` emits `noindex, follow` and is omitted from the sitemap; it lazily loads the static `/search-index.json`, which is not an HTML route. Other pages (including `/companies/` and `/people/`) emit `index, follow`. Nonempty Company/Person views include their existing factual Event summaries and detail links in a `noscript` fallback; JavaScript-enabled Timeline/Inspector behavior is unchanged. Adding or removing an entity's last linked Event changes its indexing eligibility automatically; do not add filler content or block crawling in robots.txt.

`/sitemap.xml` lists exactly the indexable HTML routes, including all `/<domain>/<slug>/` catalog detail pages. The retired `/export.json` route must return 404. `/robots.txt` allows crawling and advertises the sitemap. Verify the served endpoints and changed/deleted real Golden and catalog detail routes, not just configuration. Deleted real routes (including removed catalog detail URLs) must return 404 and remain blocking checks. The separate synthetic missing-route hosting diagnostic is non-blocking: only 404 confirms it; HTTP 5xx, 429 or request errors are unconfirmed, while other statuses are unexpected. Both non-confirmed outcomes are reported as skipped with a diagnostic attachment, never as passes. Do not automatically retry or follow redirects for this probe. A redirect check is needed when the deployment target itself changes.

Every `<url>` in `/sitemap.xml` except Home and `/timeline/` carries a deterministic `<lastmod>` derived from source dates, never the build date: Event = latest source `checkedAt`; catalog detail = `reviewedAt`; Company = `lastReviewed` and linked Events' latest `checkedAt`; Person = linked Events' latest `checkedAt`; each listing page = its latest child. `/feeds/events.xml` (50 newest Events by `addedAt`) and `/feeds/catalog.xml` (every Analog, Digital and Lab project by `addedAt`, never `reviewedAt`) are Atom 1.0 feeds with absolute canonical entry URLs; every page advertises both through `<link rel="alternate" type="application/atom+xml">`. Every page emits Open Graph and Twitter Card tags with the static 1200x630 `/og-default.png`. JSON-LD is limited to `WebSite` on Home, `SoftwareSourceCode` plus `BreadcrumbList` on catalog detail pages and `BreadcrumbList` alone on Event, Company and Person pages. After deployment, verify the two feeds and the social image return 200 with the expected content types, the sitemap carries `<lastmod>`, and the audits above still pass.

## Analytics boundary

`src/lib/analytics.mjs` and `src/layouts/BaseLayout.astro` own Cloudflare beacon emission. Production-origin builds include exactly one correct beacon per HTML page; other targets have none. `npm run check` audits the actual output without contacting a collector.

Production browser smoke intercepts only the exact analytics origins. It verifies served markup and application behavior without fake traffic or collector dependencies; other request/error guards remain active.

Provider-side ingestion is a separate check when requested: make a normal browser visit without interception and confirm resulting Page views/Visits in Cloudflare Web Analytics using authorized access. Missing access means unperformed ingestion verification, not a pass. Code/documentation work does not authorize analytics account changes.

## Recovery

Validate the intended revision through the same local and exact-SHA CI gates, then redeploy it under user authorization. Keep the current target/settings intact unless a domain/DNS change is separately authorized. Do not force-push main or invent an automatic rollback path.

The full browser regression suite is a blocking exact-SHA release gate: the manual Pages workflow will not deploy until the full fallback Chromium run and the artifact build succeed. `test:live` is not a substitute for it. Live checks cover delivery, major surfaces, changed/deleted Golden and catalog detail routes derived from the prior production SHA, indexing, analytics markup, representative interaction and narrow layouts. Keep the prior SHA even when releases skip commits. Failures are not retried automatically; report transient HTTP/provider failures separately without declaring a pass. For existing local Google Chrome, explicitly use `LIVE_CHROME=1`; no browser is installed by this command.
