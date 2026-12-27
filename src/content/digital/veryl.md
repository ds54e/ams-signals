---
name: "Veryl"
aliases: []
description: "HDL for RTL design with readable SystemVerilog transpilation, typed generics and integrated formatting, linting and package management. Its toolchain combines native simulator testing, external SystemVerilog and cocotb tests, and lightweight logic synthesis with early area, timing and power estimates."
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "The maintainer reports that Claude Code implemented module instantiation and much of the remaining native-simulator syntax after its overall structure was in place. The simulator remains integrated with Veryl’s native test command."
  sources:
    - claude-development
    - test-cli
  reviewedAt: "2026-10-01"
access: "Public source implementation and releases; native and external test backends have documented compiler and simulator requirements."
addedAt: "2026-09-06"
reviewedAt: '2026-12-26'
sources:
  - id: "official"
    title: "Official Veryl website"
    url: "https://veryl-lang.org/"
    purpose: "official"
  - id: "code"
    title: "Canonical Veryl repository"
    url: "https://github.com/veryl-lang/veryl"
    purpose: "code"
  - id: "readme"
    title: "README at the reviewed revision"
    url: "https://github.com/veryl-lang/veryl/blob/d76466c5ee7cafeac7d6f679cc0c40c2c22a32a6/README.md"
  - id: "features"
    title: "Official language and tooling features"
    url: "https://doc.veryl-lang.org/book/02_features.html"
  - id: "test-cli"
    title: "Current native and external test dispatch"
    url: "https://github.com/veryl-lang/veryl/blob/d76466c5ee7cafeac7d6f679cc0c40c2c22a32a6/crates/veryl/src/cmd_test.rs"
  - id: "backends"
    title: "Native interpreter, Cranelift and C backend implementation"
    url: "https://github.com/veryl-lang/veryl/blob/10c4d89a548dcab2d395384de6cc0c4e266863aa/crates/simulator/src/backend.rs"
  - id: "cocotb"
    title: "Current cocotb runner and Verilator integration"
    url: "https://github.com/veryl-lang/veryl/blob/10c4d89a548dcab2d395384de6cc0c4e266863aa/crates/veryl/src/runner/cocotb.rs"
  - id: "synthesis"
    title: "Current native synthesis command and PPA reports"
    url: "https://github.com/veryl-lang/veryl/blob/d76466c5ee7cafeac7d6f679cc0c40c2c22a32a6/crates/veryl/src/cmd_synth.rs"
  - id: "native-release"
    title: "Veryl 0.19.1: native testbench release"
    url: "https://veryl-lang.org/blog/announcing-veryl-0-19-1/"
  - id: "synthesis-release"
    title: "Veryl 0.20.0: lightweight native synthesis"
    url: "https://veryl-lang.org/blog/announcing-veryl-0-20-0/"
  - id: "release"
    title: "Veryl 0.22.0 stable release, October 2, 2026"
    url: "https://github.com/veryl-lang/veryl/releases/tag/v0.22.0"
  - id: "claude-development"
    title: "dalance: Using Claude Code in Veryl, March 13, 2026"
    url: "https://zenn.dev/dalance/articles/2a6b1b0ce92442"
  - id: "simulator-landing"
    title: "Native simulator engine landing retained in current history"
    url: "https://github.com/veryl-lang/veryl/commit/a4c125430cf0cf59c38bbb9335037ed9bbcb9c15"
  - id: "simulator-benchmark"
    title: "Retained Wallace multiplier simulation benchmark"
    url: "https://github.com/veryl-lang/veryl/tree/10c4d89a548dcab2d395384de6cc0c4e266863aa/crates/simulator/compare/wallace"
  - id: "activity"
    title: "Include files required by unreferenced definitions in the build filelist"
    url: "https://github.com/veryl-lang/veryl/commit/a889bf2cbe003b1c8438d18f92f88deb4940351d"
  - id: "activity-refresh"
    title: "Emit typedefs for type-bound generic parameters and constants"
    url: "https://github.com/veryl-lang/veryl/commit/d76466c5ee7cafeac7d6f679cc0c40c2c22a32a6"
  - id: "activity-current"
    title: "Anonymous loop-variable and string-case regression fixes"
    url: "https://github.com/veryl-lang/veryl/commit/ff2e7aeaf76f9af52ff1bde9693a6fdde4f8681b"
  - id: "review-20261011-1"
    title: "Reviewed implementation integration"
    url: "https://github.com/veryl-lang/veryl/commit/c61b9cbab12dd530b8497b065adb0655f9656da6"
  - id: review-20261112-activity
    title: "First-parent integration of interface-array call and slice corrections"
    url: https://github.com/veryl-lang/veryl/commit/c839d68384a55adc250391d87e8829a69ea33bb4
  - id: review-20261112-implementation
    title: "Interface-array function and selected-shape lowering"
    url: https://github.com/veryl-lang/veryl/blob/c839d68384a55adc250391d87e8829a69ea33bb4/crates/analyzer/src/conv/context.rs
  - id: review-20261112-tests
    title: "Native interface-array function and slice simulation regressions"
    url: https://github.com/veryl-lang/veryl/blob/c839d68384a55adc250391d87e8829a69ea33bb4/crates/simulator/src/tests/simulation.rs
  - id: review-20261128-activity
    title: "Nested named hierarchy templates in the native simulator"
    url: "https://github.com/veryl-lang/veryl/commit/4d67bdf383d2c8fa3045166dc00acf451b66b7f3"
  - id: review-20261128-hier-tests
    title: "Retained hierarchy simulation tests"
    url: "https://github.com/veryl-lang/veryl/blob/4d67bdf383d2c8fa3045166dc00acf451b66b7f3/crates/simulator/src/tests/hier.rs"
  - id: release-v0-23-0
    title: "Veryl 0.23.0 stable release"
    url: "https://github.com/veryl-lang/veryl/releases/tag/v0.23.0"
  - id: part-select-range-fix
    title: "Fix out-of-range part-select handling across analyzer IR and tests"
    url: "https://github.com/veryl-lang/veryl/commit/bbc85866d7061845494799e4b0f78743a1409d60"
---

### Scope and limits

Design covers RTL authoring and transpilation; Synthesis covers native gate synthesis and PPA estimation; Verification includes simulation and testbenches under the existing Digital stage definition. The reviewed capabilities do not establish Layout. Adding `veryl new/init --agent` in `v0.23.0` emits project scaffolding and agent-oriented instructions rather than runtime AI, so all three functional stage booleans remain `false`. [Reviewed README](#source-readme) · [Veryl 0.23.0 release](#source-release-v0-23-0).

### Implementation

Veryl is a SystemVerilog-based HDL whose Rust toolchain emits readable SystemVerilog for existing tools and mixed-language designs. Typed generics, type inference, clock/reset abstractions, editor diagnostics, formatting and dependency management accompany RTL authoring. [Reviewed README](#source-readme); [official features](#source-features).

`veryl test` executes native Veryl testbenches through the analyzer IR and native simulator. Its default `cc` backend compiles generated C, with Cranelift JIT execution during asynchronous compilation and fallback when no C compiler is available; Cranelift and interpreter modes can also be selected. External SystemVerilog tests use Verilator, VCS, DSim or Vivado. The cocotb runner supports 1.9 and 2.x through Verilator. [Test dispatch](#source-test-cli); [native backends](#source-backends); [cocotb runner](#source-cocotb).

`veryl synth` lowers analyzer IR into gates and reports area, timing and power using selected cell-library models. These estimates support early RTL iteration; the release describes lightweight synthesis rather than signoff accuracy. [Synthesis implementation](#source-synthesis); [synthesis release](#source-synthesis-release).

### Maintenance evidence

Reviewed October 1, 2026 at `d76466c5ee7cafeac7d6f679cc0c40c2c22a32a6`. The October 1 first-parent merge emits typedefs for type-bound generic parameters and constants, with emitter and expected-output tests. The current native simulator and synthesis commands remain integrated; no physical implementation stage is inferred from PPA estimates. [Current project source](#source-readme); [meaningful activity](#source-activity-refresh).

Stable `0.22.0` was published October 2, including native-simulator, analyzer and emitted-SystemVerilog corrections after native testbenches (`0.19.1`) and lightweight synthesis (`0.20.0`). Later October and November `master` integrations landed the `$define` namespace, interface-array call and slice lowering corrections (`c839d68384a55adc250391d87e8829a69ea33bb4`) and nested named hierarchy templates in the simulator IR and AOT-C backend (`4d67bdf383d2c8fa3045166dc00acf451b66b7f3`). [Stable 0.22.0 release](#source-release); [native testing](#source-native-release); [synthesis release](#source-synthesis-release); [macro namespace integration](#source-review-20261011-1); [interface-array integration](#source-review-20261112-activity); [interface-array lowering](#source-review-20261112-implementation); [interface-array tests](#source-review-20261112-tests); [hierarchy templates](#source-review-20261128-activity); [hierarchy regressions](#source-review-20261128-hier-tests).

Stable **`v0.23.0`** was published December 2, 2026 UTC, adding `veryl check --json` and `--fix`, `veryl new/init --agent`, shared simulation schedules across `[test] shared_modules`, a bounded local AOT-C cache, runtime test arguments, `$tb::clock_gen::start`, `std` arbiter modules, global `lzc`, signal/modport references in component methods and stricter clock/reset and enum type-mismatch checks. Post-`v0.23.0` `master` work through December 21, 2026 UTC repaired out-of-range part-select diagnostics and analyzer IR handling (`bbc85866d7061845494799e4b0f78743a1409d60`, PR #3920) alongside AOT-C/Cranelift member part-select clipping and simulation fixes, skipping a subsequent Dependabot `Cargo.lock` bump. Source and regression evidence was inspected; external EDA/model/conformance experiments were not rerun. [Stable 0.23.0 release](#source-release-v0-23-0) · [Part-select range fix](#source-part-select-range-fix).

### Development provenance

Reviewed 2026-10-01: **AI-ASSISTED**. The March 13 maintainer article documents significant Claude-assisted native simulator development: dalance says the broad architecture was already nearly complete before Claude Code implemented module instantiation and much of the remaining syntax under human planning and structural review, while also generating and debugging a Wallace multiplier benchmark and investigating a branch-related bottleneck. The engine landing remains in current history, the Wallace benchmark remains present, and the CLI invokes the evolved simulator. This supports AI-ASSISTED for that contribution without attributing the original HDL, compiler or simulator architecture to AI. [Maintainer account](#source-claude-development); [engine landing](#source-simulator-landing); [retained benchmark](#source-simulator-benchmark); [current CLI](#source-test-cli).

### Selection boundary

Veryl is retained as an independently usable SystemVerilog-transpiling HDL combining RTL design tooling, native and external/cocotb test execution and lightweight early-stage synthesis within one toolchain; the native simulator stays part of this single entry. [Canonical repository](#source-code) · [Official website](#source-official).
