---
name: "Cadnip.jl"
aliases: ["Cadnip"]
description: "Julia analog circuit simulator supporting SPICE and Spectre netlists, Verilog-A devices, and DC, transient, AC and noise analyses. Its modified nodal analysis backend compiles circuits into Julia functions and supports parameter sweeps and differentiation through ForwardDiff, with compatibility bounded by implemented language and device coverage."
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude-coauthored fix implements hierarchical subcircuit multiplicity, propagates it to device stamps and restores executable regressions. PR 282 merged the change into main, where the implementation and tests remain."
  sources: ["claude-implementation", "multiplicity-pr", "codegen"]
  reviewedAt: "2026-12-05"
access: "MIT-licensed Julia source; requires Julia 1.11+ and its package dependencies. Device models and PDK packages have separate access and licensing requirements."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: "code"
    title: "Canonical Cadnip.jl repository"
    url: "https://github.com/NyanCAD/Cadnip.jl"
    purpose: "code"
  - id: "overview"
    title: "Cadnip analyses, model loading, Julia requirements and CedarSim lineage"
    url: "https://github.com/NyanCAD/Cadnip.jl/blob/6748edaec3696b9c6d7fd45e19d7da54aad3f378/README.md"
  - id: "activity"
    title: "August 22 first-parent integration of subcircuit multiplicity repair"
    url: "https://github.com/NyanCAD/Cadnip.jl/commit/6748edaec3696b9c6d7fd45e19d7da54aad3f378"
  - id: "claude-implementation"
    title: "Claude-coauthored multiplicity implementation and regression changes"
    url: "https://github.com/NyanCAD/Cadnip.jl/commit/11ff5f39570ea0938b7bcc77e9f8c6d2c747eefc"
  - id: "multiplicity-pr"
    title: "Merged PR 282 with explicit Claude Code attribution and measured limitations"
    url: "https://github.com/NyanCAD/Cadnip.jl/pull/282"
  - id: "codegen"
    title: "Retained netlist code generation and hierarchical multiplicity propagation"
    url: "https://github.com/NyanCAD/Cadnip.jl/blob/6748edaec3696b9c6d7fd45e19d7da54aad3f378/src/spc/codegen.jl"
  - id: "regressions"
    title: "Retained subcircuit, nested and reactive-device multiplicity tests"
    url: "https://github.com/NyanCAD/Cadnip.jl/blob/6748edaec3696b9c6d7fd45e19d7da54aad3f378/test/basic.jl"
  - id: "hdl-loading"
    title: "April 24 executable SPICE and Spectre Verilog-A include loading"
    url: "https://github.com/NyanCAD/Cadnip.jl/commit/064c69c998877a3bf9323a855619085fe27b1c59"
---

### Scope and limits

Netlist compilation, device evaluation and DC/transient/AC/noise execution support Simulation. Parameter differentiation and sweeps serve numerical electrical evaluation; they do not by themselves establish runtime AI or a separate implemented optimization workflow. The sources do not establish unrestricted SPICE or Spectre compatibility: PR 282 records remaining failures involving Spectre PWL arrays, alternate controlled-source forms and some parameter references. [Supported workflow](#source-overview) · [Measured limits](#source-multiplicity-pr).

### Implementation

Cadnip continues CedarSim with an MNA backend that compiles circuits into Julia stamping functions. Its netlist code generator propagates enclosing subcircuit multiplicity to device contributions, including Verilog-A multiplicity, and its regression suite checks nested and reactive-device cases. [Lineage and API](#source-overview) · [Code generator](#source-codegen) · [Regressions](#source-regressions).

### Maintenance evidence

April 24, 2026 implements on-demand Verilog-A loading from SPICE .hdl and Spectre ahdl_include directives, with executable coverage for file and inline inputs. August 22 integrates the later hierarchical multiplicity correction and re-enables previously disabled tests. These separate integrations demonstrate follow-through beyond the original simulator implementation. [Include loading](#source-hdl-loading) · [Multiplicity integration](#source-activity).

The actual default branch is main. Its reviewed head and first-parent activity checkpoint are 6748edaec3696b9c6d7fd45e19d7da54aad3f378, committed August 22, 2026 at 05:09:32 UTC. This merge integrates executable code from PR 282; the August 21 side-branch commit 11ff5f3 supplies attribution evidence and is not used as the activity checkpoint. [First-parent integration](#source-activity) · [Merged PR](#source-multiplicity-pr) · [Attributed commit](#source-claude-implementation).

### Development provenance

Commit 11ff5f39570ea0938b7bcc77e9f8c6d2c747eefc credits Claude Opus 5 with an Anthropic coauthor address, and PR 282 explicitly identifies Claude Code. The executable diff adds inherited multiplicity, corrects inductor scaling and passes multiplicity into Verilog-A stamps. The corresponding code and nested/reactive-device tests remain at the merged main head, supporting AI-assisted development for that contribution. [Credit and diff](#source-claude-implementation) · [Canonical integration](#source-multiplicity-pr) · [Retained implementation](#source-codegen) · [Retained tests](#source-regressions).

### Selection boundary

Cadnip adds a Julia MNA and differentiable model-execution workflow alongside the catalog's other simulator implementations. Its CedarSim lineage does not transfer claims about the predecessor's backend, and source inspection here did not rerun the numerical regression suite or qualify external PDK models. [Architecture and setup](#source-overview).
