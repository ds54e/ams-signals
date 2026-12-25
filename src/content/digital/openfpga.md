---
name: "OpenFPGA"
aliases: []
description: "FPGA IP generator and implementation framework producing synthesizable Verilog fabrics, configuration chains and bitstreams from XML architecture descriptions. It integrates physical block repacking, routing-graph annotation, bitstream generation and self-checking Verilog testbench generation, while delegating logic synthesis, RTL simulation and ASIC physical implementation to external tools."
scope:
  design:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
access: "Public C++ and Python source under the MIT license. Logic synthesis, RTL simulation and downstream ASIC implementation of generated FPGA fabrics require external EDA tools and target PDKs."
addedAt: '2026-12-25'
reviewedAt: '2026-12-25'
sources:
  - id: official
    title: "Official OpenFPGA documentation"
    url: "https://openfpga.readthedocs.io/en/master/"
    purpose: official
  - id: code
    title: "Canonical OpenFPGA repository"
    url: "https://github.com/lnis-uofu/OpenFPGA"
    purpose: code
  - id: activity
    title: "December 2026 programmable-block repack mux bitstream selection fix"
    url: "https://github.com/lnis-uofu/OpenFPGA/commit/d97051a56b0c8c25c4d4d06643886896c6b30aa2"
  - id: maintenance-gsb-dangling-opin
    title: "June 2026 routing-resource graph annotation option and netlist regressions"
    url: "https://github.com/lnis-uofu/OpenFPGA/commit/f677a617f54e8afda7d41b416d3b9e94bd09c217"
  - id: verilog-fabric-api
    title: "FPGA Verilog fabric generation API"
    url: "https://github.com/lnis-uofu/OpenFPGA/blob/9662b45bf1518bd3da1b013c3514e858243fbb60/openfpga/src/fpga_verilog/verilog_api.cpp"
  - id: verilog-grid-generator
    title: "Programmable logic grid Verilog generator"
    url: "https://github.com/lnis-uofu/OpenFPGA/blob/9662b45bf1518bd3da1b013c3514e858243fbb60/openfpga/src/fpga_verilog/verilog_grid.cpp"
  - id: verilog-testbench-generator
    title: "Full Verilog top-level testbench generator"
    url: "https://github.com/lnis-uofu/OpenFPGA/blob/9662b45bf1518bd3da1b013c3514e858243fbb60/openfpga/src/fpga_verilog/verilog_top_testbench.cpp"
  - id: formal-random-testbench
    title: "Pre-configured random-stimulus Verilog testbench generator"
    url: "https://github.com/lnis-uofu/OpenFPGA/blob/9662b45bf1518bd3da1b013c3514e858243fbb60/openfpga/src/fpga_verilog/verilog_formal_random_top_testbench.cpp"
  - id: formality-flow-script
    title: "Equivalence-checking flow orchestration script"
    url: "https://github.com/lnis-uofu/OpenFPGA/blob/9662b45bf1518bd3da1b013c3514e858243fbb60/openfpga_flow/scripts/run_formality.py"
  - id: physical-repack
    title: "Physical programmable-block repacking engine"
    url: "https://github.com/lnis-uofu/OpenFPGA/blob/9662b45bf1518bd3da1b013c3514e858243fbb60/openfpga/src/repack/repack.cpp"
  - id: physical-pb-model
    title: "Physical programmable-block model and routed-edge tracking"
    url: "https://github.com/lnis-uofu/OpenFPGA/blob/9662b45bf1518bd3da1b013c3514e858243fbb60/openfpga/src/repack/physical_pb.cpp"
  - id: fabric-bitstream-builder
    title: "Fabric configuration bitstream generator"
    url: "https://github.com/lnis-uofu/OpenFPGA/blob/9662b45bf1518bd3da1b013c3514e858243fbb60/openfpga/src/fpga_bitstream/build_fabric_bitstream.cpp"
  - id: routing-bitstream-builder
    title: "Routing-network bitstream generator"
    url: "https://github.com/lnis-uofu/OpenFPGA/blob/9662b45bf1518bd3da1b013c3514e858243fbb60/openfpga/src/fpga_bitstream/build_routing_bitstream.cpp"
---

### Scope and limits

Design covers generating synthesizable Verilog RTL netlists for customized FPGA fabrics, logic grids, routing switch/connection blocks and configuration memory chains from XML architecture specifications. Verification covers generating full and pre-configured self-checking Verilog testbenches and orchestrating RTL simulation and equivalence checks. Layout covers physical programmable-block repacking, routing-resource graph annotation, integrated VPR placement/routing execution via `openfpga_shell`, and fabric/routing bitstream generation. Logic synthesis is omitted because RTL synthesis is delegated to external tools such as Yosys and ABC, and physical ASIC tapeout of generated fabrics requires external backend PnR tools and PDKs. All native OpenFPGA stages are deterministic (`ai: false`). [Canonical repository](#source-code) · [Documentation](#source-official).

### Implementation

The C++ core generates hierarchical FPGA fabric Verilog through its `fpga_verilog` modules, builds self-checking full and random-stimulus pre-configured testbenches, repacks logical blocks onto physical programmable blocks, and produces fabric and routing bitstreams. Flow scripts coordinate external synthesis, RTL simulation (such as Icarus Verilog, Verilator or commercial simulators) and equivalence checking. Although OpenFPGA links upstream VTR as a submodule, OpenFPGA's own native Verilog generation, repacking, testbench and bitstream engines contain no runtime ML or LLM logic. [Verilog fabric API](#source-verilog-fabric-api) · [Grid generator](#source-verilog-grid-generator) · [Top testbench generator](#source-verilog-testbench-generator) · [Random-stimulus testbench](#source-formal-random-testbench) · [Equivalence script](#source-formality-flow-script) · [Repacking engine](#source-physical-repack) · [Physical block model](#source-physical-pb-model) · [Fabric bitstream builder](#source-fabric-bitstream-builder) · [Routing bitstream builder](#source-routing-bitstream-builder).

### Maintenance evidence

Canonical `master` history shows continuous multi-period maintenance across all twelve months of 2026. In June 2026, `link_openfpga_arch` added the `allow_gsb_dangling_opin` routing-resource graph annotation control with golden netlist regression updates. In December 2026, the latest reviewed meaningful commit on December 25 at 00:54:57 UTC fixed programmable-block crossbar bitstream mux selection when LUTs operate as wires by recording actual routed driving pins during repacking; the subsequent December 25 head commit six minutes later is an automatic version bump and is not promoted as the meaningful checkpoint. [June annotation update](#source-maintenance-gsb-dangling-opin) · [December bitstream repack fix](#source-activity).

### Development provenance

First-parent `master` history across 2025 and 2026 was inspected for credited AI code contributions and yielded no qualifying AI-assisted implementation evidence. No `AI-ASSISTED` label is assigned. [Canonical repository](#source-code).

### Selection boundary

OpenFPGA is distinct from Verilog-to-Routing (`vtr`): VTR evaluates abstract FPGA architectures through synthesis, placement, routing and timing exploration, whereas OpenFPGA generates silicon-oriented Verilog FPGA fabric IP, physical configuration chains, bitstreams and self-checking Verilog testbenches. Source files and git history were inspected statically without running FPGA flow or simulation benchmarks locally. [Canonical repository](#source-code) · [Documentation](#source-official).
