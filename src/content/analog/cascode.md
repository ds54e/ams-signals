---
name: "Cascode"
aliases: []
description: "Typed analog circuit description language with physical units that compiles hierarchical circuits to SPICE netlists and executes declarative testbenches tied to circuit interfaces and numeric constraints. Automatic topology synthesis and physical layout remain unimplemented roadmap items, so current coverage stays within circuit authoring and SPICE-backed evaluation."
scope:
  design:
    ai: false
  simulation:
    ai: false
access: "BSD-3-Clause source implementation; executing generated testbenches requires an external SPICE simulator and circuit models."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
sources:
  - id: code
    title: "Canonical Cascode repository"
    url: "https://github.com/daniellovell/cascode"
    purpose: code
  - id: guide
    title: "Getting started documentation at reviewed revision"
    url: "https://github.com/daniellovell/cascode/blob/f8d9951275d9cd0f88b7c07a7a70a10ad9e2769d/docs/GETTING_STARTED.md"
  - id: activity
    title: "Support spot gain measurement in declarative benches"
    url: "https://github.com/daniellovell/cascode/commit/f8d9951275d9cd0f88b7c07a7a70a10ad9e2769d"
  - id: earlier
    title: "Derive required bench execution from circuit constraints"
    url: "https://github.com/daniellovell/cascode/commit/2b5fc7050a75cf77f6bd23b9213b1d07f5c6a151"
---

### Scope and limits

Cascode covers Design through its physical-unit circuit DSL and SPICE emission, and Simulation through declarative testbenches and constraint checks executed on external SPICE simulators. Planned topology synthesis and layout generation are not yet implemented, and operations are conventional. [Getting started](#source-guide).

### Maintenance evidence

February 11, 2026 added constraint-driven bench derivation, and March 19, 2026 added spot-frequency gain measurements on `master`. [Constraint derivation](#source-earlier) · [Spot gain support](#source-activity).

### Selection boundary

Cascode is an independent DSL and constraint-verification codebase distinct from Analog Canvas (`cascode-ai/analog-canvas`). Source inspection only; no SPICE simulation was independently executed, and development provenance was not assigned without credited retained-code evidence.
