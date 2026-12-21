---
name: VoltSim
description: Rust circuit simulator combining modified nodal analysis, XSPICE code models, event-driven digital execution and analog/digital bridges. CLI, MCP and WASM entry points return circuit assertions, rating checks and diagnostic verdicts; supported model subsets do not establish full ngspice compatibility.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.5 is credited for XSPICE and digital-event integration; executable circuit checks remain in the reviewed tree.
  sources:
    - credited-implementation
    - retained-implementation
  reviewedAt: '2026-12-21'
access: MIT or Apache-2.0 Rust source with native CLI, MCP and WASM entry points; build and model prerequisites depend on the selected path.
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: Canonical VoltSim implementation
    url: https://github.com/Sanchit-hub/voltsim
    purpose: code
  - id: activity
    title: VoltSim latest meaningful technical integration
    url: https://github.com/Sanchit-hub/voltsim/commit/b171ec9954cb060990954c27f45ea6c9ed7efede
  - id: earlier-maintenance
    title: VoltSim earlier technical maintenance
    url: https://github.com/Sanchit-hub/voltsim/commit/4ec10e0e40c0c3590be2f5e6d39d4111e8be4c0c
  - id: credited-implementation
    title: Credited executable VoltSim contribution
    url: https://github.com/Sanchit-hub/voltsim/commit/b171ec9954cb060990954c27f45ea6c9ed7efede
  - id: retained-implementation
    title: Retained credited VoltSim executable code
    url: https://github.com/Sanchit-hub/voltsim/blob/3f756315426ad887972470548f091173921d428a/crates/voltsim-core/src/checks.rs
  - id: simulation-engine
    title: VoltSim simulation implementation
    url: https://github.com/Sanchit-hub/voltsim/blob/3f756315426ad887972470548f091173921d428a/crates/voltsim-core/src/engine.rs
  - id: model-interface
    title: VoltSim model and execution interfaces
    url: https://github.com/Sanchit-hub/voltsim/blob/3f756315426ad887972470548f091173921d428a/crates/voltsim-core/src/dig.rs
  - id: analysis-execution
    title: VoltSim analysis operations
    url: https://github.com/Sanchit-hub/voltsim/blob/3f756315426ad887972470548f091173921d428a/crates/voltsim-core/src/xspice.rs
  - id: workflow-operations
    title: VoltSim workflow implementation
    url: https://github.com/Sanchit-hub/voltsim/blob/3f756315426ad887972470548f091173921d428a/crates/voltsim-core/src/verdict.rs
  - id: overview
    title: VoltSim capabilities, setup and documented limits
    url: https://github.com/Sanchit-hub/voltsim/blob/3f756315426ad887972470548f091173921d428a/README.md
---

### Scope and limits

Agent-native/MCP does not establish runtime AI. Built-in compact-model and XSPICE subsets are not full ngspice compatibility. Public history is short (December 10–14), but transmission-line work and later event-driven integration establish concrete follow-through. [Documented limits](#source-overview) · [Implementation](#source-simulation-engine).

### Implementation

The engine combines MNA, XSPICE analog blocks, digital events and bridges with explicit electrical assertions and diagnostic verdicts. [Engine](#source-simulation-engine) · [Execution interfaces](#source-model-interface).

### Maintenance evidence

The meaningful first-parent checkpoint is b171ec9954cb060990954c27f45ea6c9ed7efede at 2026-12-14T12:58:38Z; the earlier checkpoint is 2026-12-12T19:18:57Z. December 12 UTC transmission-line work precedes December 14 XSPICE analog blocks, digital-event models and bridges. This is substantive extension beyond the December 10 initial engine, although the history remains young. [Latest integration](#source-activity) · [Earlier work](#source-earlier-maintenance).

### Development provenance

Claude Opus 5.5 is credited for XSPICE and digital-event integration; executable circuit checks remain in the reviewed tree. The credited commit is integrated into the pinned default head and its executable contribution remains present; this does not attribute the entire project to AI. [Credit and diff](#source-credited-implementation) · [Retained code](#source-retained-implementation).

### Selection boundary

Transmission-line work and subsequent mixed-signal integration provide concrete follow-through after the initial engine, despite the short December 10–14 history. Source and history were reviewed; numerical accuracy, performance and installation were not independently reproduced. [Canonical implementation](#source-code) · [Follow-up work](#source-activity).
