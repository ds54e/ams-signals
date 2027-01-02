---
name: RHDL
description: Rust-embedded hardware description language for synchronous digital circuits featuring typed structs and enums, compile-time clock-domain and DRC checks, synthesizable Verilog emission (rhdl-vlog), and a native Rust RTL simulator with VCD and SVG waveform tracing. Logic synthesis and FPGA place-and-route rely on external toolchains such as Yosys and nextpnr.
scope:
  design:
    ai: false
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.6 is credited as co-author on the January 1, 2027 commit adding the WireOrigin::kernel() constructor, preventing constant struct fields from being misattributed during RTL-to-NTL lowering, and adding FIFO assignment-origin tests; merged via PR #104 and retained in crates/rhdl-core/src/ntl/object.rs.
  sources:
    - ai-wire-origin
    - activity
    - ntl-object
  reviewedAt: '2027-01-02'
access: MIT-licensed Rust Cargo workspace; external FPGA synthesis, place-and-route tools (Yosys, nextpnr or vendor flows) and optional waveform viewers are installed separately.
addedAt: '2027-01-02'
reviewedAt: '2027-01-02'
sources:
  - id: code
    title: Canonical RHDL repository
    url: https://github.com/samitbasu/rhdl
    purpose: code
  - id: activity
    title: January 1 Merge PR #104 recording register assignment origins during RTL-to-NTL lowering
    url: https://github.com/samitbasu/rhdl/commit/fffc164fe11ceb6532ca1b367e6f13f9bffe92b6
  - id: ai-wire-origin
    title: Claude Opus 5.6 co-authored WireOrigin::kernel() constructor and assignment-origin tests
    url: https://github.com/samitbasu/rhdl/commit/f59af11d672d97de57742b5ca5211d20b7123329
  - id: ntl-reborn
    title: December 17 Merge PR #32 reworking the netlist (NTL) representation
    url: https://github.com/samitbasu/rhdl/commit/fbe98a5fa77d74673020c0dcc9bd484213c7c328
  - id: traceng
    title: December 28, 2025 Merge PR #20 introducing the traceng simulation and tracing engine
    url: https://github.com/samitbasu/rhdl/commit/e6c90af1d0efb94a1dedd579caeff3b131c277bf
  - id: readme
    title: Project README at reviewed HEAD
    url: https://github.com/samitbasu/rhdl/blob/fffc164fe11ceb6532ca1b367e6f13f9bffe92b6/README.md
  - id: license
    title: MIT license text
    url: https://github.com/samitbasu/rhdl/blob/fffc164fe11ceb6532ca1b367e6f13f9bffe92b6/LICENSE
  - id: compiler-stage1
    title: Stage-1 RHIF compiler pipeline
    url: https://github.com/samitbasu/rhdl/blob/fffc164fe11ceb6532ca1b367e6f13f9bffe92b6/crates/rhdl-core/src/compiler/stage1.rs
  - id: verilog-backend
    title: Synthesizable Verilog code generation crate (rhdl-vlog)
    url: https://github.com/samitbasu/rhdl/blob/fffc164fe11ceb6532ca1b367e6f13f9bffe92b6/crates/rhdl-vlog/src/lib.rs
  - id: drc
    title: Circuit clock-domain and design-rule checker
    url: https://github.com/samitbasu/rhdl/blob/fffc164fe11ceb6532ca1b367e6f13f9bffe92b6/crates/rhdl-core/src/circuit/drc.rs
  - id: simulator
    title: Native Rust RTL simulation and waveform tracing module
    url: https://github.com/samitbasu/rhdl/blob/fffc164fe11ceb6532ca1b367e6f13f9bffe92b6/crates/rhdl-core/src/sim/mod.rs
  - id: ntl-object
    title: Retained WireOrigin::kernel() implementation in crates/rhdl-core/src/ntl/object.rs
    url: https://github.com/samitbasu/rhdl/blob/fffc164fe11ceb6532ca1b367e6f13f9bffe92b6/crates/rhdl-core/src/ntl/object.rs#L53-L60
---

### Scope and limits

Design covers the Rust-embedded hardware description language, typed hardware structs/enums, RHIF/RTL/NTL compilation passes, compile-time clock-domain/DRC checking and synthesizable Verilog emission (`rhdl-vlog`). Verification covers the native Rust RTL simulation engine, testbench iteration and VCD/SVG waveform trace generation. Both stages are deterministic compiler and simulation tools without runtime AI (`ai: false`). Logic synthesis, FPGA place-and-route (`yosys`, `nextpnr` or vendor suites) and external waveform viewers remain outside RHDL and are installed separately. [Canonical repository](#source-code) · [README](#source-readme).

### Implementation

The MIT-licensed Cargo workspace compiles annotated Rust kernels through the stage-1 RHIF compiler (`crates/rhdl-core/src/compiler/stage1.rs`) into RTL and netlist (`ntl`) representations checked by `circuit/drc.rs`, emits synthesizable Verilog via `crates/rhdl-vlog/src/lib.rs`, and simulates designs natively with VCD/SVG trace output under `crates/rhdl-core/src/sim/mod.rs`. [Compiler stage 1](#source-compiler-stage1) · [Verilog backend](#source-verilog-backend) · [DRC checks](#source-drc) · [Native simulator](#source-simulator) · [License](#source-license).

### Maintenance evidence

Canonical `main` history shows sustained compiler, netlist and simulation engineering across 2025–2027. On December 28, 2025 UTC, PR #20 (`e6c90af1d0efb94a1dedd579caeff3b131c277bf`) introduced the `traceng` simulation and tracing engine. On December 17, 2026 UTC, PR #32 (`fbe98a5fa77d74673020c0dcc9bd484213c7c328`) landed the `ntl-reborn` netlist redesign. On January 1, 2027 UTC, first-parent merge PR #104 (`fffc164fe11ceb6532ca1b367e6f13f9bffe92b6`) recorded register assignment origins during RTL-to-NTL lowering with regression tests, establishing the reviewed meaningful checkpoint. [traceng engine](#source-traceng) · [ntl-reborn](#source-ntl-reborn) · [PR #104 assignment origins](#source-activity).

### Development provenance

Reviewed 2027-01-02: **AI-ASSISTED**. Commit `f59af11d672d97de57742b5ca5211d20b7123329` (January 1, 2027 UTC) carries a `Co-Authored-By: Claude Opus 5.6` trailer and implements executable Rust netlist code (`WireOrigin::kernel()` in `crates/rhdl-core/src/ntl/object.rs` and constant-field assignment-origin filtering in `crates/rhdl-core/src/ntl/from_rtl.rs`) alongside executable tests (`crates/rhdl-fpga/tests/fifo_assigned_at.rs`, `crates/rhdl/tests/assigned_at.rs`). It was integrated onto `main` via first-parent merge PR #104 (`fffc164fe11ceb6532ca1b367e6f13f9bffe92b6`), where `WireOrigin::kernel()` remains retained at reviewed HEAD. This attributes that credited contribution independently of runtime Design and Verification behavior. [Credited commit](#source-ai-wire-origin) · [Canonical merge](#source-activity) · [Retained WireOrigin::kernel()](#source-ntl-object).

### Selection boundary

RHDL is a Rust-embedded HDL with algebraic data types, compile-time clock-domain checking and native Rust simulation, distinct from standalone HDLs such as `veryl` or Python/Scala generators (`amaranth`, `chisel`). Static inspection verified the compiler pipeline, Verilog emitter, DRC checks, simulator, AI-attributed diff and recent first-parent commits without locally running Cargo builds or FPGA synthesis flows. [Canonical repository](#source-code) · [PR #104 assignment origins](#source-activity).
