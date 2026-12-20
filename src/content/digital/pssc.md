---
name: pssc
aliases: []
description: Portable Stimulus compiler translating PSS models through Zuspec IR into SystemVerilog verification classes and selected C/Python execution targets. Explicit language opt-ins, packaged Python operation-model/register APIs and compiled-image execution support target-specific workflows; generated stimulus infrastructure does not synthesize DUT RTL or prove correctness.
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude is credited for implementing a HAL fixture plugin that generates a stateless C API through backend hooks. The executable plugin and differential tests remain in the current canonical tree; this supports assisted development of that contribution.
  sources:
  - development-implementation
  - development-retained
  reviewedAt: '2026-10-31'
access: Public Apache-2.0 Python implementation; requires compatible pssparser, Zuspec IR and selected backend/solver packages. SystemVerilog/DPI execution requires a suitable simulator and runtime integration.
addedAt: '2026-10-31'
reviewedAt: '2026-12-20'
sources:
- id: code
  title: Canonical public implementation
  url: https://github.com/PSSTools/pssc
  purpose: code
- id: readme
  title: Reviewed project workflow and boundaries
  url: https://github.com/PSSTools/pssc/blob/ef909bbdde946278984886d1909a6b3d491ddebf/README.md
- id: activity
  title: Reviewed substantive first-parent implementation
  url: https://github.com/PSSTools/pssc/commit/ef909bbdde946278984886d1909a6b3d491ddebf
- id: sv
  title: SystemVerilog package/class backend
  url: https://github.com/PSSTools/pssc/blob/ef909bbdde946278984886d1909a6b3d491ddebf/src/pssc/targets/sv/backend.py
- id: limits
  title: Known dependency and test failures
  url: https://github.com/PSSTools/pssc/blob/ef909bbdde946278984886d1909a6b3d491ddebf/KNOWN_TEST_FAILURES.md
- id: development-implementation
  title: Credited executable implementation
  url: https://github.com/PSSTools/pssc/commit/81b222fb186f4adb8b3038e6bfc57968315e5929
- id: development-retained
  title: Retained implementation at reviewed head
  url: https://github.com/PSSTools/pssc/blob/ef909bbdde946278984886d1909a6b3d491ddebf/tests/plugins/pssc_hal_fixture/pssc_hal_fixture/backend.py
- id: review-20261103-api
  title: Visibility-based hierarchical operation-model APIs and tests
  url: https://github.com/PSSTools/pssc/commit/f37708c43250ee229e39ab1798a5d72cea04a249
- id: language-runtime-integration
  title: Language opt-ins and packaged operation-model execution
  url: https://github.com/PSSTools/pssc/commit/1324a330d3eb4c0049521d0a7f4570ffa6a29e50
- id: repository-release
  title: Repository Release 0.8.0 version checkpoint
  url: https://github.com/PSSTools/pssc/commit/ef2e955ad9e7fd04db3761468fec127126bdcd7f
- id: supported-targets
  title: Current supported targets and C-engine limitations
  url: https://github.com/PSSTools/pssc/blob/d7428dcd8b500c33ac56364649d60ac66d50e760/README.md
---

### Scope and limits

Target availability is not equivalent to complete PSS implementation or qualified simulator support. Backend and solver versions matter, and known dependency/test failures remain documented upstream. This review inspected implementation and tests without executing the generated multi-tool flows. [Known limitations](#source-limits).

C-engine buffer claims and heap operations remain unsupported. A selectable target or runtime is not evidence that every PSS construct is implemented. [Supported-target boundaries](#source-supported-targets).

### Implementation

The driver parses PSS using pssparser, maps it into Zuspec IR and invokes a selected target. The retained SystemVerilog backend emits packages/classes; C and Python paths provide other execution and operation-model interfaces. These serve Verification, not DUT Design or logic Synthesis. The October 30 first-parent integration adds effect sequencing, target legality checks, register-access lowering and executable regression tests. [Project](#source-readme) · [SV backend](#source-sv) · [Integrated changes](#source-activity).

Language extensions require explicit opt-ins through `--allow` or `[tool.pssc.language]`. Packaged Python operation-model and register APIs, compiled-image execution and expanded runtime choices remain target-dependent verification facilities. [Language and execution integration](#source-language-runtime-integration).

### Maintenance evidence

The December 16, 2026 UTC first-parent integration extends language controls, packaging and execution, with opt-in and backward-compatibility regressions. A later same-day repository commit records “Release 0.8.0”; this is a repository version checkpoint, not an established published GitHub Release. [Implementation checkpoint](#source-language-runtime-integration) · [Repository release](#source-repository-release).

### Development provenance

The October 21 HAL fixture implementation explicitly credits Claude and implements a stateless C API through generator hooks. The current canonical branch retains that executable plugin and differential-test path. This supports AI-assisted software development; it does not make generated verification stimulus a runtime AI workflow. [Credited change](#source-development-implementation) · [Retained plugin](#source-development-retained).

### Selection boundary

The canonical first-parent lineage no longer contains the prior October 30 checkpoint. The inspected November 1 replacement exposes the operation-model component tree according to visibility, emits hierarchical accessors and SV interface adapters, and extends C/SV structured accesses with regression tests. Private/protected functions and instances are excluded; these are generator-specific interfaces, not a claim of complete PSS compliance. The maintained implementation supports retention and a new pinned checkpoint while the existing description/Verification classification remains adequate. Existing backend dependency and known-test limitations still apply. [Current integrated implementation/tests](#source-review-20261103-api).
