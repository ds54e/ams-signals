---
name: Pulsim
aliases: []
description: C++ and Python power-electronics simulator combining piecewise-linear switching models with multiple integration engines, control loops and loss/thermal calculations. Releases through v3.1.0 add typed errors, exact fixed-step grids, opt-in f/q power MOSFETs, continuous control, electrical-thermal feedback and schematic v2 alongside frequency-domain analysis; converter-focused engine and model limits remain.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude is credited on the transient discontinuity-restart fixed-point fix in core/include/pulsim/solver/run_transient.hpp, merged into main through PR #150 and retained at the reviewed head.
  sources:
    - ai-change
    - development-retained
  reviewedAt: '2026-11-29'
access: MIT-licensed C++ core and Python bindings; requires local build or supported Python wheel.
addedAt: '2026-11-29'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: Canonical Pulsim repository
    url: https://github.com/lgili/Pulsim
    purpose: code
  - id: website
    title: Official Pulsim documentation
    url: https://lgili.github.io/Pulsim/
    purpose: official
  - id: activity
    title: Merge post-2.1.0 core solver integration (PR #150)
    url: https://github.com/lgili/Pulsim/commit/04f27ac3dab3aa518a89a3d6baa2aa36c1e78cf3
  - id: ai-change
    title: Claude-credited transient restart fixed-point fix
    url: https://github.com/lgili/Pulsim/commit/609b55f9d6dbce8b69002220d669ef036b183f2f
  - id: development-retained
    title: Retained transient solver implementation at reviewed head
    url: https://github.com/lgili/Pulsim/blob/04f27ac3dab3aa518a89a3d6baa2aa36c1e78cf3/core/include/pulsim/solver/run_transient.hpp
  - id: earlier
    title: Fix closed-loop loss and thermal aggregation
    url: https://github.com/lgili/Pulsim/commit/6226157fcd22feaa155d2dd966928389744d10fb
  - id: release-2-1
    title: Published Pulsim 2.1.0 release
    url: https://github.com/lgili/Pulsim/releases/tag/v2.1.0
  - id: release-2-1-capabilities
    title: Pulsim 2.1.0 README with implemented features and engine limits
    url: https://github.com/lgili/Pulsim/blob/v2.1.0/README.md
  - id: control-event-integration
    title: December 3 control-event queue and solver integration
    url: https://github.com/lgili/Pulsim/commit/b44020c4b93092459edf9d26bcee990830c6dd33
  - id: release-3-0
    title: Published Pulsim 3.0.0 major release
    url: https://github.com/lgili/Pulsim/releases/tag/v3.0.0
  - id: release-3-1
    title: Published Pulsim 3.1.0 release
    url: https://github.com/lgili/Pulsim/releases/tag/v3.1.0
  - id: maintenance-3-1
    title: Merge 3.1.0 continuous control, thermal feedback and solver integration
    url: https://github.com/lgili/Pulsim/commit/e292ab0cc8460c5c8c651b5f77416ffc38fb8f8a
  - id: limitations-3-1
    title: Known solver, discontinuity and device-loss limitations at 3.1.0 head
    url: https://github.com/lgili/Pulsim/blob/e292ab0cc8460c5c8c651b5f77416ffc38fb8f8a/docs/known-limitations.md
---

### Scope and limits

Releases through `v3.1.0` build on the `v2.1.0` ESDIRK43 variable-step integrator, external-device C ABI, periodic steady-state and small-signal/swept-sine frequency-response analyses by adding typed errors, exact output rules and exact fixed-step grids, opt-in f/q power MOSFETs, soft-switching KPIs, discontinuity-restart rules, event-queue control ticks, continuous control, electrical-thermal feedback and schematic v2. Engine and device support remain conditional: some steady-state operations require an affine one-period map, coupled windings and Newton devices keep documented discontinuity-locator limits, unsupported SPICE model mappings are rejected and synthetic parts do not establish calibrated hardware models. [Version 3.1.0 release](#source-release-3-1) · [Version 3.0.0 release](#source-release-3-0) · [Known limitations](#source-limitations-3-1) · [Earlier 2.1.0 capabilities](#source-release-2-1-capabilities).

Pulsim provides conventional circuit Simulation tailored to switching power converters, including discontinuity handling, closed-loop control coupling and switching/conduction loss and thermal calculations. Its piecewise-linear switch abstraction is distinct from full transistor-level SPICE compact-model simulation. [Documentation](#source-website).

### Maintenance evidence

Following `v2.1.0` (November 25, 2026) and the December 3 event-queue integration, major release `v3.0.0` (December 5, 2026) shipped typed errors, exact fixed-step grids, opt-in f/q power MOSFETs, discontinuity restart rules, LCP last-bit robustness and TR-BDF2 turn-off/gate-edge fixes. Patch `v3.0.1` (December 9, 2026) repaired forward-converter TR-BDF2 execution without explicit `dt`, restart-rule heat delivery and flyback cut rows. Release `v3.1.0` (December 10, 2026) integrates PR #161 at meaningful first-parent checkpoint `e292ab0cc8460c5c8c651b5f77416ffc38fb8f8a` (2026-12-10T18:58:44Z), spanning 144 C++ solver, test and benchmark files for continuous control, electrical-thermal feedback, schematic v2 and TR-BDF2 floating-subnet fixes. [Version 3.1.0 release](#source-release-3-1) · [Latest meaningful checkpoint](#source-maintenance-3-1) · [Version 3.0.0 release](#source-release-3-0) · [Earlier event integration](#source-control-event-integration) · [Earlier 2.1.0 release](#source-release-2-1).

Earlier June 7, 2026 closed-loop loss/thermal fixes and the November 27, 2026 PR #150 solver integration further establish multi-period technical maintenance. [Earlier thermal fix](#source-earlier) · [PR #150 integration](#source-activity).

### Development provenance

Commit `609b55f9` credits Claude (`Co-Authored-By: Claude Opus 5.5`) for executable solver changes in `core/include/pulsim/solver/run_transient.hpp`, integrated into `main` via PR #150 and confirmed retained at the `v3.1.0` head (`e292ab0cc8`). [Credited commit](#source-ai-change) · [Retained header](#source-development-retained).

### Selection boundary

Alongside general SPICE engines such as ngspice and Xyce, Pulsim adds a dedicated piecewise-linear switching-converter transient and loss/thermal solver with Python bindings. Source inspection only; no converter benchmark was independently executed. [Canonical repository](#source-code).
