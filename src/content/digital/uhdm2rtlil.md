---
name: "uhdm2rtlil"
aliases: []
description: "Mixed-language SystemVerilog and VHDL synthesis frontend that translates elaborated Surelog/UHDM designs into Yosys RTLIL. Built on Yosys and Surelog/UHDM, it handles SystemVerilog and VHDL constructs including arrays, aggregates, subprograms, fixed_pkg and imported package variables, exposing imported circuits to Yosys optimization and technology mapping with checkrtl validation."
scope:
  synthesis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "The project documents iterative Claude implementation of SystemVerilog-to-RTLIL handlers, with credited executable harness corrections retained in the canonical project."
  sources: ["development-implementation-20261018", "development-retained-20261018", "development-1"]
  reviewedAt: '2026-11-24'
access: "Public source implementation; tool and environment requirements are documented by the project."
addedAt: "2026-09-05"
reviewedAt: "2027-01-02"
sources:
  - id: "former-location"
    title: "Former repository URL now identifies a fork of the transferred upstream"
    url: "https://github.com/alainmarcel/uhdm2rtlil"
  - id: "code"
    title: "Canonical uhdm2rtlil repository"
    url: "https://github.com/chipsalliance/uhdm2rtlil"
    purpose: "code"
  - id: "readme"
    title: "README at the reviewed revision"
    url: "https://github.com/chipsalliance/uhdm2rtlil/blob/254630189f33a046fe416779b02118d6a6b164d7/README.md"
  - id: "implementation"
    title: "Reviewed implementation: src/frontends/uhdm/uhdm2rtlil.cpp"
    url: "https://github.com/chipsalliance/uhdm2rtlil/blob/254630189f33a046fe416779b02118d6a6b164d7/src/frontends/uhdm/uhdm2rtlil.cpp"
  - id: "activity"
    title: "Merge pull request #697 from alainmarcel/nonzero_lsb_range"
    url: "https://github.com/chipsalliance/uhdm2rtlil/commit/e591c178fc1479931d41be5abf2d046e81320c6b"
  - id: "development-1"
    title: "Maintainer account of AI-assisted frontend implementation"
    url: "https://github.com/chipsalliance/uhdm2rtlil/blob/254630189f33a046fe416779b02118d6a6b164d7/README.md"
  - id: "development-2"
    title: "Initial implementation"
    url: "https://github.com/chipsalliance/uhdm2rtlil/commit/0088173202e17de056690375880593dff157681a"
  - id: "activity-refresh"
    title: "Correct generated co-simulation configuration wrappers"
    url: "https://github.com/chipsalliance/uhdm2rtlil/commit/254630189f33a046fe416779b02118d6a6b164d7"
  - id: "activity-current"
    title: "Mixed-array field writes preserve process-owned element temporaries"
    url: "https://github.com/chipsalliance/uhdm2rtlil/commit/42b1c3b0324c1e676ccb657aecfc7b35ecf9dda8"
  - id: "review-20261011-1"
    title: "Reviewed implementation integration"
    url: "https://github.com/chipsalliance/uhdm2rtlil/commit/cae3a36517cae5bc47f0f551fcf158d665e71d49"
  - id: "development-implementation-20261018"
    title: "AI-credited executable implementation"
    url: "https://github.com/chipsalliance/uhdm2rtlil/commit/881f366a4a5671cce25270abc1f87127f016c9f8"
  - id: "development-retained-20261018"
    title: "Retained executable code at the reviewed canonical head"
    url: "https://github.com/chipsalliance/uhdm2rtlil/blob/a990fdda52344e57096319197901969d52bb209d/test/core_sweep.py"
  - id: "release-0-72-0"
    title: "uhdm2rtlil v0.72.0 release on Yosys v0.72 and Surelog/UHDM v2.4"
    url: "https://github.com/chipsalliance/uhdm2rtlil/releases/tag/v0.72.0"
  - id: "maintenance-20270102"
    title: "January 2 fix for unbounded combinational for loops in UHDM lowering"
    url: "https://github.com/chipsalliance/uhdm2rtlil/commit/cbc8d27346fa7d8fd88c3cb5a7c096a81db3aa66"
---

### Implementation

Canonical development now lives under CHIPS Alliance. The former personal-account URL now resolves to a fork; the catalog follows the transferred upstream repository and preserves its earlier activity history. [Canonical source](#source-code); [Former location](#source-former-location).

The frontend now operates as a mixed-language SystemVerilog and VHDL frontend for Yosys, registering `read_sv` for in-process Surelog elaboration and `read_uhdm` for an existing UHDM database. It translates elaborated SystemVerilog and VHDL modules, processes, arrays, aggregates, subprograms, `fixed_pkg` operations, imported package variables and other supported constructs into Yosys RTLIL, with `checkrtl` validation; Yosys then supplies optimization and mapping. The maintainer documents Claude-driven implementation of the translation handlers. Reported comparison campaigns validate exercised constructs and do not establish complete SystemVerilog or VHDL support. [Usage and development account](#source-readme); [translation implementation](#source-implementation); [v0.72.0 release](#source-release-0-72-0).

### Maintenance evidence

Reviewed October 1, 2026 at `254630189f33a046fe416779b02118d6a6b164d7`. The October 1 head corrects generated co-simulation wrappers, including port-name parsing and duplicate configuration parameters. These are frontend-validation harness repairs; reported sweep results remain author-reported and include explicitly unmeasured or divergent cases. [Current project source](#source-readme); [meaningful activity](#source-activity-refresh).

The reviewed lowering path handles unpacked-array function arguments/outputs, function-local loop lifetime and NBA driver cases. The captured head additionally repairs dropped writes to nested struct members in function-local variables, with an equivalence regression. Scope remains phase-specific lowering rather than a language-completeness guarantee. [Reviewed implementation integration](#source-review-20261011-1)

On January 1, 2027 UTC, `v0.72.0` shipped on Yosys v0.72 and Surelog/UHDM v2.4, expanding mixed-language SystemVerilog and VHDL lowering (including VHDL arrays, aggregates, subprograms, `fixed_pkg`, signed array elements, run-once package procedures, SystemVerilog imported package variables and keyed/default assignment patterns) alongside `checkrtl` validation. On January 2, 2027 UTC, `cbc8d27346fa7d8fd88c3cb5a7c096a81db3aa66` fixed combinational `for` loops whose conditions do not bound their loop variable in UHDM lowering, establishing the reviewed meaningful checkpoint already present in the stored capture. [v0.72.0 release](#source-release-0-72-0) · [January 2 lowering fix](#source-maintenance-20270102).

The implementation review preserves functional Scope. Source and regression evidence was inspected; external EDA/model/conformance experiments were not rerun.

The project documents iterative Claude implementation of SystemVerilog-to-RTLIL handlers, with credited executable harness corrections retained in the canonical project. [AI-credited executable implementation](#source-development-implementation-20261018) · [Retained executable code at the reviewed canonical head](#source-development-retained-20261018).

### Scope and limits

UHDM-to-RTLIL lowering explicitly enables Yosys synthesis. Equivalence/co-simulation campaigns test the frontend itself and do not add a user-facing Verification stage. The intermediate representation does not warrant a second Design mark by itself. [Reviewed source](#source-readme).

UHDM-to-RTLIL compilation and translation-validation campaigns execute conventionally. The author documents Claude-driven core translation-handler development, supporting AI-assisted development without turning synthesis into AI Synthesis. [AI/stage evidence](#source-readme).

### Development provenance

The earlier reviewed implementation supports **AI-ASSISTED**. The initial vibe-coding implementation and maintainer’s iterative Claude handler-development account concern the actual C++ translation core. The account attributes executable frontend development. [Current maintainer development account](#source-development-1); [Initial implementation](#source-development-2).
