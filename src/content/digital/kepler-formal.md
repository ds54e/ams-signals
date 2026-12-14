---
name: "Kepler-Formal"
aliases: ["kepler-formal"]
description: "Formal checker for gate/RTL equivalence and single-design SystemVerilog assertion, assumption and cover property checking. CLI and Python APIs expose checking workflows; supported property forms, two-valued semantics and clock/reset assumptions constrain proof and counterexample interpretation."
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for correcting internal-relation certification to use literal substitution rather than SAT assumptions. The canonical project retains the proof implementation and executable regressions."
  sources: ["development-implementation-20261018", "development-retained-20261018"]
  reviewedAt: '2026-10-18'
access: "Apache-2.0 public source; Nix binary distribution and CMake/Bazel source-build paths are documented."
addedAt: "2026-09-18"
reviewedAt: '2026-12-14'
sources:
  - id: "code"
    title: "Canonical Kepler-Formal repository"
    url: "https://github.com/keplertech/kepler-formal"
    purpose: "code"
  - id: "readme"
    title: "README at the reviewed revision"
    url: "https://github.com/keplertech/kepler-formal/blob/acb85ea8eb7b733ee8269d103df7b37f8c28fe4f/README.md"
  - id: "activity"
    title: "Earlier reviewed technical maintenance update"
    url: "https://github.com/keplertech/kepler-formal/commit/1c826a95fa9bffa59d9121a427010a6efbf7c7f9"
  - id: "activity-refresh"
    title: "Previously reviewed meaningful implementation update"
    url: "https://github.com/keplertech/kepler-formal/commit/c2e6a070bb32a4035d3e672776695403cd9781b0"
  - id: "sec-methods"
    title: "Sequential-equivalence engines and result semantics"
    url: "https://github.com/keplertech/kepler-formal/blob/7b260cc1a0ef0f663d727addecaf3305f33931d2/docs/sec-flags-spec.md"
  - id: "activity-review"
    title: "Naja integration, build compatibility and miter regression updates"
    url: "https://github.com/keplertech/kepler-formal/commit/7b260cc1a0ef0f663d727addecaf3305f33931d2"
  - id: "activity-current"
    title: "Naja Python design-input loading"
    url: "https://github.com/keplertech/kepler-formal/commit/acb85ea8eb7b733ee8269d103df7b37f8c28fe4f"
  - id: "review-20261011-1"
    title: "Reviewed implementation integration"
    url: "https://github.com/keplertech/kepler-formal/commit/ea09c2a7917496e5c1db596c79f3fef308a827b5"
  - id: "development-implementation-20261018"
    title: "AI-credited executable implementation"
    url: "https://github.com/keplertech/kepler-formal/commit/726805aa47ca6db3efeadbf6ed60294c19548593"
  - id: "development-retained-20261018"
    title: "Retained executable code at the reviewed canonical head"
    url: "https://github.com/keplertech/kepler-formal/blob/8170b6a4fc01b6793c3d6efeb70775704fca797e/src/sec/proof/InternalRelations.cpp"
  - id: "activity-20261214"
    title: "Single-design property-checking integration"
    url: "https://github.com/keplertech/kepler-formal/commit/1ea819747a1618a87f0da4d8a13fa83203f66834"
  - id: "property-checking"
    title: "Pinned single-design property-checking contract"
    url: "https://github.com/keplertech/kepler-formal/blob/1ea819747a1618a87f0da4d8a13fa83203f66834/docs/property-checking.md"
  - id: "property-pr"
    title: "Property-checking Python APIs and regression integration"
    url: "https://github.com/keplertech/kepler-formal/pull/350"
---

### Implementation

The public CLI separates gate-level LEC from SEC and supports sequential comparison at both gate and RTL levels, including SystemVerilog file lists and SystemVerilog-to-Verilog RTL/gate comparisons. Naja interchange inputs provide a path for incremental modifications that preserve stable design indices. [Reviewed source](#source-readme)

The December integration adds single-design SystemVerilog assertion, assumption and cover property checking, with Python APIs, run-folder/report handling, CNF export and executable tests. This complements the equivalence workflows. [Property contract](#source-property-checking) · [PR #350](#source-property-pr).

### Scope and limits

SEC reports proved, partially proved, inconclusive and counterexample outcomes separately, and BTOR2 export without solving is not presented as an equivalence verdict. This entry records the implemented checking modes, not a claim that every transformation or hierarchy is provable. [Reviewed source](#source-readme)

Equivalence and sequential-equivalence checking are direct Verification tasks. Parsing, netlist preparation and solver backends support those checks rather than becoming separate Design or Synthesis stages, and no model-driven decision path is established. [Reviewed source](#source-readme)

Property checking is limited to the documented supported property forms under two-valued semantics. Clock and reset assumptions must match the design and property contract; unsupported constructs must not be treated as covered by an accepted run. Assertions, assumptions and covers have distinct roles, and CNF export alone is not a proof result. [Pinned property contract](#source-property-checking).

### Maintenance evidence

The December 13, 2026 first-parent checkpoint integrates property-checking APIs and regressions through PR #350. Source version 1.2.0 does not establish a published GitHub release; none was returned in the supplied review. The functional classification remains conventional Verification. [Checkpoint](#source-activity-20261214) · [PR #350](#source-property-pr).

### Development provenance

Claude is credited for correcting internal-relation certification to use literal substitution rather than SAT assumptions. The canonical project retains the proof implementation and executable regressions. This supports AI-assisted development. [AI-credited executable implementation](#source-development-implementation-20261018) · [Retained executable code at the reviewed canonical head](#source-development-retained-20261018).
