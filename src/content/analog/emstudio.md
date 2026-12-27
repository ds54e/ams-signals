---
name: EMStudio
aliases: []
description: Qt and C++ desktop workbench for RFIC electromagnetic and electro-thermal simulation setup, uniting GDSII geometry import, stackup editing, Touchstone Smith-chart analysis and driver generation for OpenEMS, Palace and Elmer. Includes an optional OpenAI-compatible 18-tool LLM assistant for model setup, solver runs and RF evaluation; external solvers and model endpoints are configured separately.
scope:
  simulation:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: Grok Build via Cursor is co-credited on the December 18 rework of GDSII path-flattening geometry in src/gdslayout.cpp and its unit tests in tests/tst_gdslayout.cpp. The updated flattening implementation remains untouched through the reviewed main head.
  sources:
    - activity
    - development-retained
  reviewedAt: '2026-12-26'
access: GPL-3.0-or-later Qt/C++ desktop application with BSD-3-Clause and LGPL-2.1/GPL-3.0 third-party property-editor modules. Requires external OpenEMS, Palace or Elmer installations plus Python and KLayout for corresponding paths, and a user-configured OpenAI-compatible API endpoint for the optional LLM assistant.
addedAt: '2026-12-26'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: Canonical EMStudio implementation
    url: https://github.com/IHP-GmbH/EMStudio
    purpose: code
  - id: activity
    title: GDSII path-flattening rework preserving corners and extended ends
    url: https://github.com/IHP-GmbH/EMStudio/commit/a1bcdb205a63ec7b576355cb3b44c3f06c5eeb6d
  - id: earlier-save-fix
    title: Python model save and solver-launch refactoring
    url: https://github.com/IHP-GmbH/EMStudio/commit/fd95d1960f9d81bf8c26ab5646bc09b3803fce24
  - id: main-window
    title: Desktop workbench and 18-tool LLM assistant registration
    url: https://github.com/IHP-GmbH/EMStudio/blob/c778fb7b9a02dc1905aaf4f70cbe93973437ab28/src/mainwindow.cpp
  - id: assistant-agent
    title: Built-in OpenAI-compatible multi-turn tool-calling agent
    url: https://github.com/IHP-GmbH/EMStudio/blob/c778fb7b9a02dc1905aaf4f70cbe93973437ab28/src/assistantagent.cpp
  - id: stackup-editor
    title: Substrate, dielectric and metal stackup editor
    url: https://github.com/IHP-GmbH/EMStudio/blob/c778fb7b9a02dc1905aaf4f70cbe93973437ab28/src/stackupeditor.cpp
  - id: solver-runners
    title: External Palace solver orchestration
    url: https://github.com/IHP-GmbH/EMStudio/blob/c778fb7b9a02dc1905aaf4f70cbe93973437ab28/src/runPalace.cpp
  - id: rf-calculator
    title: Touchstone S-parameter and RF expression evaluator
    url: https://github.com/IHP-GmbH/EMStudio/blob/c778fb7b9a02dc1905aaf4f70cbe93973437ab28/src/resultscalculator.cpp
  - id: development-retained
    title: Retained GDSII layout flattening implementation at reviewed head
    url: https://github.com/IHP-GmbH/EMStudio/blob/c778fb7b9a02dc1905aaf4f70cbe93973437ab28/src/gdslayout.cpp
relations: []
---

### Scope and limits

Simulation covers interactive RFIC electromagnetic and electro-thermal model preparation, solver execution and post-processing across OpenEMS, Palace, Elmer EM and Elmer Thermal, together with Touchstone S-parameter, Smith-chart and RF-expression inspection. An optional built-in OpenAI-compatible agent (`AssistantAgent`) runs a multi-turn loop over 18 workbench tools—including model generation, port placement, Python model editing, simulation runs and RF expression evaluation—making Simulation AI-backed. Importing and flattening GDSII geometry for field setup, and an auxiliary KLayout batch XY-scaling helper for inductor tweaks, do not establish standalone custom-IC Layout. [Workbench registration](#source-main-window) · [Built-in agent](#source-assistant-agent) · [RF evaluator](#source-rf-calculator).

EMStudio does not embed electromagnetic or thermal solvers; external OpenEMS, Palace or Elmer installations plus Python and KLayout are required for corresponding workflows. The optional assistant requires a user-supplied OpenAI-compatible cloud or local endpoint and includes an obfuscated built-in prompt policy blob. [Canonical repository](#source-code) · [Solver orchestration](#source-solver-runners).

### Implementation

The Qt/C++ desktop application combines GDSII import and flattening (`src/gdslayout.cpp`), a visual dielectric/metal stackup editor (`src/stackupeditor.cpp`), Python and JSON solver-driver generation (`src/runPalace.cpp` and companion OpenEMS/Elmer runners), Touchstone and Smith-chart viewers, and the integrated chat/MCP assistant bridge (`src/assistantagent.cpp`, `src/mainwindow.cpp`). [Stackup editor](#source-stackup-editor) · [Layout flattening](#source-development-retained) · [Built-in agent](#source-assistant-agent).

### Maintenance evidence

First-parent `main` history spans ten active months in 2026 with sustained workbench and solver-integration work. The January 15, 2026 checkpoint repairs Python model saving before solver launches and refactors recent-project handling. The December 18, 2026 meaningful checkpoint (`a1bcdb205a63ec7b576355cb3b44c3f06c5eeb6d`) reworks GDSII path flattening to preserve corners and extended ends across `src/gdslayout.cpp` and `tests/tst_gdslayout.cpp`, chosen ahead of two later December header/comment commits. [Earlier refactoring](#source-earlier-save-fix) · [Latest meaningful checkpoint](#source-activity).

### Development provenance

First-parent commit `a1bcdb205a63ec7b576355cb3b44c3f06c5eeb6d` carries an explicit `Co-authored-by` trailer crediting Grok Build (Cursor) on executable C++ GDSII flattening logic in `src/gdslayout.cpp` and unit tests in `tests/tst_gdslayout.cpp`. No subsequent commit modified `src/gdslayout.cpp` through the reviewed `main` head, confirming retention. This provenance classification is independent of the workbench's optional runtime LLM assistant. [Credited commit](#source-activity) · [Retained implementation](#source-development-retained).

### Selection boundary

Unlike script-driven generators such as `gds2openems` and `gds2palace`, EMStudio provides an interactive Qt/C++ desktop environment combining stackup editing, GDSII port markup, multi-solver orchestration, Touchstone analysis and optional agent-assisted RF simulation control. Static source review only; no solver or LLM workflow was executed. [Canonical repository](#source-code) · [Workbench registration](#source-main-window).
