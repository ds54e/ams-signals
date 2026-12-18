---
name: "aispice"
aliases: []
description: "Rust analog-circuit agent that edits typed schematics, selects PDK sizing operations, plans SPICE measurements and corrects custom layouts from DRC/LVS feedback. Configured model access, installed simulators and PDK assets are required, and some backends depend on commercial software."
scope:
  design:
    ai: true
  simulation:
    ai: true
  layout:
    ai: true
access: "MIT public source. Requires installed simulators, PDK assets and configured model access. Some backends require commercial software. Schematic symbol placement is Design; the separate aispice-layout crate establishes physical Layout. No EDA or paid model run was reproduced."
addedAt: '2026-12-18'
reviewedAt: '2026-12-18'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: https://github.com/danieltyukov/aispice
    purpose: code
  - id: license
    title: "MIT license"
    url: https://github.com/danieltyukov/aispice/blob/498225dcad2c7754691740ffb227886741b94e9d/LICENSE
  - id: activity
    title: "November 21 custom-provider key-status repair"
    url: https://github.com/danieltyukov/aispice/commit/b4ad275a0a508d5c3d00a29061c9420b259eaa8b
  - id: earlier-maintenance
    title: "November 3 glibc sandbox compatibility repair"
    url: https://github.com/danieltyukov/aispice/commit/9e01b9426dc74020689ef76b6e68af28c8577fbb
  - id: release-030
    title: "aispice v0.3.0 release"
    url: https://github.com/danieltyukov/aispice/releases/tag/v0.3.0
  - id: release-020
    title: "aispice v0.2.0 release"
    url: https://github.com/danieltyukov/aispice/releases/tag/v0.2.0
  - id: agent-loop
    title: "Model-driven circuit agent loop"
    url: https://github.com/danieltyukov/aispice/blob/498225dcad2c7754691740ffb227886741b94e9d/crates/aispice-agent/src/agent.rs
  - id: schematic-tools
    title: "Typed schematic editing tools"
    url: https://github.com/danieltyukov/aispice/blob/498225dcad2c7754691740ffb227886741b94e9d/crates/aispice-tools/src/tools/schematic_tools.rs
  - id: analysis-prompt
    title: "Analysis planning and response interpretation prompt"
    url: https://github.com/danieltyukov/aispice/blob/498225dcad2c7754691740ffb227886741b94e9d/crates/aispice-tools/src/prompt.rs
  - id: simulation-tools
    title: "SPICE analysis and measurement tools"
    url: https://github.com/danieltyukov/aispice/blob/498225dcad2c7754691740ffb227886741b94e9d/crates/aispice-tools/src/tools/sim_tools.rs
  - id: ngspice-backend
    title: "Conventional ngspice backend"
    url: https://github.com/danieltyukov/aispice/blob/498225dcad2c7754691740ffb227886741b94e9d/crates/aispice-sim/src/backend/ngspice.rs
  - id: layout-tools
    title: "PDK-aware layout correction tools"
    url: https://github.com/danieltyukov/aispice/blob/498225dcad2c7754691740ffb227886741b94e9d/crates/aispice-tools/src/tools/layout_tools.rs
  - id: layout-plan
    title: "Physical layout generation plan"
    url: https://github.com/danieltyukov/aispice/blob/498225dcad2c7754691740ffb227886741b94e9d/crates/aispice-layout/src/generator/plan.rs
---

### Scope and limits

The model selects circuit edits and sizing operations, plans analyses and specification checks, and directs physical-layout corrections. These distinct operations support AI-backed Design, Simulation and Layout. Schematic symbol placement belongs to Design; physical Layout is implemented separately in `aispice-layout`. Installed simulators, PDK assets and configured model access are required, with commercial software needed for some backends. No EDA or paid model run was independently reproduced. [Agent loop](#source-agent-loop) · [Layout tools](#source-layout-tools) · [MIT license](#source-license).

### Implementation

The Rust agent operates on typed schematics through circuit-editing and sizing tools. Its analysis prompt and simulation tools plan SPICE analyses, check specifications and interpret measured responses, while the ngspice backend performs conventional numerical execution. [Schematic operations](#source-schematic-tools) · [Analysis prompt](#source-analysis-prompt) · [Simulation tools](#source-simulation-tools) · [ngspice backend](#source-ngspice-backend).

For custom layout, the PDK-aware prompt uses DRC/LVS feedback to direct corrections to generator parameters and device roles. The layout tools connect those decisions to a physical generation plan. [Layout operations](#source-layout-tools) · [Generation plan](#source-layout-plan).

### Maintenance evidence

On November 3, 2026, the sandbox ioctl allowlist gained `TCGETS2` for glibc 2.42+ compatibility. The November 21, 2026 first-parent checkpoint repairs custom-provider key status by using the shared provider list, so custom endpoints are included. Later release and dependency updates do not replace this reviewed functional checkpoint. [Earlier maintenance](#source-earlier-maintenance) · [Provider repair](#source-activity).

Version 0.2.0 was published on October 10, 2026, followed by v0.3.0 on November 21, 2026. [Earlier release](#source-release-020) · [Latest reviewed release](#source-release-030).

### Development provenance

Reviewed commit credits and project disclosures did not establish a credited, retained executable AI contribution. Runtime model use, agent configuration and Dependabot coauthors do not establish that development attribution. [Public implementation](#source-code).

### Selection boundary

The reusable workflow joins typed circuit editing, electrical measurement and PDK-aware physical generation in a circuit-specific agent. Its use depends on the configured simulators, process assets and model provider. [Circuit tools](#source-schematic-tools) · [Simulation tools](#source-simulation-tools) · [Layout tools](#source-layout-tools).
