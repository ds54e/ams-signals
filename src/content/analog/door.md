---
name: DOOR
aliases:
  - Design Open Object Repository
  - LibMan
description: Qt and C++ custom-IC library manager uniting ROOM cell-view databases, Open-PDK binding, Xschem, Qucs-S, KLayout and EMStudio orchestration, direct layout editing and EM S-parameter testbench generation. An optional OpenAI-compatible MCP assistant and shipped skill automate schematic testbenches and PDK-layer layout edits; external EDA tools, companion ROOM libraries and model endpoints are configured separately.
scope:
  design:
    ai: true
  layout:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: Grok Build via Cursor is co-credited on merged executable C++ commits implementing EM setup path-overlap guards in src/viewcontextmenu.cpp with Qt regression tests and Open-PDK KLayout environment wiring in src/klayout_tools.cpp. Those implementations remain retained at the reviewed main head.
  sources:
    - development-emsetup-commit
    - development-klayout-commit
    - klayout-tools
  reviewedAt: '2026-12-28'
access: GPL-3.0 Qt/C++ desktop application. Full ROOM database and converter paths require the companion IHP-GmbH/Room dependency (falling back to stub builds without it), plus separate installations of Xschem, Qucs-S, KLayout, EMStudio, Open-PDK and a user-configured OpenAI-compatible API endpoint for the optional assistant.
addedAt: '2026-12-28'
reviewedAt: '2026-12-28'
relations: []
sources:
  - id: code
    title: Canonical DOOR implementation
    url: https://github.com/IHP-GmbH/Door
    purpose: code
  - id: activity
    title: Layout instance hierarchy printing and message paging
    url: https://github.com/IHP-GmbH/Door/commit/c1408ac5a9edd34a6fc3ffa6ab10605b32a065de
  - id: midyear-core-export
    title: CORE export, import overwrite and view-based Tool Manager
    url: https://github.com/IHP-GmbH/Door/commit/807221c6488a3716744b8bfb28517dbd95c8eca7
  - id: earlier-capnproto
    title: Initial Cap'n Proto support and multi-view library handling
    url: https://github.com/IHP-GmbH/Door/commit/e903bf2c573d8f23701711cdc09051ab16be1f51
  - id: development-emsetup-commit
    title: Grok Build co-credited EM setup path-overlap guards and tests
    url: https://github.com/IHP-GmbH/Door/commit/e2f9a900898c560bb48fa9c8d7b4b4288014df57
  - id: development-klayout-commit
    title: Grok Build co-credited Open-PDK KLayout environment wiring
    url: https://github.com/IHP-GmbH/Door/commit/f93c0dbecaa8cc8f1d3f50d6365b9c9376b6236b
  - id: main-window
    title: Library manager window and built-in assistant tool handlers
    url: https://github.com/IHP-GmbH/Door/blob/c1408ac5a9edd34a6fc3ffa6ab10605b32a065de/src/mainwindow.cpp
  - id: assistant-agent
    title: Built-in OpenAI-compatible multi-turn tool-calling assistant
    url: https://github.com/IHP-GmbH/Door/blob/c1408ac5a9edd34a6fc3ffa6ab10605b32a065de/src/assistant/assistantagent.cpp
  - id: assistant-mcp
    title: Embedded MCP tool host for library and schematic actions
    url: https://github.com/IHP-GmbH/Door/blob/c1408ac5a9edd34a6fc3ffa6ab10605b32a065de/src/assistant/assistantmcp.cpp
  - id: em-sparam-skill
    title: Shipped EM S-parameter testbench automation skill
    url: https://github.com/IHP-GmbH/Door/blob/c1408ac5a9edd34a6fc3ffa6ab10605b32a065de/resources/agent-skills/em-sparam-tb.door-skill.json
  - id: layout-edit
    title: Direct ROOM layout rectangle editing and layer-properties parser
    url: https://github.com/IHP-GmbH/Door/blob/c1408ac5a9edd34a6fc3ffa6ab10605b32a065de/src/layoutedit.cpp
  - id: door-pdk
    title: Open-PDK binding and configuration management
    url: https://github.com/IHP-GmbH/Door/blob/c1408ac5a9edd34a6fc3ffa6ab10605b32a065de/src/door_pdk.cpp
  - id: klayout-tools
    title: Retained KLayout PCell and Open-PDK launch integration
    url: https://github.com/IHP-GmbH/Door/blob/c1408ac5a9edd34a6fc3ffa6ab10605b32a065de/src/klayout_tools.cpp
---

### Scope and limits

Design covers ROOM cell-view library management, schematic/symbol import and export, Xschem and Qucs-S orchestration, and automated EM S-parameter lookalike testbench schematic construction, paired with a built-in OpenAI-compatible multi-turn assistant (`AssistantAgent`), embedded MCP host (`AssistantMcp`) and shipped `em-sparam-tb.door-skill.json` skill that inspect ROOM schematics, update instance properties and create S-parameter testbenches. Layout covers direct ROOM layout geometry editing (`addRectToLayoutRoom` and KLayout `.lyp` tech-layer parsing), Open-PDK binding/locking, KLayout PCell/tech-macro launch orchestration, GDS/OAS conversion and layout hierarchy walking, with the built-in assistant directly invoking `get_tech_info` and `add_layout_rect`. Because the integrated agent and skill drive substantive schematic and layout operations directly, both Design and Layout are AI-backed. Simulation is omitted because DOOR hands off solver execution to external EMStudio, Qucs-S or ngspice processes rather than embedding an electrical or EM solver. [Main window](#source-main-window) · [Built-in assistant](#source-assistant-agent) · [S-parameter skill](#source-em-sparam-skill) · [Layout editing](#source-layout-edit).

Full `.room` database, converter and bridge operations require the companion `IHP-GmbH/Room` dependency (builds fall back to stub mode without it). External Xschem, Qucs-S, KLayout, EMStudio and Open-PDK installations, as well as a user-configured OpenAI-compatible API endpoint for the optional assistant, are required separately. Static source review only; no GUI or agent workflow was executed. [Open-PDK binding](#source-door-pdk) · [KLayout integration](#source-klayout-tools).

### Implementation

The Qt/C++ desktop application manages multi-view custom-IC cell libraries across ROOM databases and external tool views (`src/mainwindow.cpp`, `src/door_pdk.cpp`), integrating KLayout tech macros and PCells (`src/klayout_tools.cpp`) and direct PDK-layer layout rectangle insertion (`src/layoutedit.cpp`). Its assistant subsystem (`src/assistant/assistantagent.cpp`, `src/assistant/assistantmcp.cpp`) exposes library, testbench, Python-execution and layout-editing tools alongside dynamic ROOM MCP tools and shipped JSON agent skills (`resources/agent-skills/em-sparam-tb.door-skill.json`). [Main window](#source-main-window) · [MCP host](#source-assistant-mcp) · [Layout editing](#source-layout-edit) · [KLayout integration](#source-klayout-tools).

### Maintenance evidence

First-parent `main` history spans ten active months across 2026 with sustained library-manager, ROOM database, PDK and assistant engineering. The March 24, 2026 checkpoint (`e903bf2c573d8f23701711cdc09051ab16be1f51`) adds initial Cap'n Proto support and multi-view libraries with shared names, and the June 25, 2026 checkpoint (`807221c6488a3716744b8bfb28517dbd95c8eca7`) introduces CORE export, import overwrite and the view-based Tool Manager. The latest reviewed meaningful checkpoint is `c1408ac5a9edd34a6fc3ffa6ab10605b32a065de` (2026-12-24T09:08:32Z), printing layout instance hierarchies in Show Hierarchy and paging remaining messages. [Earlier Cap'n Proto checkpoint](#source-earlier-capnproto) · [Mid-year Tool Manager](#source-midyear-core-export) · [Latest meaningful checkpoint](#source-activity).

### Development provenance

First-parent `main` history includes numerous commits carrying explicit `Co-authored-by: Grok Build` (Cursor) trailers on executable C++ source and Qt tests retained through `main` head `c1408ac5a9edd34a6fc3ffa6ab10605b32a065de`. Verified retained examples include `f93c0dbecaa8cc8f1d3f50d6365b9c9376b6236b` (2026-12-16T10:36:54Z), wiring `PDK_ROOT`, `PDK` and `KLAYOUT_PATH` into KLayout launches in `src/klayout_tools.cpp`, and `e2f9a900898c560bb48fa9c8d7b4b4288014df57` (2026-12-18T07:47:43Z), implementing `MainWindow::emSetupPathsOverlap` and `MainWindow::replaceDirFromCopy` in `src/viewcontextmenu.cpp` with regression tests. This development provenance is independent of DOOR's optional runtime LLM assistant. [EM setup guard commit](#source-development-emsetup-commit) · [KLayout PDK commit](#source-development-klayout-commit) · [Retained KLayout source](#source-klayout-tools).

### Selection boundary

DOOR fills a distinct open-EDA custom-IC library-manager role uniting ROOM cell-view databases, Open-PDK binding/locking, multi-tool orchestration, direct layout-rectangle and EM S-parameter testbench generation, and an optional built-in MCP assistant—separate from `EMStudio` (RF EM/thermal simulation workbench) and `IHP-Open-PDK` (process design kit). [Canonical implementation](#source-code) · [Latest meaningful checkpoint](#source-activity).
