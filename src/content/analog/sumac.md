---
name: Sumac
aliases:
  - sumac-sim
description: Zero-dependency MPL-2.0 Rust SPICE kernel targeting cross-architecture and cross-thread bit-exact DC, AC, noise, transient, pole-zero and sensitivity simulation with BSIM3/4, VBIC and VDMOS models, SKY130/GF180MCU dialects, streaming per-cycle summaries and Rust-API Verilator, Icarus and Python co-simulation. Pre-1.0 limits exclude Verilog-A/OSDI, RF HB/PSS, a GUI and Windows, with 53/1,706 open adversarial cases.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.6 is co-credited on the December 30, 2026 Version 0.1.1 commit implementing streaming constant-memory per-cycle transient summaries across CLI, C and Python interfaces, retained in crates/sumac-post/src/cycle.rs alongside the maintainer's AI-built disclosure.
  sources:
    - activity
    - cycle-impl
    - how-it-was-built
  reviewedAt: '2027-01-02'
access: MPL-2.0 Rust workspace (edition 2021, Rust >=1.89, zero external Rust crate dependencies) with UC Berkeley BSIM3/4, ngspice Modified BSD and FDLIBM third-party notices; builds from source on macOS Apple Silicon and Linux (x86-64/arm64) with C and Python APIs, while Windows is unsupported and external SKY130/GF180MCU PDKs and Verilator/Icarus are optional.
addedAt: '2027-01-02'
reviewedAt: '2027-01-02'
relations: []
sources:
  - id: code
    title: Canonical Sumac Rust workspace
    url: https://github.com/analogjedi/sumac-sim
    purpose: code
  - id: official
    title: Official Sumac project website
    url: https://sumacsim.com/
    purpose: official
  - id: activity
    title: Version 0.1.1 streaming constant-memory per-cycle transient summaries across CLI, C and Python
    url: https://github.com/analogjedi/sumac-sim/commit/6195b1ab88ca44b672f10df7def5c07f0d4798fa
  - id: earlier-fma
    title: Software FMA and AVX-without-AVX2 cross-architecture determinism commit
    url: https://github.com/analogjedi/sumac-sim/commit/6e1a9a0fd12fe3d6980b5eee2b255c2ed89769fd
  - id: release-v010
    title: Version 0.1.0 initial public release commit
    url: https://github.com/analogjedi/sumac-sim/commit/b5d3f807a04381ac60233bf50fb32e9d9a0a5c22
  - id: readme
    title: Project overview, determinism claims, open wrong-answer record and build instructions at v0.1.1
    url: https://github.com/analogjedi/sumac-sim/blob/6195b1ab88ca44b672f10df7def5c07f0d4798fa/README.md
  - id: cargo-workspace
    title: Zero-external-dependency Rust edition 2021 workspace manifest at v0.1.1
    url: https://github.com/analogjedi/sumac-sim/blob/6195b1ab88ca44b672f10df7def5c07f0d4798fa/Cargo.toml
  - id: license
    title: MPL-2.0 license text
    url: https://github.com/analogjedi/sumac-sim/blob/6195b1ab88ca44b672f10df7def5c07f0d4798fa/LICENSE
  - id: third-party
    title: Third-party UC Berkeley BSIM3/4, ngspice and FDLIBM notices
    url: https://github.com/analogjedi/sumac-sim/blob/6195b1ab88ca44b672f10df7def5c07f0d4798fa/THIRD-PARTY.md
  - id: how-it-was-built
    title: Maintainer account of AI-agent implementation and adversarial testing process
    url: https://github.com/analogjedi/sumac-sim/blob/6195b1ab88ca44b672f10df7def5c07f0d4798fa/docs/how-it-was-built.md
  - id: cycle-impl
    title: Retained streaming per-cycle transient summary implementation at v0.1.1
    url: https://github.com/analogjedi/sumac-sim/blob/6195b1ab88ca44b672f10df7def5c07f0d4798fa/crates/sumac-post/src/cycle.rs
  - id: math-impl
    title: Deterministic software math and FMA primitives in sumac-num
    url: https://github.com/analogjedi/sumac-sim/blob/6195b1ab88ca44b672f10df7def5c07f0d4798fa/crates/sumac-num/src/math.rs
  - id: expected-families
    title: Documented adversarial test family outcomes including open wrong-answer cases
    url: https://github.com/analogjedi/sumac-sim/blob/6195b1ab88ca44b672f10df7def5c07f0d4798fa/tests/families/expected.txt
---

### Scope and limits

Simulation covers a pure-Rust SPICE kernel providing DC, AC, noise, transient, pole-zero and sensitivity analyses, built-in BSIM3/4, VBIC and VDMOS compact models, ngspice/SKY130/GF180MCU dialect readers, streaming constant-memory per-cycle transient summaries (`crates/sumac-post/src/cycle.rs`), C and Python bindings, and Rust-API co-simulation hooks for Verilator, Icarus Verilog and Python. Because Sumac intentionally omits schematic capture, circuit sizing/optimization and layout workflows—and its `AGENTS.md` setup prompt is generic installation guidance rather than a runtime AI solver—only Simulation is assigned with runtime AI false. [Overview](#source-readme) · [Per-cycle summaries](#source-cycle-impl) · [Project website](#source-official).

Early pre-1.0 limits are explicitly stated upstream: Sumac v0.1.1 excludes Verilog-A and OSDI model loading, RF harmonic balance and PSS analyses, any graphical interface, and Windows support, and no silicon signoff has been performed. Upstream also publishes a transparent adversarial test ledger reporting 53 of 1,706 adversarial test cases still returning wrong waveforms with exit code 0. Author-reported cross-architecture/cross-thread bit-exactness (`1T == 8T`, macOS Apple Silicon vs Linux) and ngspice performance comparisons were not independently reproduced in this static review. [Overview](#source-readme) · [Adversarial expectations](#source-expected-families) · [Third-party notices](#source-third-party).

### Implementation

The MPL-2.0 Rust edition 2021 workspace (`Cargo.toml`, Rust >=1.89) compiles with zero external Rust crate dependencies, implementing deterministic numerical and transcendental routines (`crates/sumac-num/src/math.rs`, including software FMA for x86-64 CPUs lacking hardware FMA/AVX2), compact device models with UC Berkeley BSIM3/4, ngspice Modified BSD and FDLIBM attributions (`THIRD-PARTY.md`), a C ABI, Python bindings, a thin CLI, and streaming post-processing (`crates/sumac-post/src/cycle.rs`). [Workspace manifest](#source-cargo-workspace) · [Deterministic math](#source-math-impl) · [License](#source-license) · [Third-party notices](#source-third-party).

### Maintenance evidence

First-parent `main` history records focused late-December 2026 releases and portability fixes: `6e1a9a0fd12fe3d6980b5eee2b255c2ed89769fd` (2026-12-27T22:09:28Z) adds software FMA fallback so x86-64 CPUs with AVX but without FMA/AVX2 execute deterministically; `b5d3f807a04381ac60233bf50fb32e9d9a0a5c22` (2026-12-28T15:39:17Z) integrates `Version 0.1.0` across 81 files; and the latest reviewed meaningful first-parent checkpoint `6195b1ab88ca44b672f10df7def5c07f0d4798fa` (2026-12-30T17:11:16Z) ships `Version 0.1.1` with streaming constant-memory per-cycle transient summaries across the CLI, C API and Python bindings. Because public release history is concentrated in late December 2026, longer-term cadence remains to be observed. [Software FMA commit](#source-earlier-fma) · [Version 0.1.0 commit](#source-release-v010) · [Latest meaningful checkpoint](#source-activity).

### Development provenance

Reviewed commits on `main`—including `6e1a9a0fd12fe3d6980b5eee2b255c2ed89769fd`, `b5d3f807a04381ac60233bf50fb32e9d9a0a5c22` and `6195b1ab88ca44b672f10df7def5c07f0d4798fa` (`Version 0.1.1`)—carry explicit `Co-Authored-By: Claude Opus 5.6` trailers on retained executable Rust code such as `crates/sumac-post/src/cycle.rs` and `crates/sumac-num/src/math.rs`. The maintainer additionally documents in `docs/how-it-was-built.md` that AI agents wrote the code and tests under engineer direction and adversarial review. These verified retained code contributions establish `AI-ASSISTED` independently of conventional runtime simulation. [Version 0.1.1 commit](#source-activity) · [Retained cycle module](#source-cycle-impl) · [Development disclosure](#source-how-it-was-built).

### Selection boundary

Sumac offers a zero-external-crate MPL-2.0 Rust SPICE kernel focused on cross-platform/cross-thread bit-exactness, streaming per-cycle post-processing and an explicit public ledger of open adversarial failure cases, distinct from general crate-heavy Rust simulators and GUI frontends. Static source review only; no native builds, bit-exactness checks or PDK simulations were executed. [Canonical workspace](#source-code) · [Project website](#source-official).
