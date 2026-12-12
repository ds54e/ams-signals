---
name: "SpyDrNet-Physical"
aliases: []
description: "SpyDrNet extension for structural-netlist transformations, feedthrough insertion, FPGA tile organization and floorplanning. Its structural Verilog and OpenFPGA workflows expose reusable design restructuring and initial placement operations; it is a specialist toolkit rather than a complete physical implementation flow."
scope:
  design:
    ai: false
  layout:
    ai: false
access: "BSD-3-Clause Python source requiring SpyDrNet and the documented Python dependencies. FPGA examples need compatible structural Verilog, architecture descriptions and fabric inputs, including OpenFPGA-generated inputs for the cited workflow. Technology dimensions and downstream place-and-route tools must be supplied for the intended implementation."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: "code"
    title: "Canonical SpyDrNet-Physical repository"
    url: "https://github.com/ganeshgore/spydrnet-physical"
    purpose: code
  - id: "documentation"
    title: "SpyDrNet-Physical project documentation"
    url: "https://ganeshgore.github.io/spydrnet-physical/"
    purpose: official
  - id: "placement-example"
    title: "Implemented OpenFPGA automated initial-placement example"
    url: "https://github.com/ganeshgore/spydrnet-physical/blob/main/examples/OpenFPGA_Floorplanning/01_automated_initial_placement.py"
  - id: "license"
    title: "SpyDrNet-Physical BSD-3-Clause license"
    url: "https://github.com/ganeshgore/spydrnet-physical/blob/main/LICENSE"
  - id: "activity"
    title: "Correct SRAM-select bit slicing in generated mux connectivity"
    url: "https://github.com/ganeshgore/spydrnet-physical/commit/bcff8821b94b4da2d80613492f5b952de17295f9"
  - id: "maintenance-earlier"
    title: "Batch hierarchy removal and cleanup during tile generation"
    url: "https://github.com/ganeshgore/spydrnet-physical/commit/427acb20ff4057ad8a6a776ad236b1561121b72d"
---

### Scope and limits

Design covers reusable structural-netlist transformations and feedthrough insertion. Layout covers FPGA tile organization, floorplanning and initial placement. Supported structural Verilog workflows establish Digital scope; the toolkit does not supply a complete routing or signoff flow. [Project documentation](#source-documentation) · [Placement example](#source-placement-example).

### Implementation

The Python extension builds on SpyDrNet's netlist representation. The OpenFPGA example loads fabric Verilog, organizes grid connectivity and uses architecture and cell-dimension inputs for floorplan construction and visualization. These implemented structural and geometric operations support conventional Design and Layout classification. [Extension source](#source-code) · [Executable example](#source-placement-example).

### Maintenance evidence

The September 3, 2026 change improves tile-generation runtime through batched hierarchy removal and cleanup. Despite its generic BugFix title, the November 26, 2026 diff corrects SRAM-select bit slicing in generated mux connectivity. These are separate performance and connectivity repairs on the reviewed first-parent default-branch history; dates use UTC committer dates. [Tile-generation change](#source-maintenance-earlier) · [Connectivity repair](#source-activity).

### Development provenance

The reviewed sources do not establish a credited AI code contribution retained in the current implementation. No development badge is assigned, and the absence of verified attribution does not establish exclusively human development. [Project source](#source-code) · [Reviewed repair](#source-activity).

### Selection boundary

The independently usable contribution is FPGA netlist restructuring and floorplanning through reusable Python operations, with an implemented OpenFPGA example. Source is BSD-3-Clause. The review did not execute the transformation or placement workflows or independently reproduce their output correctness and runtime. [License](#source-license) · [Toolkit documentation](#source-documentation) · [Example implementation](#source-placement-example).
