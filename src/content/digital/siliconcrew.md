---
name: "SiliconCrew"
aliases: []
description: "Research prototype using runtime agents for RTL generation, verification, synthesis/PPA exploration and physical-design iteration. Model-loaded skills guide diagnosis and flow adjustments using implemented tools; execution requires model access, an EDA environment and suitable PDKs."
scope:
  design:
    ai: true
  synthesis:
    ai: true
  verification:
    ai: true
  layout:
    ai: true
access: "MIT repository code; the reviewed bundled physical-design skills declare Apache-2.0. Requires Python 3.10+, a supported model provider, Icarus Verilog and the tools needed by each workflow, including SymbiYosys for formal checking and Docker/OpenROAD Flow Scripts with suitable PDK data for physical design. The documented flow targets SkyWater 130nm; the web frontend also requires Node.js/npm."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: "code"
    title: "Canonical SiliconCrew repository"
    url: "https://github.com/naman-ranka/siliconcrew"
    purpose: code
  - id: "pd-diagnosis"
    title: "SiliconCrew physical-design diagnosis skill and Apache-2.0 declaration"
    url: "https://github.com/naman-ranka/siliconcrew/blob/main/skills/pd-diagnosis/SKILL.md"
    purpose: official
  - id: "pareto-sweep"
    title: "SiliconCrew PPA Pareto-sweep skill"
    url: "https://github.com/naman-ranka/siliconcrew/blob/main/skills/pareto-sweep/SKILL.md"
  - id: "license"
    title: "SiliconCrew repository MIT license"
    url: "https://github.com/naman-ranka/siliconcrew/blob/main/LICENSE"
  - id: "activity"
    title: "Stage validated pin constraints into the place-and-route flow"
    url: "https://github.com/naman-ranka/siliconcrew/commit/d0891712494e101adf594d3729e5f30656166c4f"
  - id: "maintenance-earlier"
    title: "Normalize platform-dependent timing units to nanoseconds"
    url: "https://github.com/naman-ranka/siliconcrew/commit/583f6a9601684cb5b8a6e59e8ad483974bc8c530"
---

### Scope and limits

Design covers RTL generation and repair; Verification covers testbench generation, failure diagnosis and formal/simulation feedback. Synthesis and Layout cover PPA exploration and physical-design iteration. This remains a research prototype requiring model access, EDA tools and suitable technology data; generated artifacts and agent conclusions do not establish signoff. [Project workflows and prerequisites](#source-code).

### Implementation

The runtime agent connects engineering decisions to executable tools. The physical-design diagnosis skill distinguishes cell-delay problems from routing or congestion problems and directs RTL changes or physical-flow adjustments accordingly. The Pareto-sweep skill guides PPA exploration. These substantive model-directed decisions support AI in all four stages, while the underlying EDA engines remain conventional. [Diagnosis skill](#source-pd-diagnosis) · [PPA sweep](#source-pareto-sweep) · [Runtime implementation](#source-code).

### Maintenance evidence

The July 26, 2026 change corrects platform-dependent timing units and provides a canonical nanosecond API across constraints and reports. The December 10, 2026 change implements validated pin-constraint staging into the place-and-route flow, with tests. These separate units and physical-flow changes demonstrate continued technical work on the reviewed first-parent default-branch history; dates use UTC committer dates. [Timing-unit repair](#source-maintenance-earlier) · [Pin-constraint staging](#source-activity).

### Development provenance

The reviewed sources do not establish a credited AI code contribution retained in SiliconCrew itself, so no development badge is assigned. Runtime agents, bundled skills and generated RTL do not establish authorship of the project's executable implementation. [Project source](#source-code) · [Reviewed physical-flow change](#source-activity).

### Selection boundary

The reusable contribution combines RTL generation and verification with model-directed synthesis and physical-design iteration. Repository code is MIT-licensed, while the reviewed bundled physical-design skills declare Apache-2.0. The review did not execute model/EDA workflows or independently reproduce correctness, PPA tradeoffs or physical results. [Repository license](#source-license) · [Diagnosis skill](#source-pd-diagnosis) · [Pareto-sweep skill](#source-pareto-sweep).
