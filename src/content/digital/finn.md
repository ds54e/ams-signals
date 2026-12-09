---
name: "FINN"
aliases: []
description: "Compiler for quantized neural networks that builds network-specific streaming FPGA architectures, generates HLS/RTL operators, simulates them and runs supported implementation flows. Quantization-aware dataflow specialization distinguishes its generated hardware; the compiler and physical-design operations are conventional and require compatible external FPGA tools."
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
access: "BSD-3-Clause source requiring its Python/build environment and supported quantized-network inputs. HLS/RTL simulation and FPGA builds require the corresponding external tools, compatible Vivado/Vitis HLS installations and device/platform support; vendor licenses and hardware for on-board execution are separate requirements."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
relations:
  - company: amd
    kind: developed-by
    source: code
sources:
  - id: "code"
    title: "Canonical FINN repository and AMD Research attribution"
    url: "https://github.com/Xilinx/finn"
    purpose: code
  - id: "official"
    title: "FINN compiler and dataflow documentation"
    url: "https://finn.readthedocs.io/"
    purpose: official
  - id: "activity"
    title: "Integrate dataflow/runtime changes and hardware-node simulation checks"
    url: "https://github.com/Xilinx/finn/commit/893210c3918371cde59fdb58731393e77e5b6042"
  - id: "maintenance-earlier"
    title: "Earlier RTL and dataflow integration"
    url: "https://github.com/Xilinx/finn/commit/2985f58fa2979781f20c865364e1138a991d3ce8"
---

### Scope and limits

Design covers quantized-network transformations and streaming architecture construction, and Synthesis covers HLS/RTL operator generation and build flows. Verification covers generated-hardware simulation; Layout covers supported FPGA implementation. Accepted quantization, operators, tool versions and target platforms constrain execution. The compiler listing does not inherit every function of the wider FINN research ecosystem. [Compiler scope](#source-official) · [Implementation](#source-code).

### Implementation

FINN maps supported quantized networks into customized dataflow architectures and generates operators for synthesis, simulation and FPGA builds. Quantization specialization determines the hardware being constructed; it does not establish learned optimization within the compiler. The reviewed transformation, validation and implementation stages remain conventional. [Compiler architecture](#source-official) · [Dataflow implementation](#source-code).

### Maintenance evidence

The November 12, 2026 RTL/dataflow integration precedes the December 7, 2026 default-branch integration of further dataflow/runtime changes, including checks that hardware nodes actually underwent simulation. These separate integrations demonstrate continued implementation and verification work. Dates follow the reviewed first-parent UTC committer history. [Earlier integration](#source-maintenance-earlier) · [Runtime and simulation checks](#source-activity).

### Development provenance

The repository explicitly attributes FINN to AMD Research, supporting the AMD development relation despite the Xilinx repository namespace. The reviewed sources do not establish a credited retained AI code contribution, so no development badge is assigned. Neural-network compilation does not establish AI authorship. [Project attribution](#source-code) · [Reviewed integration](#source-activity).

### Selection boundary

FINN contributes a quantization-specialized compiler for custom streaming architectures, offering a different hardware organization from the broader HLS conversion path in hls4ml. Source review supports this independent contribution; hardware builds, simulation outcomes and reported throughput or resource use were not independently reproduced. [Architecture and scope](#source-official) · [Public implementation](#source-code).
