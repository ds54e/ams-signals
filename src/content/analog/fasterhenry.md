---
name: fasterhenry
aliases: []
description: Rust PEEC extractor for frequency-dependent resistance and inductance of three-dimensional conductors, supporting dense, matrix-free and Golub-Van Loan modal-reduced multi-frequency sweeps for interconnects and coils. Versions 0.2.0 through 0.2.1 add a WebAssembly browser workbench and reference-geometry validation gates; geometry, port definitions and mesh choices govern extracted impedance.
scope:
  layout:
    ai: false
  aiDevelopment: assisted
access: MIT-licensed Rust implementation with a CLI for supported FastHenry input decks and an optional WebAssembly browser workbench.
addedAt: '2026-11-24'
reviewedAt: '2026-12-28'
developmentEvidence:
  summary: Claude is co-credited on graded contact-region refinement for plane meshing. The reviewed Rust implementation retains local mesh grading and executable mesh checks.
  sources:
    - credited
    - retained
  reviewedAt: '2026-11-24'
sources:
  - id: code
    title: Canonical public implementation
    url: https://github.com/2AMLogic/fasterhenry
    purpose: code
  - id: website
    title: Official fasterhenry website and browser workbench
    url: https://fasterhenry.org
    purpose: official
  - id: activity
    title: Reviewed substantive implementation checkpoint
    url: https://github.com/2AMLogic/fasterhenry/commit/195b265274abd2f89fd4d51415377d1143b7f660
  - id: release
    title: Published v0.1.1
    url: https://github.com/2AMLogic/fasterhenry/releases/tag/v0.1.1
  - id: validation
    title: Upstream validation fixtures and limits
    url: https://github.com/2AMLogic/fasterhenry/blob/195b265274abd2f89fd4d51415377d1143b7f660/docs/validation.md
  - id: credited
    title: Credited graded contact-region implementation
    url: https://github.com/2AMLogic/fasterhenry/commit/ab6abec29983efe9b2fb93d301250e488184c03b
  - id: retained
    title: Retained graded contact-region meshing and tests
    url: https://github.com/2AMLogic/fasterhenry/blob/195b265274abd2f89fd4d51415377d1143b7f660/fasterhenry/src/plane.rs
  - id: release-v020
    title: fasterhenry version 0.2.0 release with WebAssembly workbench and geometry validation gates
    url: https://github.com/2AMLogic/fasterhenry/releases/tag/v0.2.0
  - id: release-v021
    title: fasterhenry version 0.2.1 release with modal reduction for dense multi-frequency sweeps
    url: https://github.com/2AMLogic/fasterhenry/releases/tag/v0.2.1
  - id: workbench-worker-fix
    title: WebAssembly workbench worker update
    url: https://github.com/2AMLogic/fasterhenry/commit/8c656af1b762dcb1e7a94d63f57b13d4aee54d1d
  - id: maintenance-20261227
    title: SPICE testbench broadband validation tooling and unit tests
    url: https://github.com/2AMLogic/fasterhenry/commit/3929bd07491b7f718421f640e4bd714600b7866f
---

### Scope and limits

The primary output is extracted 3D interconnect resistance, inductance and frequency-dependent impedance matrices, placing fasterhenry in Layout parasitic extraction rather than electrostatic capacitance extraction or general full-wave field simulation. It is not a complete foundry extraction deck or signoff flow, and geometry, current ports and mesh discretization govern the extracted impedance. All PEEC solvers and modal-reduction routines are conventional numerical methods. Upstream documents closed-form, PyPEEC and SPICE validation comparisons and author-reported multi-frequency speedups; the catalog review did not independently reproduce them. [Validation fixtures](#source-validation) · [Version 0.2.1 release](#source-release-v021).

### Implementation

The Rust workspace discretizes conductors and planes into filaments from FastHenry-compatible input decks and solves dense and matrix-free PEEC systems. Version 0.2.0 adds the `fasterhenry-wasm` (`wasm32-wasip1`) in-browser PEEC and 3D current-crowding workbench alongside geometry-checked PyPEEC validation gates (`common::assert_reference_geometry`) preventing silent fixture drift. Version 0.2.1 adds Golub-Van Loan symmetric-definite modal reduction in `fasterhenry::MeshSystem::sweep`, reducing `(R_ee, L_ee)` once and evaluating multi-frequency dense sweeps (16 or more frequencies) with automatic fallback to direct factorization for author-reported 1.8x to 4.8x speedups across 20 to 50 frequencies. [Official website](#source-website) · [Version 0.2.0 release](#source-release-v020) · [Version 0.2.1 release](#source-release-v021) · [Plane meshing](#source-retained).

### Maintenance evidence

First-parent `main` history shows sustained engineering from September graded plane-meshing work (`ab6abec29983efe9b2fb93d301250e488184c03b`), version 0.1.1 (September 28, 2026) and November iterative/current-solve updates (`195b265274abd2f89fd4d51415377d1143b7f660`) through December releases `v0.2.0` (December 9, 2026) and `v0.2.1` (December 24, 2026). On December 27, 2026, PR 553 (`8c656af1b762dcb1e7a94d63f57b13d4aee54d1d`) updates the workbench JavaScript worker before the latest reviewed meaningful checkpoint `3929bd07491b7f718421f640e4bd714600b7866f` (2026-12-27T22:35:06Z, PR 554), which adds and updates executable Python SPICE broadband testbench validation scripts and unit tests (`tools/spice_testbench.py`, `tools/test_spice_testbench.py`, `tools/spice_broadband_check.py`, `tools/spice_check.py`). [Latest meaningful checkpoint](#source-maintenance-20261227) · [Workbench worker fix](#source-workbench-worker-fix) · [Version 0.2.1 release](#source-release-v021) · [Version 0.2.0 release](#source-release-v020) · [November checkpoint](#source-activity) · [Earlier v0.1.1 release](#source-release).

### Development provenance

Claude is co-credited on the graded contact-region plane mesher (`ab6abec29983efe9b2fb93d301250e488184c03b`), and the refined mesh generation and executable checks remain retained in `fasterhenry/src/plane.rs`. This provenance classification is independent of conventional Layout extraction. [Credited change](#source-credited) · [Retained source](#source-retained).

### Selection boundary

fasterhenry delivers a modern Rust and WebAssembly PEEC magnetoquasistatic R/L extractor with FastHenry deck compatibility, browser visualization and modal-reduced dense frequency sweeps, distinct from electrostatic capacitance extractors such as FasterCap and general full-wave solvers. [Canonical implementation](#source-code) · [Version 0.2.1 release](#source-release-v021).
