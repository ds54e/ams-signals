---
name: SUS
description: Rust-implemented latency-counting hardware description language compiler and built-in language server that statically checks cross-path latency constraints, infers pipeline registers and emits synthesizable SystemVerilog. External Verilog or SystemVerilog tools are required for RTL simulation, logic synthesis and FPGA or ASIC implementation.
scope:
  design:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.5 and Claude Sonnet 5.5 are co-credited for fixing zero-sized submodule array diagnostics and nested default array literal handling in the Rust compiler; the type-checker fix remains retained in concrete_typecheck.rs.
  sources:
    - activity
    - array-default-fix
    - concrete-typecheck
  reviewedAt: '2026-12-29'
access: GPL-3.0 Rust compiler and built-in LSP built with Cargo; simulation, logic synthesis and FPGA implementation require external SystemVerilog tools.
addedAt: '2026-12-29'
reviewedAt: '2026-12-29'
sources:
  - id: official
    title: Official SUS language website
    url: https://sus-lang.org
    purpose: official
  - id: code
    title: Canonical SUS compiler repository
    url: https://github.com/pc2/sus-compiler
    purpose: code
  - id: activity
    title: December 21 zero-sized submodule array diagnostic fix and tests
    url: https://github.com/pc2/sus-compiler/commit/e01d2930db513cb09efcd0a12080e84a80e1c650
  - id: release-0-6-0
    title: SUS compiler v0.6.0 release
    url: https://github.com/pc2/sus-compiler/releases/tag/v0.6.0
  - id: array-default-fix
    title: December 13 nested default array literal fix
    url: https://github.com/pc2/sus-compiler/commit/dedb8c35ecc64a8ddc1a0b36b423325c60eb4a2d
  - id: unsized-arrays
    title: July 23 unsized array support commit
    url: https://github.com/pc2/sus-compiler/commit/b677d21bc8d864981e6b1a44ee51fc096fe022f2
  - id: cargo-toml
    title: Cargo package manifest at reviewed HEAD
    url: https://github.com/pc2/sus-compiler/blob/e01d2930db513cb09efcd0a12080e84a80e1c650/Cargo.toml
  - id: license
    title: GPL-3.0 license text
    url: https://github.com/pc2/sus-compiler/blob/e01d2930db513cb09efcd0a12080e84a80e1c650/LICENSE
  - id: cli-main
    title: Compiler and LSP CLI entry point
    url: https://github.com/pc2/sus-compiler/blob/e01d2930db513cb09efcd0a12080e84a80e1c650/src/main.rs
  - id: latency-solver
    title: Static latency-counting constraint solver
    url: https://github.com/pc2/sus-compiler/blob/e01d2930db513cb09efcd0a12080e84a80e1c650/src/latency/mod.rs
  - id: sv-codegen
    title: SystemVerilog RTL code generator
    url: https://github.com/pc2/sus-compiler/blob/e01d2930db513cb09efcd0a12080e84a80e1c650/src/codegen/system_verilog.rs
  - id: lsp-server
    title: Built-in SUS language server implementation
    url: https://github.com/pc2/sus-compiler/blob/e01d2930db513cb09efcd0a12080e84a80e1c650/src/dev_aid/lsp/mod.rs
  - id: concrete-typecheck
    title: Retained zero-sized submodule array check in concrete_typecheck.rs
    url: https://github.com/pc2/sus-compiler/blob/e01d2930db513cb09efcd0a12080e84a80e1c650/src/instantiation/concrete_typecheck.rs#L1248-L1270
---

### Scope and limits

Design covers conventional HDL authoring, static cross-path latency-constraint checking, automatic pipeline-register inference, SystemVerilog RTL generation and built-in language-server diagnostics. No runtime AI capability is present. SUS does not include an RTL simulator, logic synthesizer or physical place-and-route backend; downstream verification, synthesis and FPGA/ASIC implementation require external SystemVerilog tools. [Canonical repository](#source-code) · [Project website](#source-official).

### Implementation

The Rust compiler (`Cargo.toml`, `src/main.rs`) combines parsing, concrete type checking (`concrete_typecheck.rs`), static latency solving (`src/latency/mod.rs`), synthesizable SystemVerilog code generation (`src/codegen/system_verilog.rs`) and an integrated LSP (`src/dev_aid/lsp/mod.rs`) under GPL-3.0. [Cargo manifest](#source-cargo-toml) · [CLI entry point](#source-cli-main) · [Latency solver](#source-latency-solver) · [SystemVerilog codegen](#source-sv-codegen) · [LSP server](#source-lsp-server) · [License](#source-license).

### Maintenance evidence

Canonical default-branch history demonstrates sustained technical development across separate periods in 2026. On July 23, 2026, commit `b677d21bc8d864981e6b1a44ee51fc096fe022f2` added unsized array support. Release `v0.6.0` shipped on November 17, 2026. On December 13, 2026, commit `dedb8c35ecc64a8ddc1a0b36b423325c60eb4a2d` fixed nested default array literal lowering, and on December 21, 2026 UTC, commit `e01d2930db513cb09efcd0a12080e84a80e1c650` repaired zero-sized submodule array diagnostics with regression tests, establishing the reviewed meaningful checkpoint. [Unsized arrays](#source-unsized-arrays) · [Release v0.6.0](#source-release-0-6-0) · [Nested array fix](#source-array-default-fix) · [Submodule array diagnostic fix](#source-activity).

### Development provenance

Default-branch commit `dedb8c35ecc64a8ddc1a0b36b423325c60eb4a2d` (December 13, 2026) credits Claude Sonnet 5.5 for fixing nested default array literal handling, and commit `e01d2930db513cb09efcd0a12080e84a80e1c650` (December 21, 2026) credits Claude Opus 5.5 for fixing zero-sized submodule array unused-port diagnostics with tests. The type-checker implementation remains retained at `src/instantiation/concrete_typecheck.rs#L1248-L1270`, supporting AI-ASSISTED provenance without setting a runtime AI stage flag. [Typecheck commit](#source-activity) · [Nested array commit](#source-array-default-fix) · [Retained typecheck code](#source-concrete-typecheck).

### Selection boundary

SUS adds an explicit static latency-counting HDL and pipeline-register inference compiler alongside general RTL generators and HDLs (`spade`, `veryl`, `chisel`). Static inspection verified the compiler entry points, latency solver, SystemVerilog backend, LSP and recent fixes without executing Cargo builds or downstream synthesis locally. [Canonical repository](#source-code) · [Latest reviewed fix](#source-activity).
