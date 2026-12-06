---
name: "Qucs-S"
aliases: []
description: "Qt GUI for schematic capture, circuit-analysis setup and result visualization using ngspice, Xyce, SpiceOpus or Qucsator backends. Version 26.2.0 includes Monte Carlo setup, schematic validation and net-name overlays; available analyses and device support depend on the selected engine."
scope:
  design:
    ai: false
  simulation:
    ai: false
access: "GPL-2.0-or-later source and desktop packages; the Qt GUI requires the selected external simulation backend and appropriate device models for circuit analyses. Stable 26.2.0 includes net-name overlays and configurable digital-tool execution."
addedAt: "2026-09-07"
reviewedAt: "2026-12-05"
sources:
  - id: "site"
    title: "Official Qucs-S overview and stable download channel"
    url: "https://ra3xdh.github.io/"
    purpose: "official"
  - id: "code"
    title: "Canonical Qucs-S repository"
    url: "https://github.com/ra3xdh/qucs_s"
    purpose: "code"
  - id: "readme"
    title: "README at the reviewed current-branch revision"
    url: "https://github.com/ra3xdh/qucs_s/blob/d13470fb87809a4e80f472a1a5aad002d69dac84/README.md"
  - id: "release"
    title: "Stable Qucs-S 26.1.1, April 26, 2026"
    url: "https://github.com/ra3xdh/qucs_s/releases/tag/26.1.1"
  - id: "continuous"
    title: "Continuous-build prerelease channel, reviewed October 1, 2026"
    url: "https://github.com/ra3xdh/qucs_s/releases/tag/continuous_build"
  - id: "validation-change"
    title: "Separate save validation from pre-simulation checks, September 1, 2026"
    url: "https://github.com/ra3xdh/qucs_s/commit/5ea551591772f4bb901d9f458ea5bf422b5caf03"
  - id: "activity"
    title: "Merge schematic-validation changes, September 4, 2026"
    url: "https://github.com/ra3xdh/qucs_s/commit/706ed127c56f3927e69fb9b3b038fa1e0e292ef6"
  - id: "monte-carlo"
    title: "Monte Carlo parameter variation and validation, September 13, 2026"
    url: "https://github.com/ra3xdh/qucs_s/commit/99848aaddd60f940b218ff788fbd76594758dc4e"
  - id: "activity-refresh"
    title: "Replace digital simulator wrapper scripts with QProcess, September 14, 2026"
    url: "https://github.com/ra3xdh/qucs_s/commit/e0c0e154edb4f8403d53c5c5601c2ee133c9e970"
  - id: "net-name-integration"
    title: "November 13 integration of net-name overlays and Net Properties display"
    url: "https://github.com/ra3xdh/qucs_s/commit/941b4b2a2774d5db581dfb3538c0b4f83165dcfc"
  - id: "net-name-implementation"
    title: "Retained net-name computation and drawing with GPL-2.0-or-later source header"
    url: "https://github.com/ra3xdh/qucs_s/blob/941b4b2a2774d5db581dfb3538c0b4f83165dcfc/qucs/schematic.cpp"
  - id: "license"
    title: "Qucs-S GNU General Public License version 2 text"
    url: "https://github.com/ra3xdh/qucs_s/blob/941b4b2a2774d5db581dfb3538c0b4f83165dcfc/COPYING"
  - id: release-26-2
    title: "Qucs-S 26.2.0 release, December 1, 2026"
    url: "https://github.com/ra3xdh/qucs_s/releases/tag/26.2.0"
---

### Implementation

Qucs-S provides schematic capture, analysis setup, component libraries and result plots around ngspice, Xyce, SpiceOpus and Qucsator. The frontend integrates circuit editing and analysis across backends; it complements Xschem's custom-IC schematic/netlisting emphasis. Analyses and device support depend on the selected engine and models. [Official overview](#source-site); [reviewed README](#source-readme).

### Maintenance evidence

Stable 26.2.0 was published December 1, 2026, superseding April's 26.1.1. It ships Monte Carlo simulation, pre-simulation schematic validation, net-name overlays, configurable digital-tool execution and Xyce harmonic-balance improvements. The continuous-build channel remains distinct from a stable release. [Current release](#source-release-26-2) · [Earlier release](#source-release) · [Continuous channel](#source-continuous).

The September 1 implementation, merged September 4, applies structural checks on save while retaining full validation before simulation. This avoids demanding simulation blocks when editing subcircuits. This behavior is included in stable 26.2.0. [Implementation diff](#source-validation-change); [meaningful merge](#source-activity).

The subsequent `current` merges added Monte Carlo parameter variation and validation, then replaced HDL simulator shell/batch wrappers with QProcess stages and configurable Icarus/GHDL executables. These changes shipped in 26.2.0. [Monte Carlo implementation](#source-monte-carlo); [simulation execution](#source-activity-refresh).

The November 13 integration computes names for connected nets, draws overlays for otherwise unlabeled nets and exposes the corresponding name in Net Properties. It now ships in 26.2.0. This is schematic inspection, not a new simulation engine or electrical-correctness guarantee. The saved activity checkpoint remains the November integration; release verification does not recapture repository history. [Integrated diff](#source-net-name-integration) · [Retained implementation](#source-net-name-implementation) · [Stable release](#source-release-26-2)

Same-month activity buckets extend the previously pinned history by the verified first-parent suffix through its unchanged ancestor, so side branches are not counted again. Commit timestamps are not independently verified push times.

The checked source header grants GPL version 2 or later; the repository includes the GPL version 2 text. Backend executables and circuit/device models remain separate dependencies. [Source header](#source-net-name-implementation) · [License text](#source-license)

### Development provenance

Design covers schematic editing; Simulation covers backend analysis orchestration and electrical result visualization. The project is a GUI over external engines. These conventional operations have no runtime AI prefix. Reviewed project/contribution documentation and reachable history do not establish qualifying AI-assisted implementation; no development label is assigned. [Project evidence](#source-readme).
