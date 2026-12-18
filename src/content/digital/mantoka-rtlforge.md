---
name: "MANTOKA RTLForge"
aliases: []
description: "Model-driven RTL generation, repair and testbench workflow with deterministic verification and fixed Vivado synthesis scripts. Separately configured planner, generator, testbench and debugger models support a research preview that stops at synthesis."
scope:
  design:
    ai: true
  synthesis:
    ai: false
  verification:
    ai: true
access: "MIT; configured model access and an installed, licensed Vivado environment with the real MCP server are required for synthesis."
addedAt: "2026-12-18"
reviewedAt: "2026-12-18"
relations: []
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/MANTOKA/RTLForge"
    purpose: code
  - id: "activity"
    title: "November 26 debugger, generation and evaluation checkpoint"
    url: "https://github.com/MANTOKA/RTLForge/commit/1bea19e42d0fb6c17f70002ca1a7d0e7ba1777d3"
  - id: "earlier-maintenance"
    title: "October 29 environment-first and per-agent model configuration"
    url: "https://github.com/MANTOKA/RTLForge/commit/01f5638ed36b9166d97aa7acfb0f95ab5ac120e4"
  - id: "license"
    title: "MIT license"
    url: "https://github.com/MANTOKA/RTLForge/blob/1bea19e42d0fb6c17f70002ca1a7d0e7ba1777d3/LICENSE"
  - id: "rtl-generator"
    title: "Model-driven RTL generation"
    url: "https://github.com/MANTOKA/RTLForge/blob/1bea19e42d0fb6c17f70002ca1a7d0e7ba1777d3/rtlforge/agents/generator.py"
  - id: "rtl-debugger"
    title: "Feedback-driven RTL investigation and repair"
    url: "https://github.com/MANTOKA/RTLForge/blob/1bea19e42d0fb6c17f70002ca1a7d0e7ba1777d3/rtlforge/agents/debugger.py"
  - id: "testbench-generator"
    title: "Model-generated testbenches"
    url: "https://github.com/MANTOKA/RTLForge/blob/1bea19e42d0fb6c17f70002ca1a7d0e7ba1777d3/rtlforge/agents/testbench.py"
  - id: "verification-service"
    title: "Deterministic verification and independent tests"
    url: "https://github.com/MANTOKA/RTLForge/blob/1bea19e42d0fb6c17f70002ca1a7d0e7ba1777d3/rtlforge/services/verification.py"
  - id: "vivado-adapter"
    title: "Vivado MCP synthesis integration"
    url: "https://github.com/MANTOKA/RTLForge/blob/1bea19e42d0fb6c17f70002ca1a7d0e7ba1777d3/rtlforge/services/vivado_mcp.py"
  - id: "synthesis-script"
    title: "Fixed Vivado synthesis script generation"
    url: "https://github.com/MANTOKA/RTLForge/blob/1bea19e42d0fb6c17f70002ca1a7d0e7ba1777d3/rtlforge/synthesize.py"
---

### Scope and limits

MANTOKA RTLForge is a research preview whose reviewed implementation extends beyond the October 2026 v0.3.0 release. Real synthesis requires an installed, licensed Vivado environment and the actual MCP server; mock or offline responses do not demonstrate synthesis. The workflow stops at synthesis and implements no Layout stage. The public code is MIT-licensed. [Vivado integration](#source-vivado-adapter) · [License](#source-license).

### Implementation

Separately configured planner, generator, testbench and debugger models support RTL generation, repair and verification. The generator produces RTL, while the debugger investigates feedback and repairs candidates. Model-generated testbenches and failure investigation support AI Verification; execution remains deterministic, and independent tests can be hidden from generation and repair. [RTL generator](#source-rtl-generator) · [Debugger](#source-rtl-debugger) · [Testbench generation](#source-testbench-generator) · [Verification service](#source-verification-service).

Synthesis uses fixed `read_verilog`, `read_xdc`, `synth_design` and reporting commands. Repairing RTL from synthesis feedback does not make these scripts model-driven. [Synthesis scripts](#source-synthesis-script) · [Vivado adapter](#source-vivado-adapter).

### Maintenance evidence

The November 26, 2026 first-parent checkpoint changes debugger action validation, simulation-progress handling, generation, batch evaluation and static quality logic despite its snapshot title. Earlier work on October 29, 2026 added environment-first configuration and independent model settings for each agent role. [November implementation](#source-activity) · [October configuration](#source-earlier-maintenance).

### Development provenance

The reviewed credits and disclosures did not establish a credited, retained executable AI contribution. Runtime model use does not itself establish AI-assisted development. [Canonical implementation](#source-code).

### Selection boundary

The Python/Docker workflow and optional real Vivado synthesis distinguish MANTOKA RTLForge from the separate RTLForge project already in the catalog. Implementation and subsequent maintenance support selection; no upstream EDA, model or end-to-end experiment was reproduced. No source-grounded relation to an existing Golden Company was established. [Canonical project](#source-code).
