---
name: "RISCV-DV"
aliases: []
description: "SystemVerilog/UVM and Python constrained-random instruction generator for RISC-V processor verification, producing exception, privilege, MMU and compressed-extension stimulus with instruction-set simulator comparison flows. Verification requires an external RTL simulator, target RISC-V DUT integration and a reference ISS."
scope:
  verification:
    ai: false
access: "Apache-2.0 verification suite; requires a SystemVerilog/UVM simulator, RISC-V toolchain and reference instruction-set simulator."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
relations:
  - company: google
    kind: organization-named-in-source
    source: company-copyright
sources:
  - id: code
    title: "Canonical RISCV-DV repository"
    url: "https://github.com/chipsalliance/riscv-dv"
    purpose: code
  - id: activity
    title: "Merge Python 3.12 pygen importlib compatibility and CI update (PR #1052)"
    url: "https://github.com/chipsalliance/riscv-dv/commit/f557b89ed6881a20515481a2585e9d004cd9642b"
  - id: pygen-fix
    title: "Replace removed imp module with importlib in pygen"
    url: "https://github.com/chipsalliance/riscv-dv/commit/b2391ffdc64765bd396ef3ba85c544baaf497ead"
  - id: earlier
    title: "Fix Zcb instruction format and register constraints"
    url: "https://github.com/chipsalliance/riscv-dv/commit/79253f6b4122f2f643c20fb0de117492338ab8fb"
  - id: "company-copyright"
    title: "RISCV-DV regression script copyright"
    url: "https://github.com/chipsalliance/riscv-dv/blob/master/run.py"
---

### Scope and limits

RISCV-DV covers conventional Verification through reusable SystemVerilog/UVM and Python constrained-random RISC-V instruction generation and ISS trace comparison. Supported extensions depend on configured generator classes and external ISS/DUT hookup; it is a stimulus and comparison flow rather than official ISA compliance certification.

### Maintenance evidence

March 27, 2026 fixed Zcb compressed-instruction formats and register constraints, and October 28, 2026 merged PR #1052 on `master`, replacing the removed Python `imp` module with `importlib` in `pygen` for Python 3.12 compatibility alongside Verilator CI updates. [Zcb fix](#source-earlier) · [pygen importlib fix](#source-pygen-fix) · [PR #1052 merge](#source-activity).

### Selection boundary

The [regression script](#source-company-copyright) names Google LLC in its copyright notice.

Alongside general UVM and PyVSC testbench libraries, RISCV-DV contributes a processor-specific constrained-random RISC-V instruction generator and ISS comparison harness. Source inspection only; no RTL simulation was independently executed, and development provenance was not assigned without credited retained-code evidence.
