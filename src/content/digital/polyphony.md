---
name: "Polyphony"
aliases: []
description: "Python high-level synthesis compiler that generates synthesizable Verilog from a supported language subset, with scheduling and simulation/testbench support. It provides a conventional path from behavioral Python to hardware; general Python compatibility and a complete physical implementation flow are outside that contract."
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
access: "MIT Python source requiring a compatible Python environment and adherence to the supported language subset. Generated Verilog simulation requires a compatible HDL simulator; downstream FPGA or ASIC implementation needs separate synthesis/physical tools and target device or technology data."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: "code"
    title: "Canonical Polyphony repository"
    url: "https://github.com/polyphony-dev/polyphony"
    purpose: code
  - id: "official"
    title: "Polyphony programming model and design-flow documentation"
    url: "https://polyphony-lang.org/docs/"
    purpose: official
  - id: "activity"
    title: "Integrate callable compiler API, type handling and simulator improvements"
    url: "https://github.com/polyphony-dev/polyphony/commit/65c28a5e14ae2f66a8e01b0f1c951248601ea77b"
  - id: "maintenance-earlier"
    title: "Earlier compiler and Verilog-generation integration"
    url: "https://github.com/polyphony-dev/polyphony/commit/f5dc8b97e436805a852edf26765ba5a6a3b3e385"
---

### Scope and limits

Design covers the supported Python hardware representation, Synthesis covers behavioral compilation and scheduling into Verilog, and Verification covers simulation and generated testbench support. The language subset limits accepted programs. Downstream use of the Verilog in an FPGA or ASIC flow does not establish a Polyphony Layout stage. [Documented design flow](#source-official) · [Compiler implementation](#source-code).

### Implementation

The compiler lowers supported behavioral Python into synthesizable Verilog, with scheduling, parameter/type handling and callable compiler interfaces. Test code and simulation support provide a way to exercise generated designs. These compiler and verification operations are conventional; the reviewed sources did not establish material runtime model-driven decisions. [Compiler integration](#source-activity) · [Programming model](#source-official).

### Maintenance evidence

The March 13, 2026 integration contains substantive compiler and Verilog-generation work. The March 29, 2026 default-branch integration follows with callable compiler APIs, parameter/type handling and simulator/compiler improvements. The later work establishes follow-through across separate integrations. Dates follow the reviewed first-parent UTC committer history. [Earlier integration](#source-maintenance-earlier) · [API and simulator work](#source-activity).

### Development provenance

The reviewed sources do not establish a credited AI code contribution whose canonical integration and current retention are verified. No development badge is assigned; this does not assert exclusively human authorship. License attribution alone does not supply qualifying AI-development evidence. [Project source](#source-code) · [Reviewed implementation changes](#source-activity).

### Selection boundary

Polyphony provides behavioral Python HLS with generated Verilog and a verification workflow. That compilation model offers a distinct choice alongside RTL-construction frameworks such as Amaranth. Source review supports its supported workflow; generated-hardware correctness, implementation quality and performance were not independently reproduced. [Implementation](#source-code) · [Design-flow documentation](#source-official).
