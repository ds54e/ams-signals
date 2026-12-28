---
name: iEDA
description: Open-source ASIC physical-design infrastructure and netlist-to-GDS backend suite built over its iDB database. It implements floorplanning, placement, clock-tree synthesis, routing, backend static timing analysis, timing optimization and DRC checking through Tcl and C++ interfaces; full-flow execution requires technology LEF, Liberty and PDK inputs alongside C++ build dependencies.
scope:
  layout:
    ai: false
access: MulanPSL-2.0 public C++ and Rust source; building and executing physical-design flows requires a C++20 toolchain, third-party build dependencies and process-specific PDK, LEF and Liberty libraries.
addedAt: '2026-12-28'
reviewedAt: '2026-12-28'
sources:
  - id: official
    title: Official iEDA project website
    url: https://ieda.oscc.cc/en/
    purpose: official
  - id: code
    title: Canonical iEDA repository
    url: https://github.com/OSCC-Project/iEDA
    purpose: code
  - id: activity
    title: December 24 iCTS buffer-library delay comparator fix
    url: https://github.com/OSCC-Project/iEDA/commit/5e9911809e276350dd15e05121b321037a47a75b
  - id: ihp130-flow-fix
    title: March 11 IHP130 flow configuration and Liberty patching scripts
    url: https://github.com/OSCC-Project/iEDA/commit/65c39fd28aa0dc0cdd56325df07f6e440069061b
  - id: cli-entrypoint
    title: Top-level iEDA CLI and Tcl application entry point
    url: https://github.com/OSCC-Project/iEDA/blob/5e9911809e276350dd15e05121b321037a47a75b/src/apps/ieda_main.cpp
  - id: placement-api
    title: iPL placement engine API implementation
    url: https://github.com/OSCC-Project/iEDA/blob/5e9911809e276350dd15e05121b321037a47a75b/src/operation/iPL/api/PLAPI.cc
  - id: cts-api
    title: iCTS clock-tree synthesis API with retained delay-order fix
    url: https://github.com/OSCC-Project/iEDA/blob/5e9911809e276350dd15e05121b321037a47a75b/src/operation/iCTS/api/CTSAPI.cc
  - id: routing-interface
    title: iRT global and detailed routing interface
    url: https://github.com/OSCC-Project/iEDA/blob/5e9911809e276350dd15e05121b321037a47a75b/src/operation/iRT/interface/RTInterface.cpp
  - id: sta-engine
    title: iSTA backend static timing analysis engine
    url: https://github.com/OSCC-Project/iEDA/blob/5e9911809e276350dd15e05121b321037a47a75b/src/operation/iSTA/api/TimingEngine.cc
  - id: drc-interface
    title: iDRC physical design rule checking interface
    url: https://github.com/OSCC-Project/iEDA/blob/5e9911809e276350dd15e05121b321037a47a75b/src/operation/iDRC/interface/DRCInterface.cpp
  - id: mcp-interface
    title: Generic MCP interface exposing iEDA operations
    url: https://github.com/OSCC-Project/iEDA/blob/5e9911809e276350dd15e05121b321037a47a75b/src/interface/mcp-iEDA/src/mcp_ieda/__main__.py
  - id: ista-ai-prototype
    title: Standalone ONNX path-delay derate prototype test in iSTA
    url: https://github.com/OSCC-Project/iEDA/blob/5e9911809e276350dd15e05121b321037a47a75b/src/operation/iSTA/test/AIModelTest.cc
---

### Scope and limits

Layout covers conventional ASIC backend physical implementation over iDB, including floorplanning (`iFP`), placement (`iPL`), clock-tree synthesis (`iCTS`), global and detailed routing (`iRT`), backend static timing analysis (`iSTA`), timing optimization (`iTO`) and physical DRC (`iDRC`). Runtime AI remains false: an ONNX path-delay derate prototype under `iSTA` is referenced only by a standalone unit test rather than wired into user-facing execution, and `mcp-iEDA` is a generic MCP interface rather than model-driven layout decision logic. [Canonical repository](#source-code) · [Project website](#source-official) · [iSTA prototype boundary](#source-ista-ai-prototype) · [MCP interface](#source-mcp-interface).

### Implementation

The top-level `ieda_main.cpp` entry point drives modular C++ physical-design engines sharing the iDB netlist and layout database through Tcl and C++ APIs. Inspected engine implementations cover placement, clock-tree synthesis, routing, timing analysis and physical DRC; executing full netlist-to-GDS flows requires process-specific LEF, Liberty and PDK decks. [CLI entry point](#source-cli-entrypoint) · [Placement API](#source-placement-api) · [CTS API](#source-cts-api) · [Routing interface](#source-routing-interface) · [STA engine](#source-sta-engine) · [DRC interface](#source-drc-interface).

### Maintenance evidence

Canonical `master` history shows low-frequency but substantive technical maintenance across separate periods in 2026. On March 11, 2026, PR #26 added executable IHP130 Liberty patching and repaired flow, timing-optimization, routing and database Tcl scripts. On December 24, 2026, PR #31 fixed a buffer-library delay-sorting comparator defect in `iCTS/api/CTSAPI.cc` that previously compared a buffer operand against itself. [IHP130 flow repair](#source-ihp130-flow-fix) · [iCTS comparator fix](#source-activity).

### Development provenance

No AI-credited commits or actor attribution trailers were found in the reviewed repository history, so no AI-ASSISTED provenance label is applied. [Canonical repository](#source-code).

### Selection boundary

iEDA provides an independent open-source netlist-to-GDS physical-design infrastructure alongside `openroad` and `coriolis`, backed by its own iDB database and modular backend engines. Public `master` integration cadence in 2026 is low-frequency; static source inspection verified engine entry points and maintenance fixes without independently running foundry signoff or full-chip tapeout closure. [Canonical repository](#source-code) · [iCTS fix](#source-activity).
