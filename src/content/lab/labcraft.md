---
name: "LabCraft"
aliases: []
description: "Graphical environment for typed measurement programs with TCP, serial and simulated instrument transports. Programs configure instruments, read measurements and report verdicts; optional external model skills generate test procedures, select test cases and interpret execution reports."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  test: { ai: true }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is credited for the integrated VISA transport-routing implementation. The TCP, serial and simulated routing remains in libs/visa/open.lcf; this attribution does not cover the whole project."
  sources: [development-credit, file-6]
  reviewedAt: '2026-12-14'
access: "MIT OR Apache-2.0; hardware operation requires compatible TCP SOCKET or serial instruments, and AI testing requires an external model host."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: code
    title: "Canonical project source"
    url: "https://github.com/corail-labs/labcraft"
    purpose: code
  - id: activity
    title: "Reviewed meaningful first-parent implementation checkpoint"
    url: "https://github.com/corail-labs/labcraft/commit/ebcdad5337d4f4c92826dfb9fd73773c7695143e"
  - id: maintenance-earlier
    title: "Earlier technical maintenance checkpoint"
    url: "https://github.com/corail-labs/labcraft/commit/e8ad7ffec58e534e3890042ccf5ac445e4f976e0"
  - id: file-1
    title: "Pinned LICENSE-MIT"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/LICENSE-MIT"
  - id: file-2
    title: "Pinned LICENSE-APACHE"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/LICENSE-APACHE"
  - id: file-3
    title: "Pinned Cargo.toml"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/Cargo.toml"
  - id: file-4
    title: "Pinned examples/psu/set_voltage.lcf"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/examples/psu/set_voltage.lcf"
  - id: file-5
    title: "Pinned examples/check_voltage.lcf"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/examples/check_voltage.lcf"
  - id: file-6
    title: "Pinned libs/visa/open.lcf"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/libs/visa/open.lcf"
  - id: file-7
    title: "Pinned skills/labcraft-testing/SKILL.md"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/skills/labcraft-testing/SKILL.md"
  - id: file-8
    title: "Pinned skills/labcraft-writing/SKILL.md"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/skills/labcraft-writing/SKILL.md"
  - id: file-9
    title: "Pinned crates/engine/src/guide.rs"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/crates/engine/src/guide.rs"
  - id: file-10
    title: "Pinned crates/engine/src/runs/mod.rs"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/crates/engine/src/runs/mod.rs"
  - id: file-11
    title: "Pinned README.md"
    url: "https://github.com/corail-labs/labcraft/blob/ebcdad5337d4f4c92826dfb9fd73773c7695143e/README.md"
  - id: development-credit
    title: "Claude-credited executable contribution"
    url: "https://github.com/corail-labs/labcraft/commit/e8ad7ffec58e534e3890042ccf5ac445e4f976e0"
---

### Selection boundary

LabCraft executes dataflow measurement programs rather than merely exposing instrument calls. The voltage examples write a source setting, query a measured voltage and return a verdict, with native TCP and serial routes separate from simulation. [set_voltage.lcf](#source-file-4) · [check_voltage.lcf](#source-file-5) · [open.lcf](#source-file-6).

The delivered testing skill asks the hosted model to select nominal, out-of-range, timeout, missing-instrument and settling cases, establish expected outcomes and interpret run reports. The writing skill connects generated programs to checking and execution; embedded guides and the run engine make this an implemented optional Test workflow. [SKILL.md](#source-file-7) · [SKILL.md](#source-file-8) · [guide.rs](#source-file-9) · [mod.rs](#source-file-10).

### Scope and limits

Ordinary control, acquisition and program execution are deterministic. Built-in VISA routes cover raw TCP SOCKET and serial, not general GPIB, USBTMC, VXI-11 or HiSLIP support. Simulation reports are not hardware measurements; generating a test program does not establish hardware Design. [open.lcf](#source-file-6) · [LICENSE-MIT](#source-file-1) · [LICENSE-APACHE](#source-file-2).

### Maintenance evidence

December 12, 2026 corrects type-aware queue and notifier constructor rendering, with regression coverage. November 29 implements VISA sessions over TCP, serial and simulated transports. These are distinct implementation changes beyond release labeling. [Current checkpoint](#source-activity) · [Earlier maintenance](#source-maintenance-earlier).

Reviewed December 14, 2026 from source and the supplied repository-history review. No hardware measurements or upstream regression runs were independently reproduced.

### Development provenance

Claude Opus 5.5 is credited for the integrated VISA transport-routing implementation. The TCP, serial and simulated routing remains in libs/visa/open.lcf; this attribution does not cover the whole project. [Credited change](#source-development-credit) · [Retained implementation](#source-file-6).
