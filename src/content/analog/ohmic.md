---
name: Ohmic
aliases:
  - ohmic
description: "Rust 32-crate SPICE, RF, direct Verilog-A/Verilog-AMS and TCAD circuit simulator with a browser schematic editor, deterministic optimization, tolerance ranking and fault analysis (ohmic optimize/rank/faults), and GDSII/OASIS parasitic extraction and LVS (ohmic extract/lvs). Early pre-1.0 limits apply: no DRC, no external OSDI or XSPICE code-model binaries, and no foundry signoff or silicon validation."
scope:
  design:
    ai: false
  simulation:
    ai: false
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.6 is co-credited on the December 25, 2026 commits optimizing transient integration and parabolic DC sweeps and adding swept-trigger tests, retained in crates/ohmic-engine/src/integrate.rs and crates/ohmic-session/tests/sweep.rs at v0.4.0.
  sources:
    - development-integrate
    - development-sweep
    - integrate-impl
  reviewedAt: '2027-01-02'
access: Dual MIT or Apache-2.0 Rust workspace (edition 2024, Rust >=1.88, published on crates.io as ohmic v0.5.0) with UCB BSIM, HICUM L2 and HiSIM2/HiSIM_HV third-party model notices; installs via cargo or runs in the browser WebAssembly app, while C99/C++20, Go and Python bindings build from source and external PDKs are required for SKY130/GF180MCU/SG13G2.
addedAt: '2027-01-02'
reviewedAt: '2027-01-02'
relations: []
sources:
  - id: code
    title: Canonical Ohmic Rust workspace
    url: https://github.com/CyberdyneCorp/ohmic
    purpose: code
  - id: official
    title: Official Ohmic browser schematic editor and WebAssembly simulator
    url: https://cyberdynecorp.github.io/ohmic/
    purpose: official
  - id: activity
    title: LVS diffusion-short, metal-slot and PDK extraction fixes
    url: https://github.com/CyberdyneCorp/ohmic/commit/ebb515329ab1ce7245e2a056893d3cf033fee880
  - id: release-0-4-0
    title: Ohmic version 0.4.0 release on GitHub
    url: https://github.com/CyberdyneCorp/ohmic/releases/tag/v0.4.0
  - id: development-integrate
    title: Claude Opus 5.6 co-credited transient integration and parabolic DC-sweep commit
    url: https://github.com/CyberdyneCorp/ohmic/commit/4496203b861469a1031d115cac5a10a98116741b
  - id: development-sweep
    title: Claude Opus 5.6 co-credited swept-trigger threshold and solver-branch test commit
    url: https://github.com/CyberdyneCorp/ohmic/commit/671b9066dea365546790804d12e29c7eb3f058ec
  - id: readme
    title: Project overview, analyses, models and CLI examples at v0.4.0
    url: https://github.com/CyberdyneCorp/ohmic/blob/c76443362d9b77d22b5e0e05cc035f74ffead971/README.md
  - id: cargo-workspace
    title: Rust edition 2024 31-crate workspace manifest at v0.4.0
    url: https://github.com/CyberdyneCorp/ohmic/blob/c76443362d9b77d22b5e0e05cc035f74ffead971/Cargo.toml
  - id: changelog
    title: Release changelog through version 0.4.0
    url: https://github.com/CyberdyneCorp/ohmic/blob/c76443362d9b77d22b5e0e05cc035f74ffead971/CHANGELOG.md
  - id: license-mit
    title: MIT license text (dual-licensed with Apache-2.0)
    url: https://github.com/CyberdyneCorp/ohmic/blob/c76443362d9b77d22b5e0e05cc035f74ffead971/LICENSE-MIT
  - id: bsim-notice
    title: Third-party compact-model license notices for BSIM ports
    url: https://github.com/CyberdyneCorp/ohmic/blob/c76443362d9b77d22b5e0e05cc035f74ffead971/crates/ohmic-bsim/NOTICE.md
  - id: integrate-impl
    title: Retained transient integration implementation at v0.4.0
    url: https://github.com/CyberdyneCorp/ohmic/blob/c76443362d9b77d22b5e0e05cc035f74ffead971/crates/ohmic-engine/src/integrate.rs
  - id: sweep-tests
    title: Retained swept-trigger regression tests at v0.4.0
    url: https://github.com/CyberdyneCorp/ohmic/blob/c76443362d9b77d22b5e0e05cc035f74ffead971/crates/ohmic-session/tests/sweep.rs
  - id: optimize-impl
    title: Deterministic CONORBIT/DE parameter optimization implementation
    url: https://github.com/CyberdyneCorp/ohmic/blob/c76443362d9b77d22b5e0e05cc035f74ffead971/crates/ohmic-session/src/optimize/mod.rs
  - id: extract-impl
    title: GDSII and OASIS parasitic extraction crate
    url: https://github.com/CyberdyneCorp/ohmic/blob/c76443362d9b77d22b5e0e05cc035f74ffead971/crates/ohmic-extract/src/lib.rs
  - id: lvs-impl
    title: Layout-versus-schematic verification crate
    url: https://github.com/CyberdyneCorp/ohmic/blob/c76443362d9b77d22b5e0e05cc035f74ffead971/crates/ohmic-lvs/src/lib.rs
  - id: veriloga-impl
    title: Source-level Verilog-A compact-model compiler crate
    url: https://github.com/CyberdyneCorp/ohmic/blob/c76443362d9b77d22b5e0e05cc035f74ffead971/crates/ohmic-veriloga/src/lib.rs
  - id: web-schematic
    title: Browser schematic editor module
    url: https://github.com/CyberdyneCorp/ohmic/blob/c76443362d9b77d22b5e0e05cc035f74ffead971/web/src/schematic/index.ts
  - id: release-0-5-0
    title: Ohmic version 0.5.0 release adding ohmic rank and ohmic faults
    url: https://github.com/CyberdyneCorp/ohmic/releases/tag/v0.5.0
  - id: v050-commit
    title: Version 0.5.0 release preparation across 32-crate workspace
    url: https://github.com/CyberdyneCorp/ohmic/commit/b8fb2060ec611308b13ca13887d53b3f0661a1f5
  - id: veriloga-source-commit
    title: Direct Verilog-A source reading in place of precompiled models
    url: https://github.com/CyberdyneCorp/ohmic/commit/20c48242ef16c8fc79fa01e6fc97472fd1a16d4c
  - id: maintenance-20270102
    title: Go bindings package and C API specifications, layouts and live-row callbacks
    url: https://github.com/CyberdyneCorp/ohmic/commit/053bafae83540b930145bd024b7b5d3f3a7879c4
---

### Scope and limits

Design covers the browser schematic editor (`web/src/schematic/index.ts`), specification checking over corners and tolerances, tolerance-sensitivity ranking (`ohmic rank`), open/short fault analysis (`ohmic faults`), and deterministic CONORBIT/differential-evolution parameter optimization (`ohmic optimize`, `ohmic_session::optimize`), including discrete E-series component selection. Simulation covers SPICE (`.op`, `.dc`, `.tran`, `.ac`, `.noise`, `.tf`, `.sens`, `.pz`, `.disto`, `.stb`), RF (S-parameters, `.pss`, `.hb`, `.pnoise`, `.pac`, `.env`, load-pull), direct source-read and compiled Verilog-A/Verilog-AMS, Verilog/SystemVerilog co-simulation, TCAD, IBIS and standard-cell characterization across CLI, TUI, HTTP server, C99/C++20, Go, Python and WebAssembly targets. Layout covers dedicated GDSII/OASIS extraction (`ohmic extract`) and layout-versus-schematic checks (`ohmic lvs`). All three stages use deterministic numerical and algorithmic implementations without runtime AI. [Overview](#source-readme) · [v0.5.0 release](#source-release-0-5-0) · [Optimizer](#source-optimize-impl) · [Extraction](#source-extract-impl) · [LVS](#source-lvs-impl) · [Schematic editor](#source-web-schematic).

Early pre-1.0 boundaries remain explicitly documented through v0.5.0: Ohmic does not provide DRC, does not load external OSDI or XSPICE `.cm` binary code models, breaks crate APIs and `snsave` state files between minor pre-1.0 versions, and has not been validated against measured boards or silicon or qualified for foundry signoff. External PDKs remain user-supplied for SKY130, GF180MCU and IHP SG13G2 workflows, and UCB BSIM, HICUM L2 and HiSIM2/HiSIM_HV ports carry separate third-party notices alongside the dual MIT/Apache-2.0 workspace license. Static source review did not build the workspace or reproduce any simulation, extraction or LVS runs. [v0.5.0 release](#source-release-0-5-0) · [Changelog](#source-changelog) · [MIT license](#source-license-mit) · [BSIM notice](#source-bsim-notice).

### Implementation

The Rust edition 2024 workspace (`Cargo.toml`, expanding to 32 crates by v0.5.0) separates linear algebra, compact device models (`ohmic-bsim`, `ohmic-hicum`, `ohmic-hisim`), source-level Verilog-A compilation and direct source reading (`ohmic-veriloga`), Verilog/Verilog-AMS event execution, TCAD, SPICE/RF engines (`ohmic-engine`, `ohmic-rf`), session optimization, ranking and fault analysis (`ohmic-session`), GDSII/OASIS extraction (`ohmic-extract`), LVS (`ohmic-lvs`), C99/C++20 FFI (`ohmic-capi`), Go and Python bindings, TUI, HTTP server and WebAssembly builds driving the browser schematic/waveform app. [Workspace manifest](#source-cargo-workspace) · [v0.5.0 commit](#source-v050-commit) · [Verilog-A crate](#source-veriloga-impl) · [Direct Verilog-A reading](#source-veriloga-source-commit) · [Go bindings commit](#source-maintenance-20270102) · [Browser app](#source-official).

### Maintenance evidence

First-parent `main` history reflects an intensive initial release burst across December 2026 and January 2027 advancing from `v0.4.0` (`c76443362d9b77d22b5e0e05cc035f74ffead971`, published 2027-01-01T20:57:02Z; preceded by LVS/extraction fix `ebb515329ab1ce7245e2a056893d3cf033fee880` on 2027-01-01T20:00:31Z) to `v0.5.0` (`b8fb2060ec611308b13ca13887d53b3f0661a1f5`, published 2027-01-02T00:44:24Z, expanding to a 32-crate workspace and adding `ohmic rank` and `ohmic faults`). Post-v0.5.0 `main` commits add direct Verilog-A source reading (`20c48242ef16c8fc79fa01e6fc97472fd1a16d4c`, 2027-01-02T06:06:49Z) and the latest reviewed meaningful first-parent checkpoint `053bafae83540b930145bd024b7b5d3f3a7879c4` (2027-01-02T09:01:59Z), adding a Go bindings package alongside C API specifications, layouts and live-run row callbacks. Earlier reviewed commits on December 25, 2026 (`4496203b861469a1031d115cac5a10a98116741b` and `671b9066dea365546790804d12e29c7eb3f058ec`) optimize transient stepping and DC sweeps and add swept-trigger solver tests. Because the public history spans a short burst across `2026-12`–`2027-01`, sustained multi-month maintenance remains to be observed in future reviews. [Latest meaningful checkpoint](#source-maintenance-20270102) · [Direct Verilog-A commit](#source-veriloga-source-commit) · [v0.5.0 release](#source-release-0-5-0) · [v0.5.0 commit](#source-v050-commit) · [v0.4.0 LVS/extraction checkpoint](#source-activity) · [v0.4.0 release](#source-release-0-4-0) · [Integration optimization commit](#source-development-integrate) · [Sweep test commit](#source-development-sweep).

### Development provenance

Merged commits on `main` carry explicit `Co-Authored-By: Claude Opus 5.6` trailers on retained executable Rust code. Commit `4496203b861469a1031d115cac5a10a98116741b` (2026-12-25T22:50:51Z) modifies transient integration and parabolic DC-sweep code retained in `crates/ohmic-engine/src/integrate.rs` at `v0.4.0`, and `671b9066dea365546790804d12e29c7eb3f058ec` (2026-12-25T22:56:09Z) adds executable swept-trigger tests retained in `crates/ohmic-session/tests/sweep.rs`. These verified retained code contributions establish `AI-ASSISTED` independently of conventional runtime Design, Simulation and Layout. [Integration commit](#source-development-integrate) · [Sweep test commit](#source-development-sweep) · [Retained integrator](#source-integrate-impl) · [Retained sweep tests](#source-sweep-tests).

### Selection boundary

Ohmic uniquely combines a source-level Rust SPICE/RF/Verilog-AMS/TCAD engine, browser WebAssembly schematic editor, deterministic specification optimization, tolerance ranking, fault analysis and GDSII/OASIS extraction and LVS crates in one dual-licensed workspace. The compressed release burst across `2026-12`–`2027-01` and pre-1.0 validation caveats are recorded explicitly rather than extrapolated into signoff readiness. Static source review only; no native or WebAssembly simulations, optimizations or LVS checks were executed. [Canonical workspace](#source-code) · [v0.5.0 release](#source-release-0-5-0) · [Latest meaningful checkpoint](#source-maintenance-20270102).
