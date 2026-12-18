---
name: "Lunima"
aliases: []
description: "Photonic circuit editor with an in-app Anthropic tool loop and headless agent interface for component placement, connections, spectrum and parameter-sweep analysis, and physical routing. Its linear S-matrix workflow excludes optical digital logic and nonlinear optics; model access, PDK fidelity and optional external simulation or foundry dependencies constrain use."
scope:
  design:
    ai: true
  simulation:
    ai: true
  layout:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is co-credited for executable exception and result handling that propagates assistant tool failures as is_error rather than success text. Six attributed lines remain in AiService.cs at the reviewed head."
  sources: [development-credit, agent-service]
  reviewedAt: '2026-12-18'
access: "MIT public source. Current declared product scope is linear photonics, excluding optical digital logic and nonlinear optics. PDK/model fidelity and optional Python/FDTD/foundry-deck dependencies remain material. An Anthropic key or external model host is needed for AI paths."
addedAt: '2026-12-18'
reviewedAt: '2026-12-18'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: https://github.com/aignermax/Lunima
    purpose: code
  - id: license
    title: "MIT license"
    url: https://github.com/aignermax/Lunima/blob/4120ee719fcfe152842a5a72c802b04d8e2f61a1/LICENSE
  - id: activity
    title: "December 15 routing, persistence and assistant integration"
    url: https://github.com/aignermax/Lunima/commit/212e0d5aa150e166f07d169ce9f88f5cf74a32c2
  - id: earlier-maintenance
    title: "December 10 photodetector and GDS-import improvements"
    url: https://github.com/aignermax/Lunima/commit/cea143690ba53129579250a893b76041a992326e
  - id: release-0260
    title: "Lunima v0.26.0 release"
    url: https://github.com/aignermax/Lunima/releases/tag/v0.26.0
  - id: release-0250
    title: "Lunima v0.25.0 release"
    url: https://github.com/aignermax/Lunima/releases/tag/v0.25.0
  - id: development-release
    title: "Lunima v0.25.0-dev.53 prerelease"
    url: https://github.com/aignermax/Lunima/releases/tag/v0.25.0-dev.53
  - id: agent-service
    title: "In-app Anthropic tool loop and retained error handling"
    url: https://github.com/aignermax/Lunima/blob/4120ee719fcfe152842a5a72c802b04d8e2f61a1/CAP.Avalonia/Services/AiService.cs
  - id: component-placement
    title: "Model-selected component placement"
    url: https://github.com/aignermax/Lunima/blob/4120ee719fcfe152842a5a72c802b04d8e2f61a1/CAP.Avalonia/Services/AiTools/GridTools/PlaceComponentTool.cs
  - id: connection-tools
    title: "Model-selected component connections"
    url: https://github.com/aignermax/Lunima/blob/4120ee719fcfe152842a5a72c802b04d8e2f61a1/CAP.Avalonia/Services/AiTools/GridTools/CreateConnectionTool.cs
  - id: circuit-design-workflow
    title: "Photonic analysis planning and interpretation workflow"
    url: https://github.com/aignermax/Lunima/blob/4120ee719fcfe152842a5a72c802b04d8e2f61a1/claude-plugin/lunima/skills/photonic-circuit-design/SKILL.md
  - id: simulation-tool
    title: "Agent simulation execution tool"
    url: https://github.com/aignermax/Lunima/blob/4120ee719fcfe152842a5a72c802b04d8e2f61a1/CAP.Avalonia/Services/AiTools/GridTools/RunSimulationTool.cs
  - id: simulation-service
    title: "Linear photonic simulation service"
    url: https://github.com/aignermax/Lunima/blob/4120ee719fcfe152842a5a72c802b04d8e2f61a1/CAP.Avalonia/Services/SimulationService.cs
  - id: layout-workflow
    title: "Agent physical-layout workflow"
    url: https://github.com/aignermax/Lunima/blob/4120ee719fcfe152842a5a72c802b04d8e2f61a1/claude-plugin/lunima/skills/gds-layout/SKILL.md
  - id: waveguide-router
    title: "Physical waveguide routing engine"
    url: https://github.com/aignermax/Lunima/blob/4120ee719fcfe152842a5a72c802b04d8e2f61a1/Connect-A-Pic-Core/Routing/WaveguideRouter.cs
  - id: grid-service
    title: "Agent grid operations and routing corrections"
    url: https://github.com/aignermax/Lunima/blob/4120ee719fcfe152842a5a72c802b04d8e2f61a1/CAP.Avalonia/Services/AiGridService.cs
  - id: development-credit
    title: "Claude-credited assistant tool-failure handling"
    url: https://github.com/aignermax/Lunima/commit/8bcafc53f73de042cc438f3c20b340472cd492e0
---

### Scope and limits

Lunima covers linear photonics, excluding optical digital logic and nonlinear optics. Its model-guided editing, analysis planning and physical-routing corrections support AI-backed Design, Simulation and Layout, while numerical simulation remains conventional. AI paths require an Anthropic key or external model host; PDK/model fidelity and optional Python, FDTD and foundry-deck dependencies constrain the workflow. No EDA or model run was independently reproduced. [Agent service](#source-agent-service) · [Analysis workflow](#source-circuit-design-workflow) · [Layout workflow](#source-layout-workflow) · [MIT license](#source-license).

### Implementation

The in-app Anthropic tool loop places and connects components and verifies state. A headless agent interface provides another entry point to the photonic editor. [Agent service](#source-agent-service) · [Placement tool](#source-component-placement) · [Connection tool](#source-connection-tools) · [Public implementation](#source-code).

The shipped model-hosted circuit workflow selects spectra and parameter sweeps, diagnoses open ends and interprets power and loss. Its simulation tool invokes the conventional linear S-matrix service. Physical-layout instructions connect agent placement and routing corrections to the geometry engine, including blocked-route repair. [Analysis workflow](#source-circuit-design-workflow) · [Simulation tool](#source-simulation-tool) · [Simulation service](#source-simulation-service) · [Layout workflow](#source-layout-workflow) · [Waveguide router](#source-waveguide-router) · [Grid operations](#source-grid-service).

### Maintenance evidence

The December 10, 2026 checkpoint integrates photodetector process descriptions and improvements to GDS import and pin handling. The December 15, 2026 first-parent checkpoint integrates routing, component-preview, persistence and assistant error-handling changes for v0.26.0. The December 16, 2026 head changes documentation and media only. [Earlier integration](#source-earlier-maintenance) · [Latest meaningful integration](#source-activity).

The v0.25.0-dev.53 prerelease was published on December 10, 2026, followed by v0.25.0 on December 13, 2026 and v0.26.0 on December 15, 2026. [Prerelease](#source-development-release) · [Version 0.25.0](#source-release-0250) · [Version 0.26.0](#source-release-0260).

### Development provenance

Claude Opus 5.5 is explicitly co-credited for executable exception and result handling that propagates assistant tool failures as `is_error` rather than success text. Six attributed lines remain in `AiService.cs` at the reviewed head, supporting AI-ASSISTED development independently of runtime model use. [Credited change](#source-development-credit) · [Retained implementation](#source-agent-service).

### Selection boundary

Lunima combines a photonic circuit editor, model-directed electrical analysis and physical routing in one application with in-app and headless agent entry points. The implemented tool loop and stage-specific workflows establish model-driven operations beyond interface availability alone. [Agent service](#source-agent-service) · [Circuit workflow](#source-circuit-design-workflow) · [Layout workflow](#source-layout-workflow).
