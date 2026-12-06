---
name: "GDSFactory GF180MCU"
aliases: ["gf180mcu"]
description: "GF180MCU-specific Python PCells generate MOS and passive geometry with terminal/model integration and electrical simulation examples. Core layout uses public GDSFactory, while simulation needs compatible additional bindings and optional PEX requires private gfpex access; the public extraction-rule configuration is not a standalone extraction engine."
scope:
  simulation:
    ai: false
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude-credited merged change adds executable GF180 PEX consistency tests and repairs their optional-gfpex import guard. The reviewed main head retains these tests and the dedicated test target."
  sources: ["activity","pex-tests","build"]
  reviewedAt: "2026-12-06"
access: "Apache-2.0 source; core installation depends on public GDSFactory. Simulation requires compatible ngspice/InSpice/nyancad revisions. Optional PEX needs private gfpex access and its build dependencies; the development dependency group also includes GDSFactory+."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: "code"
    title: "Canonical GDSFactory GF180MCU repository"
    url: "https://github.com/gdsfactory/gf180mcu"
    purpose: code
  - id: "official"
    title: "Official GDSFactory GF180MCU documentation"
    url: "https://gdsfactory.github.io/gf180mcu/"
    purpose: official
  - id: "dependencies"
    title: "Core and development dependencies; optional private gfpex"
    url: "https://github.com/gdsfactory/gf180mcu/blob/2a29517ae6851a5d0cbdd1669cb585915b16aad6/pyproject.toml"
  - id: "devices"
    title: "GF180 MOS geometry and schematic/model integration"
    url: "https://github.com/gdsfactory/gf180mcu/blob/2a29517ae6851a5d0cbdd1669cb585915b16aad6/gf180mcu/cells/fet.py"
  - id: "simulation"
    title: "Simulator integration requirements and documented limitations"
    url: "https://github.com/gdsfactory/gf180mcu/blob/2a29517ae6851a5d0cbdd1669cb585915b16aad6/docs/simulation.md"
  - id: "pex"
    title: "PEX configuration and private gfpex access boundary"
    url: "https://github.com/gdsfactory/gf180mcu/blob/2a29517ae6851a5d0cbdd1669cb585915b16aad6/docs/gfpex-pex.md"
  - id: "pex-tests"
    title: "Retained executable PEX consistency regressions"
    url: "https://github.com/gdsfactory/gf180mcu/blob/2a29517ae6851a5d0cbdd1669cb585915b16aad6/tests/test_pex_gf180mcu.py"
  - id: "build"
    title: "Retained dedicated PEX test target"
    url: "https://github.com/gdsfactory/gf180mcu/blob/2a29517ae6851a5d0cbdd1669cb585915b16aad6/Makefile"
  - id: "activity"
    title: "Add GF180 PEX rules and executable consistency tests"
    url: "https://github.com/gdsfactory/gf180mcu/commit/2a29517ae6851a5d0cbdd1669cb585915b16aad6"
  - id: "maintenance-earlier"
    title: "Repair guard-ring component instantiation"
    url: "https://github.com/gdsfactory/gf180mcu/commit/004a2ef6a525b81ce9f03748110cd6961a0bf9ac"
---

### Scope and limits

Layout covers GF180-specific device geometry and extraction-rule integration; Simulation covers the provided device-model workflow and electrical tests. Optional PEX requires access to private gfpex, while the core package uses public GDSFactory. The public rules configure an external extractor rather than implementing an independent extraction engine. [Dependencies](#source-dependencies) · [PEX access](#source-pex) · [Simulation boundary](#source-simulation).

### Implementation

MOS generators implement process-specific contacts, fingers, guard-ring geometry and terminal/model annotations. The simulation contract requires compatible InSpice and nyancad changes; documented VACASK discrepancies and unsupported cases remain, and bundled Xyce passive translations are not advertised as verified. The development dependency group includes GDSFactory+, separately from the core install. [Device code](#source-devices) · [Simulation requirements](#source-simulation) · [Dependency groups](#source-dependencies).

### Maintenance evidence

September 8, 2026 maintenance repairs guard-ring component instantiation. The November 18, 2026 first-parent main checkpoint adds GF180 PEX configuration, consistency tests and a dedicated test target. These are separate geometry-correctness and extraction-integration changes. [Guard-ring repair](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The PEX integration explicitly credits Claude through an Anthropic co-author trailer. Its executable tests check serialization, layer-name resolution, GDS pairs, metal ordering and contact coverage, with a corrected optional-module import guard; the current main head retains the tests and target. This establishes AI-assisted code contribution without relying on the copied numerical rule tables as evidence. [Credited diff](#source-activity) · [Retained tests](#source-pex-tests) · [Test target](#source-build).

### Selection boundary

Process-specific GF180 geometry, model annotations and simulation/extraction integration add a distinct operation beyond generic GDSFactory and the SKY130 implementation. Review was limited to public source and history; simulator comparisons, PEX and physical qualification were not independently run. [Device implementation](#source-devices) · [Simulation limits](#source-simulation) · [PEX boundary](#source-pex).
