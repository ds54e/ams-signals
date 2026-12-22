---
name: sv-parser
aliases: []
description: >-
  Rust library for SystemVerilog preprocessing and concrete syntax trees, exposing parsing, node traversal and source-text access for downstream RTL tools.
  It handles includes and macros but is not a semantic elaborator, simulator or synthesis engine; complete language conformance has not been independently established.
scope:
  design:
    ai: false
access: Public Rust source under MIT or Apache-2.0; consumers integrate the library through a compatible Rust toolchain.
addedAt: '2026-12-22'
reviewedAt: '2026-12-22'
sources:
  - id: code
    title: Canonical sv-parser implementation
    url: https://github.com/dalance/sv-parser
    purpose: code
  - id: activity
    title: Integrate type equality and case type-reference parsing
    url: https://github.com/dalance/sv-parser/commit/48ac02e5976f867a94de84827a003e18d7e7cc15
  - id: conditional-generate-inside-expressions
    title: Repair inside expressions in conditional generate constructs
    url: https://github.com/dalance/sv-parser/commit/323589cbbdf32f3dab64a373334901ada28d8416
  - id: public-parser-api
    title: Public parsing, syntax-tree traversal and source-text API
    url: https://github.com/dalance/sv-parser/blob/48ac02e5976f867a94de84827a003e18d7e7cc15/sv-parser/src/lib.rs
  - id: expression-grammar
    title: SystemVerilog expression grammar and type-reference operands
    url: https://github.com/dalance/sv-parser/blob/48ac02e5976f867a94de84827a003e18d7e7cc15/sv-parser-parser/src/expressions/expressions.rs
  - id: preprocessor-implementation
    title: SystemVerilog include and macro preprocessing
    url: https://github.com/dalance/sv-parser/blob/48ac02e5976f867a94de84827a003e18d7e7cc15/sv-parser-pp/src/preprocess.rs
  - id: project-guide
    title: sv-parser library usage and project overview
    url: https://github.com/dalance/sv-parser/blob/48ac02e5976f867a94de84827a003e18d7e7cc15/README.md
  - id: mit-license
    title: sv-parser MIT license
    url: https://github.com/dalance/sv-parser/blob/48ac02e5976f867a94de84827a003e18d7e7cc15/LICENSE-MIT
  - id: apache-license
    title: sv-parser Apache License alternative
    url: https://github.com/dalance/sv-parser/blob/48ac02e5976f867a94de84827a003e18d7e7cc15/LICENSE-APACHE
---

### Scope and limits

The public syntax-tree and traversal API exposes RTL structure as a reusable Design representation. Parsing and preprocessing do not establish semantic elaboration, logic synthesis, simulation, formal verification or physical implementation. The upstream conformance description was not independently verified. [Public API](#source-public-parser-api) · [Project guide](#source-project-guide).

### Implementation

The Rust library exposes `parse_sv`, `parse_sv_pp`, `SyntaxTree`, `get_str` and iteration over parsed nodes. Its own grammar represents SystemVerilog expressions, including type-reference operands, while the preprocessor implements macro and include handling. This is a reusable Rust frontend rather than a thin binding to another parser; no runtime AI path is claimed. [Parsing and traversal](#source-public-parser-api) · [Expression grammar](#source-expression-grammar) · [Preprocessing](#source-preprocessor-implementation).

### Maintenance evidence

The March 30, 2026 first-parent integration repairs inside expressions in module-level conditional generate constructs, with grammar, syntax-tree and regression changes. The June 10 integration at 00:58:46 UTC adds type equality/inequality and case type-reference handling with tests; it is the latest reviewed meaningful commit and captured master head. These separate-period correctness repairs support low-cadence maintenance, not monthly development or December activity. [Generate-expression repair](#source-conditional-generate-inside-expressions) · [Type parsing repair](#source-activity).

### Development provenance

The reviewed public history and retained source did not establish qualifying AI implementation attribution. No AI-ASSISTED label is assigned; absence of verified public evidence does not prove exclusively human development. [Canonical implementation](#source-code) · [Reviewed source](#source-public-parser-api).

### Selection boundary

A Rust-native preprocessing and concrete-syntax-tree library adds a distinct reusable frontend alongside other RTL parsers. Its own grammar tests support implementation maintenance rather than a user-facing Verification stage, and no simulator or language-conformance suite was run for this review. The project offers MIT or Apache-2.0 licensing. [Library guide](#source-project-guide) · [MIT license](#source-mit-license) · [Apache alternative](#source-apache-license).
