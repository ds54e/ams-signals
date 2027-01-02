---
name: "LabCraft"
aliases: []
description: "Graphical dataflow IDE for authoring and running typed measurement programs across TCP, serial and simulated instrument transports, with dockable views, detached function windows, concurrent multi-loop execution and real-time run replay. Programs configure instruments, read measurements and report verdicts; optional external model skills generate test procedures, select test cases and interpret execution reports."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  test:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is credited for the integrated VISA transport-routing implementation. The TCP, serial and simulated routing remains in libs/visa/open.lcf; this attribution does not cover the whole project."
  sources:
    - development-credit
    - file-6
  reviewedAt: '2026-12-14'
access: "MIT OR Apache-2.0; hardware operation requires compatible TCP SOCKET or serial instruments, desktop installers remain unsigned, and AI testing requires an external model host."
addedAt: '2026-12-14'
reviewedAt: '2027-01-02'
sources:
  - id: code
    title: "Canonical project source"
    url: "https://github.com/corail-labs/labcraft"
    purpose: code
  - id: activity
    title: "December 12 queue and notifier constructor rendering fix"
    url: "https://github.com/corail-labs/labcraft/commit/ebcdad5337d4f4c92826dfb9fd73773c7695143e"
  - id: maintenance-earlier
    title: "November VISA TCP, serial and simulated transport implementation"
    url: "https://github.com/corail-labs/labcraft/commit/e8ad7ffec58e534e3890042ccf5ac445e4f976e0"
  - id: file-1
    title: "MIT license terms"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/LICENSE-MIT"
  - id: file-2
    title: "Apache-2.0 license terms"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/LICENSE-APACHE"
  - id: file-3
    title: "Workspace crate manifest"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/Cargo.toml"
  - id: file-4
    title: "Power-supply voltage control example"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/examples/psu/set_voltage.lcf"
  - id: file-5
    title: "Voltage measurement verdict example"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/examples/check_voltage.lcf"
  - id: file-6
    title: "VISA TCP, serial and simulated transport routing"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/libs/visa/open.lcf"
  - id: file-7
    title: "Model-hosted test-generation and report-interpretation skill"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/skills/labcraft-testing/SKILL.md"
  - id: file-8
    title: "Model-hosted program-authoring skill"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/skills/labcraft-writing/SKILL.md"
  - id: file-9
    title: "Embedded engine execution guide"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/crates/engine/src/guide.rs"
  - id: file-10
    title: "Measurement run execution engine"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/crates/engine/src/runs/mod.rs"
  - id: file-11
    title: "Project overview and workflow documentation"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/README.md"
  - id: development-credit
    title: "Claude-credited executable VISA routing contribution"
    url: "https://github.com/corail-labs/labcraft/commit/e8ad7ffec58e534e3890042ccf5ac445e4f976e0"
  - id: maintenance-20261225
    title: "December canonical body-ordering cycle rejection"
    url: "https://github.com/corail-labs/labcraft/commit/a1b966ca6c5b11db2a89a4d466546c09b1c20a5d"
  - id: release-v0-7-0
    title: "Version 0.7.0 concurrent multi-loop and run replay release"
    url: "https://github.com/corail-labs/labcraft/releases/tag/v0.7.0"
  - id: release-v0-8-0
    title: "Version 0.8.0 direct graphical diagram authoring release"
    url: "https://github.com/corail-labs/labcraft/releases/tag/v0.8.0"
  - id: release-0-9-0
    title: "Version 0.9.0 fixed dockable IDE layout, detached windows and validation release"
    url: "https://github.com/corail-labs/labcraft/releases/tag/v0.9.0"
  - id: maintenance-20270101
    title: "PR #1500 dialog keyboard Tab navigation fix"
    url: "https://github.com/corail-labs/labcraft/commit/a78a59f10fabd9406697b5b4481db5e862f86d77"
---

### Scope and limits

Ordinary control, acquisition and dataflow program execution are deterministic. Built-in VISA routes cover raw TCP SOCKET and serial transports rather than general GPIB, USBTMC, VXI-11 or HiSLIP stacks, and desktop installers remain unsigned as of v0.9.0. Simulator run replay and simulation reports are not physical hardware measurements, and generating a test program does not establish hardware Design. [VISA routing](#source-file-6) · [Version 0.9.0 notes](#source-release-0-9-0) · [Version 0.8.0 notes](#source-release-v0-8-0) · [MIT license](#source-file-1) · [Apache license](#source-file-2).

### Implementation

The voltage examples write source settings, query measured values and return pass/fail verdicts over native TCP, serial or simulated routes, supporting Control, Acquisition and Test. Version 0.7.0 adds concurrent multi-loop execution communicating through typed queue and notifier handles plus real-time recorded run replay on the simulator, v0.8.0 adds direct mouse-driven diagram authoring with obstacle-routing wires and form-based type editing, and v0.9.0 adds a fixed dockable IDE view layout, detached per-function windows, contextual F1 help, seven built-in examples and stricter `check` validation. The delivered testing and writing skills connect an external hosted model to test-case selection, program checking and run-report interpretation through embedded engine guides, supporting optional model-driven Test. [Voltage control](#source-file-4) · [Voltage check](#source-file-5) · [Testing skill](#source-file-7) · [Writing skill](#source-file-8) · [Engine guide](#source-file-9) · [Run engine](#source-file-10) · [Version 0.7.0](#source-release-v0-7-0) · [Version 0.8.0](#source-release-v0-8-0) · [Version 0.9.0](#source-release-0-9-0).

### Maintenance evidence

Version 0.9.0 (December 30, 2026) builds on v0.7.0 (December 16, 2026) and v0.8.0 (December 24, 2026) with a fixed dockable IDE layout, detached per-function windows, contextual F1 help, seven built-in examples and stricter `check` validation, while desktop installers remain unsigned. First-parent development continues through January 1, 2027 (`PR #1500`, `a78a59f10fabd9406697b5b4481db5e862f86d77`, fixing left-to-right Tab traversal across dialog action rows), advancing past the December 25 cyclic-body rejection checkpoint, December 12 queue/notifier fix and November 29 VISA routing implementation. Dates use UTC commit and release history. [January 1 checkpoint](#source-maintenance-20270101) · [Version 0.9.0](#source-release-0-9-0) · [December 25 checkpoint](#source-maintenance-20261225) · [Version 0.8.0](#source-release-v0-8-0) · [Version 0.7.0](#source-release-v0-7-0) · [December 12 fix](#source-activity) · [November VISA implementation](#source-maintenance-earlier).

### Development provenance

Claude Opus 5.5 is credited for the integrated VISA transport-routing implementation. The TCP, serial and simulated routing remains in libs/visa/open.lcf; this attribution does not cover the whole project. [Credited change](#source-development-credit) · [Retained implementation](#source-file-6).

### Selection boundary

LabCraft combines a visual dataflow measurement language, deterministic multi-loop runtime and verdict reporting with optional model-hosted test-procedure generation and report interpretation. No hardware measurements or upstream regression runs were independently reproduced for this review. [Canonical source](#source-code) · [Project overview](#source-file-11) · [Workspace manifest](#source-file-3).
