---
name: Thevenin
aliases:
  - thevenin
description: BSD-3-Clause Rust SPICE simulator workspace targeting native and WebAssembly builds with faer sparse MNA, BSIM1–4, BSIM3SOI, HiSIM2, VBIC95 and VDMOS devices, and .op, .dc, .ac, .tran, .noise, .pz and .sens analyses. Excludes Verilog-A/OSDI models, .disto and .pss analyses, HSPICE/PSPICE dialects and dynamic XSPICE .cm code models.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 4.6 is co-credited on the merged March 22, 2026 commit implementing two-phase NrMode (MODEINITJCT/MODEINITFLOAT) Newton-Raphson junction initialization across device models, retained in thevenin/src/newton.rs at the reviewed head.
  sources:
    - development-nr-mode
    - newton-solver
  reviewedAt: '2026-12-29'
access: BSD-3-Clause Rust workspace (edition 2024, published as 12 crates on crates.io); builds for native or wasm32 via Rust/Cargo or the provided Nix flake, with the ngspice-upstream submodule required for the regression harness.
addedAt: '2026-12-29'
reviewedAt: '2026-12-29'
relations: []
sources:
  - id: code
    title: Canonical Thevenin Rust workspace
    url: https://github.com/cramt/thevenin
    purpose: code
  - id: official
    title: Official Thevenin Rust crate API documentation on docs.rs
    url: https://docs.rs/thevenin/latest/thevenin/
    purpose: official
  - id: activity
    title: Nix flake CI devShell migration and Rust/Clippy 1.100 device fixes
    url: https://github.com/cramt/thevenin/commit/3b399893e63cd6618b254aabaaa0e0363f6531f5
  - id: release-0-5-0
    title: Thevenin version 0.5.0 release on GitHub
    url: https://github.com/cramt/thevenin/releases/tag/thevenin-v0.5.0
  - id: dos-guards
    title: Stack-overflow DoS recursion guards and regression tests
    url: https://github.com/cramt/thevenin/commit/eea14c7614ecc16dbe8a1f451a2ff7fc5b0eea75
  - id: ngspice-convergence
    title: ngspice-upstream sync, .param B-sources and @dev[i] current vectors
    url: https://github.com/cramt/thevenin/commit/a0df4a1b8c5d5e52e7b8863c11211fa9469f6570
  - id: development-nr-mode
    title: Claude Opus 4.6 co-credited two-phase NrMode Newton-Raphson commit
    url: https://github.com/cramt/thevenin/commit/9ad0757f7955518c3f6a64e2fee7d8128e2dda14
  - id: development-test-macro
    title: Claude Opus 4.6 co-credited ngspice_tests!() proc-macro harness commit
    url: https://github.com/cramt/thevenin/commit/722ee9e2216b01490eb6b6304448a7659f3ab257
  - id: readme
    title: Workspace layout, Cirq IR pipeline and overview at reviewed head
    url: https://github.com/cramt/thevenin/blob/3b399893e63cd6618b254aabaaa0e0363f6531f5/README.md
  - id: cargo-workspace
    title: Rust edition 2024 workspace manifest and crate definitions
    url: https://github.com/cramt/thevenin/blob/3b399893e63cd6618b254aabaaa0e0363f6531f5/Cargo.toml
  - id: devices-doc
    title: Implemented compact-model matrix and documented exclusions
    url: https://github.com/cramt/thevenin/blob/3b399893e63cd6618b254aabaaa0e0363f6531f5/docs/devices.md
  - id: newton-solver
    title: Retained two-phase NrMode Newton-Raphson solver at reviewed head
    url: https://github.com/cramt/thevenin/blob/3b399893e63cd6618b254aabaaa0e0363f6531f5/thevenin/src/newton.rs
  - id: bsim4-device
    title: BSIM4 compact-model implementation in Rust
    url: https://github.com/cramt/thevenin/blob/3b399893e63cd6618b254aabaaa0e0363f6531f5/thevenin/src/bsim4.rs
  - id: test-macro
    title: Compile-time ngspice_tests!() proc-macro regression harness
    url: https://github.com/cramt/thevenin/blob/3b399893e63cd6618b254aabaaa0e0363f6531f5/thevenin-test-macro/src/lib.rs
---

### Scope and limits

Simulation covers conventional SPICE circuit analysis rewritten in Rust for both native and WebAssembly (`wasm32`) targets, implementing `.op`, `.dc`, `.ac`, `.tran`, `.noise`, `.pz`, `.sens` and `.tf` analyses alongside built-in compact models including BSIM1–4, BSIM3SOI, HiSIM2, VBIC95, VDMOS, BJT, JFET, MESFET, MESA, HFET, transmission lines and behavioral sources. The workspace also compiles SPICE decks through the Cirq intermediate representation (`cirq-ir`) for analysis execution without providing interactive schematic editing, circuit sizing or physical layout, so only Simulation is assigned and runtime AI remains false. [Overview](#source-readme) · [Device matrix](#source-devices-doc) · [API docs](#source-official).

Documented exclusions include Verilog-A/OSDI compact-model loading, `.disto` and `.pss` RF analyses, HSPICE/PSPICE netlist dialects and dynamic XSPICE `.cm` shared-library code models. Library consumers invoking `.control` blocks should also note that upstream documents `.control` file I/O (`write`/`wrdata`/`source`) as unsandboxed prior to 1.0, and executing the full upstream regression suite requires checking out the `ngspice-upstream` git submodule. Static source review did not build the crates, run the harness or verify reported ngspice test pass counts. [Device matrix](#source-devices-doc) · [DoS guards commit](#source-dos-guards).

### Implementation

The BSD-3-Clause Rust edition 2024 workspace (`Cargo.toml`, 12 published crates) separates netlist/Cirq frontends, shared IR types, `faer`-backed sparse MNA linear solving, two-phase Newton-Raphson nonlinear iteration (`thevenin/src/newton.rs`) and compact-model implementations such as `thevenin/src/bsim4.rs`. Compile-time regression discovery uses `thevenin-test-macro/src/lib.rs` (`ngspice_tests!()`) to embed `.cir`/`.out` fixtures from the `ngspice-upstream` submodule directly as string literals so the harness runs without host filesystem access under WebAssembly as well as native targets. [Workspace manifest](#source-cargo-workspace) · [Newton solver](#source-newton-solver) · [BSIM4 module](#source-bsim4-device) · [Test macro](#source-test-macro).

### Maintenance evidence

First-parent `main` history records continuous simulator engineering across 2026. On July 3, 2026, `a0df4a1b8c5d5e52e7b8863c11211fa9469f6570` updates the `ngspice-upstream` submodule and fixes Unicode micro-prefix parsing, `.param` expansion in behavioral sources and `@dev[i]` device-current vectors, followed the same day by `eea14c7614ecc16dbe8a1f451a2ff7fc5b0eea75` adding recursion depth guards (`MAX_EXPR_NESTING=256`) and Cirq import cycle detection with regression tests. Version `thevenin-v0.5.0` was released July 12, 2026. The latest reviewed meaningful first-parent checkpoint is `3b399893e63cd6618b254aabaaa0e0363f6531f5` (2026-12-13T17:20:45Z), migrating CI to the pinned Nix flake devShell and fixing Rust/Clippy 1.100 lints across `cirq-ir`, `bsim1`, `bsim3`, `mos3`, `cpl`/`txl` and output modules. [ngspice sync commit](#source-ngspice-convergence) · [DoS guards commit](#source-dos-guards) · [v0.5.0 release](#source-release-0-5-0) · [Latest meaningful checkpoint](#source-activity).

### Development provenance

Merged commits on `main` carry explicit `Co-Authored-By: Claude Opus 4.6` trailers on retained executable Rust code. Commit `9ad0757f7955518c3f6a64e2fee7d8128e2dda14` (March 22, 2026) implements ngspice-style two-phase `NrMode` (`InitJct`/`Float`) Newton-Raphson initialization across device models, retained in `thevenin/src/newton.rs` at the reviewed head. Earlier commit `722ee9e2216b01490eb6b6304448a7659f3ab257` (March 21, 2026) similarly credits Claude Opus 4.6 on the `ngspice_tests!()` proc-macro harness retained in `thevenin-test-macro/src/lib.rs`. These verified retained code contributions establish `AI-ASSISTED` independently of conventional runtime simulation. [NrMode commit](#source-development-nr-mode) · [Retained Newton solver](#source-newton-solver) · [Test macro commit](#source-development-test-macro) · [Retained test macro](#source-test-macro).

### Selection boundary

Thevenin offers a pure-Rust, BSD-3-Clause SPICE rewrite targeting both native crates and `wasm32` with `faer` sparse solving, a broad built-in MOSFET/BJT/SOI compact-model suite and an embedded ngspice regression harness, distinct from C/C++ SPICE engines and OSDI-first Rust solvers. Static source review only; no native or WebAssembly simulations were executed. [Canonical workspace](#source-code) · [API docs](#source-official).
