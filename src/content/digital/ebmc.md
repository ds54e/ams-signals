---
name: "EBMC"
aliases: []
description: "Model checker for Verilog and SystemVerilog hardware with bounded and unbounded verification engines. Its implemented assertion subset is translated through engine-specific paths, so SVA support, proof status and counterexample interpretation depend on the selected encoding and reviewed revision."
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is co-credited for implementing implicit-net declarations for nested concatenations on continuous-assignment left-hand sides. The canonical Verilog type checker retains the recursive implementation."
  sources: [development-code-20261022, development-retained-20261022]
  reviewedAt: '2026-10-22'
access: "Public C++ implementation; selected SAT/SMT or automata backend dependencies are required."
addedAt: "2026-10-22"
reviewedAt: '2026-12-29'
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/diffblue/hw-cbmc"
    purpose: "code"
  - id: "readme"
    title: "Project overview at the reviewed revision"
    url: "https://github.com/diffblue/hw-cbmc/blob/f8a2deeec151e7e11daabdad6e71547b2412cde0/README.md"
  - id: "implementation-1"
    title: "Reviewed source: src/ebmc/ebmc_parse_options.cpp"
    url: "https://github.com/diffblue/hw-cbmc/blob/f8a2deeec151e7e11daabdad6e71547b2412cde0/src/ebmc/ebmc_parse_options.cpp"
  - id: "implementation-2"
    title: "Reviewed source: src/temporal-logic/ltl_to_buechi.cpp"
    url: "https://github.com/diffblue/hw-cbmc/blob/f8a2deeec151e7e11daabdad6e71547b2412cde0/src/temporal-logic/ltl_to_buechi.cpp"
  - id: "implementation-3"
    title: "Reviewed source: src/temporal-logic/ltl_sva_to_string.cpp"
    url: "https://github.com/diffblue/hw-cbmc/blob/f8a2deeec151e7e11daabdad6e71547b2412cde0/src/temporal-logic/ltl_sva_to_string.cpp"
  - id: "implementation-4"
    title: "Reviewed source: regression/verilog/SVA/always_with_range2.buechi.desc"
    url: "https://github.com/diffblue/hw-cbmc/blob/f8a2deeec151e7e11daabdad6e71547b2412cde0/regression/verilog/SVA/always_with_range2.buechi.desc"
  - id: "implementation-5"
    title: "Reviewed source: regression/verilog/SVA/cycle_delay_star5.buechi.desc"
    url: "https://github.com/diffblue/hw-cbmc/blob/f8a2deeec151e7e11daabdad6e71547b2412cde0/regression/verilog/SVA/cycle_delay_star5.buechi.desc"
  - id: "activity"
    title: "Reviewed meaningful change: Verilog: out-of-range array index write is a no-op in RTL construction"
    url: "https://github.com/diffblue/hw-cbmc/commit/f8a2deeec151e7e11daabdad6e71547b2412cde0"
  - id: "buechi-always"
    title: "Buechi ranged-always semantic correction"
    url: "https://github.com/diffblue/hw-cbmc/commit/6e0bafaf2107129e0c2fbfe9e4fa314569f7cf73"
  - id: "buechi-zero-delay"
    title: "Buechi zero-delay semantic correction"
    url: "https://github.com/diffblue/hw-cbmc/commit/ad1f7dd12b739003d39f85784664bcb8963a14ab"
  - id: development-code-20261022
    title: Credited executable development contribution
    url: https://github.com/diffblue/hw-cbmc/commit/1e934d1d0cbbab886766f1df6e4e98bc3204de89
  - id: development-retained-20261022
    title: Retained executable contribution at the reviewed head
    url: https://github.com/diffblue/hw-cbmc/blob/f8a2deeec151e7e11daabdad6e71547b2412cde0/src/verilog/verilog_typecheck.cpp
  - id: website
    title: Official project website and documentation
    url: https://www.cprover.org/ebmc/
    purpose: official
  - id: "activity-20261214"
    title: "IC3 lifting transition-constraint correction"
    url: "https://github.com/diffblue/hw-cbmc/commit/162c44de6fc1abe0ed7b4d763baf8d32f55622d9"
  - id: "ic3-knownbug"
    title: "KNOWNBUG regression for IC3 property auxiliary variables"
    url: "https://github.com/diffblue/hw-cbmc/commit/cb44d5e2fb3d0fcecf459a5d097f98dad77266fb"
  - id: "release"
    title: "Release ebmc-6.3"
    url: "https://github.com/diffblue/hw-cbmc/releases/tag/ebmc-6.3"
  - id: "release-6-5"
    title: "Release ebmc-6.5"
    url: "https://github.com/diffblue/hw-cbmc/releases/tag/ebmc-6.5"
  - id: "maintenance-20261229"
    title: "December 29 PR #2934 vlsim -E preprocessor support and tests"
    url: "https://github.com/diffblue/hw-cbmc/commit/207bfcf81191d20281ac9cbce41df40fd0a19ad2"
---

### Implementation

SVA support is encoding-specific. The September 28 Buechi fixes change ranged always to G rather than F and preserve the zero-delay branch of ##[*]; corresponding regressions became CORE tests. Bounded outcomes do not establish unbounded proof, and the fixes should not be attributed to every engine path.

[Project overview](#source-readme); [Source 1](#source-implementation-1); [Source 2](#source-implementation-2); [Source 3](#source-implementation-3); [Source 4](#source-implementation-4); [Source 5](#source-implementation-5); [Source 7](#source-buechi-always).

### Scope and limits

The exposed operations support Verification. The reviewed operations are conventional; a CLI, API, MCP interface or software-development assistance alone does not add a runtime AI prefix.

The December 13 IC3 lifting correction changes treatment of transition constraints to prevent spurious counterexamples. The following same-day head adds a KNOWNBUG regression for property auxiliary variables in IC3; it records an unresolved limitation, not a fix. Proof interpretation remains engine- and revision-specific. [Lifting correction](#source-activity-20261214) · [Known limitation](#source-ic3-knownbug).

Review was static: public implementation and published tests/documentation were inspected. No external EDA, model/API benchmark, foundry qualification or numerical-accuracy experiment was independently rerun.

### Maintenance evidence

EBMC 6.3 was released December 9, 2026. The December 13 executable lifting repair and same-day KNOWNBUG regression are post-release changes and must not be attributed to 6.3. The executable repair was the prior reviewed meaningful first-parent checkpoint. [Release](#source-release) · [Repair](#source-activity-20261214) · [Regression](#source-ic3-knownbug).

Reviewed December 29, 2026. EBMC 6.5 was released December 28, 2026. On December 29, 2026 UTC, first-parent merge PR #2934 (`207bfcf81191d20281ac9cbce41df40fd0a19ad2`) added `vlsim -E` preprocessor support and accompanying tests as a post-release change on the default branch, establishing the updated reviewed meaningful checkpoint. [Release ebmc-6.5](#source-release-6-5) · [vlsim -E preprocessor merge](#source-maintenance-20261229).

### Development provenance

Claude is co-credited for implementing implicit-net declarations for nested concatenations on continuous-assignment left-hand sides. The canonical Verilog type checker retains the recursive implementation. This supports AI-ASSISTED. [Credited change](#source-development-code-20261022) · [Retained implementation](#source-development-retained-20261022).
