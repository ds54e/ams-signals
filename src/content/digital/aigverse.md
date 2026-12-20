---
name: aigverse
aliases: []
description: Python and C++ APIs for constructing logic networks, rewriting and refactoring AIGs, equivalence checking and sequential simulation. Supported structural Verilog input and an optional ABC bridge enable scripted experiments; this is a logic-network library rather than a complete SystemVerilog frontend or physical implementation flow.
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude is credited for implementing sequential simulation, binding registration and tests. The canonical implementation retains cycle-by-cycle simulation and its Python binding.
  sources:
  - development-credit
  - development-retained
  reviewedAt: '2026-12-20'
access: MIT public source; Python bindings use the C++ implementation, and the optional ABC bridge requires an external ABC executable.
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
relations: []
sources:
- id: code
  title: Canonical aigverse implementation
  url: https://github.com/marcelwa/aigverse
  purpose: code
- id: activity
  title: Latest reviewed meaningful first-parent implementation
  url: https://github.com/marcelwa/aigverse/commit/368e869a144b68d1623143023f14d4dd4e0584b6
- id: license
  title: MIT license
  url: https://github.com/marcelwa/aigverse/blob/8d9fcec00409c0e3f397e02ea5050b239c3b96b7/LICENSE
- id: earlier-maintenance
  title: Earlier substantive implementation and maintenance
  url: https://github.com/marcelwa/aigverse/commit/f2fd96061eade9530d4d870073759cfb3a494aff
- id: logic-networks
  title: Logic-network construction and manipulation
  url: https://github.com/marcelwa/aigverse/blob/8d9fcec00409c0e3f397e02ea5050b239c3b96b7/src/aigverse/networks/logic_networks.cpp
- id: verilog-input
  title: Supported structural Verilog reader
  url: https://github.com/marcelwa/aigverse/blob/8d9fcec00409c0e3f397e02ea5050b239c3b96b7/src/aigverse/io/read_verilog.cpp
- id: rewriting
  title: Cut-based AIG rewriting
  url: https://github.com/marcelwa/aigverse/blob/8d9fcec00409c0e3f397e02ea5050b239c3b96b7/src/aigverse/algorithms/rewriting.cpp
- id: refactoring
  title: Logic-network refactoring
  url: https://github.com/marcelwa/aigverse/blob/8d9fcec00409c0e3f397e02ea5050b239c3b96b7/src/aigverse/algorithms/refactoring.cpp
- id: abc-bridge
  title: Optional external ABC runner
  url: https://github.com/marcelwa/aigverse/blob/8d9fcec00409c0e3f397e02ea5050b239c3b96b7/python/aigverse/abc/_runner.py
- id: equivalence
  title: Network equivalence checker
  url: https://github.com/marcelwa/aigverse/blob/8d9fcec00409c0e3f397e02ea5050b239c3b96b7/src/aigverse/algorithms/equivalence_checking.cpp
- id: development-retained
  title: Retained sequential simulation implementation
  url: https://github.com/marcelwa/aigverse/blob/8d9fcec00409c0e3f397e02ea5050b239c3b96b7/src/aigverse/algorithms/sequential_simulation.cpp
- id: release
  title: Published v0.1.8 release
  url: https://github.com/marcelwa/aigverse/releases/tag/v0.1.8
- id: development-credit
  title: Claude-credited executable contribution
  url: https://github.com/marcelwa/aigverse/commit/f2fd96061eade9530d4d870073759cfb3a494aff
---

### Scope and limits

The APIs operate on logic networks and supported structural Verilog. They do not supply a complete synthesizable SystemVerilog frontend or physical implementation flow. The optional ABC bridge needs a separate executable; graph exports for machine learning do not establish runtime AI. [Verilog reader](#source-verilog-input) · [ABC bridge](#source-abc-bridge).

### Implementation

Network construction and mutation establish Design. Cut rewriting and refactoring establish Synthesis, while equivalence checks and sequential state traces establish Verification. Each operation uses conventional algorithms. [Network API](#source-logic-networks) · [Rewriting](#source-rewriting) · [Refactoring](#source-refactoring) · [Equivalence](#source-equivalence) · [Sequential simulation](#source-development-retained).

### Maintenance evidence

On August 22, 2026 UTC, sequential simulation and stimulus validation extended the usable API. On December 11, 2026 UTC, handle and index checks prevented out-of-range values from aliasing valid nodes or reading beyond storage, with combinational and sequential regressions. Subsequent dependency and tooling changes do not replace that meaningful checkpoint. Version v0.1.8 was published November 24, 2026 UTC, before the December repair. [Earlier maintenance](#source-earlier-maintenance) · [Index repair](#source-activity) · [Release](#source-release).

### Development provenance

Claude is explicitly coauthor-credited on the sequential-simulation implementation, including executable bindings and tests. The integrated implementation remains at the reviewed canonical revision, supporting AI-assisted development independently of the conventional runtime stages. [Credited contribution](#source-development-credit) · [Retained simulation](#source-development-retained).

### Selection boundary

The independently usable Python network API supports scripted construction, optimization and simulation alongside lower-level ABC and mockturtle workflows. Its listing represents that reusable interface, not physical design coverage. [Network API](#source-logic-networks).
