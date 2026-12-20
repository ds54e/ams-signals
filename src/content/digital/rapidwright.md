---
name: RapidWright
aliases: []
description: Java and Python framework for reading, editing and writing Vivado Design Checkpoints (DCP), enabling programmatic netlist manipulation, module relocation, replication and partial routing via RWRoute on AMD/Xilinx FPGAs. Full device flows depend on AMD FPGA device models and compatible Vivado installations.
scope:
  design:
    ai: false
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude is credited for correcting module placement rejection and cleanup for depopulated SLL/UBUMP sites. The integrated ModuleInst implementation retains the correction.
  sources:
  - development-credit
  - development-retained
  reviewedAt: '2026-12-20'
access: Open-source Java/Python framework; device checkpoints and downstream bitstream flows require compatible AMD/Xilinx Vivado tools.
addedAt: '2026-11-29'
reviewedAt: '2026-12-20'
relations:
- company: amd
  kind: developed-by
  source: amd-development
sources:
- id: code
  title: Canonical RapidWright repository
  url: https://github.com/Xilinx/RapidWright
  purpose: code
- id: website
  title: Official RapidWright documentation
  url: https://www.rapidwright.io/docs/Introduction.html
  purpose: official
- id: activity
  title: Make FileTools.isDataBinary() thread-safe (#1551)
  url: https://github.com/Xilinx/RapidWright/commit/a3650688f691ec0ae1a418b6b2d0f8eedac59d54
- id: release
  title: RapidWright v2026.1.2-beta release
  url: https://github.com/Xilinx/RapidWright/releases/tag/v2026.1.2-beta
- id: earlier
  title: RapidWright v2026.1.0-beta release
  url: https://github.com/Xilinx/RapidWright/releases/tag/v2026.1.0-beta
- id: equivalence-engine
  title: Cut-point abstraction and equivalence refinement integration
  url: https://github.com/Xilinx/RapidWright/commit/71d7eb00adb232d57e91702d658614564615bca3
- id: amd-development
  title: AMD Research and Advanced Development project attribution
  url: https://github.com/Xilinx/RapidWright/blob/71d7eb00adb232d57e91702d658614564615bca3/README.md
- id: development-credit
  title: Claude-credited module placement correction
  url: https://github.com/Xilinx/RapidWright/commit/3edb54ca18c3cfeda025da3040f5affc6b870e77
- id: development-retained
  title: Retained module placement rejection and cleanup
  url: https://github.com/Xilinx/RapidWright/blob/71d7eb00adb232d57e91702d658614564615bca3/src/com/xilinx/rapidwright/design/ModuleInst.java
---

### Scope and limits

RapidWright covers conventional Design (programmatic EDIF/logical netlist editing and module assembly) and Layout (site placement, clock/partial routing through RWRoute and DCP physical implementation). Flows target AMD/Xilinx FPGA architectures and Vivado checkpoints rather than generic open FPGA fabrics. [Documentation](#source-website).

### Implementation

The December equivalence-engine implementation adds cut-point abstraction, functional-equivalence sweeping and refinement. This records implemented engine work; the current scope remains based on the established netlist-editing and physical-implementation workflows until a supported project-facing equivalence invocation is confirmed. [Engine integration](#source-equivalence-engine).

### Maintenance evidence

June 30, 2026 shipped v2026.1.0-beta with Vivado compatibility and clock-routing fixes, November 11, 2026 shipped v2026.1.2-beta improving RWRoute congestion/timing handling and multi-DCP merging, and November 23, 2026 landed thread-safety and netlist-parallelism updates on `master`. [v2026.1.0-beta](#source-earlier) · [v2026.1.2-beta](#source-release) · [Thread-safety fix](#source-activity).

On December 2, 2026 UTC, PR #1401 corrected rejection and cleanup when module placement encounters depopulated SLL/UBUMP resources. On December 9, 2026 UTC, PR #1570 integrated the equivalence engine and its regression coverage, providing the latest meaningful first-parent checkpoint. [Placement repair](#source-development-credit) · [Equivalence integration](#source-equivalence-engine).

### Development provenance

Claude is explicitly credited on the executable module-placement repair. The canonical ModuleInst implementation retains the checks and cleanup, supporting AI-assisted development independently of the conventional runtime stages. [Credited repair](#source-development-credit) · [Retained implementation](#source-development-retained).

### Selection boundary

The [repository README](#source-code) identifies RapidWright as a project from AMD Research and Advanced Development, formerly Xilinx Research Labs.

Alongside open FPGA place-and-route tools such as nextpnr, RapidWright provides programmatic access to pre-implemented Vivado DCP blocks and partial routing on commercial AMD devices. Source inspection only; no Vivado checkpoint or RWRoute run was independently executed, and no upstream execution results were independently reproduced.

The pinned README attributes the project to AMD Research and Advanced Development, supporting the developed-by relation; retained executable source also identifies AMD authorship. [Pinned attribution](#source-amd-development) · [Module implementation](#source-development-retained).
