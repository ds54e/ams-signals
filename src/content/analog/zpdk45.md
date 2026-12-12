---
name: "ZPDK45"
aliases: ["zpdk45"]
description: "Predictive 45 nm CMOS kit with transistor-level SRAM generation, device models, Xschem/ngspice simulation and KLayout layout, DRC/LVS and bounded parasitic extraction. It also supports a LibreLane RTL-to-GDS flow. There is no foundry or silicon correlation; v4.0 model fits miss targets, all 54 routed timing cases fail full acceptance, and v4.5 SAR/SRAM benches remain pre-layout simulations."
scope:
  design: { ai: false }
  simulation: { ai: false }
  layout: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "The project maintainer (ds54e) discloses AI-assisted development of ZPDK45's implementation, alongside the README's explicit disclosure that AI agents authored and fitted the shipped BSIM4 compact models. Public commit history does not break out per-commit AI attribution."
  sources: ["code"]
  reviewedAt: '2026-12-12'
access: "Apache-2.0 project source with external EDA tools and their own terms. Predictive research kit only: no manufacturing process, shuttle or signoff qualification."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical ZPDK45 implementation and README model disclosure"
    url: "https://github.com/ds54e/zpdk45"
    purpose: code
  - id: limits
    title: "Pinned model, extraction, timing and circuit-bench limitations"
    url: "https://github.com/ds54e/zpdk45/blob/ac198af933b40ffb2328a09fcc7ca1faf7028efd/docs/limits.md"
  - id: sram-compiler
    title: "Transistor-level tiled SRAM netlist and layout generator"
    url: "https://github.com/ds54e/zpdk45/blob/ac198af933b40ffb2328a09fcc7ca1faf7028efd/tools/sram_tiled_compiler.py"
  - id: sram-guide
    title: "Supported SRAM views and qualification boundaries"
    url: "https://github.com/ds54e/zpdk45/blob/ac198af933b40ffb2328a09fcc7ca1faf7028efd/generators/sram/README.md"
  - id: librelane-guide
    title: "Supported user-design LibreLane workflow"
    url: "https://github.com/ds54e/zpdk45/blob/ac198af933b40ffb2328a09fcc7ca1faf7028efd/docs/guide/librelane.md"
  - id: librelane-flow
    title: "Executable LibreLane digital implementation flow"
    url: "https://github.com/ds54e/zpdk45/blob/ac198af933b40ffb2328a09fcc7ca1faf7028efd/generators/digital/librelane/flow.py"
  - id: activity
    title: "December 9 v4.5 bench, installation and test implementation"
    url: "https://github.com/ds54e/zpdk45/commit/ac198af933b40ffb2328a09fcc7ca1faf7028efd"
  - id: maintenance-earlier
    title: "December 1 wire-RC corners, routed LVS and extraction changes"
    url: "https://github.com/ds54e/zpdk45/commit/230f450a55a250c2f22d890f2adb04679c7e4cd7"
relations: []
---

### Scope and limits

Design covers executable transistor-level SRAM generation for supported shapes; Simulation covers device models and supported electrical benches; Layout covers PCells, physical views, DRC/LVS and parasitic extraction. The entire process is predictive only, with no foundry, silicon correlation, shuttle or manufacturing signoff. The newer v4.0 transistor fits pass only 27/36 and 28/36 core nMOS/pMOS checks, 25/29 and 21/29 HVT checks, and 158/491 and 104/491 thick-oxide checks. All 54 reported v4.0 routed timing cases fail the complete acceptance gate: zero router violations and positive setup slack do not overcome extraction acceptance and other failures. [Generator](#source-sram-compiler) · [Reported limits](#source-limits).

### Implementation

Six core, HVT and thick-oxide nMOS/pMOS model families, corners, mismatch support and passive models connect to Xschem/ngspice workflows. KLayout PCells, technology generation, analog and routed digital LVS, and mixed-top assembly provide executable physical support. Metal/via resistance and capacitance extraction has qualified geometry coverage, fallback behavior and numerical limits; it is not unrestricted signoff PEX. Small generated SRAM circuit and physical views exist, but release timing remains unqualified. The v4.5 SAR converter, larger SRAM and substrate-isolation additions are pre-layout benches with idealized parts, not complete characterized memory macros or extracted physical isolation. [Canonical implementation](#source-code) · [SRAM scope](#source-sram-guide) · [Extraction and bench limits](#source-limits).

The supported LibreLane flow accepts user RTL and orchestrates synthesis, placement, routing, timing, stream-out, DRC and LVS. It is a substantial digital implementation workflow in the same repository; its existence does not establish timing closure or extend the predictive process to manufacturing. [User workflow](#source-librelane-guide) · [Flow implementation](#source-librelane-flow).

### Maintenance evidence

The reviewed main first-parent checkpoint on December 1, 2026 at 05:31:48 UTC adds wire-RC corners, routed thick-oxide LVS, layout extraction and comparative circuit checks. The December 9 checkpoint at 23:14:04 UTC contains actual v4.5 bench, installation and test changes. These are substantive follow-up changes after the November 22 initial public implementation, not merely release labels. Commit dates here are UTC committer dates and do not establish publication times. [Earlier maintenance](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The project maintainer (`ds54e`) discloses AI-assisted development of ZPDK45's implementation, and the public README explicitly states that AI agents authored the compact models and fitted them to 45 nm-generation targets starting from BSIM4 defaults. Public commit history does not break out per-commit AI attribution or predecessor revision identifiers, so this label rests on direct maintainer disclosure paired with the public README and repository. The simulation, optimization, extraction and checking workflows do not establish runtime model-driven AI, so all three functional flags remain false. [README disclosure and public implementation](#source-code).

### Selection boundary

The distinct contribution is a self-contained predictive process with executable SRAM generation and integrated simulation and physical workflows alongside foundry PDKs, generic layout frameworks and memory compilers. It is useful for research and tool integration within its declared limits; it cannot be treated as a manufacturable substitute. Source and reported-result review supports this entry, while circuit accuracy, PEX coverage and timing acceptance were not independently reproduced. [Implementation](#source-code) · [Compiler](#source-sram-compiler) · [Qualification boundary](#source-limits).
