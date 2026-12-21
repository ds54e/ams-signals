---
name: ElectronSim
description: Rust SPICE simulator with OSDI 0.3/0.4 device models, RF, harmonic-balance and periodic analyses, plus a Python API. Optional GPU execution is available, but the project reports slower GPU than CPU performance on its measured configurations.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.5 is credited for executable cryogenic-noise example logic retained at the reviewed head.
  sources:
    - credited-implementation
    - retained-implementation
  reviewedAt: '2026-12-21'
access: MIT Rust source with Python bindings; compatible compiled OSDI models and GPU dependencies are separate requirements.
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: Canonical ElectronSim implementation
    url: https://github.com/su3co/electronsim
    purpose: code
  - id: activity
    title: ElectronSim latest meaningful technical integration
    url: https://github.com/su3co/electronsim/commit/c430b6120df7259760d2c10562f7db2202dd62dd
  - id: earlier-maintenance
    title: ElectronSim earlier technical maintenance
    url: https://github.com/su3co/electronsim/commit/a5356aee921a8dc87494c19c7238c28e61033ddf
  - id: credited-implementation
    title: Credited executable ElectronSim contribution
    url: https://github.com/su3co/electronsim/commit/21f81383b5ac42f5b43babe894734145219d4a13
  - id: retained-implementation
    title: Retained credited ElectronSim executable code
    url: https://github.com/su3co/electronsim/blob/c430b6120df7259760d2c10562f7db2202dd62dd/examples/cryo_noise_limits.py
  - id: simulation-engine
    title: ElectronSim simulation implementation
    url: https://github.com/su3co/electronsim/blob/c430b6120df7259760d2c10562f7db2202dd62dd/crates/electronsim-core/src/run.rs
  - id: model-interface
    title: ElectronSim model and execution interfaces
    url: https://github.com/su3co/electronsim/blob/c430b6120df7259760d2c10562f7db2202dd62dd/crates/electronsim-core/src/osdi.rs
  - id: analysis-execution
    title: ElectronSim analysis operations
    url: https://github.com/su3co/electronsim/blob/c430b6120df7259760d2c10562f7db2202dd62dd/crates/electronsim-core/src/harmonic.rs
  - id: workflow-operations
    title: ElectronSim workflow implementation
    url: https://github.com/su3co/electronsim/blob/c430b6120df7259760d2c10562f7db2202dd62dd/crates/electronsim-core/src/periodic.rs
  - id: overview
    title: ElectronSim capabilities, setup and documented limits
    url: https://github.com/su3co/electronsim/blob/c430b6120df7259760d2c10562f7db2202dd62dd/README.md
---

### Scope and limits

Built-in MOSFET is level 1; OSDI 0.3/0.4 host/model compatibility matters. README reports GPU slower than CPU on measured configurations; no blanket acceleration claim. Credited provenance selected below is an executable noise example, not attribution of the whole solver. [Documented limits](#source-overview) · [Implementation](#source-simulation-engine).

### Implementation

Circuit execution, OSDI loading and harmonic/periodic solvers provide reusable electrical evaluation through native and Python entry points. [Engine](#source-simulation-engine) · [Execution interfaces](#source-model-interface).

### Maintenance evidence

The meaningful first-parent checkpoint is c430b6120df7259760d2c10562f7db2202dd62dd at 2026-12-18T04:34:01Z; the earlier checkpoint is 2026-12-14T16:26:12Z. The earlier checkpoint removes a large intermediate host copy from GPU volume-Jacobian upload; the latest adds a public double-dot exchange-energy result method and matching tests. Both are executable technical follow-up after the December 2 circuit engine. [Latest integration](#source-activity) · [Earlier work](#source-earlier-maintenance).

### Development provenance

Claude Opus 5.5 is credited for executable cryogenic-noise example logic retained at the reviewed head. The credited commit is integrated into the pinned default head and its executable contribution remains present; this does not attribute the entire project to AI. [Credit and diff](#source-credited-implementation) · [Retained code](#source-retained-implementation).

### Selection boundary

The circuit engine combines native devices and external model loading, adding a distinct Rust/Python RF and periodic-analysis option. Source and history were reviewed; numerical accuracy, performance and installation were not independently reproduced. [Canonical implementation](#source-code) · [Follow-up work](#source-activity).
