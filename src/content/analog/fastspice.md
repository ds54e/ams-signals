---
name: FastSpice
aliases:
  - fastspice
description: Deterministic multi-threaded Rust SPICE simulator and constrained parameter optimizer (fastspice opt) supporting LTspice-style netlists, BSIM3/4, foundry models, a Verilog-A subset, harmonic balance, magnetic cores, S-parameters, IBIS, EMC plan/filter synthesis, impedance-along-line and eye/equalizer analysis across CLI, Rust SDK, Python and WebAssembly. Documented compatibility limits and UCB BSIM3/4 notices apply, and benchmarks remain unverified.
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.5 is co-credited on the December 4, 2026 CLI help and shell-completion commit, and Claude Opus 5.6 is co-credited on the December 28 v1.1.0 release adding eye-diagram, mask and equalizer analysis retained in crates/fs-analysis/src/eye.rs.
  sources:
    - development-cli-commit
    - development-v110-commit
    - eye-analysis
  reviewedAt: '2026-12-29'
access: MIT-0 Rust workspace with UCB-BSIM3/4 and SPICE3/ngspice BSD-licensed device models; installs via crates.io, Homebrew, PyPI (Python >=3.9), npm/WASM or Rust >=1.93 source build.
addedAt: '2026-12-29'
reviewedAt: '2027-01-02'
relations: []
sources:
  - id: code
    title: Canonical FastSpice Rust workspace
    url: https://github.com/xuio/fastspice
    purpose: code
  - id: official
    title: Official FastSpice playground, labs and documentation
    url: https://xuio.github.io/fastspice/
    purpose: official
  - id: activity
    title: Interactive buck-converter Pareto optimizer and local project persistence
    url: https://github.com/xuio/fastspice/commit/14578b5e9b86b81e5254e4267526033cd8477971
  - id: development-v110-commit
    title: Claude Opus 5.6 co-credited v1.1.0 eye-diagram and equalizer release commit
    url: https://github.com/xuio/fastspice/commit/fa4d97e03c644d7f30e4d8b33757d37bb88234e0
  - id: release-1-1-0
    title: FastSpice version 1.1.0 release on GitHub
    url: https://github.com/xuio/fastspice/releases/tag/v1.1.0
  - id: development-cli-commit
    title: Claude Opus 5.5 co-credited CLI help, diagnostics and shell completions commit
    url: https://github.com/xuio/fastspice/commit/25184fda08103fd0bdd0a82f44f739ecfc6c0fdd
  - id: earlier-v103
    title: FastSpice version 1.0.3 public release commit
    url: https://github.com/xuio/fastspice/commit/f374e57abb62306308cb07369cb3eaf5f1bd6eef
  - id: readme
    title: Project overview, playground optimizers and distribution targets at reviewed head
    url: https://github.com/xuio/fastspice/blob/38d855916c956e2c56d19867a637c3fc60dc229a/README.md
  - id: cargo-workspace
    title: Rust workspace manifest and crate layout at reviewed head
    url: https://github.com/xuio/fastspice/blob/38d855916c956e2c56d19867a637c3fc60dc229a/Cargo.toml
  - id: license
    title: MIT-0 license for original FastSpice source code
    url: https://github.com/xuio/fastspice/blob/38d855916c956e2c56d19867a637c3fc60dc229a/LICENSE
  - id: third-party
    title: Third-party device-model licenses and attribution notices
    url: https://github.com/xuio/fastspice/blob/38d855916c956e2c56d19867a637c3fc60dc229a/THIRD_PARTY.md
  - id: opt-cli
    title: Constrained parameter optimization CLI implementation
    url: https://github.com/xuio/fastspice/blob/38d855916c956e2c56d19867a637c3fc60dc229a/crates/fs-cli/src/opt/mod.rs
  - id: eye-analysis
    title: Retained eye-diagram, mask and equalizer analysis implementation
    url: https://github.com/xuio/fastspice/blob/38d855916c956e2c56d19867a637c3fc60dc229a/crates/fs-analysis/src/eye.rs
  - id: bsim4-notice
    title: UC Berkeley BSIM4 license notice for ported device model code
    url: https://github.com/xuio/fastspice/blob/38d855916c956e2c56d19867a637c3fc60dc229a/crates/fs-dev/src/bsim4/NOTICE.txt
  - id: release-1-3-0
    title: FastSpice version 1.3.0 release with foundry models, impedance-along-line and Rust SDK embedding
    url: https://github.com/xuio/fastspice/releases/tag/v1.3.0
  - id: maintenance-20270101
    title: FastSpice v1.3.0 public release integration on main
    url: https://github.com/xuio/fastspice/commit/715cd7c2a8f1c4f8ee83b45be269a3cb9197673b
---

### Scope and limits

Design covers implemented numerical parameter optimization (`fastspice opt`, `fs_analysis::opt`), EMC filter synthesis, tolerance studies and interactive Pareto converter/circuit sizing workflows in the browser playground. Simulation covers deterministic multi-threaded SPICE circuit analysis for LTspice-style netlists, including BSIM3/4, expanded foundry models, a Verilog-A subset, harmonic balance, magnetic cores, S-parameter Touchstone workflows, IBIS buffers, EMC plan evaluation, impedance-along-line analysis, Monte Carlo sweeps and memory/data-link eye-diagram/equalizer analysis across CLI, Rust SDK embedding, Python and WebAssembly builds. Both stages use deterministic numerical algorithms; the bundled `skills/fastspice/SKILL.md` file is generic CLI guidance rather than a runtime AI model, so Design and Simulation AI flags remain false and Layout is not assigned. [Overview](#source-readme) · [Optimizer CLI](#source-opt-cli) · [Eye analysis](#source-eye-analysis) · [v1.3.0 release](#source-release-1-3-0).

Although FastSpice writes LTspice-compatible `.log` and `.raw` outputs, documented LTspice compatibility discrepancies and Verilog-A subset boundaries apply, and the interactive buck-converter catalog optimizer models resistive losses only. Original code is MIT-0 licensed, while bundled UCB BSIM3/4 and SPICE3/ngspice device-model ports retain their own BSD/UCB terms of use. Static source review did not execute benchmarks or verify author-reported speedup comparisons against LTspice or ngspice. [License](#source-license) · [Third-party notices](#source-third-party) · [BSIM4 notice](#source-bsim4-notice).

### Implementation

The multi-crate Rust workspace (`Cargo.toml`) splits device models (`crates/fs-dev`, including ported BSIM3/4 and foundry models), analysis and signal-integrity kernels (`crates/fs-analysis`, including `eye.rs` for eye diagrams, masks and equalization and `opt` for constrained parameter optimization), the native CLI (`crates/fs-cli/src/opt/mod.rs`), Rust SDK embedding, Python circuit API bindings and a browser WebAssembly playground with interactive labs. Versions 1.2.0 and 1.3.0 extend the engine with unified EMC emission/immunity plans and filter synthesis, harmonic balance, magnetic cores, memory/data-link eye tests, Python circuit construction, broader chip-maker models, impedance-along-line queries and fast-edge ringing tracking. [Workspace manifest](#source-cargo-workspace) · [Optimizer CLI](#source-opt-cli) · [Eye analysis](#source-eye-analysis) · [v1.3.0 release](#source-release-1-3-0) · [Playground](#source-official).

### Maintenance evidence

First-parent `main` history shows sustained executable development across late 2026 into January 2027, from `v1.0.3` (`f374e57abb62306308cb07369cb3eaf5f1bd6eef`, November 6, 2026), CLI help/completion restructuring (`25184fda08103fd0bdd0a82f44f739ecfc6c0fdd`, December 4, 2026), `v1.1.0` (`fa4d97e03c644d7f30e4d8b33757d37bb88234e0`, December 28, 2026) and the December 29 buck-converter Pareto playground (`14578b5e9b86b81e5254e4267526033cd8477971`), through `v1.2.0` (published 2026-12-31T00:56:05Z: EMC plans/filter synthesis, harmonic balance, magnetic cores and Python API) to the latest reviewed meaningful first-parent checkpoint `715cd7c2a8f1c4f8ee83b45be269a3cb9197673b` (2027-01-01T02:54:03Z), integrating `v1.3.0` (published 2027-01-01T11:42:45Z) with foundry models, impedance-along-line analysis and Rust SDK embedding. [Earlier v1.0.3 commit](#source-earlier-v103) · [CLI commit](#source-development-cli-commit) · [v1.1.0 release](#source-release-1-1-0) · [December 29 checkpoint](#source-activity) · [v1.3.0 release](#source-release-1-3-0) · [Latest meaningful checkpoint](#source-maintenance-20270101).

### Development provenance

Multiple merged first-parent commits carry explicit Anthropic Claude co-author trailers on retained executable Rust code. Commit `25184fda08103fd0bdd0a82f44f739ecfc6c0fdd` (December 4, 2026, `Co-Authored-By: Claude Opus 5.5`) implements per-command CLI help, error diagnostics and shell completions, `fa4d97e03c644d7f30e4d8b33757d37bb88234e0` (December 28, 2026, `Co-Authored-By: Claude Opus 5.6`) integrates the `v1.1.0` eye-diagram, mask and equalizer analysis retained in `crates/fs-analysis/src/eye.rs`, and `715cd7c2a8f1c4f8ee83b45be269a3cb9197673b` (January 1, 2027, `Co-Authored-By: Claude Opus 5.6`) integrates `v1.3.0`. Earlier `v1.0.3` (`f374e57abb62306308cb07369cb3eaf5f1bd6eef`) likewise carries a `Claude Opus 5.5` co-author trailer. These retained implementations establish `AI-ASSISTED` independently of conventional runtime Design and Simulation. [CLI commit](#source-development-cli-commit) · [v1.1.0 commit](#source-development-v110-commit) · [v1.3.0 commit](#source-maintenance-20270101) · [Retained eye analysis](#source-eye-analysis).

### Selection boundary

FastSpice combines an LTspice-oriented deterministic Rust simulator, signal-integrity eye/IBIS/S-parameter analyses and constrained parameter optimization packaged simultaneously for CLI, Python and WebAssembly, distinct from ngspice-only engines and standalone SPICE libraries without built-in optimization or browser labs. Static source review only; author-published performance figures were not independently reproduced. [Canonical workspace](#source-code) · [Playground](#source-official).
