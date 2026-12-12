---
name: "SV RNM Formal Verification"
aliases: ["sv_rnm_formal_verification"]
description: "SystemVerilog real-number-model benchmarks and an executable SMT model-checking evaluation harness for mixed-signal verification. The public artifact contains 17 benchmarks and compares real-arithmetic and floating-point interpretations; additional proprietary paper cases are excluded, and execution requires modified toolchains and separately licensed MathSAT."
scope:
  verification: { ai: false }
access: "Public GNU GPL v3 benchmark and harness source; setup builds modified Yosys, Pono and Smt-Switch revisions. MathSAT must be obtained under its separate license conditions."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
relations:
  - company: cadence
    kind: organization-named-in-source
    source: paper
sources:
  - id: 'code'
    title: "Canonical SystemVerilog RNM benchmarks and evaluation harness"
    url: "https://github.com/augustomafra/sv_rnm_formal_verification"
    purpose: code
  - id: 'activity'
    title: "May 18 result processing distinguishes UNSAT proofs from other outcomes"
    url: "https://github.com/augustomafra/sv_rnm_formal_verification/commit/d26aa5de585d8aa62cc686d745036815f06f2496"
  - id: 'maintenance-earlier'
    title: "April 21 executable setup pins dependency revisions"
    url: "https://github.com/augustomafra/sv_rnm_formal_verification/commit/1f5fcbb16ee4d68bd9c10147648cd60d1644c8a6"
  - id: 'paper'
    title: "FMCAD 2026: Formal Verification of Mixed-Signal Systems Using Real Number Modeling with SMT-based Model Checking"
    url: "https://repositum.tuwien.at/handle/20.500.12708/230518?mode=full"
    purpose: paper
  - id: 'license'
    title: "Public artifact GNU GPL v3 license"
    url: "https://github.com/augustomafra/sv_rnm_formal_verification/blob/master/LICENSE"
---

### Scope and limits

Verification covers reusable SystemVerilog RNM benchmarks and an executable formal-evaluation workflow. The public artifact contains 17 benchmarks; the paper evaluates a larger set that also includes proprietary cases unavailable in the repository. Results concern properties of the RNM abstractions, not continuous electrical accuracy or general Verilog-AMS simulation. SMT solving is conventional verification, so the stage's AI flag is false. [Public artifact](#source-code) · [Method and evaluation boundary](#source-paper).

### Implementation

The repository supplies SystemVerilog benchmarks, SMV representations, run logs and scripts for dependency setup, benchmark execution and result processing. Modified Yosys, Pono and Smt-Switch revisions support comparisons between real-arithmetic and floating-point interpretations. The public source uses GNU GPL v3, while MathSAT has separate access and license conditions; an open repository does not make every dependency unrestricted. [Implementation and usage](#source-code) · [Pinned setup](#source-maintenance-earlier) · [Artifact license](#source-license).

### Maintenance evidence

The April 21, 2026 change pins dependency commits in the executable setup workflow. The May 18, 2026 change repairs result-table processing so non-UNSAT outcomes do not appear as successful proof timings. These separate reproducibility and result-correctness repairs establish technical follow-through beyond the initial benchmark release. Both checkpoints were reviewed on the canonical master first-parent history. [Dependency pinning](#source-maintenance-earlier) · [Result processing repair](#source-activity).

### Development provenance

The reviewed implementation and maintenance evidence do not establish a credited, retained AI code contribution. No AI-development label is assigned; this is not a claim of exclusively human development. [Canonical implementation](#source-code) · [Reviewed executable repair](#source-activity).

### Selection boundary

The independently usable contribution is the RNM verification corpus and experiment harness, distinct from its compiler and solver dependencies. Published results and upstream experiments were not independently reproduced for this entry. The FMCAD 2026 paper metadata names a Cadence Jasper affiliation, supporting only the organization-named-in-source relation; it does not establish company development, adoption or ownership of the artifact. [Reusable verification assets](#source-code) · [Paper and affiliation metadata](#source-paper).
