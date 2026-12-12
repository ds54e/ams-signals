---
name: "eda-agents"
aliases: []
description: "Experimental analog design agents for topology proposals, sizing, gm/ID support and model-generated testbenches evaluated with ngspice. Includes conventional gLayout generation and row placement; composition layouts lack inter-block routing and do not constitute a completed autonomous place-and-route flow."
scope:
  design:
    ai: true
  simulation:
    ai: true
  layout:
    ai: false
access: "Apache-2.0 Python implementation; analog workflows require ngspice, device models and an IHP SG13G2 or GF180MCU PDK setup. Layout and checking require the relevant gLayout environment, KLayout, Magic and Netgen tools. Model-driven loops require a configured model-provider backend or Claude Code CLI with model access."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical eda-agents repository"
    url: "https://github.com/Mauricio-xx/eda-agents"
    purpose: code
  - id: architecture
    title: "Agent and EDA workflow architecture"
    url: "https://github.com/Mauricio-xx/eda-agents/blob/d46811c1ee7c4554d484f2ce6a246b9c7c84d590/docs/architecture.md"
    purpose: official
  - id: composition-loop
    title: "Executable analog composition and testbench-generation loop"
    url: "https://github.com/Mauricio-xx/eda-agents/blob/d46811c1ee7c4554d484f2ce6a246b9c7c84d590/src/eda_agents/agents/analog_composition_loop.py"
  - id: license
    title: "Apache-2.0 license"
    url: "https://github.com/Mauricio-xx/eda-agents/blob/d46811c1ee7c4554d484f2ce6a246b9c7c84d590/LICENSE"
  - id: activity
    title: "SPICE and gm/ID helper script interpolation repairs"
    url: "https://github.com/Mauricio-xx/eda-agents/commit/d46811c1ee7c4554d484f2ce6a246b9c7c84d590"
  - id: maintenance-earlier
    title: "Claude Code CLI proposal backend for analog autoresearch sizing"
    url: "https://github.com/Mauricio-xx/eda-agents/commit/a027fbb0acf309332351fc10ba6c839f7111b15b"
---

### Scope and limits

Design includes model-driven topology and sizing proposals with iterative critique. Simulation carries runtime AI because the composition loop generates stimulus, analysis setup and measurements before invoking ngspice, beyond merely evaluating sized candidates. Layout uses conventional gLayout generation and row placement. Composition lacks inter-block routing and remains experimental. [Composition implementation](#source-composition-loop) · [Architecture](#source-architecture).

### Implementation

The workflow connects topology proposals, gm/ID support, SPICE evaluation and critique through executable agent loops. Practical operation needs local EDA tools, process models and a configured model backend; layout uses its separate gLayout environment. Apache-2.0 terms cover the project source, with dependencies and model access configured separately. [Repository and setup](#source-code) · [Architecture](#source-architecture) · [License](#source-license).

### Maintenance evidence

The May 17, 2026 checkpoint adds a Claude Code CLI proposal backend to the analog autoresearch sizing loop. The November 13, 2026 checkpoint repairs executable SPICE and gm/ID helper generation by fixing broken interpolation in generated scripts. Both are verified first-parent checkpoints on `main`; dates are UTC committer dates and do not independently verify landing times. [Earlier backend addition](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

Claude Code as a runtime proposal backend and dependencies such as Google ADK do not establish company authorship or retained AI-written project code. The reviewed evidence does not verify a credited AI implementation contribution, so development provenance remains unclassified. No company relation is inferred from model or framework dependencies. [Runtime architecture](#source-architecture) · [Proposal backend](#source-maintenance-earlier).

### Selection boundary

The reusable contribution is an executable analog proposal-and-evaluation workflow with independently model-authored testbench operations. Its implemented layout path provides limited coverage rather than evidence of complete autonomous physical implementation. Model calls, SPICE workloads and physical verification were not independently executed for this article. [Composition loop and limits](#source-composition-loop).
