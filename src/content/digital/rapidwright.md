---
name: "RapidWright"
aliases: []
description: "Java and Python framework for reading, editing and writing Vivado Design Checkpoints (DCP), enabling programmatic netlist manipulation, module relocation, replication and partial routing via RWRoute on AMD/Xilinx FPGAs. Full device flows depend on AMD FPGA device models and compatible Vivado installations."
scope:
  design:
    ai: false
  layout:
    ai: false
access: "Open-source Java/Python framework; device checkpoints and downstream bitstream flows require compatible AMD/Xilinx Vivado tools."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
relations:
  - company: amd
    kind: organization-named-in-source
    source: code
sources:
  - id: code
    title: "Canonical RapidWright repository"
    url: "https://github.com/Xilinx/RapidWright"
    purpose: code
  - id: website
    title: "Official RapidWright documentation"
    url: "https://www.rapidwright.io/docs/Introduction.html"
    purpose: official
  - id: activity
    title: "Make FileTools.isDataBinary() thread-safe (#1551)"
    url: "https://github.com/Xilinx/RapidWright/commit/a3650688f691ec0ae1a418b6b2d0f8eedac59d54"
  - id: release
    title: "RapidWright v2026.1.2-beta release"
    url: "https://github.com/Xilinx/RapidWright/releases/tag/v2026.1.2-beta"
  - id: earlier
    title: "RapidWright v2026.1.0-beta release"
    url: "https://github.com/Xilinx/RapidWright/releases/tag/v2026.1.0-beta"
---

### Scope and limits

RapidWright covers conventional Design (programmatic EDIF/logical netlist editing and module assembly) and Layout (site placement, clock/partial routing through RWRoute and DCP physical implementation). Flows target AMD/Xilinx FPGA architectures and Vivado checkpoints rather than generic open FPGA fabrics. [Documentation](#source-website).

### Maintenance evidence

June 30, 2026 shipped v2026.1.0-beta with Vivado compatibility and clock-routing fixes, November 11, 2026 shipped v2026.1.2-beta improving RWRoute congestion/timing handling and multi-DCP merging, and November 23, 2026 landed thread-safety and netlist-parallelism updates on `master`. [v2026.1.0-beta](#source-earlier) · [v2026.1.2-beta](#source-release) · [Thread-safety fix](#source-activity).

### Selection boundary

The [repository README](#source-code) identifies RapidWright as a project from AMD Research and Advanced Development, formerly Xilinx Research Labs.

Alongside open FPGA place-and-route tools such as nextpnr, RapidWright provides programmatic access to pre-implemented Vivado DCP blocks and partial routing on commercial AMD devices. Source inspection only; no Vivado checkpoint or RWRoute run was independently executed, and development provenance was not assigned without credited retained-code evidence.
