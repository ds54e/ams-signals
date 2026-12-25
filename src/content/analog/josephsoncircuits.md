---
name: JosephsonCircuits.jl
aliases:
  - JosephsonCircuits
description: Julia frequency-domain multi-tone harmonic-balance and time-domain simulator for nonlinear superconducting circuits containing Josephson junctions and nonlinear inductors. It computes driven operating points, frequency-converting scattering matrices, quantum noise covariance, stability poles and sensitivities on CPU or optional CUDA GPUs, targeting superconducting RF rather than CMOS SPICE.
scope:
  simulation:
    ai: false
access: Public MIT-licensed Julia package requiring Julia 1.11 or later. Optional NVIDIA GPU acceleration requires CUDA.jl and CUDSS.jl, and optional WRSPICE cross-checks require XicTools_jll.
addedAt: '2026-12-25'
reviewedAt: '2026-12-25'
sources:
  - id: site
    title: Official JosephsonCircuits.jl documentation portal
    url: https://josephsoncircuits.org/
    purpose: official
  - id: code
    title: Canonical JosephsonCircuits.jl implementation
    url: https://github.com/kpobrien/JosephsonCircuits.jl
    purpose: code
  - id: readme
    title: Package overview, solver scope and funding acknowledgments
    url: https://github.com/kpobrien/JosephsonCircuits.jl/blob/5a200ed7e7bae6564d86b706e6f94e52dc32cb26/README.md
  - id: activity
    title: December 2026 solver performance, compilation and test improvements
    url: https://github.com/kpobrien/JosephsonCircuits.jl/commit/5a200ed7e7bae6564d86b706e6f94e52dc32cb26
  - id: earlier-maintenance
    title: January 2026 noise wave covariance matrix implementation
    url: https://github.com/kpobrien/JosephsonCircuits.jl/commit/43d0819533e1402936c58be50b86b89624bc5dc4
  - id: package-entry
    title: Package entry point and exported simulation interface
    url: https://github.com/kpobrien/JosephsonCircuits.jl/blob/5a200ed7e7bae6564d86b706e6f94e52dc32cb26/src/JosephsonCircuits.jl
  - id: hb-solver
    title: Multi-tone harmonic balance and linearized small-signal solver
    url: https://github.com/kpobrien/JosephsonCircuits.jl/blob/5a200ed7e7bae6564d86b706e6f94e52dc32cb26/src/linearized/hbsolve.jl
  - id: nonlinear-solver
    title: Nonlinear harmonic-balance solver engine
    url: https://github.com/kpobrien/JosephsonCircuits.jl/blob/5a200ed7e7bae6564d86b706e6f94e52dc32cb26/src/solvers/hbnlsolve.jl
  - id: stability-poles
    title: Linearized stability pole analysis implementation
    url: https://github.com/kpobrien/JosephsonCircuits.jl/blob/5a200ed7e7bae6564d86b706e6f94e52dc32cb26/src/linearized/poles.jl
  - id: transient-solver
    title: Time-domain transient superconducting circuit solver
    url: https://github.com/kpobrien/JosephsonCircuits.jl/blob/5a200ed7e7bae6564d86b706e6f94e52dc32cb26/src/transient/solve.jl
  - id: network-connections
    title: Multi-port network interconnection and scattering block utilities
    url: https://github.com/kpobrien/JosephsonCircuits.jl/blob/5a200ed7e7bae6564d86b706e6f94e52dc32cb26/src/networks/connections.jl
  - id: wrspice-wrapper
    title: Optional WRSPICE comparison wrapper
    url: https://github.com/kpobrien/JosephsonCircuits.jl/blob/5a200ed7e7bae6564d86b706e6f94e52dc32cb26/src/spice/wrapper.jl
  - id: hbstability-addition
    title: October 2026 harmonic-balance stability analysis addition
    url: https://github.com/kpobrien/JosephsonCircuits.jl/commit/5caff4153131416b98f9aa44aab1147cab58c2b7
  - id: vector-fitting-update
    title: October 2026 vector-fitting robustness improvements
    url: https://github.com/kpobrien/JosephsonCircuits.jl/commit/61e329a100ab4646e147748bd9ca5231dce6b4d6
relations:
  - company: amazon
    kind: organization-named-in-source
    source: readme
---

### Scope and limits

Simulation covers deterministic frequency-domain multi-tone harmonic balance, linearized frequency-conversion scattering analysis, quantum and thermal noise wave covariance, linearized stability poles, design sensitivities and time-domain transient solving for nonlinear superconducting circuits such as JPAs and large JTWPAs. Design and Layout are absent: exposing sensitivities for downstream optimizers does not supply schematic capture, an integrated sizing workflow or mask layout. Runtime AI is false because all solvers are conventional numerical methods. [Package overview](#source-readme) · [Harmonic-balance solver](#source-hb-solver) · [Transient solver](#source-transient-solver).

JosephsonCircuits.jl is a specialist superconducting RF simulator rather than a general CMOS/BJT compact-model SPICE or Verilog-A compiler. It requires Julia 1.11 or later; GPU execution requires optional `CUDA.jl` and `CUDSS.jl`, and WRSPICE cross-checks require `XicTools_jll`. [Documentation portal](#source-site) · [WRSPICE wrapper](#source-wrspice-wrapper).

### Implementation

The Julia package formulates modified nodal analysis in the node-flux basis with analytic Jacobians, solves nonlinear multi-tone harmonic balance on CPU or optional NVIDIA GPU sparse direct backends (`CUDSS.jl`), computes multi-port frequency-converting S-parameters and quantum efficiency, supports vector-fitted and Touchstone scattering blocks, analyzes stability poles and provides a time-domain transient solver with temporal-mode noise and optional WRSPICE comparison wrappers. [Package entry](#source-package-entry) · [Nonlinear solver](#source-nonlinear-solver) · [Stability poles](#source-stability-poles) · [Network connections](#source-network-connections).

### Maintenance evidence

First-parent `main` history spans 10 active months across the reviewed 12-month window. On January 6, 2026 (`43d0819533e1402936c58be50b86b89624bc5dc4`, 03:09:48 UTC), executable solver and test changes added noise wave covariance matrices. October 2026 updates added harmonic-balance stability pole analysis (`5caff4153131416b98f9aa44aab1147cab58c2b7`) and vector-fitting robustness fixes (`61e329a100ab4646e147748bd9ca5231dce6b4d6`). The latest reviewed meaningful first-parent checkpoint is `5a200ed7e7bae6564d86b706e6f94e52dc32cb26` (December 14, 2026 at 19:23:49 UTC), delivering broad solver, compilation-time and test improvements across 105 files. Static source inspection only; Julia tests and numerical benchmarks were not executed. [Latest checkpoint](#source-activity) · [Noise covariance commit](#source-earlier-maintenance) · [Stability addition](#source-hbstability-addition) · [Vector-fitting update](#source-vector-fitting-update).

### Development provenance

Full default-branch git history inspection found no qualifying credited AI code contributions; automated hits were limited to routine Dependabot workflow updates and unrelated human commit wording. `scope.aiDevelopment` is therefore omitted without claiming exclusively human authorship. [Canonical repository](#source-code).

### Selection boundary

JosephsonCircuits.jl complements transient-only superconducting simulators such as JoSIM with multi-tone harmonic balance, frequency-conversion scattering matrices, quantum noise covariance, stability poles and sensitivities. The README explicitly acknowledges funding from the AWS Center for Quantum Computing (`aws.amazon.com`), grounding the `amazon` `organization-named-in-source` relation; commercial tool mentions in the README are comparisons only and do not create relations. [Package overview](#source-readme) · [Latest checkpoint](#source-activity).
