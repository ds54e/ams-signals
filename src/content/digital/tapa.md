---
name: "TAPA"
aliases: []
description: "Task-parallel C++ framework that compiles dataflow designs to Verilog and provides software/RTL simulation, multi-SLR floorplanning and pipelining for large FPGAs. Compiler and placement decisions are conventional; hardware synthesis and implementation require compatible Vitis tools, while software simulation can run without FPGA hardware."
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
access: "MIT source requiring Linux and a compatible C++ environment; software simulation does not require FPGA hardware or Xilinx tools. Floorplanning requires the CBC ILP solver, synthesis and bitstream generation require Vitis 2022.2 or newer, and hardware emulation/on-board execution require XRT and the corresponding platform support."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: "code"
    title: "Canonical maintained TAPA repository"
    url: "https://github.com/tuna/tapa"
    purpose: code
  - id: "official"
    title: "TAPA floorplanning and timing-closure guide"
    url: "https://tapa.readthedocs.io/en/latest/howto/floorplan.html"
    purpose: official
  - id: "activity"
    title: "Deduplicate reset nets and cross-SLR parent paths in floorplan constraints"
    url: "https://github.com/tuna/tapa/commit/699f4216485669cc2fdf9b3b1e2ddc52b11f2a4e"
  - id: "maintenance-earlier"
    title: "Repair the C++ task runtime"
    url: "https://github.com/tuna/tapa/commit/10162778f07fbf4b13a108e443305a9235dca4f1"
---

### Scope and limits

Design covers task-parallel C++ dataflow representation; Synthesis covers hardware compilation, and Verification covers software and RTL simulation. Layout covers implemented multi-SLR floorplanning and pipelining workflows. Supported FPGA targets, tool versions and platform setup constrain hardware execution; software simulation is independently usable. [Programming and execution model](#source-code) · [Physical workflow](#source-official).

### Implementation

Concurrent tasks communicate through typed streams and compile into Verilog-based accelerators. The physical workflow combines floorplanning constraints with pipelining to address multi-die timing problems. Compiler transformations, ILP-based decisions and fixed simulation/implementation operations are conventional, so all four stage AI flags remain false. [Compiler and runtime](#source-code) · [Floorplanning](#source-official).

### Maintenance evidence

November 2026 C++ runtime fixes precede the December 8, 2026 default-branch change deduplicating reset nets and cross-SLR parent paths in generated floorplanning constraints. These separate runtime and physical-constraint repairs demonstrate continued technical maintenance. Dates follow the reviewed first-parent UTC committer history. [Runtime repair](#source-maintenance-earlier) · [Constraint repair](#source-activity).

### Development provenance

The reviewed sources do not establish a credited AI code contribution with verified canonical integration and current retention, so no development badge is assigned. Model-token sponsorship alone does not provide that attribution. Targeting Xilinx devices also does not establish an AMD development relation. [Project attribution](#source-code) · [Reviewed technical change](#source-activity).

### Selection boundary

The canonical maintained listing is tuna/tapa. Its reusable task-parallel programming model, simulation path and physical-aware HLS workflow provide more than a compiler adapter. Source review supports this entry; synthesis throughput, timing closure and published FPGA performance were not independently reproduced. [Maintained implementation](#source-code) · [Timing-closure workflow](#source-official).
