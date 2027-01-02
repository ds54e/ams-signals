---
name: "Surelog + UHDM"
aliases: []
description: "SystemVerilog and VHDL-2008/2019 preprocessing, parsing and elaboration stack that exports UHDM design models. Its default recursive-descent SystemVerilog parser, VHDL frontend, serialized models and VPI access let downstream synthesis, simulation, lint and formal tools consume a shared representation without implementing their own complete frontends."
scope:
  design:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Integrated September changes explicitly credit Claude Code across a frontend-correctness campaign: preprocessing, instance parameter resolution and multidimensional default-pattern expansion. The attribution concerns these improvements to the existing Surelog/UHDM stack."
  sources:
    - development-preprocessor
    - development-parameters
    - development-arrays
  reviewedAt: "2026-10-01"
access: "Public source implementation; tool and environment requirements are documented by the project."
addedAt: "2026-09-05"
reviewedAt: '2027-01-02'
sources:
  - id: "code"
    title: "Canonical Surelog + UHDM repository"
    url: "https://github.com/chipsalliance/Surelog"
    purpose: "code"
  - id: "readme"
    title: "README at the reviewed revision"
    url: "https://github.com/chipsalliance/Surelog/blob/932c2c1c7e9ec342f4835cac081b0f00d042dbcc/README.md"
  - id: "implementation"
    title: "Reviewed implementation: src/DesignCompile/CompileExpression.cpp"
    url: "https://github.com/chipsalliance/Surelog/blob/932c2c1c7e9ec342f4835cac081b0f00d042dbcc/src/DesignCompile/CompileExpression.cpp"
  - id: "activity"
    title: "Merge pull request #4165 from alaindargelas/uhdm_enum_const_fold"
    url: "https://github.com/chipsalliance/Surelog/commit/e063fac2eac571f79f643503a256278bd19ae788"
  - id: "uhdm"
    title: "UHDM model and APIs"
    url: "https://github.com/chipsalliance/UHDM"
  - id: "activity-refresh"
    title: "Preserve packed dimensions when evaluating anonymous type widths"
    url: "https://github.com/chipsalliance/Surelog/commit/932c2c1c7e9ec342f4835cac081b0f00d042dbcc"
  - id: "development-preprocessor"
    title: "Claude-attributed macro and include preprocessing implementation"
    url: "https://github.com/chipsalliance/Surelog/commit/30fbc871c42f360554782aed51d42e59b93a0b59"
  - id: "development-parameters"
    title: "Claude-attributed complex parameter-override resolution"
    url: "https://github.com/chipsalliance/Surelog/commit/568d33dcc47317337b8db962cb9c5e66d752827d"
  - id: "development-arrays"
    title: "Claude-attributed multidimensional parameter-default expansion"
    url: "https://github.com/chipsalliance/Surelog/commit/715f89d0677aab5295a25d10c4e34005cae53851"
  - id: "activity-current"
    title: "Local parameter precedence over wildcard imports"
    url: "https://github.com/chipsalliance/Surelog/commit/7c96e2fcf5712e8197cf6a1195f84fda117885cd"
  - id: "review-20261011-1"
    title: "Reviewed implementation integration"
    url: "https://github.com/chipsalliance/Surelog/commit/6db44ea2048c8ab9c702e389c2897f7e2318ccc5"
  - id: "activity-review-20261115"
    title: "Preserve signed implicit-type subroutine port ranges"
    url: "https://github.com/chipsalliance/Surelog/commit/00bdd1d1925ac7565f422be77c07e5667c99aae8"
  - id: "implementation-review-20261115"
    title: "Retained subroutine-port and case-pattern compilation"
    url: "https://github.com/chipsalliance/Surelog/blob/00bdd1d1925ac7565f422be77c07e5667c99aae8/src/DesignCompile/CompileStmt.cpp"
  - id: "tests-review-20261115"
    title: "Signed packed-range and scalar subroutine-port regression input"
    url: "https://github.com/chipsalliance/Surelog/blob/00bdd1d1925ac7565f422be77c07e5667c99aae8/tests/TfPortSignedImplicit/dut.sv"
  - id: "test-config-review-20261115"
    title: "Regression requests AST and elaborated UHDM output"
    url: "https://github.com/chipsalliance/Surelog/blob/00bdd1d1925ac7565f422be77c07e5667c99aae8/tests/TfPortSignedImplicit/TfPortSignedImplicit.sl"
  - id: "patterns-review-20261115"
    title: "Integrated tagged-union and guarded-pattern representation"
    url: "https://github.com/chipsalliance/Surelog/commit/67a4dc5b6de903fd8b65ae47ef7dcc4d61699de5"
  - id: "pattern-tests-review-20261115"
    title: "Tagged-union matches, guards and pattern-variable regression input"
    url: "https://github.com/chipsalliance/Surelog/blob/00bdd1d1925ac7565f422be77c07e5667c99aae8/tests/TaggedUnionMatches/dut.sv"
  - id: "release-review-20261115"
    title: "Published Surelog v1.87 release"
    url: "https://github.com/chipsalliance/Surelog/releases/tag/v1.87"
  - id: release-1-95
    title: "Published Surelog v1.95 SystemVerilog elaboration fixes release"
    url: "https://github.com/chipsalliance/Surelog/releases/tag/v1.95"
  - id: release-1-96
    title: "Published Surelog v1.96 parameter and covergroup fixes release"
    url: "https://github.com/chipsalliance/Surelog/releases/tag/v1.96"
  - id: release-2-0
    title: "Published Surelog v2.0 adding VHDL-2008 and VHDL-2019 UHDM elaboration"
    url: "https://github.com/chipsalliance/Surelog/releases/tag/v2.0"
  - id: release-2-1
    title: "Published Surelog v2.1 adding VHDL libraries and separate compilation"
    url: "https://github.com/chipsalliance/Surelog/releases/tag/v2.1"
  - id: release-2-2
    title: "Published Surelog v2.2 enabling recursive-descent SystemVerilog parser by default"
    url: "https://github.com/chipsalliance/Surelog/releases/tag/v2.2"
  - id: release-2-3
    title: "Published Surelog v2.3 with large-design elaboration and UHDM write speedups"
    url: "https://github.com/chipsalliance/Surelog/releases/tag/v2.3"
  - id: unnamed-gate-terminal-preservation
    title: "December 25 unnamed gate, switch and UDP terminal preservation"
    url: "https://github.com/chipsalliance/Surelog/commit/22e6b462b063d33e9f440d3bdce4562cb947605f"
  - id: vhdl-port-map-actual-folding
    title: "December 25 VHDL port-map actual folding in instantiating scope"
    url: "https://github.com/chipsalliance/Surelog/commit/d5ac13be4006152ba899514cfa048b5ad6570a63"
  - id: release-2-4
    title: "Published Surelog v2.4 with UHDM v2.4, VHDL front-end updates and -sourceview"
    url: "https://github.com/chipsalliance/Surelog/releases/tag/v2.4"
  - id: maintenance-20261231
    title: "December 31 PR #5023 Version 2.4, with UHDM v2.4 commit"
    url: "https://github.com/chipsalliance/Surelog/commit/af0324001d92c6fb40e468feecf76cd7d05db62a"
---

### Scope and limits

Surelog + UHDM remains a conventional `Design` frontend (`ai: false`). Preprocessing, parsing, elaboration, serialized UHDM models and public design-model APIs support SystemVerilog and, since `v2.0`, VHDL-2008/2019 sources. Separate synthesis, simulation, lint and formal consumers do not make those downstream workflows part of this frontend, and conventional frontend diagnostics or design-session helpers do not add Verification or runtime-AI stages. [Canonical repository](#source-code) · [UHDM project](#source-uhdm).

### Implementation

The stack preprocesses, parses and elaborates SystemVerilog and VHDL-2008/2019 designs into serialized UHDM models exposed via VPI-style C++ APIs. Releases `v2.0` through `v2.3` (December 12–16, 2026) introduced the VHDL-2008/2019 frontend and UHDM elaboration (including VHDL libraries, separate compilation, precompiled Synopsys `ieee` packages and `-synth` report/assert lowering), switched SystemVerilog parsing and preprocessing to a recursive-descent implementation by default (replacing ANTLR on the default path alongside UHDM `v2.2`), and optimized large-design elaboration and UHDM serialization. Only Surelog history supplies monthly activity; UHDM counts are not added. [Frontend uses and APIs](#source-readme) · [UHDM project](#source-uhdm) · [v2.0 VHDL release](#source-release-2-0) · [v2.1 VHDL libraries](#source-release-2-1) · [v2.2 recursive-descent parser](#source-release-2-2) · [v2.3 performance release](#source-release-2-3).

### Maintenance evidence

Release `v2.4` (`af0324001d92c6fb40e468feecf76cd7d05db62a`, PR #5023, December 31, 2026 UTC) updates Surelog and UHDM to `v2.4`, expanding the VHDL front-end and adding `-sourceview` while preserving conventional Design scope and existing AI-assisted development provenance. [v2.4](#source-release-2-4) · [Version 2.4 commit](#source-maintenance-20261231).

Six earlier December 2026 releases (`v1.95`, `v1.96`, `v2.0`, `v2.1`, `v2.2` and `v2.3`) superseded the previously reviewed August 24 `v1.87` release, delivering SystemVerilog elaboration fixes, VHDL-2008/2019 UHDM elaboration, the default recursive-descent SystemVerilog parser and large-design speedups. Post-`v2.3` `master` commits on December 24–25 added VHDL recursion diagnostics and `-vhdlrecursionlimit`, `fixed_pkg`/`float_pkg` operator elaboration, `include` source-span accuracy, unnamed gate/switch/UDP terminal preservation, and folding VHDL port-map actuals in the instantiating scope. [v1.95](#source-release-1-95) · [v1.96](#source-release-1-96) · [v2.0](#source-release-2-0) · [v2.1](#source-release-2-1) · [v2.2](#source-release-2-2) · [v2.3](#source-release-2-3) · [Unnamed gate terminals](#source-unnamed-gate-terminal-preservation) · [VHDL port-map folding](#source-vhdl-port-map-actual-folding).

Earlier reviewed checkpoints document sustained SystemVerilog frontend work across autumn 2026. The September 29 change preserves packed dimensions when evaluating anonymous logic/bit/reg types through `$bits`, with scalar, typedef and multidimensional regression cases. October elaboration updates resolved cross-file `$unit` constants, packed widths on grouped typed ports and non-ANSI function initializers. [Reviewed change](#source-activity-refresh) · [Current expression implementation](#source-implementation) · [October integration](#source-review-20261011-1).

The November 14 default-branch repair preserves the packed range and signedness of non-ANSI subroutine ports such as `input signed [7:0] a`, and represents `input signed b` as a signed scalar, while the November 13 integration represents tagged unions, wildcard/named patterns and guarded matches in UHDM. Those November changes postdated `v1.87` and were subsequently incorporated into the December release line. Source, expected outputs and release metadata were inspected without executing upstream code or reproducing conformance results. [November subroutine-port repair](#source-activity-review-20261115) · [Retained implementation](#source-implementation-review-20261115) · [Regression input](#source-tests-review-20261115) · [Test configuration](#source-test-config-review-20261115) · [Pattern representation](#source-patterns-review-20261115) · [Pattern regression input](#source-pattern-tests-review-20261115) · [Prior v1.87 release](#source-release-review-20261115).

### Development provenance

Reviewed 2026-10-01: **AI-ASSISTED**. A cross-cutting September frontend-correctness campaign explicitly credits Claude Code in integrated implementation changes. Reviewed diffs modify preprocessing grammar and macro/include handling, preserve instance-specific complex parameter overrides, and recursively expand multidimensional parameter defaults with corresponding UHDM integration and regression fixtures. These paths remain present in the reviewed head. These retained executable corrections support AI-assisted development, independently of runtime AI. [Preprocessing changes](#source-development-preprocessor) · [Parameter resolution](#source-development-parameters) · [Array-default implementation](#source-development-arrays).

Reported Caliptra, CVA6 and regression outcomes are upstream evidence, not catalog-reproduced experiments. The badge concerns the attributable implementation contribution; it does not assert that every recent change or upstream UHDM feature was AI-written.

### Selection boundary

Surelog + UHDM remains a distinct Digital Design frontend alongside slang and downstream UHDM consumers such as `uhdm2rtlil`, providing serialized UHDM design models across SystemVerilog and VHDL-2008/2019. Keep downstream synthesis, simulation and formal tools separate from this frontend's scope, and keep activity tracking scoped to the canonical `chipsalliance/Surelog` repository. [Canonical repository](#source-code) · [UHDM project](#source-uhdm).
