---
name: "clay"
aliases: []
description: "Declarative analog circuit intent compiler and C++20 placement-and-routing engine targeting open GF180MCU and SKY130 PDKs. Compiles typed layout, symmetry and KPI intent into GDSII while orchestrating pre- and post-layout SPICE, DRC, LVS and PEX verification flows."
scope:
  design:
    ai: false
  simulation:
    ai: false
  layout:
    ai: false
access: "AGPL-3.0 Python and C++20 implementation; standalone GDSII synthesis builds locally while full SPICE, DRC, LVS and PEX sign-off requires open PDK installations."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: code
    title: "Canonical clay repository"
    url: "https://github.com/bzr2915/clay"
    purpose: code
  - id: paper
    title: "ASP-DAC 2027 paper DOI"
    url: "https://doi.org/10.1145/3840404.3860941"
    purpose: paper
  - id: activity
    title: "Merge comparator layout generation for SKY130 and GF180MCU (#3)"
    url: "https://github.com/bzr2915/clay/commit/649c30ac2c764c965d2473b6b1d9bc8b6720d999"
  - id: compiler
    title: "Intent language compiler implementation"
    url: "https://github.com/bzr2915/clay/blob/649c30ac2c764c965d2473b6b1d9bc8b6720d999/clay/compiler.py"
  - id: spice
    title: "SPICE simulation and KPI evaluation hooks"
    url: "https://github.com/bzr2915/clay/blob/649c30ac2c764c965d2473b6b1d9bc8b6720d999/clay/spice_analysis.py"
---

### Scope and limits

Declarative intent parsing, circuit sizing and retargeting cover Design; SPICE pre/post-simulation KPI evaluation drivers cover Simulation; and the C++20 placement-and-routing engine, GDSII synthesis and DRC/LVS/PEX orchestration cover Layout. Constraint solving and primitive extraction rely on deterministic optimization (`ortools`) rather than runtime AI models, and full electrical sign-off requires user-installed open PDKs. [Paper DOI](#source-paper) · [Compiler](#source-compiler) · [SPICE analysis](#source-spice).

### Maintenance evidence

Multi-contributor development on `main` since October 25, 2026 added SKY130 differential-pair placement examples and comparator layout generation across SKY130 and GF180MCU in PR #3 on November 25, 2026. [Comparator layout merge](#source-activity).

### Selection boundary

Unlike pure neural layout generators or script-only PCell libraries, clay combines a typed declarative analog intent language with a compiled C++20 PnR engine and open-PDK verification flow. Source inspection only; neither C++ compilation nor GDSII sign-off runs were executed.
