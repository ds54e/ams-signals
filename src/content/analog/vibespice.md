---
name: VibeSPICE
description: LLM-driven circuit design and verification environment that authors netlists and analyses, runs ngspice and interprets simulator feedback. Its provider-backed loop includes tolerance tools and independent challenge checks; generated designs depend on model and simulator coverage and do not constitute hardware certification.
scope:
  design:
    ai: true
  simulation:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.5 is credited for executable extension-test infrastructure retained in the reviewed default branch.
  sources:
    - credited-implementation
    - retained-implementation
  reviewedAt: '2026-12-21'
access: AGPL-3.0-only source with a section 7(b) attribution notice; requires ngspice and a configured model provider.
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: Canonical VibeSPICE implementation
    url: https://github.com/mauro-hw/vibespice
    purpose: code
  - id: activity
    title: VibeSPICE latest meaningful technical integration
    url: https://github.com/mauro-hw/vibespice/commit/e4640eaa768d4edec353b407102fa3f5eacdaee4
  - id: earlier-maintenance
    title: VibeSPICE earlier technical maintenance
    url: https://github.com/mauro-hw/vibespice/commit/8baf82adca9f0907aea22b8953f21e218309c83d
  - id: credited-implementation
    title: Credited executable VibeSPICE contribution
    url: https://github.com/mauro-hw/vibespice/commit/fdb012b65dd8d734bc4a9bbc1464b73f178f1d14
  - id: retained-implementation
    title: Retained credited VibeSPICE executable code
    url: https://github.com/mauro-hw/vibespice/blob/e4640eaa768d4edec353b407102fa3f5eacdaee4/tests/extension_demo.py
  - id: simulation-engine
    title: VibeSPICE simulation implementation
    url: https://github.com/mauro-hw/vibespice/blob/e4640eaa768d4edec353b407102fa3f5eacdaee4/vibespice/agent.py
  - id: model-interface
    title: VibeSPICE model and execution interfaces
    url: https://github.com/mauro-hw/vibespice/blob/e4640eaa768d4edec353b407102fa3f5eacdaee4/vibespice/tools.py
  - id: analysis-execution
    title: VibeSPICE analysis operations
    url: https://github.com/mauro-hw/vibespice/blob/e4640eaa768d4edec353b407102fa3f5eacdaee4/vibespice/providers/openai_chat.py
  - id: workflow-operations
    title: VibeSPICE workflow implementation
    url: https://github.com/mauro-hw/vibespice/blob/e4640eaa768d4edec353b407102fa3f5eacdaee4/vibespice/providers/anthropic.py
  - id: overview
    title: VibeSPICE capabilities, setup and documented limits
    url: https://github.com/mauro-hw/vibespice/blob/e4640eaa768d4edec353b407102fa3f5eacdaee4/README.md
---

### Scope and limits

Requires ngspice and a configured model/provider. Generated designs remain subject to simulator/model limits; benchmark checks do not certify hardware. History spans October 5–8 only, but later AC-sweep correctness and streaming/error handling are concrete follow-up work. NOTICE preserves author attribution, not a noncommercial restriction. [Documented limits](#source-overview) · [Implementation](#source-simulation-engine).

### Implementation

The agent and tool layer connects provider inference to netlist creation, analysis authoring, ngspice execution and feedback interpretation, establishing AI-backed Design and Simulation. [Engine](#source-simulation-engine) · [Execution interfaces](#source-model-interface).

### Maintenance evidence

The meaningful first-parent checkpoint is e4640eaa768d4edec353b407102fa3f5eacdaee4 at 2026-10-08T15:20:04Z; the earlier checkpoint is 2026-10-06T15:55:54Z. October 6 integration adds operational CLI/config/provider/error-handling behavior alongside community files; October 8 integrates streaming and tests. Same-day AC-sweep ordering repairs further demonstrate response to correctness issues. Follow-through exists, but its short observed duration is a material limitation. [Latest integration](#source-activity) · [Earlier work](#source-earlier-maintenance).

### Development provenance

Claude Opus 5.5 is credited for executable extension-test infrastructure retained in the reviewed default branch. The credited commit is integrated into the pinned default head and its executable contribution remains present; this does not attribute the entire project to AI. [Credit and diff](#source-credited-implementation) · [Retained code](#source-retained-implementation).

### Selection boundary

The implemented model-driven electrical workflow is more than a tool transport; October 6 operational fixes and October 8 streaming integration show short but concrete follow-through. Source and history were reviewed; numerical accuracy, performance and installation were not independently reproduced. [Canonical implementation](#source-code) · [Follow-up work](#source-activity).
