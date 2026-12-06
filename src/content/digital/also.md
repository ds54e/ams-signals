---
name: "ALSO"
aliases: ["Advanced Logic Synthesis and Optimization"]
description: "Logic-synthesis research CLI for majority, XOR and implication networks, including exact synthesis, technology mapping and truth-table simulation. It reads structural or cell-mapped Verilog for specialist network experiments and requires suitable libraries for mapping, rather than providing a complete behavioral SystemVerilog frontend."
scope:
  synthesis:
    ai: false
  verification:
    ai: false
access: "MIT C++ source; requires a compatible compiler, CMake and recursive dependencies/submodules. Technology mapping and cell-aware Verilog ingestion require a suitable cell library."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: "code"
    title: "Canonical ALSO repository"
    url: "https://github.com/nbulsi/also"
    purpose: code
  - id: "overview"
    title: "Build requirements and logic-synthesis project overview"
    url: "https://github.com/nbulsi/also/blob/9fa4feb90ed48b4e9c13dc89bf5fc7bafac2b774/README.md"
  - id: "mapping"
    title: "Technology mapping of logic networks with Genlib cells"
    url: "https://github.com/nbulsi/also/blob/9fa4feb90ed48b4e9c13dc89bf5fc7bafac2b774/src/commands/techmap.hpp"
  - id: "simulation"
    title: "Executable truth-table simulation command"
    url: "https://github.com/nbulsi/also/blob/9fa4feb90ed48b4e9c13dc89bf5fc7bafac2b774/src/commands/sim.hpp"
  - id: "verilog-pr"
    title: "Merged cell-aware Verilog ingestion PR and Copilot review"
    url: "https://github.com/nbulsi/also/pull/69"
  - id: "history"
    title: "Reviewed default-branch history"
    url: "https://github.com/nbulsi/also/commits/9fa4feb90ed48b4e9c13dc89bf5fc7bafac2b774"
  - id: "activity"
    title: "First-parent merge enabling incremental parallel compilation"
    url: "https://github.com/nbulsi/also/commit/9fa4feb90ed48b4e9c13dc89bf5fc7bafac2b774"
  - id: "maintenance-earlier"
    title: "First-parent merge of cell-aware Verilog ingestion"
    url: "https://github.com/nbulsi/also/commit/88d5df40a9b1572f6649743e1fe6482119d870be"
---

### Scope and limits

Synthesis covers network optimization, exact synthesis and technology mapping. Verification covers executable logic-network truth-table simulation, not a general event-driven SystemVerilog testbench environment. Cell-aware ingestion requires a loaded Genlib library and is intended for mapped Verilog. [Mapping command](#source-mapping) · [Simulation command](#source-simulation) · [Verilog ingestion](#source-verilog-pr).

### Implementation

The C++ command environment builds on EPFL logic-synthesis libraries and exposes reusable synthesis operations. Mapping constructs a technology library and maps AIG, MIG or XMG networks; simulation evaluates network truth tables through explicit CLI commands. These are conventional synthesis and verification algorithms. [Build and dependencies](#source-overview) · [Mapping](#source-mapping) · [Simulation](#source-simulation).

### Maintenance evidence

April 7, 2026 integration adds cell-aware Verilog ingestion. The August 8, 2026 first-parent main merge reorganizes command implementations into separate translation units to support incremental and parallel compilation. This is later build-engineering work following a functional addition; August is the latest reviewed head, not evidence of subsequent changes. [Verilog integration](#source-maintenance-earlier) · [Build integration](#source-activity).

### Development provenance

The reviewed commits and attribution searches did not establish credited retained AI implementation. PR #69 includes Copilot review comments, but review feedback alone does not attribute the implemented command to AI. No development label is assigned, without asserting exclusively human authorship. [PR and review discussion](#source-verilog-pr) · [Reviewed history](#source-history).

### Selection boundary

The distinct operation is a specialist synthesis CLI with network-oriented commands and mapped-Verilog ingestion, beyond the separately cataloged ABC and mockturtle foundations. Source inspection establishes the available operations; synthesis quality and truth-table results were not independently reproduced. [Mapping implementation](#source-mapping) · [Ingestion implementation](#source-verilog-pr).
