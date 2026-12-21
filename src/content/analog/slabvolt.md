---
name: Slabvolt
description: Rust co-simulator coupling unmodified ESP32-C3 firmware to a SPICE-grade analog solver through shared timing and electrical pin loading. The implementation is pre-alpha and focused on ESP32-C3; other ESP32 families and editing features remain incomplete, and ROM/bootloader assets require separate retrieval.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Cursor is credited for ESP-IDF test firmware and build logic retained after the project rename.
  sources:
    - credited-implementation
    - retained-implementation
  reviewedAt: '2026-12-21'
access: AGPL-3.0-or-later source with MIT or Apache-2.0 interop crates; external ROM, bootloader and firmware assets retain their own terms.
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: Canonical Slabvolt implementation
    url: https://github.com/slabvolt/slabvolt
    purpose: code
  - id: activity
    title: Slabvolt latest meaningful technical integration
    url: https://github.com/slabvolt/slabvolt/commit/208474b252dc937de1d44d6227f79b65d5bb11a0
  - id: earlier-maintenance
    title: Slabvolt earlier technical maintenance
    url: https://github.com/slabvolt/slabvolt/commit/7ecbbefa0bca3e4b053cc79da921d2144be91907
  - id: credited-implementation
    title: Credited executable Slabvolt contribution
    url: https://github.com/slabvolt/slabvolt/commit/a49acab69437b4350230e768f09cd345dfeccf95
  - id: retained-implementation
    title: Retained credited Slabvolt executable code
    url: https://github.com/slabvolt/slabvolt/blob/01f50d560734ab4bf6fb528e8fd68575f9ef2676/firmware/esp32c3-idf-blinky/build.sh
  - id: simulation-engine
    title: Slabvolt simulation implementation
    url: https://github.com/slabvolt/slabvolt/blob/01f50d560734ab4bf6fb528e8fd68575f9ef2676/crates/slabvolt-analog/src/analysis/tran.rs
  - id: model-interface
    title: Slabvolt model and execution interfaces
    url: https://github.com/slabvolt/slabvolt/blob/01f50d560734ab4bf6fb528e8fd68575f9ef2676/crates/slabvolt-analog/src/engine.rs
  - id: analysis-execution
    title: Slabvolt analysis operations
    url: https://github.com/slabvolt/slabvolt/blob/01f50d560734ab4bf6fb528e8fd68575f9ef2676/crates/slabvolt-engine/src/lib.rs
  - id: workflow-operations
    title: Slabvolt workflow implementation
    url: https://github.com/slabvolt/slabvolt/blob/01f50d560734ab4bf6fb528e8fd68575f9ef2676/crates/slabvolt-soc-esp32c3/src/component.rs
  - id: overview
    title: Slabvolt capabilities, setup and documented limits
    url: https://github.com/slabvolt/slabvolt/blob/01f50d560734ab4bf6fb528e8fd68575f9ef2676/README.md
---

### Scope and limits

Pre-alpha; ESP32-C3 path is implemented, other ESP32 families and editing features are incomplete. Real ROM/bootloader assets are fetched separately and have their own terms. AI attribution is limited to retained executable test firmware/build logic; no runtime AI. [Documented limits](#source-overview) · [Implementation](#source-simulation-engine).

### Implementation

The analog transient solver and shared-clock engine connect circuit pin loading to the implemented ESP32-C3 system-on-chip model. [Engine](#source-simulation-engine) · [Execution interfaces](#source-model-interface).

### Maintenance evidence

The meaningful first-parent checkpoint is 208474b252dc937de1d44d6227f79b65d5bb11a0 at 2026-12-10T08:31:17Z; the earlier checkpoint is 2026-12-04T18:19:02Z. December 4 fixes the pinned-view stall watchdog. December 10 splits the circuit-file format into a reusable permissive crate and extends its executable dependency checker. Later brand/package renames and roadmap prose are excluded from the meaningful checkpoint. The Cursor-credited ESP-IDF test firmware and its build script remain under the same firmware paths after the rename. [Latest integration](#source-activity) · [Earlier work](#source-earlier-maintenance).

### Development provenance

Cursor is credited for ESP-IDF test firmware and build logic retained after the project rename. The credited commit is integrated into the pinned default head and its executable contribution remains present; this does not attribute the entire project to AI. [Credit and diff](#source-credited-implementation) · [Retained code](#source-retained-implementation).

### Selection boundary

Unmodified-firmware electrical co-simulation adds a distinct ESP32-C3 workflow; watchdog repairs and circuit-format dependency-checker work demonstrate technical follow-through. Source and history were reviewed; numerical accuracy, performance and installation were not independently reproduced. [Canonical implementation](#source-code) · [Follow-up work](#source-activity).
