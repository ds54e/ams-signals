---
name: EEspice
aliases: []
description: C++ SPICE-compatible circuit simulator supporting operating-point, DC, AC, transient and batch-sweep analyses with OpenMP graph-colored parallel BSIM4.8.2 evaluation and SuiteSparse KLU, Armadillo or SuperLU linear solvers. Targets BSIM4.8.2 and basic circuit elements rather than comprehensive ngspice/PDK compatibility or Verilog-A/OSDI compact models.
scope:
  simulation:
    ai: false
access: MIT-licensed C++ source with ECL-2.0 BSIM4.8.2 device code; runs via the provided Docker workflow or a native CMake build requiring Armadillo, SuiteSparse, SuperLU and OpenBLAS, plus optional Python/matplotlib for plotting.
addedAt: '2026-12-29'
reviewedAt: '2026-12-29'
relations: []
sources:
  - id: code
    title: Canonical EEspice implementation
    url: https://github.com/eelab-dev/EEspice
    purpose: code
  - id: official
    title: Official EEspice website and documentation
    url: https://eespice.eelab.dev/
    purpose: official
  - id: paper
    title: EEspice parallel circuit simulation preprint (Bao and Chitnis, 2026)
    url: https://arxiv.org/abs/2604.03079
    purpose: paper
  - id: activity
    title: Python binary .raw plotting CLI integration and test script
    url: https://github.com/eelab-dev/EEspice/commit/05236d19b8d1a35810ef818118a1c28f462a77c4
  - id: cli-output
    title: CLI output path and ASCII/binary format control flags
    url: https://github.com/eelab-dev/EEspice/commit/bbd472f748fe3c63c6cb872a3fee117ec707fd11
  - id: earlier-omp-coloring
    title: OpenMP thread configuration and BSIM4 graph coloring in CKTsetup
    url: https://github.com/eelab-dev/EEspice/commit/733d3ac440b3eb6def42e810dbafe1248be82bb8
  - id: readme
    title: Build workflow, CLI flags and batch-simulation overview at reviewed head
    url: https://github.com/eelab-dev/EEspice/blob/44f485fed1c49b9dec525d3a15b720a1658e23b0/readme.md
  - id: graph-coloring
    title: Graph coloring scheduler for race-free parallel device stamping
    url: https://github.com/eelab-dev/EEspice/blob/44f485fed1c49b9dec525d3a15b720a1658e23b0/src/color.hpp
  - id: bsim4-omp
    title: OpenMP-parallel BSIM4.8.2 device load routine
    url: https://github.com/eelab-dev/EEspice/blob/44f485fed1c49b9dec525d3a15b720a1658e23b0/src/bsim4v82/bsim4v82load/bsim4v82loadomp.hpp
  - id: eespice-cli
    title: Main C++ simulator entry point and CLI flag handling
    url: https://github.com/eelab-dev/EEspice/blob/44f485fed1c49b9dec525d3a15b720a1658e23b0/src/eespice.cpp
  - id: klu-solver
    title: SuiteSparse KLU sparse direct linear solver wrapper
    url: https://github.com/eelab-dev/EEspice/blob/44f485fed1c49b9dec525d3a15b720a1658e23b0/src/klusolver.hpp
  - id: license
    title: MIT license for original EEspice source code
    url: https://github.com/eelab-dev/EEspice/blob/44f485fed1c49b9dec525d3a15b720a1658e23b0/LICENSE
  - id: bsim4-license
    title: ECL-2.0 license notice for BSIM4.8.2 device model code
    url: https://github.com/eelab-dev/EEspice/blob/44f485fed1c49b9dec525d3a15b720a1658e23b0/src/bsim4v82/LICENSE.txt
  - id: copilot-netlists
    title: Static netlist-only commit carrying Copilot co-author trailer
    url: https://github.com/eelab-dev/EEspice/commit/1bc70df4164be072022a6aa15a793d29a1d62da0
---

### Scope and limits

Simulation covers conventional C++ SPICE-compatible circuit execution for operating-point, DC, AC, transient and parametric batch-sweep analyses using OpenMP-parallel BSIM4.8.2 evaluation and sparse direct linear solvers. Batch sweeps iterate component value ranges or lists from netlist syntax without performing closed-loop circuit sizing or optimization, so Design and Layout are not assigned, and all simulation operations are conventional numerical methods. [Overview](#source-readme) · [CLI entry point](#source-eespice-cli) · [Preprint](#source-paper).

Device coverage focuses on BSIM4.8.2 MOSFETs and basic linear/source elements rather than full ngspice/foundry-PDK deck compatibility, behavioral `.control` scripting or Verilog-A/OSDI compact-model loading. Native builds require Armadillo, SuiteSparse, SuperLU and OpenBLAS (with an optional Python/matplotlib environment for `.raw` plotting), while the repository recommends its Docker wrapper for reproducible dependency setup. Static source review did not compile the simulator, run benchmark netlists or independently verify accuracy or parallel speedups reported in the preprint. [License](#source-license) · [BSIM4 license](#source-bsim4-license) · [Website](#source-official).

### Implementation

The simulator parses SPICE-style netlists and drives MNA assembly and nonlinear iteration from `src/eespice.cpp`, writing either ngspice-compatible binary `.raw` files (single multi-plot files for batches) or ASCII CSV outputs controlled by `-o`/`-f` CLI flags. To avoid race conditions during multithreaded matrix stamping, `src/color.hpp` partitions BSIM4.8.2 instances by graph coloring so `src/bsim4v82/bsim4v82load/bsim4v82loadomp.hpp` evaluates same-color transistors concurrently with OpenMP. Linear solves dispatch through SuiteSparse KLU (`src/klusolver.hpp`) alongside Armadillo and SuperLU backends, and `helper/plot_raw.py` renders PNG plots from binary waveforms when invoked via `./eespice.sh run --plot`. [Graph coloring](#source-graph-coloring) · [Parallel BSIM4 load](#source-bsim4-omp) · [KLU solver](#source-klu-solver) · [CLI entry point](#source-eespice-cli).

### Maintenance evidence

First-parent `main` history spans distinct development periods from late 2025 into May 2026. The November 7, 2025 checkpoint (`733d3ac440b3eb6def42e810dbafe1248be82bb8`) configures OpenMP thread counts and BSIM4 graph coloring inside `CKTsetup`. On May 6, 2026, `bbd472f748fe3c63c6cb872a3fee117ec707fd11` (01:29:59Z) implements `-o`/`-f` CLI output controls in `src/eespice.cpp` and deprecates the legacy `.output` directive, followed by the latest reviewed meaningful first-parent checkpoint `05236d19b8d1a35810ef818118a1c28f462a77c4` (2026-05-06T01:47:00Z), adding `helper/plot_raw.py`, `--plot` CLI wiring and `test_python_plot.sh`. The subsequent HEAD commit `44f485fed1c49b9dec525d3a15b720a1658e23b0` (2026-05-06T17:12:25Z) updates `readme.md` only and is skipped as non-executable. [Earlier OpenMP checkpoint](#source-earlier-omp-coloring) · [CLI output commit](#source-cli-output) · [Latest meaningful checkpoint](#source-activity).

### Development provenance

No `AI-ASSISTED` label is assigned. History inspection found a single commit carrying an AI co-author trailer (`1bc70df4164be072022a6aa15a793d29a1d62da0`, April 24, 2026, `Co-authored-by: Copilot`), which modifies only 19 static `.cir` benchmark netlist files under `Netlist/` with no C++, build or test-script logic. Static input decks without executable code do not qualify under the shared provenance policy. [Static netlist commit](#source-copilot-netlists) · [Canonical implementation](#source-code).

### Selection boundary

EEspice provides a compact, MIT-licensed C++ SPICE engine pairing OpenMP graph-colored BSIM4.8.2 stamping with SuiteSparse KLU/Armadillo/SuperLU linear solvers and a companion 2026 preprint, distinct from monolithic legacy simulators and larger multi-model Rust/C++ workbenches. Static source review only; no runtime benchmarks or SPICE accuracy comparisons were reproduced. [Canonical implementation](#source-code) · [Preprint](#source-paper).
