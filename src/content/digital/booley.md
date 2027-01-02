---
name: Booley
description: RTL workspace combining sandboxed coding agents in per-thread Git worktrees, a browser GUI (Booley UI on T3 Code) and waveform queries with deterministic simulation, lint, synthesis and FPGA implementation via Vivado or nextpnr. Its metric-driven workflow checks commits against configured area, timing, coverage and mutation bounds from tool reports.
scope:
  design:
    ai: true
  synthesis:
    ai: false
  verification:
    ai: true
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for updating executable Simulation Record validators and adding an SDC-handoff regression. These changes remain in the canonical project after the older Goal Mode and its previously cited mutation-scope test were removed."
  sources: ["activity-review-20261124", "development-retained-20261124", "development-validator-20261124"]
  reviewedAt: '2026-11-24'
access: Apache-2.0 Python/Rust tooling (booley-rtl on PyPI); Docker sandbox, EDA stack and agent CLIs (such as Claude Code or Codex) are required for the integrated browser GUI workflow, with licensed Vivado for Vivado FPGA targets or open-source Yosys/nextpnr for iCE40/ECP5 targets.
addedAt: '2026-10-18'
reviewedAt: "2027-01-02"
sources:
- id: code
  title: Canonical public implementation
  url: https://github.com/boldaxolotl/booley
  purpose: code
- id: readme
  title: Project workflow and operating boundaries at the captured revision
  url: https://github.com/boldaxolotl/booley/blob/a8886529f23488fef98fc92524b67aa7d983c4c7/README.md
- id: activity
  title: 'Merge pull request #1651 from boldaxolotl/codex/issue-1561-finish'
  url: https://github.com/boldaxolotl/booley/commit/c28daf4fc6f74fdee44592284aa2b410ff6752b8
- id: implementation-1
  title: 'Released implementation: crates/bwave/src/lib.rs'
  url: https://github.com/boldaxolotl/booley/blob/9f5bc119d195d46845fe6671734f1f371c60c6ed/crates/bwave/src/lib.rs
- id: implementation-2
  title: Current Target and Flow metric-bound configuration
  url: https://github.com/boldaxolotl/booley/blob/a8886529f23488fef98fc92524b67aa7d983c4c7/src/booley/measurement/metrics_file.py
- id: fpga-implementation
  title: Vivado FPGA implementation flow and report handling
  url: https://github.com/boldaxolotl/booley/blob/a8886529f23488fef98fc92524b67aa7d983c4c7/src/booley/flows/fpga/flow.py
- id: activity-review-20261124
  title: Claude-credited Simulation Record validator and SDC-handoff corrections
  url: https://github.com/boldaxolotl/booley/commit/419b490cc57eb875ac7490730cbda925c4998b41
- id: development-retained-20261124
  title: Retained executable SDC-handoff regression
  url: https://github.com/boldaxolotl/booley/blob/a8886529f23488fef98fc92524b67aa7d983c4c7/tests/qa/test_missions.py
- id: development-validator-20261124
  title: Retained Simulation Record schema and artifact validation
  url: https://github.com/boldaxolotl/booley/blob/a8886529f23488fef98fc92524b67aa7d983c4c7/qa/missions/taxi/fixtures/simulation-record/validate_parallel.py
- id: website
  title: Official project website and documentation
  url: https://booley.dev/
  purpose: official
- id: refused-admission
  title: "November 19 refused-flow outcome and admission diagnostic correction"
  url: "https://github.com/boldaxolotl/booley/commit/dd7167c56dba6af6c41653d0169dc98053c88321"
- id: refused-admission-retained
  title: "Retained endpoint memory-warning handling"
  url: "https://github.com/boldaxolotl/booley/blob/dd7167c56dba6af6c41653d0169dc98053c88321/src/booley/flows/endpoint_session.py"
- id: release-0-6-1
  title: "Booley v0.6.1 published release"
  url: "https://github.com/boldaxolotl/booley/releases/tag/v0.6.1"
- id: maintenance-20270101
  title: "January 1 PR #8586 adding Yosys and nextpnr-ice40 FPGA implementation"
  url: "https://github.com/boldaxolotl/booley/commit/cb5ea2a83dbfa00b34797644c7f7f9bc979b58f7"
---

### Implementation

The sandboxed developer agents run in isolated per-thread Git worktrees orchestrated through Booley UI (a browser GUI built on T3 Code, replacing the older VS Code Dev Containers and `booley chat` workflow), authoring RTL and investigating test/waveform evidence via native `bwave` to support AI Design and AI Verification. Fixed synthesis measurements are ordinary Synthesis; changing RTL to meet an area bound does not itself establish AI synthesis-script optimization. The FuseSoC/Edalize FPGA flows provide conventional Layout through actual implementation runs and report/bitstream handling via Vivado and `nextpnr` (iCE40/ECP5). [Physical flow](#source-fpga-implementation) · [Project workflow](#source-readme) · [Waveform implementation](#source-implementation-1) · [v0.6.1 release](#source-release-0-6-1).

Current configuration uses `metrics.toml` tables keyed by Target and Flow, with explicit bounds and tracked metrics. This replaces the retired Goal Mode in the older article. Input specifications, supported tools and metric selection remain project requirements; a measured result is not tapeout qualification. [Current metric contract](#source-implementation-2).

### Maintenance evidence

Earlier Goal Mode maintenance is historical. The November 18 integration corrects executable validators for current Simulation Record schemas, identifiers and artifacts and tests that the setup prompt supplies the exact SDC fixture. The change is integrated in both the stored activity-capture head and the current reviewed head; monthly counts remain a separately captured signal. [Earlier checkpoint](#source-activity) · [Current implementation change](#source-activity-review-20261124).

Reviewed November 25, 2026. November 19 follows the November 18 Simulation Record validator update with a correction to Flow Job refusal handling. Refused outcomes are explicitly marked across flow endpoints and no longer receive misleading memory-admission warnings; the integration includes regression changes for simulation, elaboration, target omission and endpoint admission. This is execution-status and evidence maintenance, not a new verification engine or a measured memory reduction. [Integration](#source-refused-admission) · [Retained endpoint logic](#source-refused-admission-retained).

Reviewed January 2, 2027. On December 29, 2026 UTC, `v0.6.1` delivered the T3 Code browser GUI (Booley UI) and per-thread Git worktree workflow, `booley flow sim --resume-from`, `booley doctor --agent-checks`, logical synthesis estimates, and interactive waveform viewer editing with sandbox-native `bwave`. On January 1, 2027 UTC, `main` first-parent merge PR #8586 (`cb5ea2a83dbfa00b34797644c7f7f9bc979b58f7`) implemented iCE40 FPGA Targets with Yosys and `nextpnr-ice40` alongside ECP5 and Vivado backends, establishing the reviewed meaningful checkpoint. Source inspection only; no EDA or model experiment was independently reproduced. [v0.6.1 release](#source-release-0-6-1) · [PR #8586 iCE40 nextpnr flow](#source-maintenance-20270101).

### Development provenance

The previously cited mutation-scope test was removed with Goal Mode, so it no longer supports a retained-code claim. The November 18 validator and SDC regression changes explicitly credit Claude Opus 5.5 and remain in the current code, supporting AI-ASSISTED for that bounded contribution. [Attributed change](#source-activity-review-20261124) · [Retained regression](#source-development-retained-20261124) · [Retained validators](#source-development-validator-20261124).
