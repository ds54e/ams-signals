---
name: "XicTools"
aliases: []
description: "Integrated electronic-design tools combining Xic schematic and layout editing, process-dependent design-rule checking and extraction with WRspice circuit simulation. WRspice supports embedded Verilog mixed-mode simulation and runtime-loadable Verilog-A device models; platform dependencies, technology files and model compatibility still govern usable workflows."
scope:
  design:
    ai: false
  simulation:
    ai: false
  layout:
    ai: false
access: "Public C/C++ implementation; supported GUI/build dependencies, technology files and device models are required."
addedAt: "2026-10-22"
reviewedAt: "2026-12-29"
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/wrcad/xictools"
    purpose: "code"
  - id: "readme"
    title: "Project overview at the reviewed revision"
    url: "https://github.com/wrcad/xictools/blob/c1244c23a99118843db48cee9860218befe98753/README"
  - id: "implementation-1"
    title: "Reviewed source: xic/src/main/main.cc"
    url: "https://github.com/wrcad/xictools/blob/c1244c23a99118843db48cee9860218befe98753/xic/src/main/main.cc"
  - id: "activity"
    title: "Reviewed meaningful change: WRspice: exit mmjco REPL gracefully at end of file - PR 46"
    url: "https://github.com/wrcad/xictools/commit/54d16b5f20a470fdde1e3e7606292c31a8fccf8c"
  - id: website
    title: Official project website and documentation
    url: https://wrcad.com
    purpose: official
  - id: wrspice-mixed-mode
    title: "WRspice embedded Verilog mixed-mode simulation and loadable Verilog-A models"
    url: "https://wrcad.com/wrspice.html"
  - id: release-4-3-25
    title: "XicTools xt-4.3.25 release tag (wrspice-4.3.25, xic-4.3.25)"
    url: "https://github.com/wrcad/xictools/releases/tag/xt-4.3.25"
  - id: maintenance-20261214
    title: "Master merge integrating WRspice FastLin and macOS Qt6 interrupt fixes for xt-4.3.25"
    url: "https://github.com/wrcad/xictools/commit/d4f6bb6e586a156cec87e428608abd61ffb30b97"
  - id: wrspice-fastlin-fix
    title: "WRspice FastLin step-size and macOS Qt6 interrupt-handling fixes for xt-4.3.25"
    url: "https://github.com/wrcad/xictools/commit/a9c69dbc070d5ed5a542cd1d6e9b348d1892d7cb"
---

### Implementation

WRspice includes a Verilog parser and embedded Verilog blocks in circuit descriptions for mixed analog/digital simulation. Its separate Verilog-A model compiler produces runtime-loadable device modules, with precompiled modules for selected models. These established capabilities complement Xic schematic entry, layout, checking and extraction; they do not imply complete Verilog-AMS conformance or universal model compatibility. [WRspice capabilities](#source-wrspice-mixed-mode).

Xic and WRspice are assessed as one canonical repository. Platform/build maintenance is meaningful activity but does not establish a new electrical-analysis capability in every component.

[Project overview](#source-readme); [Source 1](#source-implementation-1).

### Scope and limits

The exposed operations support Design, Simulation, Layout. The reviewed operations are conventional; a CLI, API, MCP interface or software-development assistance alone does not add a runtime AI prefix.

Review was static: public implementation and published tests/documentation were inspected. No external EDA, model/API benchmark, foundry qualification or numerical-accuracy experiment was independently rerun. Development provenance was not assigned without a separate retained-code attribution review.

### Maintenance evidence

First-parent `master` history advances from the earlier October 7, 2026 checkpoint (`54d16b5f20a470fdde1e3e7606292c31a8fccf8c`, 13:06:56Z, WRspice `mmjco` REPL EOF handling) to the latest reviewed meaningful first-parent checkpoint `d4f6bb6e586a156cec87e428608abd61ffb30b97` (2026-12-14T20:16:03Z), merging `devel` for release tag `xt-4.3.25` (`wrspice-4.3.25` and `xic-4.3.25`). The integrated release commit `a9c69dbc070d5ed5a542cd1d6e9b348d1892d7cb` (2026-12-14T19:45:38Z) fixes WRspice FastLin behavior when the simulation step size differs from the transient analysis time step and resolves excess Qt6 interrupt-handling overhead during macOS simulation runs. [Latest meaningful checkpoint](#source-maintenance-20261214) · [WRspice FastLin fix](#source-wrspice-fastlin-fix) · [xt-4.3.25 release tag](#source-release-4-3-25) · [Earlier October checkpoint](#source-activity).
