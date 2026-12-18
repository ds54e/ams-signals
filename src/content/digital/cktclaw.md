---
name: "CktClaw"
aliases: []
description: "Multi-provider model worker runtime for RTL generation and repair, synthesis, formal/simulation checks and OpenROAD physical operations. Workers select executable tool arguments and use failure feedback; installed EDA tools, PDKs and configured model services are required."
scope:
  design:
    ai: true
  synthesis:
    ai: true
  verification:
    ai: true
  layout:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 4.6 is explicitly co-credited for the tool and worker implementation. The OpenROAD adapter adds subprocess execution and Tcl building; all 189 lines remain attributed at the reviewed canonical head."
  sources: [development-credit, openroad-adapter]
  reviewedAt: "2026-12-18"
access: "MIT; external EDA tools, PDKs and model-provider configuration are required."
addedAt: "2026-12-18"
reviewedAt: "2026-12-18"
relations: []
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/959AI994/cktclaw"
    purpose: code
  - id: "activity"
    title: "June 26 EDA adapters, tool detection and specialist dispatch"
    url: "https://github.com/959AI994/cktclaw/commit/0cf01efbaeffb00e368dcd12d7c57b048123f46b"
  - id: "earlier-maintenance"
    title: "April 25 switch from keyword routing to model dispatch"
    url: "https://github.com/959AI994/cktclaw/commit/be9a6b443d27240f53291f6a4597ee2c2c88524b"
  - id: "license"
    title: "MIT license"
    url: "https://github.com/959AI994/cktclaw/blob/c78db763f3f8b414444c637d11f8f12e9670f2d1/LICENSE"
  - id: "rtl-generator"
    title: "Verilog generation skill"
    url: "https://github.com/959AI994/cktclaw/blob/c78db763f3f8b414444c637d11f8f12e9670f2d1/skills/verilog_generator_skill.py"
  - id: "rtl-repair"
    title: "Feedback-driven RTL repair skill"
    url: "https://github.com/959AI994/cktclaw/blob/c78db763f3f8b414444c637d11f8f12e9670f2d1/skills/rtl_repair_skill.py"
  - id: "model-worker"
    title: "Model worker and tool-selection loop"
    url: "https://github.com/959AI994/cktclaw/blob/c78db763f3f8b414444c637d11f8f12e9670f2d1/agents/worker.py"
  - id: "specialist-runner"
    title: "Formal and repair specialist dispatch"
    url: "https://github.com/959AI994/cktclaw/blob/c78db763f3f8b414444c637d11f8f12e9670f2d1/agents/runners/specialist_runner.py"
  - id: "yosys-adapter"
    title: "Yosys command and script execution"
    url: "https://github.com/959AI994/cktclaw/blob/c78db763f3f8b414444c637d11f8f12e9670f2d1/tools/eda/yosys_tool.py"
  - id: "formal-adapter"
    title: "SymbiYosys formal-check adapter"
    url: "https://github.com/959AI994/cktclaw/blob/c78db763f3f8b414444c637d11f8f12e9670f2d1/tools/eda/sby_tool.py"
  - id: "simulation-adapter"
    title: "Verilator simulation adapter"
    url: "https://github.com/959AI994/cktclaw/blob/c78db763f3f8b414444c637d11f8f12e9670f2d1/tools/eda/verilator_tool.py"
  - id: "openroad-adapter"
    title: "OpenROAD Tcl construction and subprocess execution"
    url: "https://github.com/959AI994/cktclaw/blob/c78db763f3f8b414444c637d11f8f12e9670f2d1/tools/eda/openroad_tool.py"
  - id: "development-credit"
    title: "Claude Opus 4.6 credited executable tool and worker contribution"
    url: "https://github.com/959AI994/cktclaw/commit/a70a3664c0035e3a9a34dae6ccad7e8c1dfe64e0"
---

### Scope and limits

CktClaw requires configured model services, installed EDA tools and the relevant PDKs. Its executable adapters do not establish complete timing or signoff closure. The implementation is MIT-licensed, and no published GitHub release was identified. [License](#source-license) · [Canonical implementation](#source-code).

### Implementation

Model workers generate and repair RTL through registered skills, select executable tool arguments and respond to failures. Yosys scripts and commands are model-selected, supporting AI Synthesis as well as AI Design. [RTL generation](#source-rtl-generator) · [RTL repair](#source-rtl-repair) · [Worker loop](#source-model-worker) · [Yosys adapter](#source-yosys-adapter).

Specialist roles dispatch formal and simulation work through SymbiYosys and Verilator and interpret failure feedback. Model-chosen Tcl and physical operations execute through the OpenROAD adapter. These decisions support AI Verification and Layout. [Specialist dispatch](#source-specialist-runner) · [Formal checks](#source-formal-adapter) · [Simulation](#source-simulation-adapter) · [Physical operations](#source-openroad-adapter).

### Maintenance evidence

The June 26, 2026 first-parent integration adds tool detection, SymbiYosys, slang, Verible and Verilator adapters, and specialist dispatch. Earlier maintenance on April 25, 2026 disabled keyword auto-routing in favor of the model path. November README edits do not advance the substantive June checkpoint. [June integration](#source-activity) · [April routing change](#source-earlier-maintenance).

### Development provenance

Claude Opus 4.6 is explicitly co-credited for the tool and worker implementation. The OpenROAD adapter contributes subprocess execution and Tcl construction, and all 189 lines remain attributed at the reviewed canonical head. This retained executable contribution supports AI-assisted development separately from runtime model use. [Credited implementation](#source-development-credit) · [Retained adapter](#source-openroad-adapter).

### Selection boundary

CktClaw provides an executable model-worker workflow across RTL authoring, synthesis, verification and physical operations, with substantive follow-up maintenance. No upstream EDA, model or end-to-end experiment was reproduced. Provider and tool dependencies did not establish a relation to an existing Golden Company. [Canonical project](#source-code).
