---
name: mp-spice
description: Mixed-precision circuit-MNA linear-algebra study comparing KLU solves, iterative refinement, posit arithmetic and quire accumulation. It evaluates pre-assembled circuit matrices rather than providing a netlist-to-waveform SPICE simulator, exposing numerical precision and solver behavior for simulator-engine research.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.5 is credited for replacing the precision-study accumulator adapter with Universal quire execution, retained in the reviewed applications.
  sources:
    - credited-implementation
    - retained-implementation
  reviewedAt: '2026-12-21'
access: MIT C++ source requiring MTL5, Universal and the documented sparse-solver/build dependencies.
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: Canonical mp-spice implementation
    url: https://github.com/stillwater-sc/mp-spice
    purpose: code
  - id: activity
    title: mp-spice latest meaningful technical integration
    url: https://github.com/stillwater-sc/mp-spice/commit/b4e553a59a581c725a4150e14b8af8d77ce77677
  - id: earlier-maintenance
    title: mp-spice earlier technical maintenance
    url: https://github.com/stillwater-sc/mp-spice/commit/f0e964dd9e0751990aae92c60d3183aa55020ebd
  - id: credited-implementation
    title: Credited executable mp-spice contribution
    url: https://github.com/stillwater-sc/mp-spice/commit/f0e964dd9e0751990aae92c60d3183aa55020ebd
  - id: retained-implementation
    title: Retained credited mp-spice executable code
    url: https://github.com/stillwater-sc/mp-spice/blob/b4e553a59a581c725a4150e14b8af8d77ce77677/applications/klu_precision_study/klu_precision_study.cpp
  - id: simulation-engine
    title: mp-spice simulation implementation
    url: https://github.com/stillwater-sc/mp-spice/blob/b4e553a59a581c725a4150e14b8af8d77ce77677/include/sw/mp_spice/klu_study.hpp
  - id: model-interface
    title: mp-spice model and execution interfaces
    url: https://github.com/stillwater-sc/mp-spice/blob/b4e553a59a581c725a4150e14b8af8d77ce77677/applications/klu_precision_study/klu_precision_study.cpp
  - id: analysis-execution
    title: mp-spice analysis operations
    url: https://github.com/stillwater-sc/mp-spice/blob/b4e553a59a581c725a4150e14b8af8d77ce77677/applications/klu_quire_study/klu_quire_study.cpp
  - id: overview
    title: mp-spice capabilities, setup and documented limits
    url: https://github.com/stillwater-sc/mp-spice/blob/b4e553a59a581c725a4150e14b8af8d77ce77677/README.md
---

### Scope and limits

consumes already assembled matrices; no netlist elaborator, device stamping, nonlinear transient loop or HDL co-simulation. MTL5 and Universal provide the underlying libraries. No runtime AI. [Documented limits](#source-overview) · [Implementation](#source-simulation-engine).

### Implementation

The precision and quire study applications compare sparse solves and refinement using floating-point and posit arithmetic on assembled circuit matrices. [Engine](#source-simulation-engine) · [Execution interfaces](#source-model-interface).

### Maintenance evidence

The meaningful first-parent checkpoint is b4e553a59a581c725a4150e14b8af8d77ce77677 at 2026-12-05T15:36:12Z; the earlier checkpoint is 2026-10-16T13:08:47Z. Latest December 5 change repairs installed CMake package dependency discovery for MTL5 and Universal. October 16 adapts actual precision-study execution to Universal’s quire type. This is maintained circuit-matrix numerical evaluation, but not a nonlinear SPICE engine. [Latest integration](#source-activity) · [Earlier work](#source-earlier-maintenance).

### Development provenance

Claude Opus 5.5 is credited for replacing the precision-study accumulator adapter with Universal quire execution, retained in the reviewed applications. The credited commit is integrated into the pinned default head and its executable contribution remains present; this does not attribute the entire project to AI. [Credit and diff](#source-credited-implementation) · [Retained code](#source-retained-implementation).

### Selection boundary

Circuit-matrix numerical evaluation supplies a narrow reusable simulator-engine research operation; it is not selected as an end-user SPICE replacement. Source and history were reviewed; numerical accuracy, performance and installation were not independently reproduced. [Canonical implementation](#source-code) · [Follow-up work](#source-activity).
