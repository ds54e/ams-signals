---
name: ZPDK45
aliases:
  - zpdk45
description: Predictive 45 nm CMOS kit with transistor-level SRAM generation, device models, 56 shared-diffusion standard cells, ngspice simulation and KLayout layout/DRC/LVS/PEX. Version 6.0 adds six portable zprobe audit/sizing commands and repairs thick-oxide/IO extraction. The kit has no foundry or silicon correlation; SRAM, timing and extraction qualification remain bounded.
scope:
  design:
    ai: false
  simulation:
    ai: false
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: The project maintainer (ds54e) discloses AI-assisted development of ZPDK45's implementation, alongside the README's explicit disclosure that AI agents authored and fitted the shipped BSIM4 compact models. Public commit history does not break out per-commit AI attribution.
  sources:
    - code
  reviewedAt: '2026-12-12'
access: Apache-2.0 project source; generators, checks and user commands require Python 3.12 or later plus external EDA tools under their own terms. Predictive research kit only, without manufacturing or signoff qualification.
addedAt: '2026-12-12'
reviewedAt: '2026-12-20'
sources:
  - id: code
    title: Canonical ZPDK45 implementation and README model disclosure
    url: https://github.com/ds54e/zpdk45
    purpose: code
  - id: limits
    title: Pinned v4.5 model, extraction, timing and circuit-bench limitations
    url: https://github.com/ds54e/zpdk45/blob/ac198af933b40ffb2328a09fcc7ca1faf7028efd/docs/limits.md
  - id: limits-v55
    title: Pinned v5.5 limitations, SAR CDAC DRC and optional v4.0/bench caveats
    url: https://github.com/ds54e/zpdk45/blob/e0d868d2411f823d71ebdefe63bfa64e5bb88db6/docs/limits.md
  - id: release-v50
    title: ZPDK45 v5.0 release (56 shared-diffusion cells and 7x7 timing libraries)
    url: https://github.com/ds54e/zpdk45/releases/tag/v5.0
  - id: release-v55
    title: ZPDK45 v5.5 release (analog layout, mixed-signal fault and timing receipts)
    url: https://github.com/ds54e/zpdk45/releases/tag/v5.5
  - id: sram-compiler
    title: Transistor-level tiled SRAM netlist and layout generator
    url: https://github.com/ds54e/zpdk45/blob/ac198af933b40ffb2328a09fcc7ca1faf7028efd/tools/sram_tiled_compiler.py
  - id: sram-guide
    title: Supported SRAM views and qualification boundaries
    url: https://github.com/ds54e/zpdk45/blob/ac198af933b40ffb2328a09fcc7ca1faf7028efd/generators/sram/README.md
  - id: librelane-guide
    title: Supported user-design LibreLane workflow
    url: https://github.com/ds54e/zpdk45/blob/ac198af933b40ffb2328a09fcc7ca1faf7028efd/docs/guide/librelane.md
  - id: librelane-flow
    title: Executable LibreLane digital implementation flow
    url: https://github.com/ds54e/zpdk45/blob/ac198af933b40ffb2328a09fcc7ca1faf7028efd/generators/digital/librelane/flow.py
  - id: activity
    title: December 9 v4.5 bench, installation and test implementation
    url: https://github.com/ds54e/zpdk45/commit/ac198af933b40ffb2328a09fcc7ca1faf7028efd
  - id: activity-v50
    title: December 12 v5.0 56-cell shared-diffusion library and timing implementation
    url: https://github.com/ds54e/zpdk45/commit/6d2f840ee5be88f35cf316128d86d7c3883629c8
  - id: activity-v55
    title: December 14 v5.5 analog layout, mixed-signal fault and timing-audit implementation
    url: https://github.com/ds54e/zpdk45/commit/e0d868d2411f823d71ebdefe63bfa64e5bb88db6
  - id: maintenance-earlier
    title: December 1 wire-RC corners, routed LVS and extraction changes
    url: https://github.com/ds54e/zpdk45/commit/230f450a55a250c2f22d890f2adb04679c7e4cd7
  - id: activity-v60
    title: December 18 version 6.0 integration across 548 files
    url: https://github.com/ds54e/zpdk45/commit/ba39cd51534738aa9d20a2ba4fecfbaf392fbfff
  - id: release-v60
    title: Published ZPDK45 version 6.0
    url: https://github.com/ds54e/zpdk45/releases/tag/v6.0
  - id: release-notes-v60
    title: Portable probes and extraction repairs in version 6.0
    url: https://github.com/ds54e/zpdk45/blob/ba39cd51534738aa9d20a2ba4fecfbaf392fbfff/docs/release-notes.md
  - id: limits-v60
    title: Current SRAM, timing, DRC and extraction limitations
    url: https://github.com/ds54e/zpdk45/blob/ba39cd51534738aa9d20a2ba4fecfbaf392fbfff/docs/limits.md
  - id: status-v60
    title: Reported extraction corpus and qualification status
    url: https://github.com/ds54e/zpdk45/blob/ba39cd51534738aa9d20a2ba4fecfbaf392fbfff/docs/status.md
relations: []
---

### Scope and limits

Design covers executable transistor-level SRAM generation for supported shapes; Simulation covers device models and supported electrical benches; Layout covers PCells, physical views, DRC/LVS and parasitic extraction. The entire process is predictive only, with no foundry, silicon correlation, shuttle or manufacturing signoff. Earlier v4.0 transistor fits pass only 27/36 and 28/36 core nMOS/pMOS checks, 25/29 and 21/29 HVT checks, and 158/491 and 104/491 thick-oxide checks, and all 54 reported v4.0 routed timing cases fail the complete acceptance gate. Historically, in v5.0 and v5.5, the `sar_cdac` extraction fixture fails DRC (`VIA1.1`, `METAL4.2`, `METAL5.6`), settled-state 7x7 timing tables provide no history-aware early (hold) lower bound, the v5.0 routed-timing receipts do not name the timing libraries used, and the v5.5 timing-table consumer excludes 71 of 106 combinational LVF records (including four negative values) then tracked for v6.0. [Generator](#source-sram-compiler) · [v4.5 limits](#source-limits) · [v5.5 limits](#source-limits-v55) · [v5.0 release](#source-release-v50) · [v5.5 release](#source-release-v55).

In v6.0, `sar_cdac` and all five layout fault variants report zero DRC violations; the earlier fixture failure above belongs to v5.0/v5.5. The 64×32 SRAM remains placement-only, without top-level bank-select/multiplexer or signal/supply routing, and LVS is pending. Wide-metal DRC still has short-jog/notch gaps. [Current limitations](#source-limits-v60).

The `pex-audit` command has no 3D field-solver baseline: clean synthetic scoring returns `UNSUPPORTED`, and injected-fault detection does not establish extraction accuracy. Qualification timing views contain checks absent from the Euler libraries used by the digital flow, with different load grids. Shipped libraries lack HVT LVF tables and checks remain narrowly TT-only. OTA repair uses fixed supplied lumped parasitics rather than GDS re-extraction. [Qualification boundaries](#source-limits-v60).

### Implementation

Six core, HVT and thick-oxide nMOS/pMOS model families, corners, mismatch support and passive models connect to Xschem/ngspice workflows. KLayout PCells, technology generation, analog and routed digital LVS, and mixed-top assembly provide executable physical support. Release 5.0 expands the digital standard-cell library to 56 shared-diffusion cells (adding `CLKBUF_X4`, `FA_X1` and `SDFFR_X1` to the 53 cells of v4.5) with typical, slow and fast 7x7 Liberty files in ns, pF and pJ, while noting missing per-input `internal_power` tables on the three new cells. Release 5.5 installs five verification receipt records in `models/lib/v55_receipts/`: typical-corner analog layout checks for common-centroid pair matching, current mirror and cascode cells; a mixed-signal fault-robustness check reporting 98.66% (4,262/4,320) detection with zero false alarms and 1,024-code Icarus parity alongside 240 leave-one-seed-out interval overhangs (58 UNSUPPORTED) and 27 indistinguishable fault pairs; and timing-table audits passing one routed-SI case (`metal1 L50 tt`) and one sequential LVF case (`DLH_X1 tt`). [Canonical implementation](#source-code) · [v5.0 release](#source-release-v50) · [v5.5 release](#source-release-v55) · [v5.5 limits](#source-limits-v55).

Metal/via resistance and capacitance extraction has qualified geometry coverage, fallback behavior and numerical limits; it is not unrestricted signoff PEX. Small generated SRAM circuit and physical views exist, but release timing remains unqualified and early leakage estimates remain uncalibrated. The supported LibreLane flow accepts user RTL and orchestrates synthesis, placement, routing, timing, stream-out, DRC and LVS; its existence does not establish timing closure or extend the predictive process to manufacturing. [SRAM scope](#source-sram-guide) · [User workflow](#source-librelane-guide) · [Flow implementation](#source-librelane-flow) · [v5.5 limits](#source-limits-v55).

Version 6.0 installs six portable `zprobe` commands: `match-audit`, `sta-audit`, `lut-size`, `ms-check`, `view-audit` and `pex-audit`. It repairs thick-oxide/IO extraction, tightens DRC/LVS/Liberty checks and updates Monte Carlo interpolation and analog sizing/replay. The reported 707-layout extraction corpus includes fallback extraction; that coverage does not establish unrestricted accuracy. [Release notes](#source-release-notes-v60) · [Reported corpus](#source-status-v60).

### Maintenance evidence

Reviewed main first-parent checkpoints progress from December 1 (wire-RC corners, routed thick-oxide LVS and extraction) and December 9 (`v4.5` benches and installation) through **`v5.0`** (`6d2f840ee5be88f35cf316128d86d7c3883629c8`, December 12 at 15:12:40 UTC) and **`v5.5`** (`e0d868d2411f823d71ebdefe63bfa64e5bb88db6`, December 14, 2026 at 08:29:14 UTC, changing 300 files with analog-layout, mixed-signal fault and timing-table check implementations and receipts). Both `v5.0` and `v5.5` are published as GitHub Releases with selectable `make kit-version` switching. Commit dates here are UTC committer dates. [Earlier maintenance](#source-maintenance-earlier) · [v4.5 checkpoint](#source-activity) · [v5.0 checkpoint](#source-activity-v50) · [v5.5 checkpoint](#source-activity-v55).

Version 6.0 is the current published release. Its December 18, 2026 at 04:41:37 UTC first-parent integration changes 548 files, with publication later that day. [Executable integration](#source-activity-v60) · [Release](#source-release-v60).

### Development provenance

The project maintainer (`ds54e`) discloses AI-assisted development of ZPDK45's implementation, and the public README explicitly states that AI agents authored the compact models and fitted them to 45 nm-generation targets starting from BSIM4 defaults. Public commit history does not break out per-commit AI attribution or predecessor revision identifiers, so this label rests on direct maintainer disclosure paired with the public README and repository. The simulation, optimization, extraction and checking workflows do not establish runtime model-driven AI, so all three functional flags remain false. [README disclosure and public implementation](#source-code).

### Selection boundary

The distinct contribution is a self-contained predictive process with executable SRAM generation, a 56-cell shared-diffusion digital library and integrated simulation and physical workflows alongside foundry PDKs, generic layout frameworks and memory compilers. It is useful for research and tool integration within its declared limits; it cannot be treated as a manufacturable substitute. Source and reported-result review supports this entry, while circuit accuracy, PEX coverage, fault detection and timing acceptance were not independently reproduced. [Implementation](#source-code) · [Compiler](#source-sram-compiler) · [v5.5 limits](#source-limits-v55).
