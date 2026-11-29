---
name: "DiffTest"
aliases: []
description: "Co-simulation verification framework for RISC-V processors that instruments RTL execution events and continuously compares instruction commits, register state, memory transactions and vector/matrix state against a reference simulator. It requires adding observation interfaces to the target DUT rather than verifying unmodified arbitrary RTL."
scope:
  verification:
    ai: false
access: "MulanPSL-2.0 Scala/C++ framework; requires DUT DiffTest instrumentation, an RTL simulator such as Verilator or GSim and a reference model."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
sources:
  - id: code
    title: "Canonical DiffTest repository"
    url: "https://github.com/OpenXiangShan/difftest"
    purpose: code
  - id: activity
    title: "Remove redundant step() in GSim reset_cycle (#1060)"
    url: "https://github.com/OpenXiangShan/difftest/commit/bcd505b3a01f93b0f0f62c2c6842304819d02bd4"
  - id: hang-check
    title: "Add configurable instruction progress hang check"
    url: "https://github.com/OpenXiangShan/difftest/commit/114d29c62e8dcfa55c3720b6253c5b976dc5faa1"
  - id: earlier
    title: "Fix AXI Bundle and Record connections"
    url: "https://github.com/OpenXiangShan/difftest/commit/36062fbd54579220e8aff92bc820e2fd3e749539"
---

### Scope and limits

DiffTest covers conventional Verification through cycle-by-cycle co-simulation checking between instrumented RISC-V RTL (Chisel or generated Verilog interfaces) and reference models, including FPGA and simulator backends. Applying it requires wiring DiffTest observation probes into the DUT.

### Maintenance evidence

June 15, 2026 fixed AXI Bundle/Record wiring, November 16, 2026 added configurable instruction-progress hang checks, and November 26, 2026 removed a redundant `step()` in GSim `reset_cycle` on `master` alongside asynchronous matrix-verification optimizations. [AXI fix](#source-earlier) · [Hang check](#source-hang-check) · [GSim reset fix](#source-activity).

### Selection boundary

Alongside standalone simulators such as Verilator and virtual platforms such as Renode, DiffTest supplies the architectural differential-checking layer tying internal RTL commit state to reference models. Source inspection only; no co-simulation was independently run, and development provenance was not assigned without credited retained-code evidence.
