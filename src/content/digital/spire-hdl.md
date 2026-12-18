---
name: Spire HDL
description: "Python-embedded RTL language with circuit IR, Verilog generation and Yosys-backed optimization. Design-database contracts support simulation checks, Lean proof replay and cost-based selection; synthesis outcomes depend on backend, constraints and target library."
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for implementing the ABC optimization decorator and executable regression. The canonical Spire project retains the optimization logic after its package rename."
  sources: ["development-implementation-20261018", "development-retained-20261018"]
  reviewedAt: '2026-10-18'
access: "Public Python implementation under BSD-3-Clause-Clear, with no patent grant; synthesis, simulation and Lean proof replay require configured external tools."
addedAt: '2026-10-18'
reviewedAt: "2026-12-18"
sources:
- id: code
  title: Canonical public implementation
  url: https://github.com/huawei-csl/spire-hdl
  purpose: code
- id: readme
  title: Project workflow and operating boundaries at the captured revision
  url: https://github.com/huawei-csl/spire-hdl/blob/9e0cd85a24632edf588805410ef8d272d419d5a1/README.md
- id: activity
  title: 'Merge pull request #10 from huawei-csl/feat/pipeline'
  url: https://github.com/huawei-csl/spire-hdl/commit/514b289d9648c3185bb544b9e73ffb3fd8e2bf8d
- id: implementation-1
  title: 'Released implementation: src/spire/ir.py'
  url: https://github.com/huawei-csl/spire-hdl/blob/9e0cd85a24632edf588805410ef8d272d419d5a1/src/spire/ir.py
- id: implementation-2
  title: 'Released implementation: src/spire/aig/aig_yosys.py'
  url: https://github.com/huawei-csl/spire-hdl/blob/9e0cd85a24632edf588805410ef8d272d419d5a1/src/spire/aig/aig_yosys.py
- id: "development-implementation-20261018"
  title: "AI-credited executable implementation"
  url: "https://github.com/huawei-csl/spire-hdl/commit/e45259eb612446eda4d9280c61c31f7d9db5bf3e"
- id: "development-retained-20261018"
  title: "Retained executable code at the reviewed canonical head"
  url: "https://github.com/huawei-csl/spire-hdl/blob/9e0cd85a24632edf588805410ef8d272d419d5a1/src/spire/optimize/optimize.py"
- id: design-db-contracts-checkpoint
  title: "December 17 design-database contracts and verification integration"
  url: https://github.com/huawei-csl/spire-hdl/commit/7aca2e04ef2df328f6234124cc8882e60fe728ac
- id: design-db-contracts-implementation
  title: "Design-database verification and cost-selection contract"
  url: https://github.com/huawei-csl/spire-hdl/blob/7aca2e04ef2df328f6234124cc8882e60fe728ac/docs/README_design_db.md
- id: design-db-contracts-review
  title: "Design-database proof replay and certificate-check integration"
  url: https://github.com/huawei-csl/spire-hdl/pull/16
---

### Implementation

The IR and authoring APIs implement Design; actual Yosys processing and optimization support Synthesis, while the released testbench/simulator utilities support Verification. The selected pipeline integration adds registered delay operations and tests. No model inference is required by these operations, and upstream performance comparisons are not catalog-reproduced results. [Project workflow](#source-readme) · [Implementation](#source-implementation-1).

### Maintenance evidence

The December 17, 2026 integration adds frozen design-database contract slots, simulation and Lean contracts, proof replay and certificate checks. The `spire db verify` and `spire db cost` commands select designs by stored ID or `--golden`. Lean tests require `lake` and are excluded from ordinary CI's default selection. No published GitHub release was identified. [Implementation checkpoint](#source-design-db-contracts-checkpoint) · [Implementation](#source-design-db-contracts-implementation) · [Integration and review](#source-design-db-contracts-review).

The earlier meaningful checkpoint is `514b289d9648c3185bb544b9e73ffb3fd8e2bf8d` (September 9, 2026 UTC), verified in the captured canonical default branch's first-parent history. Latest activity and twelve UTC monthly buckets are recorded separately; the current month is partial. [Meaningful change](#source-activity).

### Development provenance

Claude is credited for implementing the ABC optimization decorator and executable regression. The canonical Spire project retains the optimization logic after its package rename. This supports AI-assisted development. [AI-credited executable implementation](#source-development-implementation-20261018) · [Retained executable code at the reviewed canonical head](#source-development-retained-20261018).
