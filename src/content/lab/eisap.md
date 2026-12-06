---
name: "EISAP"
aliases: ["SOCEIS", "Electrochemical Impedance Spectroscopy Analysis Program"]
description: "Desktop application for batch electrochemical impedance screening, relaxation-time analysis and complex nonlinear least-squares fitting, with parameter trends and configurable confidence intervals across saved measurement files. It analyzes instrument exports without live acquisition; the canonical default branch is master, despite a README update command referring to main."
scope:
  analysis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Copilot-credited commit corrected imaginary-impedance import signs and stale CNLS plot-tab removal. The executable fixes are integrated on master and retained in the reviewed reader and plotting source."
  sources: ["dev-commit", "dev-reader", "dev-plots"]
  reviewedAt: "2026-12-06"
access: "MIT Python application using DearPyGui and scientific dependencies; imports saved .mpt, .dta, CSV and text impedance records; no connected instrument is required; use the canonical master branch for source checkout."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: code
    title: "Canonical EISAP repository"
    url: "https://github.com/hangyu-yu/EISAP"
    purpose: code
  - id: readme
    title: "Batch EIS workflow, formats, former SOCEIS name and setup instructions"
    url: "https://github.com/hangyu-yu/EISAP/blob/72ccde0a3542426c1d00f7a29f21fe3dc7f5fb68/README.md"
  - id: repository-metadata
    title: "Canonical repository metadata identifying master as the default branch"
    url: "https://api.github.com/repos/hangyu-yu/EISAP"
  - id: activity
    title: "Separate Tikhonov DRT and reconstructed-impedance frequency axes"
    url: "https://github.com/hangyu-yu/EISAP/commit/c0fbfe1308ed6b6547cd936642bfd28335a0a286"
  - id: maintenance-earlier
    title: "Add per-parameter confidence levels and batch curve-fitting settings"
    url: "https://github.com/hangyu-yu/EISAP/commit/d93bc0f697ca04c61556172bc16cd4a71c5b9f61"
  - id: fitting
    title: "Retained equivalent-circuit evaluation and fitting implementation"
    url: "https://github.com/hangyu-yu/EISAP/blob/72ccde0a3542426c1d00f7a29f21fe3dc7f5fb68/src/Methods/CNLS/Circuit.py"
  - id: dev-commit
    title: "Copilot-credited executable import and plot-tab fixes"
    url: "https://github.com/hangyu-yu/EISAP/commit/86f51d159fa0ad0ed7ee87a35bd61009c95a0dbd"
  - id: dev-reader
    title: "Retained imaginary-impedance sign correction in the general file reader"
    url: "https://github.com/hangyu-yu/EISAP/blob/72ccde0a3542426c1d00f7a29f21fe3dc7f5fb68/src/Functions/01_Data_read/read_general_all.py"
  - id: dev-plots
    title: "Retained alias-based removal of stale CNLS parameter and element tabs"
    url: "https://github.com/hangyu-yu/EISAP/blob/72ccde0a3542426c1d00f7a29f21fe3dc7f5fb68/src/GUI/Utils/cnls_plots.py"
  - id: history
    title: "Canonical history through the reviewed master head"
    url: "https://github.com/hangyu-yu/EISAP/commits/72ccde0a3542426c1d00f7a29f21fe3dc7f5fb68/"
---

### Scope and limits

Analysis covers saved EIS records, consistency screening, distribution of relaxation times (DRT), complex nonlinear least-squares (CNLS) fitting and parameter trends across files. Batch analysis does not establish live Acquisition or an instrument Test procedure. The actual default branch is `master`; the README's `git pull origin main` instruction does not identify the canonical branch correctly. [Workflow and setup text](#source-readme) · [Repository metadata](#source-repository-metadata).

### Implementation

The DearPyGui application reads instrument exports into common frequency and complex-impedance representations, supports single-file and batch views, and persists processed EIS/DRT/CNLS results. The circuit implementation evaluates configured elements and fits bounded parameters, while the plotting module presents trends across the campaign. These are conventional numerical analysis operations independent of the development-provenance label. [Application workflow](#source-readme) · [Circuit implementation](#source-fitting) · [Batch plots](#source-dev-plots).

### Maintenance evidence

August 3, 2026 adds per-parameter confidence levels and batch curve-fitting settings. September 29, 2026 separates DRT-grid frequencies from reconstructed-impedance frequencies and adds regression coverage for gapped input spectra. Both commits occur on the default `master` branch's first-parent chain; dates are UTC committer dates. [Confidence and batch settings](#source-maintenance-earlier) · [Frequency-axis correction and tests](#source-activity).

### Development provenance

The May 4, 2026 commit explicitly credits Copilot (`copilot@github.com`) and changes executable code. Its general reader adds an imaginary-column spelling and corrects signs for already-negated headers; its CNLS plotting code resolves DearPyGui aliases before removing stale parameter and element tabs. The commit is on `master`'s first-parent chain, and both fixes remain in the reviewed head. This specific retained contribution supports AI-ASSISTED without attributing all EISAP code to AI. [Attributed diff](#source-dev-commit) · [Retained reader](#source-dev-reader) · [Retained plotting logic](#source-dev-plots) · [Canonical integration history](#source-history).

### Selection boundary

EISAP's campaign-oriented batch processing, confidence settings and parameter-trend views add a distinct workflow alongside DearEIS's project GUI and hybrid-drt's probabilistic joint-domain API. SOCEIS is the project's former name and compatibility identifier, not a second implementation to list or count. [Workflow and naming](#source-readme) · [Batch fitting maintenance](#source-maintenance-earlier). Source inspection only; numerical results and hardware measurements were not independently reproduced.
