---
name: ams-signals-golden-research
description: Research, verify and curate Golden Events, Companies and People from public sources or cross-agent research leads. Use for web research, candidate triage and adding or strengthening Golden records, not catalog curation or traffic analytics.
---

# Golden research and curation

Use this workflow when researching new public signals, triaging leads from web search or feeds, or adding and strengthening records under `src/data/events/`, `src/data/companies/` and `src/data/people/`.

Read [src/data/AGENTS.md](../../../src/data/AGENTS.md) and the relevant sections of the [Golden evidence contract](../../../docs/GOLDEN.md) before editing. [Timeline terminology](../../../docs/TIMELINE.md#terminology) owns `kind` meanings; [the Golden schema](../../../src/lib/golden-schema.mjs) owns record shape.

## 1. Start from the checked-in corpus

1. Inspect existing Events, Companies and People for the target company, person or topic before searching the web. Check canonical Company IDs, `aliases` and `predecessors` so you do not duplicate an existing milestone or revive a retired Company ID.
2. When scanning RSS/Atom feeds, arXiv queries or local lead JSON, use `node tools/candidates.mjs` to filter already-cited URLs and flag likely duplicates and company mentions. Print to stdout by default, or write only to git-ignored `.research/` with `--write`; never commit `.research/` or create a candidate ledger.

## 2. Verify primary sources and handoff leads

- Use whatever web-search or fetch capability is available in the active agent, or accept source leads gathered in another session (for example, web research handed off from another agent).
- Always verify every retained claim against the primary public source at the precision actually inspected. Never copy unverified search snippets as established fact, and never imply full-text review of a paywalled, truncated or inaccessible page.
- Apply both qualifying checks from [Qualifying activity](../../../docs/GOLDEN.md#qualifying-activity): concrete AMS verification, analog/behavioral circuit-modeling or AI analog-design scope, plus an observable corporate role at the Event date (or the narrow AMS-specific standard exception).
- Preserve [source modality](../../../docs/GOLDEN.md#source-modality-and-hiring): distinguish posted roles, internship plans, announcements, papers, proceedings, patents and personal reports. Hold ambiguous candidates out rather than adding speculative or pending records.

## 3. Author or strengthen records

- Strengthen an existing Event when new evidence supports the same milestone or supplies a better date; create a new Event only for a distinct dated occurrence.
- Set `when` to the first verified public date at its supported precision (`YYYY`, `YYYY-MM` or `YYYY-MM-DD`). Keep `checkedAt` (actual source-check date) and `addedAt` (first corpus-addition date, fixed on creation and unchanged on later edits) distinct from `when`.
- Classify every source with its required structured `kind` (`job-posting`, `paper`, `proceedings`, `patent`, `press-release`, `company-page`, `standard`, `thesis`, `repository`, `news`, `other`) and optional `dateBasis` only when the source establishes it and it matches `when`.
- When updating Company `lastReviewed`, `predecessors` or Person `affiliations`, reuse sources already verified on Golden Events per [Company lineage and Person affiliations](../../../docs/GOLDEN.md#company-lineage-and-person-affiliations).
- Never add catalog projects into Golden Events solely because they exist in Analog, Digital or Lab.

## 4. Validate and report

Run from the repository root on a temporary branch:

```bash
npm run validate
npm run lint:facts
npm run check:duplicates
npm run check
```

Inspect every warning from `check:duplicates` editorially (warnings are review prompts, not automatic deletion instructions). If viewer or surface behavior is also affected, run `npm run test:smoke -- --grep "@core-(common|golden)"` per [Testing](../../../docs/TESTING.md).

Finish by reporting added/updated record IDs, primary sources verified, any candidates intentionally held out (with reason), checks run and any access limits encountered. Research and local edits do not authorize merge or deployment.
