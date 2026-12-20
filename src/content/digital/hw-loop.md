---
name: hw-loop
aliases: []
description: AI agent loop for SystemVerilog editing and failure-driven repair, with fixed Verilator simulation and Yosys synthesis gates. Model roles revise RTL and diagnose failures; the current DDR4 controller example embeds target-specific acceptance requirements that need adaptation for other designs.
scope:
  design:
    ai: true
  synthesis:
    ai: false
  verification:
    ai: true
access: MIT public source; requires a configured model backend, Verilator and Yosys. Retargeting the DDR4 example requires deliberate configuration and code adaptation.
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
relations: []
sources:
- id: code
  title: Canonical hw-loop implementation
  url: https://github.com/extremeblank/hw-loop
  purpose: code
- id: activity
  title: Latest reviewed meaningful first-parent implementation
  url: https://github.com/extremeblank/hw-loop/commit/3b0daacb40d87742b30a9f9af79bea26c7fa343f
- id: license
  title: MIT license
  url: https://github.com/extremeblank/hw-loop/blob/3b0daacb40d87742b30a9f9af79bea26c7fa343f/LICENSE
- id: earlier-maintenance
  title: Earlier substantive implementation and maintenance
  url: https://github.com/extremeblank/hw-loop/commit/f0f71e30f09cba3f2a99d4bf2e2de16ced41e4a4
- id: agent-runtime
  title: Model role execution and repair tools
  url: https://github.com/extremeblank/hw-loop/blob/3b0daacb40d87742b30a9f9af79bea26c7fa343f/hwloop/agent_runtime.py
- id: orchestrator
  title: Design iteration orchestration
  url: https://github.com/extremeblank/hw-loop/blob/3b0daacb40d87742b30a9f9af79bea26c7fa343f/hwloop/orchestrator.py
- id: gates
  title: Fixed synthesis and acceptance gates
  url: https://github.com/extremeblank/hw-loop/blob/3b0daacb40d87742b30a9f9af79bea26c7fa343f/hwloop/gates.py
- id: verification-roles
  title: Simulation debugger and verifier role definitions
  url: https://github.com/extremeblank/hw-loop/blob/3b0daacb40d87742b30a9f9af79bea26c7fa343f/hwloop/roster.py
- id: simulator
  title: Conventional simulation execution
  url: https://github.com/extremeblank/hw-loop/blob/3b0daacb40d87742b30a9f9af79bea26c7fa343f/hwloop/simulator.py
---

### Scope and limits

The current gates hardcode the DDR4 controller target and example-specific acceptance requirements. Retargeting requires adaptation, and finite simulation passes do not prove arbitrary RTL correct. The framework can operate on a target repository, including reset, commit and push actions; no such workflow was executed for this catalog review. [Acceptance gates](#source-gates) · [Orchestration](#source-orchestrator).

### Implementation

Model roles edit SystemVerilog and revise it from findings, establishing AI Design. Debugger and verifier roles interpret simulation failures, establishing AI Verification, while Verilator and the golden testbench remain conventional. The synthesis gate executes a fixed Yosys script, establishing conventional Synthesis without model-selected synthesis strategies. [Agent runtime](#source-agent-runtime) · [Verification roles](#source-verification-roles) · [Simulator](#source-simulator) · [Gates](#source-gates).

### Maintenance evidence

Following a usable December 7, 2026 implementation, December 16, 2026 UTC work added context-capacity-based compaction and an editor-style interface. On December 19, 2026 UTC, the architect path began receiving cached scout maps and bounded retries to ensure it writes its plan. No published GitHub release was recorded at review. [Earlier maintenance](#source-earlier-maintenance) · [Plan-output repair](#source-activity).

### Selection boundary

The executable runtime and concrete DDR4 example provide an inspectable RTL repair workflow beyond a prompt collection. Its short maintenance history demonstrates follow-up repairs, while its target-specific gates limit generalization. Runtime code generation does not itself establish AI authorship of the framework. [Runtime](#source-agent-runtime) · [Gates](#source-gates).
