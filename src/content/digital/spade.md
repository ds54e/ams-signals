---
name: Spade
description: HDL for RTL design with a strong type system, zero-cost abstractions and pipelines with checked latency, compiling to Verilog/SystemVerilog. Its Swim toolchain manages packages and simulation tests, synthesizes through Yosys, and coordinates supported FPGA place-and-route with pin constraints and timing reports.
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
access: Public source compiler and Swim build tool; simulation and FPGA implementation require the selected external tools.
addedAt: '2026-09-06'
reviewedAt: '2026-12-28'
sources:
  - id: official
    title: Official Spade language website
    url: https://spade-lang.org/
    purpose: official
  - id: code
    title: Canonical Spade Codeberg repository
    url: https://codeberg.org/spade-lang/spade
    purpose: code
  - id: readme
    title: Spade goals and contribution policy at the reviewed revision
    url: https://codeberg.org/spade-lang/spade/src/commit/9b427c8728c3c2992978f349c8dd4dd6ec9deda0/README.md
  - id: units
    title: Official guide to functions, entities and pipelines
    url: https://docs.spade-lang.org/units.html
  - id: project
    title: Official Spade project and Swim workflow
    url: https://docs.spade-lang.org/swim_project.html
  - id: simulation
    title: Swim test discovery, cocotb and Verilator implementation
    url: https://codeberg.org/spade-lang/swim/src/commit/d1bb5ee1a1643aa82681819d24b07491e8d792a4/src/simulation.rs
  - id: synthesis
    title: Swim synthesis scripts, dependencies, netlists and reports
    url: https://codeberg.org/spade-lang/swim/src/commit/d1bb5ee1a1643aa82681819d24b07491e8d792a4/src/synth.rs
  - id: implementation
    title: Swim FPGA constraints, routed outputs and detailed timing reports
    url: https://codeberg.org/spade-lang/swim/src/commit/d1bb5ee1a1643aa82681819d24b07491e8d792a4/src/pnr.rs
  - id: packing
    title: Swim bitstream packing for supported devices
    url: https://codeberg.org/spade-lang/swim/src/commit/d1bb5ee1a1643aa82681819d24b07491e8d792a4/src/packing.rs
  - id: swim-migration
    title: Swim's GitLab README records its Codeberg migration
    url: https://gitlab.com/spade-lang/swim/-/blob/11300ab523b3b6fb63d1b52ecd6b879ba3655580/README.md
  - id: changelog
    title: Spade release history and compatibility boundary
    url: https://codeberg.org/spade-lang/spade/src/commit/9b427c8728c3c2992978f349c8dd4dd6ec9deda0/CHANGELOG.md
  - id: release
    title: Spade 0.20.0 associated functions and version-aware LSP completion
    url: https://blog.spade-lang.org/v0-20-0/
  - id: packages
    title: Spade 0.19.0 Reef package index and language improvements
    url: https://blog.spade-lang.org/v0-19-0/
  - id: activity
    title: Correct integer-range diagnostics and regression snapshots
    url: https://codeberg.org/spade-lang/spade/commit/9b427c8728c3c2992978f349c8dd4dd6ec9deda0
  - id: activity-current
    title: Correct dereference lowering and memory initialization output
    url: https://codeberg.org/spade-lang/spade/commit/f5a4a5d5992381a3b8effe7c7131fa5342dd4dac
  - id: activity-reviewed-20261022
    title: Preserve signed operands in arithmetic shift code generation
    url: https://codeberg.org/spade-lang/spade/commit/14016f476f6868881b045611fe06cff54665bcb4
  - id: release-0-21-0
    title: Published Spade v0.21.0 with const generics in structs and enums and memory construct
    url: https://codeberg.org/spade-lang/spade/releases/tag/v0.21.0
  - id: maintenance-20261219
    title: December 19 register and variable shadowing warning diagnostic fix
    url: https://codeberg.org/spade-lang/spade/commit/02658a138d472fe64e074453580edceee659cdf7
---

### Scope and limits

Design covers typed RTL authoring and Verilog/SystemVerilog compilation. Verification covers the integrated testbench and simulation workflow. Synthesis covers the configured Yosys flow and netlist/statistics outputs. Layout covers supported FPGA implementation with pin constraints, routed artifacts, timing analysis and bitstream packing. The last two stages reflect meaningful integration in Swim without attributing Yosys or nextpnr algorithms to the language compiler. All stage AI booleans are false. [Official website](#source-official) · [Project workflow](#source-project).

### Implementation

Spade draws on Rust and Clash while retaining low-level hardware control. Its units distinguish combinational functions, stateful entities and pipelines whose latency is checked by the compiler. Generics, algebraic data types and linear handling of inverted signals support reusable hardware abstractions; pipeline stage boundaries determine inserted registers. [Reviewed goals](#source-readme) · [Unit semantics](#source-units).

Swim manages project dependencies and compiler versions, compiles Spade into `build/spade.sv` and integrates additional Verilog. Its test runner discovers and executes cocotb or C++/Verilator testbenches, supplies generated bindings and records failures and traces. Reef supplies package discovery and generated library documentation. [Project workflow](#source-project) · [Test implementation](#source-simulation) · [Package facilities](#source-packages) · [Swim migration](#source-swim-migration).

The synthesis path assembles sources and include paths, generates Yosys commands for the chosen top and target, tracks rebuild dependencies, produces a JSON netlist and parses synthesis statistics. The physical path consumes that netlist with device/package and pin constraints, handles failed runs before publishing routed output and presents detailed critical-path, frequency and utilization reports. Packing converts supported routed configurations into programming files. [Synthesis](#source-synthesis) · [Place-and-route](#source-implementation) · [Packing](#source-packing).

### Maintenance evidence

Canonical Codeberg project `2600806` (`spade-lang/spade`, branch `main`) shows continuous compiler development across every month of 2026. Earlier reviewed checkpoints fixed integer-range diagnostics (September 30), dereference lowering and memory initialization output (October 5) and signed arithmetic shift code generation (October 18). On November 12, 2026, **`v0.21.0`** shipped const generics inside `struct`/`enum` definitions, named parameters in argument lists, inline `const type` and `gen match` blocks, `<<`/`>>` in const generics, `impl` blocks for type aliases and the `memory` language construct. Subsequent December `main` commits added bit-rotation operators (`><>`, `<><`), `array::from_fn`, const generics in trait bounds, removal of the deprecated `Memory` primitive, optional jemalloc support for `spade-language-server` and register/variable shadowing warning diagnostics in commit `02658a138d472fe64e074453580edceee659cdf7` on December 19, 2026. Swim's separate repository history does not contribute to Spade's compiler activity counts. [Release history](#source-changelog) · [Spade 0.20.0](#source-release) · [Range diagnostics](#source-activity) · [Dereference lowering](#source-activity-current) · [Arithmetic shift fix](#source-activity-reviewed-20261022) · [Spade v0.21.0](#source-release-0-21-0) · [Shadowing diagnostic fix](#source-maintenance-20261219).

### Development provenance

Full 2026 commit inspection on the canonical Codeberg repository found zero AI-credited executable commits, and the compiler's contribution policy explicitly excludes LLM-generated submissions; no AI-ASSISTED label is applied. [Contribution policy](#source-readme).

### Selection boundary

Spade remains an independently usable typed HDL and FPGA build workflow centered on latency-checked pipelines and SystemVerilog code generation. Upstream compiler releases remain pre-1.0 with documented breaking-change notices; builds and FPGA tool runs were not independently executed for this review. [Canonical repository](#source-code) · [Spade v0.21.0](#source-release-0-21-0).
