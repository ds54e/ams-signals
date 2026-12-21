---
name: Orbe
description: Rust electrical and firmware co-simulator for Arduino and ESP32-S3 circuits, with modified nodal analysis and board-level device models. Optional shipped agent skills guide electrical test planning and result interpretation through implemented CLI operations; model coverage remains bounded by each part’s documented behavior.
scope:
  simulation:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.5 is credited for retained active-device margin and MAX7219 support code.
  sources:
    - credited-implementation
    - retained-implementation
  reviewedAt: '2026-12-21'
access: MIT or Apache-2.0 source; external firmware toolchains and registry parts have separate prerequisites, and the optional agent workflow needs a model host.
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: Canonical Orbe implementation
    url: https://github.com/orbefab/orbe
    purpose: code
  - id: activity
    title: Orbe latest meaningful technical integration
    url: https://github.com/orbefab/orbe/commit/648229bb9757a0c3b9ee7550770355dd75c2635b
  - id: earlier-maintenance
    title: Orbe earlier technical maintenance
    url: https://github.com/orbefab/orbe/commit/da185a567c9fa83e0bcb321b9d8d45b550b9725a
  - id: credited-implementation
    title: Credited executable Orbe contribution
    url: https://github.com/orbefab/orbe/commit/fdc316f87965ef436fd3b3af74ee4a71c367ee61
  - id: retained-implementation
    title: Retained credited Orbe executable code
    url: https://github.com/orbefab/orbe/blob/648229bb9757a0c3b9ee7550770355dd75c2635b/packages/engine/src/active.rs
  - id: simulation-engine
    title: Orbe simulation implementation
    url: https://github.com/orbefab/orbe/blob/648229bb9757a0c3b9ee7550770355dd75c2635b/packages/engine/src/lib.rs
  - id: model-interface
    title: Orbe model and execution interfaces
    url: https://github.com/orbefab/orbe/blob/648229bb9757a0c3b9ee7550770355dd75c2635b/packages/engine/src/mna.rs
  - id: analysis-execution
    title: Orbe analysis operations
    url: https://github.com/orbefab/orbe/blob/648229bb9757a0c3b9ee7550770355dd75c2635b/packages/engine/src/device/max7219/model.rs
  - id: core-skill
    title: Shipped agent electrical-check workflow
    url: https://github.com/orbefab/orbe/blob/648229bb9757a0c3b9ee7550770355dd75c2635b/apps/orbe/skills/core.md
  - id: testing-skill
    title: Shipped agent test conditions, timing and verdict interpretation
    url: https://github.com/orbefab/orbe/blob/648229bb9757a0c3b9ee7550770355dd75c2635b/apps/orbe/skills/testing.md
  - id: overview
    title: Orbe capabilities, setup and documented limits
    url: https://github.com/orbefab/orbe/blob/648229bb9757a0c3b9ee7550770355dd75c2635b/README.md
---

### Scope and limits

Maker/board-level behavioral models, not transistor-level signoff or general Verilog-AMS. External firmware and registry parts have their own prerequisites; no GPU or foundry-model compatibility claim. The shipped core skill requires observable pin or load checks instead of firmware self-report, and its testing skill selects pin-edge conditions for timing-sensitive tests, waits beyond bounce windows and distinguishes solver failures, rating problems and unsupported behavior. These substantive test-planning and interpretation decisions connect to implemented step, expect, get and test operations, satisfying the released model-hosted skill criterion; therefore simulation.ai is true for this optional agent path, while the numerical engine remains conventional. [Core skill](#source-core-skill) · [Testing skill](#source-testing-skill). [Documented limits](#source-overview) · [Implementation](#source-simulation-engine).

### Implementation

The MNA engine and firmware models expose stepping, input changes, electrical observations and assertions through a common CLI session. [Engine](#source-simulation-engine) · [Execution interfaces](#source-model-interface).

### Maintenance evidence

The meaningful first-parent checkpoint is 648229bb9757a0c3b9ee7550770355dd75c2635b at 2026-12-21T11:33:00Z; the earlier checkpoint is 2026-12-20T21:27:15Z. Latest integration adds MAX7219 hardware-SPI record handling and parity checks. Earlier integration modifies held segment-current behavior as the supply rail moves, with device tests. Longer default history extends back to November, with repeated engine/device and firmware follow-through. [Latest integration](#source-activity) · [Earlier work](#source-earlier-maintenance).

### Development provenance

Claude Opus 5.5 is credited for retained active-device margin and MAX7219 support code. The credited commit is integrated into the pinned default head and its executable contribution remains present; this does not attribute the entire project to AI. [Credit and diff](#source-credited-implementation) · [Retained code](#source-retained-implementation).

### Selection boundary

The maintained board-level engine and electrical tests provide a distinct maker-circuit workflow rather than an HDL-only verification wrapper. Source and history were reviewed; numerical accuracy, performance and installation were not independently reproduced. [Canonical implementation](#source-code) · [Follow-up work](#source-activity).
