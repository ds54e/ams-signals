---
name: kirimaspice
aliases:
  - KirimaSPICE
description: C++23 SPICE simulator using SuiteSparse KLU for operating-point, DC, transient, AC, noise, sensitivity, S-parameter, distortion, Monte Carlo, worst-case and optimization analyses. Its standalone CLI adds BSIM3v3.3 and adaptive stepping while the separate kirimasim-ams bridge uses fixed-step sessions; early-development device coverage and compatibility limits remain.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: The December 6 adaptive-step CLI selection and test commit credits Claude Code/Opus 5.5. Its executable option handling in src/parser/netlist_parser.cpp remains unchanged at the reviewed main revision.
  sources:
    - activity
    - parser
  reviewedAt: '2026-12-12'
access: Public C++23 source under Apache-2.0 with LLVM exception; six BSIM4-derived files also retain ECL-2.0 notices. Requires CMake, SuiteSparse and documented dependencies. Version 0.0.2 is the latest source release, correcting silent-result faults from v0.0.1.
addedAt: '2026-11-28'
reviewedAt: '2026-12-25'
sources:
  - id: code
    title: Canonical kirimaspice implementation
    url: https://github.com/kurochan001/kirimaspice
    purpose: code
  - id: readme
    title: Supported analyses, device models and reference-test boundaries
    url: https://github.com/kurochan001/kirimaspice/blob/9151d45c4a57e014fec1c0d60cdc56570ff27cc9/README.md
  - id: activity
    title: December 6 adaptive-step CLI selection and tests with Claude credit
    url: https://github.com/kurochan001/kirimaspice/commit/baf3f2d72cbae2adbeb5b21f586ecf0bde185739
  - id: parser
    title: Retained adaptive-step option handling in the netlist parser
    url: https://github.com/kurochan001/kirimaspice/blob/9151d45c4a57e014fec1c0d60cdc56570ff27cc9/src/parser/netlist_parser.cpp
  - id: cli
    title: Current CLI analysis execution and skipped-directive handling
    url: https://github.com/kurochan001/kirimaspice/blob/9151d45c4a57e014fec1c0d60cdc56570ff27cc9/src/main.cpp
  - id: transient-session
    title: Transient-session implementation for coordinated stepping and rollback
    url: https://github.com/kurochan001/kirimaspice/blob/9151d45c4a57e014fec1c0d60cdc56570ff27cc9/src/solvers/transient_session.cpp
  - id: line-change
    title: November 28 zero-frequency lossy-line stamping repair
    url: https://github.com/kurochan001/kirimaspice/commit/10a07a968364483019289eb008dfc0b5971ed006
  - id: line
    title: Lossy-line two-port implementation at the earlier reviewed revision
    url: https://github.com/kurochan001/kirimaspice/blob/1ed73318150dec94a0a1d57c8a7a6e5cf022c560/src/devices/tline_lossy.cpp
  - id: line-tests
    title: Executable transfer-function tests
    url: https://github.com/kurochan001/kirimaspice/blob/1ed73318150dec94a0a1d57c8a7a6e5cf022c560/tests/unit/test_transfer_function.cpp
  - id: noise-change
    title: November 28 CLI noise analysis integration
    url: https://github.com/kurochan001/kirimaspice/commit/3854fbd6e3cef140c96682f90a4ce0c605b357b5
  - id: noise
    title: Adjoint solver and input-source noise referral
    url: https://github.com/kurochan001/kirimaspice/blob/1ed73318150dec94a0a1d57c8a7a6e5cf022c560/src/solvers/noise_solver.cpp
  - id: earlier-tests
    title: November 23 device comparison fixture repair
    url: https://github.com/kurochan001/kirimaspice/commit/1a8a33472b555a534fd4b06cb21fd3a5327b80b5
  - id: known-issues
    title: Earlier documented limitations and reference comparison evidence
    url: https://github.com/kurochan001/kirimaspice/blob/1ed73318150dec94a0a1d57c8a7a6e5cf022c560/KNOWN_ISSUES.md
  - id: ai-policy
    title: Maintainer development policy
    url: https://github.com/kurochan001/kirimaspice/blob/1ed73318150dec94a0a1d57c8a7a6e5cf022c560/docs/spec/AI_POLICY.md
  - id: related
    title: Related independently maintained SystemVerilog simulator
    url: https://github.com/kurochan001/kirimasim
  - id: related-ams
    title: Separate implemented kirimasim-ams electrical co-simulation bridge
    url: https://github.com/kurochan001/kirimasim-ams
  - id: bridge
    title: Pinned kirimasim-ams scheduling and electrical bridge implementation
    url: https://github.com/kurochan001/kirimasim-ams/blob/533031e3006de679ade18dd5bfd6e4dc80c1927e/src/bridge.cpp
  - id: bridge-tests
    title: Pinned electrical co-simulation comparisons and misuse tests
    url: https://github.com/kurochan001/kirimasim-ams/blob/533031e3006de679ade18dd5bfd6e4dc80c1927e/tests/compare.py
  - id: maintenance-current
    title: Statz parallel-device gate-pole regression
    url: https://github.com/kurochan001/kirimaspice/commit/f8293ce177cbc2b7c6bd7efb227787efa4862faf
  - id: release-current
    title: First regular kirimaspice version 0.0.1 release
    url: https://github.com/kurochan001/kirimaspice/releases/tag/v0.0.1
  - id: release-implementation
    title: Version 0.0.1 release implementation
    url: https://github.com/kurochan001/kirimaspice/commit/d7389e305ecd79df21d5043aa2c86240fa93b069
  - id: statz-junctions
    title: Both Statz Schottky gate junctions
    url: https://github.com/kurochan001/kirimaspice/commit/d9ffba1cb6d6478c4138922671970a3152548ed2
  - id: fourier-exit
    title: Failed Fourier analyses return failure after waveform output
    url: https://github.com/kurochan001/kirimaspice/commit/cf9d7895817e0e385894447a642aac17d9599e57
  - id: overview-current
    title: Current analysis coverage and model comparison boundaries
    url: https://github.com/kurochan001/kirimaspice/blob/3acd83d0c787d3765cdfb4850352aa6714bd6b75/README.md
  - id: end-comments
    title: Dollar and double-slash netlist comment parsing
    url: https://github.com/kurochan001/kirimaspice/commit/4bf3a2c5723cfcd34102d0104b51a424891564a2
  - id: release-v002
    title: kirimaspice version 0.0.2 release with BSIM3v3.3 and CLI analyses
    url: https://github.com/kurochan001/kirimaspice/releases/tag/v0.0.2
  - id: maintenance-20261225
    title: Control wrdata signal table export and CLI tests
    url: https://github.com/kurochan001/kirimaspice/commit/5e66ba1086b6abf7883535ceb89072491f7d31bd
  - id: overview-20261225
    title: Version 0.0.2 analysis coverage and current status overview
    url: https://github.com/kurochan001/kirimaspice/blob/5e66ba1086b6abf7883535ceb89072491f7d31bd/README.md
---

### Scope and limits

The CLI executes operating-point, DC-sweep, transient, AC, small-signal noise, transfer-function, sensitivity, bounded pole-zero, S-parameter (`.SP` with Touchstone export), distortion (`.DISTO`), Monte Carlo (`.MC`), worst-case (`.WCASE`) and optimization (`.OPTIMIZE`) analyses. Version 0.0.2 supersedes the earlier v0.0.1 CLI limitations where `.MC` and `.DISTO` were skipped, and adds BSIM3v3.3 (levels 8 and 49). Pole-zero execution remains bounded to supported circuits, and early-development device/model coverage and comparison fixtures do not establish comprehensive SPICE compatibility or oscillator periodic phase-noise analysis. [Current coverage](#source-overview-20261225) · [Version 0.0.2 release](#source-release-v002) · [Earlier overview](#source-overview-current) · [CLI implementation](#source-cli) · [Earlier limitations and reference caveats](#source-known-issues).

Simulation remains conventional numerical execution. The internal parser/model machinery does not independently establish Design, and kirimaspice does not supply a Verilog-A/Verilog-AMS language frontend. [Implementation](#source-code) · [Supported scope](#source-readme).

### Implementation

The C++23 implementation reads SPICE netlists and uses SuiteSparse KLU for electrical solving. Transient-session state and a C interface support coordinated advancement and rollback; ADC/DAC bridge elements and externally driven independent voltage sources support coupling to digital execution. The standalone CLI offers opt-in adaptive stepping, while the reviewed co-simulation session remains on a fixed-step grid. [Session implementation](#source-transient-session) · [CLI](#source-cli) · [Option handling](#source-parser) · [Interface overview](#source-readme).

Electrical co-simulation is implemented through the separate kirimasim-ams VPI plugin, which coordinates kirimaspice with kirimasim or Icarus Verilog 13. Its scheduler performs settled updates, rollback/replay and waveform observation. This is an implemented electrical bridge with fixed-step and signal-mapping limits, not a native Verilog-AMS frontend. [Bridge project](#source-related-ams) · [Pinned bridge source](#source-bridge) · [Bridge tests](#source-bridge-tests) · [Related digital simulator](#source-related).

### Maintenance evidence

Version 0.0.2 was published December 24, 2026 (15:00:11 UTC), correcting five silent-wrong-result faults from v0.0.1 (OpenMP race in `.AC` with `B`/POLY sources, partial-brace expression parsing, `.FUNC` shadowing by built-ins, dropped repeated `.DC`/`.TRAN`/`.AC` directives and ignored `M` multipliers on `X` subcircuits) while adding BSIM3v3.3 (levels 8/49), `.SP` S-parameters with Touchstone export, CLI `.DISTO`, `.MC`, `.WCASE` and `.OPTIMIZE`. Post-v0.0.2 December 25 `main` commits add any-terminal element current outputs (`i(R1)`, `id(M1)`, `@m1[id]`, `.PROBE`), chained `.MEASURE` references, `par('...')` and bare expression printing, extended `PWL`/`AM` sources, piecewise-linear diodes, PSpice/LTspice compatibility parameters and `.control wrdata` table export at first-parent checkpoint `5e66ba1086b6abf7883535ceb89072491f7d31bd` (2026-12-25T13:25:24Z). [Version 0.0.2 release](#source-release-v002) · [Latest checkpoint](#source-maintenance-20261225) · [Current overview](#source-overview-20261225).

Earlier regular source release v0.0.1 was published December 20 at 04:01:53 UTC from d7389e305ecd79df21d5043aa2c86240fa93b069, following the v0.0.0 prerelease, with Level-1 MOS bulk-diode conduction, DC-sweep hysteresis preservation and subcircuit parameter evaluation fixes, followed by Statz MESFET Schottky gate-junction work and the December 20 parallel-device gate-pole regression at `f8293ce177cbc2b7c6bd7efb227787efa4862faf`. [Earlier v0.0.1 release](#source-release-current) · [Release commit](#source-release-implementation) · [Gate junctions](#source-statz-junctions) · [Earlier regression](#source-maintenance-current).

November 23, 2026 device-card regression repairs and November 28 source-referred noise integration and zero-frequency lossy-line stamping corrections demonstrate follow-through after initial implementation. The earlier line implementation uses a finite-conductance wire approximation when series impedance vanishes, with executable transfer-function checks. [Device fixtures](#source-earlier-tests) · [Noise integration](#source-noise-change) · [Noise solver](#source-noise) · [Line correction](#source-line-change) · [Line implementation](#source-line) · [Transfer-function tests](#source-line-tests).

The earlier meaningful source checkpoint is baf3f2d72cbae2adbeb5b21f586ecf0bde185739, a reviewed main first-parent commit from December 6, 2026 at 05:55:21 UTC implementing adaptive-step CLI selection and tests. It records executable option/test work, not a release or removal of the bridge's fixed-step limitation. [Adaptive-step checkpoint](#source-activity) · [Session boundary](#source-transient-session).

Post-tag CLI work returns failure after preserving available transient outputs when Fourier evaluation fails; dollar and double-slash end-comment parsing corrections are also subsequent work. [Fourier correction](#source-fourier-exit) · [Comment parsing](#source-end-comments).

### Development provenance

The December 6 commit credits Claude Code/Opus 5.5, and its adaptive-step option handling remains as the same src/parser/netlist_parser.cpp blob at the reviewed revision. That verified commit/file pair supports assisted development independently of runtime simulation. The earlier Claude Fable 5.2-credited line correction and its source/test references remain available as historical evidence; the maintainer policy alone is not the basis for the label. [Current credited contribution](#source-activity) · [Retained parser](#source-parser) · [Earlier credited correction](#source-line-change) · [Earlier implementation](#source-line) · [Earlier tests](#source-line-tests) · [Development policy](#source-ai-policy).

### Selection boundary

The standalone solver, compact-model paths and explicit ngspice comparisons provide a distinct simulation implementation; kirimasim-ams adds an independently maintained synchronization/rollback operation. The maintainer reports 1,669 passing CTest cases at an identified earlier revision, which is not independent reproduction or full device/model qualification. The catalog did not rerun upstream tests or numerical comparisons, and limited bridge fixtures do not establish transistor-level co-simulation qualification. Earlier reference-artifact caveats remain relevant when interpreting comparisons. [Reported checks and model limits](#source-readme) · [Earlier comparison caveats](#source-known-issues) · [Bridge implementation](#source-bridge) · [Bridge comparisons](#source-bridge-tests).
