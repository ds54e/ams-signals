---
name: "Hammer"
aliases: []
description: "ASIC-flow framework that coordinates synthesis, HDL simulation, physical implementation and signoff through reusable technology, constraint and tool abstractions. Configurable plugins and Chipyard integration support conventional execution; usable flows require compatible external EDA tools, libraries and PDKs."
scope:
  synthesis:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
access: "BSD-3-Clause source with Python dependencies and selected tool/technology plugins. Execution requires the corresponding EDA installations, libraries and PDK data; commercial tool licenses and restricted technology files must be supplied separately where the chosen flow needs them."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: "code"
    title: "Canonical Hammer repository"
    url: "https://github.com/ucb-bar/hammer"
    purpose: code
  - id: "official"
    title: "Hammer tool, technology and flow documentation"
    url: "https://hammer-vlsi.readthedocs.io/en/latest/"
    purpose: official
  - id: "activity"
    title: "Avoid duplicate clocks when loading post-synthesis SDC"
    url: "https://github.com/ucb-bar/hammer/commit/516aedb55385e9e3d9237738db5c8c2978e6475c"
  - id: "maintenance-earlier"
    title: "Repair SRAM-library lookup"
    url: "https://github.com/ucb-bar/hammer/commit/9234aa6efd7609096351efea6b79de4d51197254"
---

### Scope and limits

Synthesis covers logic-synthesis orchestration, Verification covers HDL simulation, and Layout covers physical implementation and signoff workflows. Coverage depends on the selected tool and technology plugins. The framework does not supply every EDA installation, library or PDK required to execute those workflows. [Flow stages and plugins](#source-official).

### Implementation

Common APIs separate technology information, design constraints and tool-specific script generation. Plugins provide executable flow steps and defaults, while customization and Chipyard integration support reuse across designs. The reviewed orchestration and tool operations are conventional; no material learned-model decisions were established for the three recorded stages. [Framework implementation](#source-code) · [Configuration and tool APIs](#source-official).

### Maintenance evidence

Earlier SRAM-library lookup repairs provide a separate maintenance checkpoint. The July 13, 2026 default-branch change prevents duplicate clock definitions when loading post-synthesis SDC, addressing a Cadence-flow error. These library-resolution and constraint-handling fixes demonstrate technical follow-through. The dated checkpoint uses the reviewed first-parent UTC committer date. [SRAM repair](#source-maintenance-earlier) · [SDC repair](#source-activity).

### Development provenance

The reviewed sources do not establish a credited AI code contribution whose canonical integration and current retention are verified. No development badge is assigned; this is an evidence boundary rather than a claim of exclusively human development. Supported commercial tools do not establish developer-company relationships. [Project source](#source-code) · [Reviewed maintenance](#source-activity).

### Selection boundary

Hammer adds reusable ASIC-flow customization through substantive technology, constraint and tool interfaces, rather than a single design's scripts. Its integration and configuration layers are the independently usable contribution. Source review supports the entry; synthesis, simulation and physical signoff were not reproduced. [Framework documentation](#source-official) · [Public implementation](#source-code).
