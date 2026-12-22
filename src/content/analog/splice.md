---
name: Splice
description: Rust electrical circuit simulator with SPICE parsing, device models and operating-point, DC, AC and transient analyses. Its executable netlist pipeline and solver work provide a standalone simulation engine, while model coverage and convergence remain under development.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
access: MIT or Apache-2.0 Rust source; device models, supported analyses and build requirements bound use.
addedAt: '2026-12-22'
reviewedAt: '2026-12-22'
sources:
- id: code
  title: Canonical Splice implementation
  url: https://github.com/Voidheart88/splice
  purpose: code
- id: activity
  title: Full-pipeline circuit regression benchmarks across solvers
  url: https://github.com/Voidheart88/splice/commit/b20c6a5e49fac482367adaba5db9a2c0ee31eeb2
- id: maintenance-correctness
  title: Reviewed Splice technical maintenance
  url: https://github.com/Voidheart88/splice/commit/a3444eaa743f1cdf4a8eb741b9711c3189613146
- id: earlier-maintenance
  title: Earlier Splice correctness maintenance
  url: https://github.com/Voidheart88/splice/commit/dd782088c409f2430635f0326666d6e486f21602
- id: overview
  title: Splice workflow and operating requirements
  url: https://github.com/Voidheart88/splice/blob/b20c6a5e49fac482367adaba5db9a2c0ee31eeb2/README.md
- id: netlist-parser
  title: Netlist parser implementation
  url: https://github.com/Voidheart88/splice/blob/b20c6a5e49fac482367adaba5db9a2c0ee31eeb2/src/frontends/ngspice.rs
- id: simulation-api
  title: Simulation api implementation
  url: https://github.com/Voidheart88/splice/blob/b20c6a5e49fac482367adaba5db9a2c0ee31eeb2/src/api.rs
- id: transient-integrator
  title: Transient integrator implementation
  url: https://github.com/Voidheart88/splice/blob/b20c6a5e49fac482367adaba5db9a2c0ee31eeb2/src/sim/tran.rs
- id: ac-analysis
  title: Ac analysis implementation
  url: https://github.com/Voidheart88/splice/blob/b20c6a5e49fac482367adaba5db9a2c0ee31eeb2/src/sim/ac.rs
- id: mosfet-model
  title: Mosfet model implementation
  url: https://github.com/Voidheart88/splice/blob/b20c6a5e49fac482367adaba5db9a2c0ee31eeb2/src/models/mosfet/mod.rs
developmentEvidence:
  summary: Claude is credited on the transient initialization repair that replaces zero capacitor and inductor state with operating-point updates. The reviewed transient implementation retains the correction.
  sources:
  - maintenance-correctness
  - transient-integrator
  reviewedAt: '2026-12-22'
---

### Scope and limits

No claim of ngspice-equivalent model coverage, signoff suitability or demonstrated speedup. Device-model and convergence work is ongoing. MCP availability does not make Simulation AI-backed. Design is conservatively omitted: constructing input objects alone is not a separate design/optimization workflow here. No Layout stage. [Project requirements](#source-overview).

### Implementation

Parses executable circuit input. [Implementation](#source-netlist-parser).

simulate() builds and executes the requested circuit analyses. [Implementation](#source-simulation-api).

Transient integration initialized from the DC operating point. [Implementation](#source-transient-integrator).

Small-signal frequency-domain circuit analysis. [Implementation](#source-ac-analysis).

MOS device implementation. [Implementation](#source-mosfet-model).

### Maintenance evidence

December 19 adds executable randomized linear, nonlinear and reactive circuit benchmarks across both in-house solvers. These tests exercise the simulation pipeline; their reported speed figures were not independently reproduced. The latest reviewed meaningful first-parent checkpoint is `b20c6a5e49fac482367adaba5db9a2c0ee31eeb2`, committed 2026-12-19T16:21:25Z. [Activity checkpoint](#source-activity).

2026-11-19T20:44:28Z UTC committer checkpoint `dd782088c409f2430635f0326666d6e486f21602`: Repairs Rust 2024 compatibility across models and simulation, and limits sine-source AC stamps to the appropriate analysis. [Reviewed change](#source-earlier-maintenance).

2026-12-11T05:37:10Z UTC committer checkpoint `a3444eaa743f1cdf4a8eb741b9711c3189613146`: Corrects transient state initialization from the operating point and eliminates duplicate t=0 sampling; adds an ngspice comparison script. [Reviewed change](#source-maintenance-correctness).

These are verified default-branch first-parent technical checkpoints; the pinned overview may include later changes. Source inspection does not independently reproduce electrical accuracy or performance.

### Development provenance

Claude is credited on the transient initialization repair that replaces zero capacitor and inductor state with operating-point updates. The reviewed transient implementation retains the correction. Attribution applies to this retained contribution, not all project code. [Credited change](#source-maintenance-correctness).

### Selection boundary

An independent Rust electrical circuit simulator with SPICE parsing, device stamps, operating point, DC, AC and transient analyses. Its executable netlist-to-simulation pipeline distinguishes it from matrix-only experiments; the MCP server is an ancillary interface. [Canonical implementation](#source-code).
