---
name: "RTLCopilot"
aliases: []
description: "Visual RTL workflow with model-driven circuit generation and optional model diagnosis of simulation, synthesis and physical-design results. Deterministic pdtools, Yosys and OpenROAD execute the EDA flow; model advice can suggest configuration changes but does not establish autonomous sign-off."
scope:
  design:
    ai: true
  synthesis:
    ai: true
  verification:
    ai: true
  layout:
    ai: true
access: "Public source under AGPL-3.0-or-later with stated attribution/name terms; model credentials and Docker EDA tools are separate requirements."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/rtlcopilot/RTLCopilot"
    purpose: code
  - id: "activity"
    title: "Latest reviewed meaningful first-parent implementation"
    url: "https://github.com/rtlcopilot/RTLCopilot/commit/3e43be6bb677dab885d5b066f2583ca98eacb67b"
  - id: "license"
    title: "AGPL-3.0-or-later with stated attribution and name terms"
    url: "https://github.com/rtlcopilot/RTLCopilot/blob/3e43be6bb677dab885d5b066f2583ca98eacb67b/LICENSE"
  - id: "generation"
    title: "Model-driven circuit generation"
    url: "https://github.com/rtlcopilot/RTLCopilot/blob/3e43be6bb677dab885d5b066f2583ca98eacb67b/backend/rtl_brain.py"
  - id: "assistance"
    title: "Simulation interpretation and pd_assist recommendations"
    url: "https://github.com/rtlcopilot/RTLCopilot/blob/3e43be6bb677dab885d5b066f2583ca98eacb67b/backend/api.py"
  - id: "execution"
    title: "Deterministic physical-design tool execution"
    url: "https://github.com/rtlcopilot/RTLCopilot/blob/3e43be6bb677dab885d5b066f2583ca98eacb67b/pdtools/api.py"
---

### Implementation

The visual workflow uses model-driven circuit generation. Backend operations can interpret simulation results and propose follow-up tests; `pd_assist` offers synthesis-specific and physical-design diagnosis and configuration recommendations. This optional decision support qualifies AI Verification, AI Synthesis and AI Layout alongside AI Design. [Generation](#source-generation) · [Diagnosis and advice](#source-assistance).

Actual synthesis, floorplanning and routing execute through deterministic pdtools orchestration of Yosys and OpenROAD. Some fix calculations are deterministic and the model only explains them; the stage flags do not imply learned synthesis or placement kernels. [Tool execution](#source-execution) · [Assistance boundary](#source-assistance).

### Scope and limits

RTL generation is experimental. External model credentials and Docker EDA tools are required; optional diagnosis and advice do not establish autonomous sign-off or independently validated physical results. The license states AGPL-3.0-or-later plus attribution and name terms, which users must review for their distribution and service use. No qualifying AI-development credit was established in the supplied review. [License](#source-license) · [Execution](#source-execution).

### Maintenance evidence

The November 7, 2026 first-parent checkpoint adds CORDIC generation and supporting integration. No published GitHub release was established in the supplied review. [Implementation checkpoint](#source-activity).
