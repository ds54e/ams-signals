---
name: "Pulsim"
aliases: []
description: "C++ and Python power-electronics simulator combining piecewise-linear switching models with multiple integration engines, control loops and loss/thermal calculations. Version 2.1.0 adds external-device C ABI support, periodic steady state, sensitivities and recorders alongside frequency-domain analysis; converter-focused model and engine restrictions remain."
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited on the transient discontinuity-restart fixed-point fix in core/include/pulsim/solver/run_transient.hpp, merged into main through PR #150 and retained at the reviewed head."
  sources: [ai-change, development-retained]
  reviewedAt: "2026-11-29"
access: "MIT-licensed C++ core and Python bindings; requires local build or supported Python wheel."
addedAt: "2026-11-29"
reviewedAt: "2026-12-05"
sources:
  - id: code
    title: "Canonical Pulsim repository"
    url: "https://github.com/lgili/Pulsim"
    purpose: code
  - id: website
    title: "Official Pulsim documentation"
    url: "https://lgili.github.io/Pulsim/"
    purpose: official
  - id: activity
    title: "Merge post-2.1.0 core solver integration (PR #150)"
    url: "https://github.com/lgili/Pulsim/commit/04f27ac3dab3aa518a89a3d6baa2aa36c1e78cf3"
  - id: ai-change
    title: "Claude-credited transient restart fixed-point fix"
    url: "https://github.com/lgili/Pulsim/commit/609b55f9d6dbce8b69002220d669ef036b183f2f"
  - id: development-retained
    title: "Retained transient solver implementation at reviewed head"
    url: "https://github.com/lgili/Pulsim/blob/04f27ac3dab3aa518a89a3d6baa2aa36c1e78cf3/core/include/pulsim/solver/run_transient.hpp"
  - id: earlier
    title: "Fix closed-loop loss and thermal aggregation"
    url: "https://github.com/lgili/Pulsim/commit/6226157fcd22feaa155d2dd966928389744d10fb"
  - id: release-2-1
    title: "Published Pulsim 2.1.0 release"
    url: "https://github.com/lgili/Pulsim/releases/tag/v2.1.0"
  - id: release-2-1-capabilities
    title: "Pulsim 2.1.0 README with implemented features and engine limits"
    url: "https://github.com/lgili/Pulsim/blob/v2.1.0/README.md"
  - id: control-event-integration
    title: "December 3 control-event queue and solver integration"
    url: "https://github.com/lgili/Pulsim/commit/b44020c4b93092459edf9d26bcee990830c6dd33"
---

### Scope and limits

The released 2.1.0 implementation includes opt-in exact-engine outputs, sensitivities and recorders, the ESDIRK43 variable-step integrator, external devices through a C ABI, and periodic steady-state operations. Small-signal MNA Bode analysis, swept-sine frequency-response analysis and closed-loop margins complement transient runs. Engine and device support remain conditional: some steady-state operations require an affine one-period map, unsupported SPICE model mappings are rejected, and illustrative synthetic parts do not establish calibrated hardware models. [Release](#source-release-2-1) · [Versioned capabilities and restrictions](#source-release-2-1-capabilities).

Pulsim provides conventional circuit Simulation tailored to switching power converters, including discontinuity handling, closed-loop control coupling and switching/conduction loss and thermal calculations. Its piecewise-linear switch abstraction is distinct from full transistor-level SPICE compact-model simulation. [Documentation](#source-website).

### Maintenance evidence

Version 2.1.0 was published November 25, 2026. The December 3 development integration separately moves control ticks through the event queue and repairs exact-engine flyback and late ramp-end behavior. It follows the released feature boundary and does not advance the saved activity record. [Published release](#source-release-2-1) · [Later integration](#source-control-event-integration).

June 7, 2026 fixed closed-loop loss and temperature aggregation, and November 27, 2026 merged PR #150 on `main` with discontinuity-restart KCL refinement, soft-switching KPIs and cross-platform regression tests. [Earlier thermal fix](#source-earlier) · [PR #150 integration](#source-activity).

### Development provenance

Commit `609b55f9` credits Claude (`Co-Authored-By: Claude Opus 5.5`) for executable solver changes in `core/include/pulsim/solver/run_transient.hpp`, integrated into `main` via PR #150 and retained at head `04f27ac3`. [Credited commit](#source-ai-change) · [Retained header](#source-development-retained).

### Selection boundary

Alongside general SPICE engines such as ngspice and Xyce, Pulsim adds a dedicated piecewise-linear switching-converter transient and loss/thermal solver with Python bindings. Source inspection only; no converter benchmark was independently executed.
