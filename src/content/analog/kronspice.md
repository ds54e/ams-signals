---
name: KronSPICE
description: Embeddable Go circuit simulator with operating-point, AC and transient analyses plus reproducible topology and component-value optimization. Its NSGA-II genetic search, circuit partitioning and energy accounting use conventional numerical methods; specialized device examples do not establish general physical or foundry-model qualification.
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.5 is credited for retained resonant-tunneling device simulation code and tests.
  sources:
    - credited-implementation
    - retained-implementation
  reviewedAt: '2026-12-21'
access: GPL-3.0-only Go source, with a separate commercial licensing option; use the repository dependencies and documented model assumptions.
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: Canonical KronSPICE implementation
    url: https://github.com/fdamador/kronspice
    purpose: code
  - id: activity
    title: KronSPICE latest meaningful technical integration
    url: https://github.com/fdamador/kronspice/commit/7f476d056f5ca72ee88ce913ab3ccea5494c6e17
  - id: earlier-maintenance
    title: KronSPICE earlier technical maintenance
    url: https://github.com/fdamador/kronspice/commit/713b66021dfbca32ce029eff2da0cd6f3b0fc31a
  - id: credited-implementation
    title: Credited executable KronSPICE contribution
    url: https://github.com/fdamador/kronspice/commit/c6e57e01062f497587d91e3c7d82b8a6abeef40f
  - id: retained-implementation
    title: Retained credited KronSPICE executable code
    url: https://github.com/fdamador/kronspice/blob/7f476d056f5ca72ee88ce913ab3ccea5494c6e17/quantum/rtdnegf.go
  - id: simulation-engine
    title: KronSPICE simulation implementation
    url: https://github.com/fdamador/kronspice/blob/7f476d056f5ca72ee88ce913ab3ccea5494c6e17/analysis/tran.go
  - id: model-interface
    title: KronSPICE model and execution interfaces
    url: https://github.com/fdamador/kronspice/blob/7f476d056f5ca72ee88ce913ab3ccea5494c6e17/analysis/op.go
  - id: analysis-execution
    title: KronSPICE analysis operations
    url: https://github.com/fdamador/kronspice/blob/7f476d056f5ca72ee88ce913ab3ccea5494c6e17/analysis/ac.go
  - id: workflow-operations
    title: KronSPICE workflow implementation
    url: https://github.com/fdamador/kronspice/blob/7f476d056f5ca72ee88ce913ab3ccea5494c6e17/evo/engine.go
  - id: optimization-engine
    title: KronSPICE optimization implementation
    url: https://github.com/fdamador/kronspice/blob/7f476d056f5ca72ee88ce913ab3ccea5494c6e17/evo/nsga2.go
  - id: overview
    title: KronSPICE capabilities, setup and documented limits
    url: https://github.com/fdamador/kronspice/blob/7f476d056f5ca72ee88ce913ab3ccea5494c6e17/README.md
---

### Scope and limits

Genetic/NSGA-II numerical optimization is treated as conventional Design here; no learned model/LLM is required. Specialized cross-domain and speculative application examples are not validation of their physical claims. Circuit tests are bounded reference comparisons. [Documented limits](#source-overview) · [Implementation](#source-simulation-engine).

### Implementation

The Go analysis library implements DC operating points, AC and transient execution; its evolutionary engine exposes NSGA-II topology/value search as conventional Design. [Engine](#source-simulation-engine) · [Execution interfaces](#source-model-interface).

### Maintenance evidence

The meaningful first-parent checkpoint is 7f476d056f5ca72ee88ce913ab3ccea5494c6e17 at 2026-12-14T20:45:42Z; the earlier checkpoint is 2026-12-01T22:36:40Z. December 1 integrates smooth nonlinear charge laws and associated transient/energy tests. December 14 integrates Josephson/device and resonant-tunneling model work. [Latest integration](#source-activity) · [Earlier work](#source-earlier-maintenance).

### Development provenance

Claude Opus 5.5 is credited for retained resonant-tunneling device simulation code and tests. The credited commit is integrated into the pinned default head and its executable contribution remains present; this does not attribute the entire project to AI. [Credit and diff](#source-credited-implementation) · [Retained code](#source-retained-implementation).

### Selection boundary

Embedding the solver and optimizer directly offers a reusable operation distinct from libraries that only launch an external SPICE process. Source and history were reviewed; numerical accuracy, performance and installation were not independently reproduced. [Canonical implementation](#source-code) · [Follow-up work](#source-activity).
