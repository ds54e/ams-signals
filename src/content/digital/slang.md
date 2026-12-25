---
name: "slang"
aliases: []
description: "SystemVerilog frontend exposing parsing, elaboration, type checking and reusable design representations. Its standalone tools and slang-tidy provide static analysis, while C++ APIs and pyslang Python bindings support source inspection and compiler integration; parsing assertions does not itself prove their properties."
scope:
  design:
    ai: false
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for correcting parseGuess to handle member keywords that do not parse as members, avoiding a null dereference. The canonical project retains the parser correction and tests."
  sources:
    - development-implementation-20261018
    - development-retained-20261018
  reviewedAt: '2026-10-18'
access: "Public source implementation; tool and environment requirements are documented by the project."
addedAt: "2026-09-05"
reviewedAt: '2026-12-25'
sources:
  - id: "code"
    title: "Canonical slang repository"
    url: "https://github.com/MikePopoloski/slang"
    purpose: "code"
  - id: "readme"
    title: "README at the reviewed revision"
    url: "https://github.com/MikePopoloski/slang/blob/2f93a7a12fed6f4903cd342f44f2da4216b5ce79/README.md"
  - id: "implementation"
    title: "Reviewed implementation: source/ast/expressions/OperatorExpressions.cpp"
    url: "https://github.com/MikePopoloski/slang/blob/2f93a7a12fed6f4903cd342f44f2da4216b5ce79/source/ast/expressions/OperatorExpressions.cpp"
  - id: "activity"
    title: "December 11 malformed include-name handling and regression test"
    url: "https://github.com/MikePopoloski/slang/commit/4250187010e571ffee81fa72bd68b09450dbf447"
  - id: "website"
    title: "Official project documentation"
    url: "https://sv-lang.com"
    purpose: "official"
  - id: "activity-refresh"
    title: "Allow string replication with a zero multiplier"
    url: "https://github.com/MikePopoloski/slang/commit/2f93a7a12fed6f4903cd342f44f2da4216b5ce79"
  - id: "activity-current"
    title: "Checked Python symbol-to-Scope conversions"
    url: "https://github.com/MikePopoloski/slang/commit/6965da187d9c3b5aa2fa2ee23f19c228f90ef74a"
  - id: "development-implementation-20261018"
    title: "AI-credited executable implementation"
    url: "https://github.com/MikePopoloski/slang/commit/6ea0db699d0947bed17b278faad9e24cd2935a43"
  - id: "development-retained-20261018"
    title: "Retained executable code at the reviewed canonical head"
    url: "https://github.com/MikePopoloski/slang/blob/b7f11c1f034029b9534444ee9d63090037f23e87/source/parsing/Parser.cpp"
  - id: "review-20261022-tidy"
    title: "Current slang-tidy configuration and checks"
    url: "https://github.com/MikePopoloski/slang/blob/3b351a52b15755b896d3b0144ae0432547d86618/tools/tidy/README.md"
  - id: review-20261112-activity
    title: "Constant-case unevaluated-branch diagnostic correctness"
    url: https://github.com/MikePopoloski/slang/commit/0d49773adefee549c5fab7fac6485faa98112e1c
  - id: review-20261112-implementation
    title: "Known-branch matching and unevaluated case bodies"
    url: https://github.com/MikePopoloski/slang/blob/0d49773adefee549c5fab7fac6485faa98112e1c/source/ast/statements/ConditionalStatements.cpp
  - id: review-20261112-tests
    title: "Positive and negative constant-case semantic regressions"
    url: https://github.com/MikePopoloski/slang/blob/0d49773adefee549c5fab7fac6485faa98112e1c/tests/unittests/ast/StatementTests.cpp
  - id: review-20261115-activity
    title: "Restrict new expressions to LRM-permitted contexts"
    url: https://github.com/MikePopoloski/slang/commit/6d677aecd5ad4febec25f0c2632caec42ea6d361
  - id: review-20261115-retained
    title: "Retained context-sensitive new-expression parsing"
    url: https://github.com/MikePopoloski/slang/blob/2664c559c78c150e8b144c8be2cfc1871a66304f/source/parsing/Parser_expressions.cpp
  - id: review-20261115-ast-tests
    title: "Positive and negative new-expression compilation regressions"
    url: https://github.com/MikePopoloski/slang/blob/2664c559c78c150e8b144c8be2cfc1871a66304f/tests/unittests/ast/ClassTests.cpp
  - id: review-20261115-parser-tests
    title: "Misplaced-new parser diagnostics and constructor-call regressions"
    url: https://github.com/MikePopoloski/slang/blob/2664c559c78c150e8b144c8be2cfc1871a66304f/tests/unittests/parsing/ExpressionParsingTests.cpp
  - id: review-20261128-activity
    title: "Correct simulation time-unit contributions from compilation units and packages"
    url: "https://github.com/MikePopoloski/slang/commit/8970e0b1e3a9a142817e62079ea3c3b22ac3def0"
  - id: review-20261128-timescale-tests
    title: "Simulation time-unit semantic regressions"
    url: "https://github.com/MikePopoloski/slang/blob/8970e0b1e3a9a142817e62079ea3c3b22ac3def0/tests/unittests/ast/SystemFuncTests.cpp"
  - id: release-12-2
    title: "Published slang v12.2 language compatibility and correctness release"
    url: "https://github.com/MikePopoloski/slang/releases/tag/v12.2"
  - id: slang-ams-derivative
    title: "Independently maintained ChunzhengLab slang-ams derivative"
    url: "https://github.com/ChunzhengLab/slang-ams/blob/1454b807f791ac79df07be7eb9d2cd16dbf9b3c5/README.md"
  - id: release-12-3
    title: "Published slang v12.3 SystemVerilog compatibility release"
    url: "https://github.com/MikePopoloski/slang/releases/tag/v12.3"
  - id: flow-analysis-loop-exit
    title: "Flow analysis loopExit hook and static loop-variable unrolling"
    url: "https://github.com/MikePopoloski/slang/commit/5a41baf9b37544166e9a54b7dafa99708c4f6361"
  - id: tidy-no-randomize-constructor
    title: "Added NoRandomizeInConstructor static check in slang-tidy"
    url: "https://github.com/MikePopoloski/slang/commit/1407522797babc39b12699acb8af747a34d03bc5"
  - id: tidy-unbounded-delay-consequent
    title: "Added UnboundedDelayInConsequent static check in slang-tidy"
    url: "https://github.com/MikePopoloski/slang/commit/98886be900b894e5c733cee61e1891ce7c7b9be3"
  - id: implicit-function-return-order
    title: "Implicit function return variable ordering before ANSI port arguments"
    url: "https://github.com/MikePopoloski/slang/commit/0f471e136aa5fc81b43630e1e81f6324e570ebfc"
---

### Scope and limits

Upstream slang supplies SystemVerilog design representations and static verification diagnostics. Parsing assertions does not prove their properties, and the frontend is not an event-driven or electrical simulator. Design and Verification remain conventional stages. [Canonical project](#source-code) · [Official documentation](#source-website).

Related derivative: `ChunzhengLab/slang-ams` is independently maintained and explicitly derived from slang. Its Verilog-A/AMS parsing, elaboration and static checking belong to that derivative; they do not mean upstream slang gained Verilog-AMS support or numerical simulation. The derivative's own frontend processing also does not establish an electrical solver, and its AMS-specific development provenance is not attributed upstream. [Independent AMS derivative and limits](#source-slang-ams-derivative).

### Implementation

Round-trippable syntax, reusable elaborated design models and C++/Python APIs support conventional Design representation, source inspection and refactoring. The standalone executable also provides static analysis and diagnostics for Verification. Downstream simulator/synthesis consumers are separate tools; slang is not itself a simulator or logic-synthesis engine. [Documented uses](#source-readme).

The latest reviewed published release is `v12.3`, dated December 22, 2026 (superseding November 20 `v12.2`). It converts numerous former hard errors into downgradable SystemVerilog compatibility diagnostics and incorporates the December 11 include-name fix, while the December 22–23 flow-analysis, `slang-tidy` and AST ordering updates postdate `v12.3`. [Published v12.3](#source-release-12-3) · [Prior v12.2](#source-release-12-2).

### Maintenance evidence

Following `v12.3` on December 22, 2026, `master` commits on December 22–23 extend flow analysis with a `loopExit` hook and static loop-variable unrolling (including `pyslang` bindings), add `NoRandomizeInConstructor` and `UnboundedDelayInConsequent` checks to `slang-tidy`, and land the latest reviewed meaningful commit on December 23 at 18:48:06 UTC inserting the implicit function return variable before ANSI port-list arguments with AST and serializer regression tests. These updates continue frontend semantic and static-analysis maintenance without adding simulation, synthesis or runtime-AI coverage. [Published v12.3](#source-release-12-3) · [Flow-analysis loopExit hook](#source-flow-analysis-loop-exit) · [NoRandomizeInConstructor check](#source-tidy-no-randomize-constructor) · [UnboundedDelayInConsequent check](#source-tidy-unbounded-delay-consequent) · [Implicit return variable ordering](#source-implicit-function-return-order).

Reviewed 2026-10-05. Python bindings add checked conversion from scope-bearing symbols to Scope views, retaining object lifetime. This is a concrete reusable design-API improvement, not simulation or synthesis execution. [Reviewed change](#source-activity-current).

Reviewed October 22, 2026. slang-tidy supplies configurable static checks in addition to the frontend. Assertion parsing and elaboration are distinct from lowering to an executable property model or proving that model. Existing Design/Verification stages are retained without inferring a formal solver. [Static-analysis tool](#source-review-20261022-tidy).

These earlier checkpoints came from static source and documentation review. External EDA, numerical-accuracy and model/API experiments were not rerun; their existing development-provenance evidence is preserved.

Reviewed November 12, 2026. The November 11 correction binds case expressions before marking known unselected bodies as unevaluated and shares constant matching with known-branch selection. Positive and negative tests cover grouped cases, casez, inside ranges, type cases and unknown preceding items while retaining selected-branch diagnostics. This is frontend semantic and diagnostic correctness, not a simulator or new synthesis capability. Existing scope and provenance remain unchanged; upstream tests were inspected, not rerun. [Integrated activity](#source-review-20261112-activity). [Known-branch matching and unevaluated case bodies](#source-review-20261112-implementation) · [Positive and negative constant-case semantic regressions](#source-review-20261112-tests).

Reviewed November 15, 2026. The November 14 correction diagnoses class construction, dynamic-array allocation and shallow-copy new expressions outside the LRM contexts implemented by the parser. AllowNew applies only to the immediate expression: variable initializers (including for-loop variable declarations) and the right-hand side of an outermost blocking assignment statement can allow it, while nested expressions do not inherit permission. super.new constructor calls retain separate placement checks. [Integrated parser and declaration changes](#source-review-20261115-activity); [retained expression parser](#source-review-20261115-retained).

The compilation regression expects 13 MisplacedNew diagnostics across return expressions, a default argument, nonblocking assignments, conditional/parenthesized expressions, assignment patterns, a nested assignment and a call argument. It also includes accepted variable initializers, blocking assignments, scoped construction, shallow copies, dynamic-array initialization, for-loop variable initialization and a valid derived-class super.new call. The parser regression expects 13 MisplacedNew diagnostics plus one InvalidSuperNew, including for-loop assignment and delayed-assignment cases; earlier tests are adjusted to use legal contexts. [Compilation cases](#source-review-20261115-ast-tests); [parser cases](#source-review-20261115-parser-tests); [complete diff](#source-review-20261115-activity).

The repair and regressions remain at master head `2664c559c78c150e8b144c8be2cfc1871a66304f` and the reviewed commit is on its first-parent chain. This is frontend syntax/diagnostic correctness, not new simulation, synthesis or runtime-AI coverage, and it supplies no new AI implementation attribution. Existing Design/Verification and the separately evidenced AI-ASSISTED label remain unchanged. Tests were inspected, not executed; integration does not establish a released version or comprehensive LRM conformance.

Reviewed November 28, 2026. The November 27 implementation makes the global simulation time unit consider compilation units and packages only when they declare or use a time scale, with regressions for time-unit queries and scopes that do not participate. This is frontend semantic correctness, not an added event-driven simulator capability. The reviewed master integration and executable tests do not establish a tagged release or comprehensive LRM compliance; upstream tests were inspected, not run. Existing Scope and development provenance are unchanged. [Integration](#source-review-20261128-activity) · [Regressions](#source-review-20261128-timescale-tests).

The December 11, 2026 master-branch correction preserves the final character of a malformed include name when its closing quote is absent, avoiding truncated filenames and split UTF-8 diagnostics. It adds an executable preprocessor regression checking the missing-quote and file-open diagnostics. This is continued frontend correctness work; it does not add simulation, synthesis or runtime-AI coverage. The already paired Claude parseGuess evidence continues to support the existing AI-ASSISTED label. [Include-name correction and test](#source-activity).

### Development provenance

The September 30 change corrects zero-multiplier string replication and string-concatenation folding, with runtime-evaluation and diagnostic tests. This is compiler correctness work. These runtime operations remain conventional; credited software-development contributions are assessed separately. [Reviewed change](#source-activity-refresh); [current expression implementation](#source-implementation).

Claude is credited for correcting parseGuess to handle member keywords that do not parse as members, avoiding a null dereference. The canonical project retains the parser correction and tests. This supports AI-assisted development. [AI-credited executable implementation](#source-development-implementation-20261018) · [Retained executable code at the reviewed canonical head](#source-development-retained-20261018).

### Selection boundary

The reusable frontend, elaborated design APIs and standalone static-analysis tools provide an independent Digital Design/Verification workflow. Keep downstream numerical simulators, synthesis consumers and the separately maintained AMS derivative distinct from upstream capabilities. Public sources and diffs were reviewed; upstream builds, tests and external tool experiments were not executed for this update. [Canonical implementation](#source-code) · [Static-analysis checks](#source-review-20261022-tidy) · [Derivative boundary](#source-slang-ams-derivative).
