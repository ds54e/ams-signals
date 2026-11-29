---
name: ams-signals-release
description: Execute an authorized merge to main, exact-SHA CI verification, manual GitHub Pages deployment, live post-deploy checks and temporary-branch cleanup. Use only when the user authorizes integration and/or release.
---

# Release and deployment workflow

[RELEASING.md](../../../RELEASING.md) owns production rules, route/indexing expectations and authorization boundaries; [Testing](../../../docs/TESTING.md) owns verification gates. Follow only the steps the user has authorized.

## 1. Pre-merge verification

1. Check `git status`, `git branch` and the diff against `main`; preserve unrelated working-tree changes.
2. Confirm local gates passed for the exact commit(s) being integrated:
   - Docs/guidance/skill-only changes: `npm run check:docs` (confirm with `node tools/ci-impact.mjs $(git rev-parse main)` that `docs_only=true`).
   - Code or published-content changes: `npm run check`, plus `npm run test:smoke -- --grep @core` (or full `npm run test:smoke` for broad visual/layout changes).
3. Verify repository-local git author/committer identity matches `AGENTS.md` before creating commits.

## 2. Integrate to `main` and verify exact-SHA CI

1. Merge the verified temporary branch into `main` (fast-forward or authorized merge, never rewriting `main` history) and push `main` to `origin`.
2. Wait for and inspect the **Validate and test** CI run on that exact `main` SHA (`gh run list` / `gh run view`). Confirm the run's `headSha` matches `git rev-parse HEAD` and succeeded.
3. If the change is documentation-only outside build inputs, skip Pages deployment per [RELEASING.md](../../../RELEASING.md#publication) and proceed directly to branch cleanup if authorized.

## 3. Manual GitHub Pages deployment (when authorized and needed)

1. Record the **prior live production SHA** before dispatching (from the previous successful **Deploy GitHub Pages (manual)** run on `main`, not a guessed parent).
2. Confirm GitHub Pages configuration and Actions Variables (`SITE=https://ams-signals.com`, `BASE_URL=/`) without modifying settings.
3. Dispatch **Deploy GitHub Pages (manual)** on `main` (`gh workflow run pages.yml --ref main`), wait for completion and verify `headSha` equals the validated `main` SHA and all jobs (`build`, `smoke`, `deploy`) succeeded.

## 4. Delivery-only live verification

Run the live check suite against `https://ams-signals.com/` with the exact deployed SHA, prior production SHA and successful manual deploy run ID:

```bash
SITE=https://ams-signals.com BASE_URL=/ PLAYWRIGHT_BASE_URL=https://ams-signals.com/ \
LIVE_EXPECTED_SHA=<full-deployed-sha> LIVE_PREVIOUS_SHA=<prior-production-sha> \
LIVE_DEPLOY_RUN_ID=<successful-manual-run-id> npm run test:live
```

Add `LIVE_CHROME=1` only when explicitly targeting a local Google Chrome binary. Report transient HTTP/provider failures or skipped synthetic missing-route diagnostics separately without declaring a pass.

## 5. Branch cleanup and final report

1. Only when authorized, check `git status` and confirm each temporary branch is fully contained in `main` (`git merge-base --is-ancestor <branch> main`) before deleting it locally (and remotely if pushed).
2. Report the merged/deployed SHA, exact CI and Pages run URLs, `test:live` results, cleaned branches and any unperformed confirmation (such as Cloudflare provider-side ingestion).
