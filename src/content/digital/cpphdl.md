---
name: "C++HDL"
aliases: ["cpphdl", "HDLCPP"]
description: "C++ hardware modeling and native simulation with a slang-based SystemVerilog importer and graph execution. A separate analog library solves coupled electrical networks and exports bounded Verilog-A models; it is not a Verilog-AMS digital simulator, and physical-model limits and external simulation prerequisites remain explicit."
scope:
  design: { ai: false }
  verification: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "The maintainer credits Codex for commit b070fa66abf4262878eba7358b0a084054ac78d2, removing an inappropriate rememberPrevious(index) call in the native graph emitter retained in include/cpphdl_graph_native.h. This evidence does not attribute the separate analog subsystem to Codex."
  sources: ["development-implementation", "development-retained"]
  reviewedAt: '2026-12-12'
access: "Public Apache-2.0 C++ source; the SystemVerilog frontend requires pinned slang, CMake and a C++23 compiler. Analog tests are opt-in, and external comparisons require OpenVAF and OSDI-enabled ngspice."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
relations: []
sources:
  - id: 'code'
    title: "Canonical C++HDL implementation"
    url: "https://github.com/mirekez/cpphdl"
    purpose: code
  - id: 'activity'
    title: "December 11 native graph coverage and executable benchmark extensions"
    url: "https://github.com/mirekez/cpphdl/commit/62d32a82326557019f27095f5640bbe6f54f3169"
  - id: 'maintenance-earlier'
    title: "December 1 XiangShan simulator runtime portability repair"
    url: "https://github.com/mirekez/cpphdl/commit/1eb7b82aa2794fc96924ab343aefefcdfd080bcb"
  - id: 'frontend'
    title: "Pinned slang frontend, native graph conversion and supported subsets"
    url: "https://github.com/mirekez/cpphdl/blob/62d32a82326557019f27095f5640bbe6f54f3169/hdlcpp/README.md"
  - id: 'analog-solver'
    title: "Separate coupled electrical solver implementation"
    url: "https://github.com/mirekez/cpphdl/blob/62d32a82326557019f27095f5640bbe6f54f3169/analog/include/solver.hpp"
  - id: 'mixed-example'
    title: "Native digital registers connected to analog sensing and charge storage"
    url: "https://github.com/mirekez/cpphdl/blob/62d32a82326557019f27095f5640bbe6f54f3169/examples/mixed_signal/main.cpp"
  - id: 'verilog-a-export'
    title: "Verilog-A exporter contract, physical-model limits and external comparisons"
    url: "https://github.com/mirekez/cpphdl/blob/62d32a82326557019f27095f5640bbe6f54f3169/analog/VerilogA/README.md"
  - id: 'analog-tests'
    title: "Opt-in analog tests and prerequisites"
    url: "https://github.com/mirekez/cpphdl/blob/62d32a82326557019f27095f5640bbe6f54f3169/analog/tests/README.md"
  - id: 'development-implementation'
    title: "Maintainer-credited Codex correction in native graph emission"
    url: "https://github.com/mirekez/cpphdl/commit/b070fa66abf4262878eba7358b0a084054ac78d2"
  - id: 'development-retained'
    title: "Retained native graph emitter correction at the reviewed main revision"
    url: "https://github.com/mirekez/cpphdl/blob/62d32a82326557019f27095f5640bbe6f54f3169/include/cpphdl_graph_native.h"
---

### Scope and limits

Design covers C++ hardware modeling and the supported SystemVerilog-to-C++/graph representation workflow; Verification covers native execution of those designs. Both stages use conventional compilation and simulation. Supported frontend subsets and two-state integration assumptions remain explicit: output-only lowering of externally undriven bidirectional pads is not general resolved-net simulation or support for driving both sides. [Canonical workflow](#source-code) · [Frontend boundaries](#source-frontend).

### Implementation

The slang-based SystemVerilog importer uses a pinned frontend revision and feeds native C++ and graph execution. Its build requires CMake and a C++23 compiler; the frontend documentation records regressions for supported control-flow and expression behavior. [Frontend and build](#source-frontend) · [Native graph emitter](#source-development-retained).

The separate analog library supplies circuit classes, a coupled electrical solver with Newton iterations and mixed-signal connections. The mixed example connects native digital registers to analog sensing, loading and charge storage. The Verilog-A exporter elaborates C++ circuit classes into electrical relations; this is a separate workflow from importing SystemVerilog for native digital execution. [Electrical solver](#source-analog-solver) · [Mixed example](#source-mixed-example) · [Exporter contract](#source-verilog-a-export).

The exporter has explicit physical-model and digital-behavior restrictions. Its square-law MOS model lacks body-terminal, intrinsic-charge, leakage and temperature behavior, and exporting an analog partition leaves sensing, registers and digital computations in the host. It is Verilog-A export, not a Verilog-AMS digital simulator. Analog tests are opt-in; independent external comparisons require OpenVAF and OSDI-enabled ngspice and validate selected equations and trajectories, not arbitrary topology or device accuracy. [Export limits](#source-verilog-a-export) · [Test prerequisites](#source-analog-tests).

### Maintenance evidence

The December 1, 2026 main-history checkpoint repairs simulator runtime portability for the XiangShan workflow. The December 11, 2026 checkpoint extends native graph coverage and executable benchmark paths, including eight-thread runs. These are separate compatibility and implementation improvements; committed benchmark tooling does not establish independently reproduced performance. [Portability repair](#source-maintenance-earlier) · [Native graph follow-through](#source-activity).

### Development provenance

The maintainer explicitly labels commit b070fa66abf4262878eba7358b0a084054ac78d2 as Codex changes. Its executable diff removes an inappropriate second `rememberPrevious(index)` call before memory-read emission, and that correction remains in `include/cpphdl_graph_native.h` at the reviewed canonical main revision. This retained contribution supports AI-ASSISTED development without attributing the analog subsystem to Codex or setting either runtime stage's AI flag. [Credited executable correction](#source-development-implementation) · [Retained implementation](#source-development-retained).

### Selection boundary

The independently usable digital contribution combines C++ hardware modeling, SystemVerilog import and native graph simulation. The substantial analog library is documented here as a separate implemented workflow; any additional Analog listing requires its own cross-catalog review. Individual physical-implementation examples do not establish general synthesis/layout coverage or a completed, qualified full-chip ASIC flow. Upstream builds, simulations and performance experiments were not independently run for this entry. [Canonical implementation](#source-code) · [Digital entry point](#source-frontend) · [Analog limits](#source-verilog-a-export).
