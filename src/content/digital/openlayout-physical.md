---
name: "OpenLayout"
aliases: []
description: "Physical-design platform whose LLM agents interpret reports, propose macro-placement and implementation parameters, and iterate through OpenROAD placement, clock-tree synthesis and routing. The reviewed public flow targets Nangate45 and requires model access plus separately downloaded design data."
scope:
  layout:
    ai: true
access: "GPL-3.0 source requiring the OpenROAD physical-design environment, Nangate45 platform data, Python dependencies and access to a configured LLM endpoint or coding agent. Benchmark designs must be downloaded separately; model services, tools and design data retain separate terms."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: "code"
    title: "Canonical OpenLayout physical-design repository"
    url: "https://github.com/fenggev56/OpenLayout"
    purpose: code
  - id: "paper"
    title: "OpenLayout ICCAD 2026 paper"
    url: "https://arxiv.org/abs/2611.18517"
    purpose: paper
  - id: "activity"
    title: "Repair macro clustering and dataflow weights with invariant tests"
    url: "https://github.com/fenggev56/OpenLayout/commit/062293e9dd06879b394d43c65ba29e4c42239135"
  - id: "maintenance-earlier"
    title: "Implement the agent-driven physical-design flow"
    url: "https://github.com/fenggev56/OpenLayout/commit/5c55806313bb08f9b017db66db7579175d380498"
---

### Scope and limits

Layout covers macro placement, placement refinement, clock-tree synthesis, routing and closure iterations through OpenROAD. The inspected public workflow targets Nangate45 with separately obtained benchmark designs and configured model access. A bounded optimization loop does not guarantee timing closure or signoff quality for an arbitrary design. [Executable flow and setup](#source-code).

### Implementation

LLM agents interpret reports and layout feedback, diagnose failures and propose placement or implementation parameters for subsequent tool runs. These stage-specific decisions establish Layout AI even though OpenROAD performs the underlying physical computations. The platform also includes macro clustering and dataflow weighting. [Flow implementation](#source-maintenance-earlier) · [Clustering repairs](#source-activity) · [Methodology](#source-paper).

### Maintenance evidence

The August 2026 agent-flow implementation is followed by the October 13, 2026 default-branch change repairing macro clustering and dataflow weights, improving traversal performance and adding reference/invariant tests. The later correctness and validation work provides technical follow-through beyond the initial flow. Dates follow the reviewed first-parent UTC committer history. [Earlier implementation](#source-maintenance-earlier) · [Maintenance checkpoint](#source-activity).

### Development provenance

The reviewed sources do not establish a credited AI code contribution with verified canonical integration and current retention. No development badge is assigned. Agents executing physical-design tasks and the project's runtime model interfaces do not independently establish how the software was authored. [Project source](#source-code) · [Reviewed maintenance](#source-activity).

### Selection boundary

This entry describes the independently executable agent-directed physical flow in fenggev56/OpenLayout. It is distinct from the Analog catalog's vhdani04/OpenLayout project. Source review supports its workflow coverage; benchmark outcomes and closure claims were not independently reproduced. [Canonical implementation](#source-code) · [Research context](#source-paper).
