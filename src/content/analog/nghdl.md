---
name: "NGHDL"
aliases: []
description: "Mixed-signal bridge that generates ngspice code models and GHDL testbenches so VHDL blocks can participate in electrical circuit simulation. Its eSim workflow prepares model interfaces and launch scripts, with separate ngspice and HDL toolchain dependencies."
scope:
  simulation:
    ai: false
access: "Public Python and HDL integration source distributed with eSim; requires ngspice and GHDL, with Verilator listed for Verilog support. The repository's BSD notice covers named GHDL server files; bundled tools retain their own terms."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: "code"
    title: "Canonical NGHDL repository"
    url: "https://github.com/FOSSEE/nghdl"
    purpose: "code"
  - id: "overview"
    title: "NGHDL architecture, eSim workflow and external tool requirements"
    url: "https://github.com/FOSSEE/nghdl/blob/8098db36505bfb94cd4e62d3673b05a2d2a7898c/README.md"
  - id: "activity"
    title: "June 3 first-parent integration of ngspice 45.2 refresh and script-generation repair"
    url: "https://github.com/FOSSEE/nghdl/commit/8098db36505bfb94cd4e62d3673b05a2d2a7898c"
  - id: "model-generation"
    title: "Retained code-model, testbench and GHDL launch-script generation"
    url: "https://github.com/FOSSEE/nghdl/blob/8098db36505bfb94cd4e62d3673b05a2d2a7898c/src/model_generation.py"
  - id: "compile-order"
    title: "February 25 correction of generated GHDL dependency compilation order"
    url: "https://github.com/FOSSEE/nghdl/commit/0340a5d4a1bf0a43d1b99d27ec068a30ce91bbda"
  - id: "compatibility-pr"
    title: "Merged PR 96 describing ngspice compatibility and generated-script fixes"
    url: "https://github.com/FOSSEE/nghdl/pull/96"
  - id: "license"
    title: "File-specific BSD notice for GHDL server components"
    url: "https://github.com/FOSSEE/nghdl/blob/8098db36505bfb94cd4e62d3673b05a2d2a7898c/LICENSE"
  - id: "history"
    title: "Repository history at the reviewed master head"
    url: "https://github.com/FOSSEE/nghdl/commits/8098db36505bfb94cd4e62d3673b05a2d2a7898c"
---

### Scope and limits

The primary outcome is electrical mixed-signal simulation: ngspice code models exchange digital behavior with GHDL through its foreign-language interface. This supports conventional Simulation and does not establish a complete VHDL-AMS language implementation. The README's installation requirements still name older GHDL and Verilator versions, so current tool compatibility must be assessed for the chosen setup. [Architecture and requirements](#source-overview).

### Implementation

The Python generator prepares model interfaces, VHDL testbenches, server launch scripts and socket-package scripts for the eSim/ngspice workflow. Generated GHDL commands analyze utility, VHPI and socket packages before the user model and testbench. The reviewed implementation evidence centers on this VHDL integration; the README separately lists Verilog support through its Verilator dependency. [Generator](#source-model-generation) · [Supported workflow](#source-overview).

### Maintenance evidence

February 25, 2026 repairs dependency compilation order in generated GHDL scripts. June 3 integrates a subsequent ngspice 45.2 source-archive refresh and executable Python changes forcing Unix line endings in generated shell scripts, avoiding Linux/WSL launch failures. This is low-cadence compatibility maintenance across separate periods. The replacement simulator archive's internals were not audited. [Compilation repair](#source-compile-order) · [Later integration](#source-activity) · [PR explanation](#source-compatibility-pr).

The actual default branch is master. Its reviewed head and first-parent checkpoint are 8098db36505bfb94cd4e62d3673b05a2d2a7898c, committed June 3, 2026 at 15:11:15 UTC. The checkpoint is the canonical merge integration of PR 96, not a side-branch commit; the retained generator contains both the compilation-order and newline fixes. [Checkpoint](#source-activity) · [Retained generator](#source-model-generation).

### Development provenance

The inspected recent history, commit messages and PR 96 provide no verified credit for AI implementation of retained executable code. No AI-assisted label is assigned; this finding does not assert exclusively human development. [Reviewed history](#source-history) · [Compatibility PR](#source-compatibility-pr) · [Compilation commit](#source-compile-order).

### Selection boundary

NGHDL provides reusable HDL-to-ngspice model integration rather than a standalone electrical solver. Its generated VHDL interfaces and demonstrated compatibility repairs justify a separate entry for this circuit-netlist workflow. The external simulator/HDL toolchain was not built or executed during this review. [Workflow](#source-overview) · [Implementation](#source-model-generation).
