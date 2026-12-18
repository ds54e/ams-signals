---
name: "Yosys"
aliases: []
description: "RTL synthesis framework for logic optimization and FPGA/ASIC technology mapping, with Verilog support and integrated sv-elab/slang SystemVerilog lowering. Scripts compose reusable passes, while SAT, equivalence and formal-model operations support direct checks and verification drivers such as SymbiYosys and EQY."
scope:
  synthesis:
    ai: false
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for implementing unpacked array-to-array assignments and ternary expansion in AST simplification. The canonical Yosys project retains the implementation and executable tests."
  sources: ["development-implementation-20261018", "development-retained-20261018"]
  reviewedAt: '2026-10-18'
access: "Public source implementation; tool and environment requirements are documented by the project."
addedAt: "2026-09-05"
reviewedAt: "2026-12-18"
sources:
  - id: "code"
    title: "Canonical Yosys repository"
    url: "https://github.com/YosysHQ/yosys"
    purpose: "code"
  - id: "readme"
    title: "README at the reviewed revision"
    url: "https://github.com/YosysHQ/yosys/blob/53f1cdd34cbcd4784209827dc6c6183705eca126/README.md"
  - id: "implementation"
    title: "Reviewed implementation: techlibs/common/synth.cc"
    url: "https://github.com/YosysHQ/yosys/blob/435977e97008578a4532da60e70f75b5e88d076d/techlibs/common/synth.cc"
  - id: "activity"
    title: "Merge pull request #6176 from YosysHQ/nella/cell-rank"
    url: "https://github.com/YosysHQ/yosys/commit/435977e97008578a4532da60e70f75b5e88d076d"
  - id: "website"
    title: "Official project documentation"
    url: "https://yosyshq.readthedocs.io/projects/yosys/en/latest/"
    purpose: "official"
  - id: "activity-refresh"
    title: "Preserve signedness in shift-add peephole optimization"
    url: "https://github.com/YosysHQ/yosys/commit/53f1cdd34cbcd4784209827dc6c6183705eca126"
  - id: "formal"
    title: "Yosys equivalence-miter construction implementation"
    url: "https://github.com/YosysHQ/yosys/blob/53f1cdd34cbcd4784209827dc6c6183705eca126/passes/equiv/equiv_make.cc"
  - id: "activity-current"
    title: "Portable Python-wheel toolchain and pkg-config handling"
    url: "https://github.com/YosysHQ/yosys/commit/0e8336b4e2659efb40c2b8751c7619f69c358137"
  - id: "development-implementation-20261018"
    title: "AI-credited executable implementation"
    url: "https://github.com/YosysHQ/yosys/commit/6ac8c8cb05675641af5d7b645b8767d114f0e1f5"
  - id: "development-retained-20261018"
    title: "Retained executable code at the reviewed canonical head"
    url: "https://github.com/YosysHQ/yosys/blob/af9f71e510e87efec84d9798d8c692378e09f7db/frontends/ast/simplify.cc"
  - id: review-20261115-activity
    title: Integrated Verific SVA diagnostics and clock/disable handling
    url: https://github.com/YosysHQ/yosys/commit/098e46a36e52c4ee8e2c90315e9450b2b54d2db8
  - id: review-20261115-implementation
    title: Retained checks for unsupported eventually forms
    url: https://github.com/YosysHQ/yosys/blob/e419c4eef77f953212f2dbc6af88d4eaef177084/frontends/verific/verificsva.cc
  - id: review-20261115-tests
    title: Accepted and rejected eventually-property import regressions
    url: https://github.com/YosysHQ/yosys/blob/e419c4eef77f953212f2dbc6af88d4eaef177084/tests/verific/sva_eventually.ys
  - id: review-20261115-gating-tests
    title: Clock-enable and disable-condition import regressions
    url: https://github.com/YosysHQ/yosys/blob/e419c4eef77f953212f2dbc6af88d4eaef177084/tests/verific/sva_muxing.ys
  - id: review-20261115-release
    title: Yosys 0.71 release containing the reviewed SVA integration
    url: https://github.com/YosysHQ/yosys/releases/tag/v0.71
  - id: dsp-preadder-wrap-checkpoint
    title: "December 17 Xilinx DSP pre-adder wrap correction"
    url: https://github.com/YosysHQ/yosys/commit/dd2fec0f2e74809bdc226985056185060eef277f
  - id: dsp-preadder-wrap-implementation
    title: "Xilinx DSP pre-adder mapping implementation"
    url: https://github.com/YosysHQ/yosys/blob/dd2fec0f2e74809bdc226985056185060eef277f/techlibs/xilinx/xilinx_dsp.h
  - id: dsp-preadder-wrap-review
    title: "Pre-adder wrap repair and remaining coverage gaps"
    url: https://github.com/YosysHQ/yosys/pull/6683
  - id: dsp-preadder-wrap-release
    title: "Release v0.72"
    url: https://github.com/YosysHQ/yosys/releases/tag/v0.72
---

### Scope and limits

RTL optimization and technology mapping are synthesis operations. Formal transformations and solver-facing primitives support verification; full proof flows are usually orchestrated by separate drivers. [Reviewed source](#source-readme).

RTL optimization/mapping and formal primitives execute conventionally. Their use inside an agent loop does not make upstream Yosys AI Synthesis. [AI/stage evidence](#source-readme).

### Implementation

Yosys parses and lowers supported RTL, composes optimization and technology-mapping passes, and emits synthesized representations. The current source integrates sv-elab/slang for a synthesizable SystemVerilog subset. Formal passes can construct equivalence problems and solver-facing models; complete multi-engine proof orchestration is commonly supplied by SBY or EQY. [Project overview](#source-readme); [equivalence implementation](#source-formal).

The integrated Verific frontend correction explicitly diagnoses unsupported `eventually` cover forms and rejects bounded `eventually` assertions rather than importing them as unbounded ones. It also repairs clock-enable and disable-condition handling for tested property forms. Executable import scripts distinguish accepted assertions from unsupported cover/bounded forms, exercise gated assertions and retain an explicit warning for an unsupported outer disable on a clocked property. These changes concern the optional Verific path; they do not establish equivalent coverage in the native or sv-elab/slang frontend. [Integrated implementation](#source-review-20261115-activity) · [Retained checks](#source-review-20261115-implementation) · [Eventually regressions](#source-review-20261115-tests) · [Gating regressions](#source-review-20261115-gating-tests).

The reviewed merge is an ancestor of the canonical v0.71 release commit, so this correction is included in that release; later default-branch changes are separate development activity. The regressions were source-inspected, not run with Verific or proof engines. The existing synthesis/verification description, conventional runtime stages and separately evidenced AI-development provenance remain adequate. [Release](#source-review-20261115-release) · [Reviewed integration](#source-review-20261115-activity).

### Maintenance evidence

Yosys v0.72 includes `prep -formal` and `pmux2bmux` changes. The December 17, 2026 integration is a post-release synthesis repair: Xilinx DSP pre-adder mapping now preserves the wrap of narrow addition or subtraction before multiplication. Pipelined coverage and the analogous Microchip case remain incompletely checked. [Implementation checkpoint](#source-dsp-preadder-wrap-checkpoint) · [Implementation](#source-dsp-preadder-wrap-implementation) · [Integration and review](#source-dsp-preadder-wrap-review) · [Release v0.72](#source-dsp-preadder-wrap-release).

Reviewed October 1, 2026 at `53f1cdd34cbcd4784209827dc6c6183705eca126`. The September 30 first-parent merge repairs shift-add peephole matching so shift-operand signedness agrees with the add/subtract operation. The current README documents integrated sv-elab/slang support for a synthesizable SystemVerilog subset, rather than complete language compatibility. [Current project source](#source-readme); [meaningful activity](#source-activity-refresh).

Reviewed October 5, 2026. Python-wheel builds resolve missing or incompatible Bison/Flex toolchains and pkg-config handling across supported platforms, with a local build harness. This is substantive installation/build support rather than a new synthesis algorithm. [Reviewed change](#source-activity-current).

### Development provenance

Claude is credited for implementing unpacked array-to-array assignments and ternary expansion in AST simplification. The canonical Yosys project retains the implementation and executable tests. This supports AI-assisted development. [AI-credited executable implementation](#source-development-implementation-20261018) · [Retained executable code at the reviewed canonical head](#source-development-retained-20261018).
