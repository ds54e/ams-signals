---
name: "Verible"
aliases: []
description: "SystemVerilog developer-tool suite providing parsing, linting, formatting, language-server support and source-analysis utilities. Its parser handles unpreprocessed source for editor and single-file workflows, with reusable components for building additional HDL tooling without a full simulation or synthesis run."
scope:
  design:
    ai: false
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "The maintainer credits Gemini-generated changes in executable C++ container tests, then human review and refinement. The canonical project retains the corrected allocation-capacity assertions."
  sources: ["development-implementation-20261018", "development-retained-20261018"]
  reviewedAt: '2026-10-18'
access: "Public source implementation; tool and environment requirements are documented by the project."
addedAt: "2026-09-05"
reviewedAt: "2026-12-18"
relations:
  - company: google
    kind: organization-named-in-source
    source: company-authors
sources:
  - id: "code"
    title: "Canonical Verible repository"
    url: "https://github.com/chipsalliance/verible"
    purpose: "code"
  - id: "readme"
    title: "README at the reviewed revision"
    url: "https://github.com/chipsalliance/verible/blob/0f26265133bda3ade669bc36fc71a6e1f39ad809/README.md"
  - id: "implementation"
    title: "Reviewed implementation: verible/verilog/formatting/token-annotator.cc"
    url: "https://github.com/chipsalliance/verible/blob/0f26265133bda3ade669bc36fc71a6e1f39ad809/verible/verilog/formatting/token-annotator.cc"
  - id: "activity"
    title: "Merge pull request #2581 from kbrunham-intel/fix/2008"
    url: "https://github.com/chipsalliance/verible/commit/b975d9d903f7a60510393d438a086294ab086dea"
  - id: "website"
    title: "Official project documentation"
    url: "https://chipsalliance.github.io/verible/"
    purpose: "official"
  - id: "activity-refresh"
    title: "Fix formatting of modport dot member selects"
    url: "https://github.com/chipsalliance/verible/commit/0f26265133bda3ade669bc36fc71a6e1f39ad809"
  - id: "development-implementation-20261018"
    title: "AI-credited executable implementation"
    url: "https://github.com/chipsalliance/verible/commit/d0d15e081a5f9c2b4dd8391bf69679718801eafe"
  - id: "development-retained-20261018"
    title: "Retained executable code at the reviewed canonical head"
    url: "https://github.com/chipsalliance/verible/blob/0f26265133bda3ade669bc36fc71a6e1f39ad809/verible/common/util/container-proxy_test.cc"
  - id: "related-asfigo-cnstlint"
    title: "Related Verible-based SystemVerilog constraint linter (AsFigo cnstlint)"
    url: "https://github.com/AsFigo/cnstlint"
  - id: "related-asfigo-fcovlint"
    title: "Related Verible-based functional coverage linter (AsFigo fcovlint)"
    url: "https://github.com/AsFigo/fcovlint"
  - id: "related-asfigo-svalint"
    title: "Related Verible-based SVA assertion linter (AsFigo svalint)"
    url: "https://github.com/AsFigo/svalint"
  - id: "company-authors"
    title: "Verible copyright authors"
    url: "https://github.com/chipsalliance/verible/blob/master/AUTHORS"
  - id: ranged-enum-compatibility-checkpoint
    title: "December 10 ranged-enum compatibility extension"
    url: https://github.com/chipsalliance/verible/commit/18044dc8bb8f2cdfdabc10f288a39b3ffd11bd01
  - id: ranged-enum-compatibility-implementation
    title: "Parser support for ranged enums without a datatype"
    url: https://github.com/chipsalliance/verible/blob/18044dc8bb8f2cdfdabc10f288a39b3ffd11bd01/verible/verilog/parser/verilog.y
  - id: ranged-enum-compatibility-review
    title: "Ranged-enum parser and formatter regression coverage"
    url: https://github.com/chipsalliance/verible/pull/2624
  - id: ranged-enum-compatibility-release
    title: "Release v0.0-4318-g18044dc8"
    url: https://github.com/chipsalliance/verible/releases/tag/v0.0-4318-g18044dc8
---

### Implementation

Formatting, source transformations and language services support conventional HDL Design authoring, while standalone style lint supplies Verification. The parser supports unpreprocessed source and reusable syntax components; none of these operations performs logic synthesis or simulation. [Reviewed tool suite](#source-readme).

### Maintenance evidence

The December 10, 2026 integration supports enums with ranges but no datatype, with parser and formatter tests, and is included in release v0.0-4318-g18044dc8. This is a non-IEEE compatibility extension accepted by several simulators; it does not expand standards conformance. The primary license still includes Apache-2.0. [Implementation checkpoint](#source-ranged-enum-compatibility-checkpoint) · [Implementation](#source-ranged-enum-compatibility-implementation) · [Integration and review](#source-ranged-enum-compatibility-review) · [Release v0.0-4318-g18044dc8](#source-ranged-enum-compatibility-release).

The September 23 merge corrects spacing for nested member selects inside explicit modport connections. Formatter and token-annotation regressions distinguish the leading port-name separator from dots inside expressions, so this is functional formatter correctness rather than cosmetic repository churn. [Reviewed merge](#source-activity-refresh); [spacing implementation](#source-implementation).

### Development provenance

The maintainer credits Gemini-generated changes in executable C++ container tests, then human review and refinement. The canonical project retains the corrected allocation-capacity assertions. This supports AI-assisted development. [AI-credited executable implementation](#source-development-implementation-20261018) · [Retained executable code at the reviewed canonical head](#source-development-retained-20261018).

### Selection boundary

The [AUTHORS file](#source-company-authors) lists Google LLC among the project's copyright authors.

AsFigo's narrow single-topic Python wrappers over Verible syntax trees — [cnstlint](#source-related-asfigo-cnstlint), [fcovlint](#source-related-asfigo-fcovlint) and [svalint](#source-related-asfigo-svalint) — are consolidated here as related references rather than separate catalog listings; their separate rules, provenance and activity are not attributed to Verible.
