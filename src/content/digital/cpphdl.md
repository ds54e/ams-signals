---
name: C++HDL
aliases:
  - cpphdl
  - HDLCPP
description: C++ hardware modeling, optional HLS, synthesis and multithreaded native graph simulation framework with slang SystemVerilog and CIRCT FIRRTL importers. It adds timing-estimated retiming, FPGA DSP and BRAM mapping and a separate coupled analog library with bounded Verilog-A export; it is not a Verilog-AMS simulator and external tool prerequisites remain explicit.
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: The maintainer credits Codex for commit b070fa66abf4262878eba7358b0a084054ac78d2, removing an inappropriate rememberPrevious(index) call in the native graph emitter retained in include/cpphdl_graph_native.h. This evidence does not attribute the separate analog subsystem to Codex.
  sources:
    - development-implementation
    - development-retained
  reviewedAt: '2026-12-12'
access: Public Apache-2.0 C++ source with VER1_5 static compiler binaries and Conda packaging; optional SystemVerilog and FIRRTL importers require pinned slang or CIRCT/Chipyard toolchains, CMake and a C++23 compiler, while analog tests are opt-in and external comparisons require OpenVAF and OSDI-enabled ngspice.
addedAt: '2026-12-12'
reviewedAt: '2026-12-28'
sources:
  - id: code
    title: Canonical C++HDL implementation
    url: https://github.com/mirekez/cpphdl
    purpose: code
  - id: activity
    title: December 11 native graph coverage and executable benchmark extensions
    url: https://github.com/mirekez/cpphdl/commit/62d32a82326557019f27095f5640bbe6f54f3169
  - id: maintenance-earlier
    title: December 1 XiangShan simulator runtime portability repair
    url: https://github.com/mirekez/cpphdl/commit/1eb7b82aa2794fc96924ab343aefefcdfd080bcb
  - id: frontend
    title: Pinned slang frontend, native graph conversion and supported subsets
    url: https://github.com/mirekez/cpphdl/blob/62d32a82326557019f27095f5640bbe6f54f3169/hdlcpp/README.md
  - id: analog-solver
    title: Separate coupled electrical solver implementation
    url: https://github.com/mirekez/cpphdl/blob/62d32a82326557019f27095f5640bbe6f54f3169/analog/include/solver.hpp
  - id: mixed-example
    title: Native digital registers connected to analog sensing and charge storage
    url: https://github.com/mirekez/cpphdl/blob/62d32a82326557019f27095f5640bbe6f54f3169/examples/mixed_signal/main.cpp
  - id: verilog-a-export
    title: Verilog-A exporter contract, physical-model limits and external comparisons
    url: https://github.com/mirekez/cpphdl/blob/62d32a82326557019f27095f5640bbe6f54f3169/analog/VerilogA/README.md
  - id: analog-tests
    title: Opt-in analog tests and prerequisites
    url: https://github.com/mirekez/cpphdl/blob/62d32a82326557019f27095f5640bbe6f54f3169/analog/tests/README.md
  - id: development-implementation
    title: Maintainer-credited Codex correction in native graph emission
    url: https://github.com/mirekez/cpphdl/commit/b070fa66abf4262878eba7358b0a084054ac78d2
  - id: development-retained
    title: Retained native graph emitter correction at the reviewed main revision
    url: https://github.com/mirekez/cpphdl/blob/62d32a82326557019f27095f5640bbe6f54f3169/include/cpphdl_graph_native.h
  - id: release-ver1-5
    title: Published C++HDL VER1_5 with native graph simulation, HLS, synthesis and CIRCT FIRRTL
    url: https://github.com/mirekez/cpphdl/releases/tag/VER1_5
  - id: maintenance-20261227
    title: December 27 VER1_5 tagged hdlcpp concatenation regression test update
    url: https://github.com/mirekez/cpphdl/commit/d532859a38a68af9de9b0c2cd77c3316b136a650
  - id: native-graph-callbacks
    title: December 25 Rocket64 native graph per-cycle host callback reduction
    url: https://github.com/mirekez/cpphdl/commit/628561323a8916d54b583868533e0c18164cd4f8
  - id: synth-driver
    title: C++HDL synthesis CLI for retiming, gate mapping and Verilog emission
    url: https://github.com/mirekez/cpphdl/blob/d532859a38a68af9de9b0c2cd77c3316b136a650/synth/synthesize.py
  - id: synth-mapper
    title: Synthesis logic mapping and prefix-adder implementation
    url: https://github.com/mirekez/cpphdl/blob/d532859a38a68af9de9b0c2cd77c3316b136a650/synth/Mapping.cpp
  - id: firtool-integration
    title: Direct FIRRTL-to-C++RTL conversion workflow through CIRCT
    url: https://github.com/mirekez/cpphdl/blob/d532859a38a68af9de9b0c2cd77c3316b136a650/firtool/README.md
---

### Scope and limits

Design covers C++ hardware modeling, the optional C++HLS pipeline layer, the slang-based SystemVerilog importer and the CIRCT-based direct FIRRTL-to-C++RTL workflow. Synthesis covers the implemented `synth/synthesize.py` graph retiming, generic gate/RAM/DSP mapping and Verilog emission flow, which uses built-in estimate-only delay models rather than foundry or FPGA place-and-route signoff. Verification covers multithreaded native C++ and graph execution of those designs. All functional stages use conventional compilation, mapping and simulation. Supported frontend subsets and two-state integration assumptions remain explicit: output-only lowering of externally undriven bidirectional pads is not general resolved-net simulation or support for driving both sides. [Canonical workflow](#source-code) · [Frontend boundaries](#source-frontend) · [Synthesis driver](#source-synth-driver) · [FIRRTL workflow](#source-firtool-integration).

### Implementation

The slang-based SystemVerilog importer (`hdlcpp`) uses a pinned frontend revision and feeds native C++ and graph execution, while `VER1_5` adds direct FIRRTL-to-C++RTL export via a patched CIRCT `firtool` SDK for Chipyard Rocket64 workflows alongside multithreaded native graph scheduling, memoization and parallel lane partitioning. Author-reported `VER1_5` benchmarks compare eight RISC-V designs against Verilator up to 16 threads; these performance claims were not independently reproduced. [Frontend and build](#source-frontend) · [Native graph emitter](#source-development-retained) · [FIRRTL integration](#source-firtool-integration) · [VER1_5 release](#source-release-ver1-5).

`VER1_5` also ships an optional HLS layer (`hls/`) over C++RTL with OpenMP parallelization, floating-point arithmetic, threads and FIFOs, paired with `synth/synthesize.py` and `synth/Mapping.cpp` for keep-behaviour or floating pipeline retiming, Brent-Kung adder and generic gate mapping, clocked RAM preservation, FPGA DSP/BRAM mapping and Verilog emission. Fully static compiler binaries and Conda packaging are provided alongside source CMake builds. [VER1_5 release](#source-release-ver1-5) · [Synthesis CLI](#source-synth-driver) · [Logic mapper](#source-synth-mapper).

The separate analog library supplies circuit classes, a coupled electrical solver with Newton iterations and mixed-signal connections. The mixed example connects native digital registers to analog sensing, loading and charge storage. The Verilog-A exporter elaborates C++ circuit classes into electrical relations; this is a separate workflow from importing SystemVerilog for native digital execution. Its square-law MOS model lacks body-terminal, intrinsic-charge, leakage and temperature behavior, and exporting an analog partition leaves sensing, registers and digital computations in the host. It is Verilog-A export, not a Verilog-AMS digital simulator. Analog tests are opt-in; independent external comparisons require OpenVAF and OSDI-enabled ngspice and validate selected equations and trajectories, not arbitrary topology or device accuracy. [Electrical solver](#source-analog-solver) · [Mixed example](#source-mixed-example) · [Exporter contract](#source-verilog-a-export) · [Test prerequisites](#source-analog-tests).

### Maintenance evidence

Canonical `main` history shows sustained technical progression across December 2026. Earlier checkpoints repaired XiangShan simulator runtime portability (December 1) and extended native graph coverage and benchmark paths (December 11). Subsequent work landed Rocket64 native-graph callback reduction in `firtool/GraphPartitions.cpp` (December 25), published **`VER1_5`** (December 26) bundling native graph simulation, optional HLS, synthesis retiming/mapping and direct CIRCT/FIRRTL conversion, and updated executable `hdlcpp` concatenation regression tests on the `VER1_5` tagged commit `d532859a38a68af9de9b0c2cd77c3316b136a650` (December 27). Committed benchmark harnesses do not establish independently reproduced performance. [Portability repair](#source-maintenance-earlier) · [Native graph follow-through](#source-activity) · [Callback reduction](#source-native-graph-callbacks) · [VER1_5 release](#source-release-ver1-5) · [VER1_5 regression checkpoint](#source-maintenance-20261227).

### Development provenance

The maintainer explicitly labels commit `b070fa66abf4262878eba7358b0a084054ac78d2` as Codex changes. Its executable diff removes an inappropriate second `rememberPrevious(index)` call before memory-read emission, and that correction remains in `include/cpphdl_graph_native.h` on canonical `main`. This retained contribution supports AI-ASSISTED development without attributing the analog subsystem to Codex or setting any runtime stage's AI flag. [Credited executable correction](#source-development-implementation) · [Retained implementation](#source-development-retained).

### Selection boundary

The independently usable digital contribution combines C++ hardware modeling, optional HLS, synthesis retiming/mapping, SystemVerilog/FIRRTL import and multithreaded native graph simulation. The substantial analog library is documented here as a separate implemented workflow; any additional Analog listing requires its own cross-catalog review. Individual physical-implementation examples do not establish general layout coverage or a completed, qualified full-chip ASIC flow. Upstream builds, simulations and performance experiments were not independently run for this entry. [Canonical implementation](#source-code) · [Digital entry point](#source-frontend) · [Analog limits](#source-verilog-a-export).
