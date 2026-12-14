---
name: "Undine"
description: "Custom-IC workbench with model-guided circuit editing, analysis and measurement selection, and physical layout operations. Its agent dispatches schematic, routing, layout synchronization and simulation tools; PDKs, external EDA tools and human review remain necessary for the alpha workflow."
scope:
  design:
    ai: true
  simulation:
    ai: true
  layout:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for executable image-reference parsing and tests in commit 33f75e2310276fdd5aeb614d8778a8ed4822385d. The integrated _image_links() implementation remains in server/undine/checks/tapeout.py."
  sources: [development-code, development-retained]
  reviewedAt: '2026-12-14'
access: "Public Apache-2.0 implementation. Requires compatible PDKs and EDA tools plus a configured model provider for agent workflows; alpha software proposes changes for human review. The reviewed public server lacks sign-in."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: https://github.com/kadomoto-lab/undine-eda
    purpose: code
  - id: activity
    title: "Latest reviewed meaningful first-parent checkpoint"
    url: https://github.com/kadomoto-lab/undine-eda/commit/ea8988f3048c582f5b79766de2a3e49ef622502a
  - id: readme
    title: "Project status and installation"
    url: https://github.com/kadomoto-lab/undine-eda/blob/ea8988f3048c582f5b79766de2a3e49ef622502a/README.md
  - id: license
    title: "Apache-2.0 license"
    url: https://github.com/kadomoto-lab/undine-eda/blob/ea8988f3048c582f5b79766de2a3e49ef622502a/LICENSE
  - id: agent
    title: "Executable model-selected tool loop"
    url: https://github.com/kadomoto-lab/undine-eda/blob/ea8988f3048c582f5b79766de2a3e49ef622502a/server/undine/agents/agent.py
  - id: tools
    title: "Circuit, simulation and physical-layout operations"
    url: https://github.com/kadomoto-lab/undine-eda/blob/ea8988f3048c582f5b79766de2a3e49ef622502a/server/undine/agents/agent_tools.py
  - id: maintenance-earlier
    title: "December 7 Caravel wrapper and powered-netlist LVS changes"
    url: https://github.com/kadomoto-lab/undine-eda/commit/ae4d681f653c035ddd13600de3529bfcead93357
  - id: development-code
    title: "Claude-credited image-reference parsing and tests"
    url: https://github.com/kadomoto-lab/undine-eda/commit/33f75e2310276fdd5aeb614d8778a8ed4822385d
  - id: development-retained
    title: "Retained tapeout image-reference implementation"
    url: https://github.com/kadomoto-lab/undine-eda/blob/ea8988f3048c582f5b79766de2a3e49ef622502a/server/undine/checks/tapeout.py
---

### Implementation

The agent loop calls `complete_tools()` and dispatches model-selected operations. Its tools implement circuit instance editing, routing, layout synchronization and simulation. The simulation tool accepts analyses and measurements chosen by the model, establishing a distinct electrical-evaluation operation beyond generating circuit inputs. [Agent loop](#source-agent) · [Implemented tools](#source-tools).

### Scope and limits

Model-selected circuit changes support AI Design; analysis and measurement selection support AI Simulation; routing and physical-layout synchronization support AI Layout. Conventional EDA kernels still execute these operations. The project is alpha software whose proposed changes require human review, compatible PDKs and installed tools. The reviewed public server lacks sign-in, and no numbered GitHub release was established. No tapeout, signoff or numerical-accuracy result was independently reproduced. [Project boundaries](#source-readme) · [License](#source-license).

### Maintenance evidence

The December 7 first-parent checkpoint adds Caravel wrapper checks, powered-netlist LVS and standard-cell handling. The December 11 checkpoint implements datasheet/image handling in tapeout exports. These separate technical changes demonstrate follow-through on the integrated workbench, without establishing production qualification. [Earlier maintenance](#source-maintenance-earlier) · [Latest meaningful checkpoint](#source-activity).

### Development provenance

Commit `33f75e2310276fdd5aeb614d8778a8ed4822385d` explicitly credits Claude for executable parsing of Markdown-reference and HTML image references and associated tests. The integrated `_image_links()` implementation remains in `server/undine/checks/tapeout.py` at the reviewed head. This supports AI-ASSISTED for that bounded contribution. [Credited change](#source-development-code) · [Retained code](#source-development-retained).

### Selection boundary

The reusable contribution combines custom-IC editing, model-selected electrical evaluation and physical implementation in one workbench. Tool and PDK availability constrain the workflow; a working export path does not establish fabrication readiness. [Implementation](#source-code) · [Operating boundaries](#source-readme).
