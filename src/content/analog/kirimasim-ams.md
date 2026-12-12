---
name: "kirimasim-ams"
aliases: []
description: "VPI plugin coordinating kirimasim or Icarus Verilog 13 with kirimaspice electrical transient simulation through digital/analog updates, rollback and shared waveforms. The implemented bridge uses fixed analog steps and constrained signal mappings; it does not implement a Verilog-AMS language frontend."
scope:
  simulation: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is credited on the integrated commit adding ten executable misuse-diagnostic checks. The same tests/compare.py implementation remains at the reviewed main revision."
  sources: ["activity", "comparison-tests"]
  reviewedAt: '2026-12-12'
access: "Public source under Apache-2.0 with LLVM exception; requires kirimaspice and a supported VPI host, kirimasim or Icarus Verilog 13."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical kirimasim-ams implementation"
    url: "https://github.com/kurochan001/kirimasim-ams"
    purpose: code
  - id: overview
    title: "Implemented bridge milestones, host support and limitations"
    url: "https://github.com/kurochan001/kirimasim-ams/blob/533031e3006de679ade18dd5bfd6e4dc80c1927e/README.md"
  - id: bridge
    title: "Pinned electrical co-simulation scheduler and bridge"
    url: "https://github.com/kurochan001/kirimasim-ams/blob/533031e3006de679ade18dd5bfd6e4dc80c1927e/src/bridge.cpp"
  - id: comparison-tests
    title: "Retained executable comparison and misuse checks"
    url: "https://github.com/kurochan001/kirimasim-ams/blob/533031e3006de679ade18dd5bfd6e4dc80c1927e/tests/compare.py"
  - id: activity
    title: "December 6 additional misuse-diagnostic checks with Claude credit"
    url: "https://github.com/kurochan001/kirimasim-ams/commit/a9a52f8f21f6995d6fceb25199a1231f59db62c4"
  - id: maintenance-earlier
    title: "December 5 analog time-grid correctness repair"
    url: "https://github.com/kurochan001/kirimasim-ams/commit/b2d9928158e9d717b6c866d868867bf2fbf34a09"
relations: []
---

### Scope and limits

The plugin supplies conventional electrical co-simulation through a kirimaspice transient session, establishing Analog Simulation. The reviewed arrangement uses one scope/netlist, fixed analog steps, directly mapped one-bit objects, writable variables for A/D outputs and voltage probes. Verilog-AMS language support is explicitly outside its scope; automatic configuration, multiple analog blocks, broader recording/replay and FMI FMUs remain later work. [Supported workflow and limits](#source-overview).

### Implementation

The VPI entry point supports kirimasim and Icarus Verilog 13. It coordinates settled digital-to-analog updates, analog-to-digital deposits, analog advancement and rollback/replay around synchronization points. Real-valued voltage-source driving, voltage observation, a bidirectional GPIO helper and shared waveform output are implemented. The README identifies M3–M5 as implemented, with M1/M2 supplied by kirimaspice. [Canonical source](#source-code) · [Scheduler implementation](#source-bridge) · [Milestones](#source-overview).

### Maintenance evidence

The December 5, 2026 time-grid correction at 13:16:32 UTC precedes the December 6 checkpoint at 02:28:12 UTC, which adds ten misuse-diagnostic checks. Both are reviewed main first-parent commits and demonstrate post-initial correctness and verification work. The checkpoint measures executable test maintenance, not broader device qualification or a release. [Time-grid repair](#source-maintenance-earlier) · [Diagnostic checks](#source-activity).

### Development provenance

Commit a9a52f8f21f6995d6fceb25199a1231f59db62c4 credits Claude Opus 5.5 for the executable misuse checks. The identical tests/compare.py blob remains integrated at the reviewed revision. This supports assisted development for test logic without attributing every bridge component to AI or changing the runtime Simulation flag. [Credited contribution](#source-activity) · [Retained tests](#source-comparison-tests).

### Selection boundary

Independent synchronization, rollback and two supported hosts make this a reusable electrical co-simulation implementation with a distinct role alongside the standalone simulators. Maintainer-reported Linux/macOS comparison and FST-readback checks were inspected, not rerun; limited electrical fixtures do not establish transistor-level qualification. Some misuse cases require diagnostic checks because exit status alone is insufficient. [Bridge](#source-bridge) · [Comparison harness](#source-comparison-tests) · [Reported checks](#source-overview).
