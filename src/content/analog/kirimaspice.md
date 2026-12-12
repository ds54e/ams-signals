---
name: "kirimaspice"
aliases: ["KirimaSPICE"]
description: "C++23 SPICE simulator using SuiteSparse KLU for operating-point, DC sweep, transient, AC, noise, transfer-function and sensitivity analyses. Its transient-session/C interface supports electrical co-simulation through kirimasim-ams on a fixed-step grid, while the standalone CLI offers adaptive stepping; .PZ/.MC remain skipped and device-model coverage varies."
scope:
  simulation: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "The December 6 adaptive-step CLI selection and test commit credits Claude Code/Opus 5.5. Its executable option handling in src/parser/netlist_parser.cpp remains unchanged at the reviewed main revision."
  sources: ["activity", "parser"]
  reviewedAt: '2026-12-12'
access: "Public C++23 source under Apache-2.0 with LLVM exception; six BSIM4-derived files also retain ECL-2.0 notices. Requires CMake, SuiteSparse and documented dependencies. No GitHub release was published at review."
addedAt: "2026-11-28"
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical kirimaspice implementation"
    url: "https://github.com/kurochan001/kirimaspice"
    purpose: code
  - id: readme
    title: "Supported analyses, device models and reference-test boundaries"
    url: "https://github.com/kurochan001/kirimaspice/blob/9151d45c4a57e014fec1c0d60cdc56570ff27cc9/README.md"
  - id: activity
    title: "December 6 adaptive-step CLI selection and tests with Claude credit"
    url: "https://github.com/kurochan001/kirimaspice/commit/baf3f2d72cbae2adbeb5b21f586ecf0bde185739"
  - id: parser
    title: "Retained adaptive-step option handling in the netlist parser"
    url: "https://github.com/kurochan001/kirimaspice/blob/9151d45c4a57e014fec1c0d60cdc56570ff27cc9/src/parser/netlist_parser.cpp"
  - id: cli
    title: "Current CLI analysis execution and skipped-directive handling"
    url: "https://github.com/kurochan001/kirimaspice/blob/9151d45c4a57e014fec1c0d60cdc56570ff27cc9/src/main.cpp"
  - id: transient-session
    title: "Transient-session implementation for coordinated stepping and rollback"
    url: "https://github.com/kurochan001/kirimaspice/blob/9151d45c4a57e014fec1c0d60cdc56570ff27cc9/src/solvers/transient_session.cpp"
  - id: line-change
    title: "November 28 zero-frequency lossy-line stamping repair"
    url: "https://github.com/kurochan001/kirimaspice/commit/10a07a968364483019289eb008dfc0b5971ed006"
  - id: line
    title: "Lossy-line two-port implementation at the earlier reviewed revision"
    url: "https://github.com/kurochan001/kirimaspice/blob/1ed73318150dec94a0a1d57c8a7a6e5cf022c560/src/devices/tline_lossy.cpp"
  - id: line-tests
    title: "Executable transfer-function tests"
    url: "https://github.com/kurochan001/kirimaspice/blob/1ed73318150dec94a0a1d57c8a7a6e5cf022c560/tests/unit/test_transfer_function.cpp"
  - id: noise-change
    title: "November 28 CLI noise analysis integration"
    url: "https://github.com/kurochan001/kirimaspice/commit/3854fbd6e3cef140c96682f90a4ce0c605b357b5"
  - id: noise
    title: "Adjoint solver and input-source noise referral"
    url: "https://github.com/kurochan001/kirimaspice/blob/1ed73318150dec94a0a1d57c8a7a6e5cf022c560/src/solvers/noise_solver.cpp"
  - id: earlier-tests
    title: "November 23 device comparison fixture repair"
    url: "https://github.com/kurochan001/kirimaspice/commit/1a8a33472b555a534fd4b06cb21fd3a5327b80b5"
  - id: known-issues
    title: "Earlier documented limitations and reference comparison evidence"
    url: "https://github.com/kurochan001/kirimaspice/blob/1ed73318150dec94a0a1d57c8a7a6e5cf022c560/KNOWN_ISSUES.md"
  - id: ai-policy
    title: "Maintainer development policy"
    url: "https://github.com/kurochan001/kirimaspice/blob/1ed73318150dec94a0a1d57c8a7a6e5cf022c560/docs/spec/AI_POLICY.md"
  - id: related
    title: "Related independently maintained SystemVerilog simulator"
    url: "https://github.com/kurochan001/kirimasim"
  - id: related-ams
    title: "Separate implemented kirimasim-ams electrical co-simulation bridge"
    url: "https://github.com/kurochan001/kirimasim-ams"
  - id: bridge
    title: "Pinned kirimasim-ams scheduling and electrical bridge implementation"
    url: "https://github.com/kurochan001/kirimasim-ams/blob/533031e3006de679ade18dd5bfd6e4dc80c1927e/src/bridge.cpp"
  - id: bridge-tests
    title: "Pinned electrical co-simulation comparisons and misuse tests"
    url: "https://github.com/kurochan001/kirimasim-ams/blob/533031e3006de679ade18dd5bfd6e4dc80c1927e/tests/compare.py"
---

### Scope and limits

The CLI executes operating-point, DC-sweep, transient, AC, small-signal noise, transfer-function and sensitivity analyses: .SENS now runs, while .PZ and .MC remain examples of accepted directives whose analyses are warned about and skipped. Device/model coverage varies; supported compact-model paths and comparison fixtures do not establish comprehensive SPICE compatibility or oscillator periodic phase-noise analysis. No GitHub release was published at review. [Current overview](#source-readme) · [CLI implementation](#source-cli) · [Earlier limitations and reference caveats](#source-known-issues).

Simulation remains conventional numerical execution. The internal parser/model machinery does not independently establish Design, and kirimaspice does not supply a Verilog-A/Verilog-AMS language frontend. [Implementation](#source-code) · [Supported scope](#source-readme).

### Implementation

The C++23 implementation reads SPICE netlists and uses SuiteSparse KLU for electrical solving. Transient-session state and a C interface support coordinated advancement and rollback; ADC/DAC bridge elements and externally driven independent voltage sources support coupling to digital execution. The standalone CLI offers opt-in adaptive stepping, while the reviewed co-simulation session remains on a fixed-step grid. [Session implementation](#source-transient-session) · [CLI](#source-cli) · [Option handling](#source-parser) · [Interface overview](#source-readme).

Electrical co-simulation is implemented through the separate kirimasim-ams VPI plugin, which coordinates kirimaspice with kirimasim or Icarus Verilog 13. Its scheduler performs settled updates, rollback/replay and waveform observation. This is an implemented electrical bridge with fixed-step and signal-mapping limits, not a native Verilog-AMS frontend. [Bridge project](#source-related-ams) · [Pinned bridge source](#source-bridge) · [Bridge tests](#source-bridge-tests) · [Related digital simulator](#source-related).

### Maintenance evidence

November 23, 2026 device-card regression repairs and November 28 source-referred noise integration and zero-frequency lossy-line stamping corrections demonstrate follow-through after initial implementation. The earlier line implementation uses a finite-conductance wire approximation when series impedance vanishes, with executable transfer-function checks. [Device fixtures](#source-earlier-tests) · [Noise integration](#source-noise-change) · [Noise solver](#source-noise) · [Line correction](#source-line-change) · [Line implementation](#source-line) · [Transfer-function tests](#source-line-tests).

The current meaningful source checkpoint is baf3f2d72cbae2adbeb5b21f586ecf0bde185739, a reviewed main first-parent commit from December 6, 2026 at 05:55:21 UTC implementing adaptive-step CLI selection and tests. It records executable option/test work, not a release or removal of the bridge's fixed-step limitation. [Adaptive-step checkpoint](#source-activity) · [Session boundary](#source-transient-session).

### Development provenance

The December 6 commit credits Claude Code/Opus 5.5, and its adaptive-step option handling remains as the same src/parser/netlist_parser.cpp blob at the reviewed revision. That verified commit/file pair supports assisted development independently of runtime simulation. The earlier Claude Fable 5.2-credited line correction and its source/test references remain available as historical evidence; the maintainer policy alone is not the basis for the label. [Current credited contribution](#source-activity) · [Retained parser](#source-parser) · [Earlier credited correction](#source-line-change) · [Earlier implementation](#source-line) · [Earlier tests](#source-line-tests) · [Development policy](#source-ai-policy).

### Selection boundary

The standalone solver, compact-model paths and explicit ngspice comparisons provide a distinct simulation implementation; kirimasim-ams adds an independently maintained synchronization/rollback operation. The maintainer reports 1,669 passing CTest cases at an identified earlier revision, which is not independent reproduction or full device/model qualification. The catalog did not rerun upstream tests or numerical comparisons, and limited bridge fixtures do not establish transistor-level co-simulation qualification. Earlier reference-artifact caveats remain relevant when interpreting comparisons. [Reported checks and model limits](#source-readme) · [Earlier comparison caveats](#source-known-issues) · [Bridge implementation](#source-bridge) · [Bridge comparisons](#source-bridge-tests).
