---
name: kirimaspice
aliases:
  - KirimaSPICE
description: C++23 SPICE simulator using SuiteSparse KLU for operating-point, DC, transient, AC, noise, sensitivity, S-parameter, distortion, .PSS, Monte Carlo, worst-case and optimization analyses. Version 0.0.6 removes SSF output in favor of --raw-binary-out, adds opt-in OSDI 0.5 Verilog-A model loading, optional HDF5 archives and retryStep/1; early-development compatibility limits and fixed-step kirimasim-ams sessions remain.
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
access: Public C++23 source under Apache-2.0 with LLVM exception; six BSIM4-derived files also retain ECL-2.0 notices. Requires CMake, SuiteSparse and documented Linux or macOS build dependencies (v0.0.6 removes SSF and Zstandard, with optional -DKIRIMASPICE_WITH_OSDI=ON and -DKIRIMASPICE_WITH_HDF5=ON flags off by default). Version 0.0.6 is the latest source release, superseding v0.0.5.
addedAt: '2026-11-28'
reviewedAt: '2027-01-02'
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
  - id: release-v003
    title: kirimaspice version 0.0.3 release with expanded netlist and BSIM4 support
    url: https://github.com/kurochan001/kirimaspice/releases/tag/v0.0.3
  - id: maintenance-20261226
    title: Control-block comment parsing fix and executable tests
    url: https://github.com/kurochan001/kirimaspice/commit/dc49839ba43046e374c0f1db2378159e9b60b7fb
  - id: bsim4-tangent-stamp
    title: BSIM4 transient tangent stamping optimization
    url: https://github.com/kurochan001/kirimaspice/commit/44f70dc2f54e8325d51aa88bd2f9da7386c660c6
  - id: overview-v003
    title: Version 0.0.3 analysis coverage, device parameters and benchmark boundaries
    url: https://github.com/kurochan001/kirimaspice/blob/b46b89c49a24c6d9aa7f4ceadc624472444a1d26/README.md
  - id: release-v004
    title: kirimaspice version 0.0.4 release with control commands, Level-2 JFET and JSON inspect
    url: https://github.com/kurochan001/kirimaspice/releases/tag/v0.0.4
  - id: release-v004-commit
    title: Version 0.0.4 release commit on main
    url: https://github.com/kurochan001/kirimaspice/commit/2a3af3940aff2430e7abccd6b24392309d24eb22
  - id: maintenance-20261227
    title: Source line numbers in missing-element and subcircuit error diagnostics
    url: https://github.com/kurochan001/kirimaspice/commit/78fa4c7265e901c3e8c6231f888c1c934c3d2285
  - id: overview-v004
    title: Version 0.0.4 analysis coverage, inspect CLI and status overview
    url: https://github.com/kurochan001/kirimaspice/blob/86d9de7ae0b711b2bb613b47f86ea977416c8823/README.md
  - id: release-v005
    title: kirimaspice version 0.0.5 release with --stdin inspect, --control=stdio and raw noise/nested-DC output
    url: https://github.com/kurochan001/kirimaspice/releases/tag/v0.0.5
  - id: maintenance-20261229
    title: Remove SSF output writer and Zstandard build dependency
    url: https://github.com/kurochan001/kirimaspice/commit/364bcf6cdd8e04afbf0d0d5322b659565de794a7
  - id: release-v006
    title: kirimaspice version 0.0.6 release removing SSF for --raw-binary-out and adding opt-in OSDI 0.5
    url: https://github.com/kurochan001/kirimaspice/releases/tag/v0.0.6
  - id: maintenance-20261231
    title: Release kirimaspice version 0.0.6 on main
    url: https://github.com/kurochan001/kirimaspice/commit/523f236df8b1ad16f31d94c50bc2ccb109cf1e9b
---

### Scope and limits

The CLI executes operating-point, DC-sweep, transient, AC, small-signal noise, transfer-function, sensitivity, bounded pole-zero, S-parameter (`.SP` with Touchstone export), distortion (`.DISTO`), `.PSS`, Monte Carlo (`.MC`), worst-case (`.WCASE`) and optimization (`.OPTIMIZE`) analyses. Version 0.0.6 removes the legacy SSF output format in favor of `--raw-binary-out` (while retaining `-o` for CSV/Touchstone base names), adds opt-in experimental Verilog-A model loading through OSDI 0.5 (`-DKIRIMASPICE_WITH_OSDI=ON`, `--osdi` for externally compiled OpenVAF libraries), adds `.PSS` single-period and complex AC raw output, adds optional HDF5 archives (`-DKIRIMASPICE_WITH_HDF5=ON`) and exposes `retryStep/1` for host-driven transient-step retries, building on v0.0.5's `--stdin` JSON inspect, `--control=stdio` and `--set`/`--probe`/`--result` CLI options. Pole-zero execution remains bounded to supported circuits, 0.x interfaces and file formats may still change, OSDI and HDF5 are off by default, and early-development device/model coverage and comparison fixtures do not establish comprehensive SPICE compatibility or oscillator periodic phase-noise analysis. [Version 0.0.6 release](#source-release-v006) · [Version 0.0.5 release](#source-release-v005) · [Version 0.0.4 overview](#source-overview-v004) · [Version 0.0.4 release](#source-release-v004) · [CLI implementation](#source-cli) · [Earlier limitations and reference caveats](#source-known-issues).

Simulation remains conventional numerical execution. The internal parser/model machinery does not independently establish Design, and opt-in OSDI 0.5 loads externally compiled OpenVAF libraries rather than supplying a built-in Verilog-A/Verilog-AMS language frontend. [Implementation](#source-code) · [Version 0.0.6 release](#source-release-v006) · [Supported scope](#source-readme).

### Implementation

The C++23 implementation reads SPICE netlists and uses SuiteSparse KLU for electrical solving. Transient-session state and a C interface support coordinated advancement, rollback and `retryStep/1` host retries; ADC/DAC bridge elements and externally driven independent voltage sources support coupling to digital execution. The standalone CLI offers opt-in adaptive stepping, `--stdin` JSON netlist inspection, `--control=stdio` interactive transient control and `--raw-binary-out` waveform writing, while the reviewed co-simulation session remains on a fixed-step grid. Versions 0.0.3 through 0.0.6 add BSIM3/BSIM4 tangent stamping and once-per-step linear device stamping (author-reported ~3x faster BSIM transients), Level-2 JFET modeling, expanded `.control` commands, source-line error reporting, raw noise/nested-DC/complex-AC/`.PSS` output, removal of the legacy SSF writer and Zstandard dependency, and opt-in OSDI 0.5 and HDF5 builds. [Session implementation](#source-transient-session) · [Version 0.0.6 release](#source-release-v006) · [Version 0.0.6 commit](#source-maintenance-20261231) · [Version 0.0.5 release](#source-release-v005) · [December 29 SSF removal](#source-maintenance-20261229) · [Version 0.0.4 release](#source-release-v004) · [BSIM4 tangent stamping](#source-bsim4-tangent-stamp) · [CLI](#source-cli) · [Option handling](#source-parser).

Electrical co-simulation is implemented through the separate kirimasim-ams VPI plugin, which coordinates kirimaspice with kirimasim or Icarus Verilog 13. Its scheduler performs settled updates, rollback/replay and waveform observation. This is an implemented electrical bridge with fixed-step and signal-mapping limits, not a native Verilog-AMS frontend. [Bridge project](#source-related-ams) · [Pinned bridge source](#source-bridge) · [Bridge tests](#source-bridge-tests) · [Related digital simulator](#source-related).

### Maintenance evidence

The latest reviewed meaningful first-parent checkpoint on `main` is `523f236df8b1ad16f31d94c50bc2ccb109cf1e9b` (2026-12-31T00:46:57Z), releasing `v0.0.6` (published 2026-12-31T02:12:15Z) with SSF removed in favor of `--raw-binary-out`, opt-in OSDI 0.5 Verilog-A model loading, `.PSS`/complex-AC raw output, optional HDF5 archives and `retryStep/1`. This follows directly from the December 29 SSF/Zstandard removal (`364bcf6cdd8e04afbf0d0d5322b659565de794a7`, 2026-12-29T05:55:40Z), `v0.0.5` (December 28, 2026, 14:46:24 UTC) and `v0.0.4` (December 27, 2026). [Latest meaningful checkpoint](#source-maintenance-20261231) · [Version 0.0.6 release](#source-release-v006) · [December 29 checkpoint](#source-maintenance-20261229) · [Version 0.0.5 release](#source-release-v005) · [Version 0.0.4 release](#source-release-v004) · [Version 0.0.4 commit](#source-release-v004-commit) · [December 27 checkpoint](#source-maintenance-20261227) · [Version 0.0.4 overview](#source-overview-v004).

This continues directly from v0.0.3 (December 26, 2026, checkpoint `dc49839ba43046e374c0f1db2378159e9b60b7fb`), v0.0.2 (December 24, 2026), December 25 `.control wrdata` work (`5e66ba1086b6abf7883535ceb89072491f7d31bd`), v0.0.1 (December 20, 2026), December 6 adaptive-step CLI selection (`baf3f2d72cbae2adbeb5b21f586ecf0bde185739`), and November 23–28 device-fixture, noise-solver and lossy-line corrections. [Version 0.0.3 release](#source-release-v003) · [December 26 checkpoint](#source-maintenance-20261226) · [Version 0.0.2 release](#source-release-v002) · [December 25 checkpoint](#source-maintenance-20261225) · [Earlier v0.0.1 release](#source-release-current) · [Adaptive-step checkpoint](#source-activity) · [Device fixtures](#source-earlier-tests) · [Noise integration](#source-noise-change) · [Line correction](#source-line-change) · [Fourier correction](#source-fourier-exit) · [Comment parsing](#source-end-comments).

### Development provenance

The December 6 commit credits Claude Code/Opus 5.5, and its adaptive-step option handling remains in `src/parser/netlist_parser.cpp`. That verified commit/file pair supports assisted development independently of runtime simulation; both the December 29 SSF-removal commit (`364bcf6cdd8e04afbf0d0d5322b659565de794a7`) and the December 31 `v0.0.6` release commit (`523f236df8b1ad16f31d94c50bc2ccb109cf1e9b`) also carry `Assisted-by: Codex:GPT-6` trailers alongside maintainer approval. The earlier Claude Fable 5.2-credited line correction and its source/test references remain available as historical evidence; the maintainer policy alone is not the basis for the label. [Current credited contribution](#source-activity) · [Retained parser](#source-parser) · [Version 0.0.6 commit](#source-maintenance-20261231) · [December 29 cleanup commit](#source-maintenance-20261229) · [Earlier credited correction](#source-line-change) · [Earlier implementation](#source-line) · [Earlier tests](#source-line-tests) · [Development policy](#source-ai-policy).

### Selection boundary

The standalone solver, compact-model paths, opt-in OSDI 0.5 loading and explicit ngspice comparisons provide a distinct simulation implementation; kirimasim-ams adds an independently maintained synchronization/rollback operation. Upstream test counts, BSIM-CMG OSDI checks and ~3x BSIM transient speedups are author-reported; the catalog did not rerun upstream tests or numerical comparisons, and limited bridge fixtures do not establish transistor-level co-simulation qualification. [Version 0.0.6 release](#source-release-v006) · [Version 0.0.5 release](#source-release-v005) · [Version 0.0.4 overview](#source-overview-v004) · [Earlier v0.0.3 overview](#source-overview-v003) · [Reported checks and model limits](#source-readme) · [Earlier comparison caveats](#source-known-issues) · [Bridge implementation](#source-bridge) · [Bridge comparisons](#source-bridge-tests).
