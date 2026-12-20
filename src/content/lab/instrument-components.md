---
name: "Instrument Components"
aliases: []
description: "Rust and C# instrument software with measured-data analysis helpers, scripted instrument fixtures and optional OpenTAP integration. Vendor driver packages are separate; the published core is a software preview with physical hardware verification pending."
scope:
  analysis: { ai: false }
  test: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Codex is credited for the integrated SCPI reliability repair. The retained mock transport queues pending response bytes so short reads do not discard the remainder."
  sources: [development-credit, scripted-fixtures]
  reviewedAt: '2026-12-20'
access: "MIT OR Apache-2.0; optional VISA integration requires native VISA. Vendor packages and SDK composition have separate version and toolchain requirements."
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/josh-hemphill/instrument-components"
    purpose: code
  - id: activity
    title: "Latest meaningful first-parent maintenance checkpoint"
    url: "https://github.com/josh-hemphill/instrument-components/commit/2d042fdd76e6d933ffe61fe6b90e6abc38381d00"
  - id: earlier-maintenance
    title: "Earlier substantive engineering maintenance"
    url: "https://github.com/josh-hemphill/instrument-components/commit/ee39225ec0b48429af8c72207c0e40a4e514617f"
  - id: license
    title: "Project license terms"
    url: "https://github.com/josh-hemphill/instrument-components/blob/2d042fdd76e6d933ffe61fe6b90e6abc38381d00/LICENSE-APACHE"
  - id: project-guide
    title: "Project workflows, dependencies and limitations"
    url: "https://github.com/josh-hemphill/instrument-components/blob/2d042fdd76e6d933ffe61fe6b90e6abc38381d00/README.md"
  - id: mit-license
    title: "Alternative MIT license terms"
    url: "https://github.com/josh-hemphill/instrument-components/blob/2d042fdd76e6d933ffe61fe6b90e6abc38381d00/LICENSE-MIT"
  - id: measurement-analysis
    title: "Measured-sample summaries and aligned transformations"
    url: "https://github.com/josh-hemphill/instrument-components/blob/2d042fdd76e6d933ffe61fe6b90e6abc38381d00/crates/instrument-analysis/src/lib.rs"
  - id: scripted-fixtures
    title: "Retained scripted fixtures and pending-response transport"
    url: "https://github.com/josh-hemphill/instrument-components/blob/2d042fdd76e6d933ffe61fe6b90e6abc38381d00/crates/instrument-core/src/mock.rs"
  - id: development-credit
    title: "Credited executable development contribution"
    url: "https://github.com/josh-hemphill/instrument-components/commit/c7c046e05e5272b054be62d6ba01af9f087ef240"
---

### Scope and limits

The current core separates device-specific vendor implementations from neutral instrument contracts. Contracts and transport interfaces alone do not establish Control or Acquisition. Published packages are a software preview with physical hardware verification pending, and optional VISA integration requires native VISA. [Project guide](#source-project-guide) · [Apache license](#source-license) · [MIT license](#source-mit-license).

### Implementation

Measured-sample helpers summarize bounded waveforms, compute counter deltas and subtract aligned points, rejecting invalid inputs or unknown continuity. MockTransport and ScriptedFixtureBuilder provide reusable request/response fixtures with injected read and write failures. These user-facing numerical operations and executable instrument substitutes establish Analysis and Test independently of ordinary repository unit tests. [Analysis helpers](#source-measurement-analysis) · [Scripted fixtures](#source-scripted-fixtures).

### Maintenance evidence

December 20, 2026 adds executable validation and tests that gate staged Rust workspace and vendor composition on workspace checks and minimum toolchains. September 6, 2026 separately adds an optional OpenTAP VISA provider with session disposal on configuration failure. These first-parent UTC checkpoints document maintenance in distinct periods. [Workspace validation](#source-activity) · [OpenTAP integration](#source-earlier-maintenance).

### Development provenance

Codex is credited on the integrated October 6, 2026 SCPI reliability repair. A pending byte queue retains the unread part of a scripted response when the caller supplies a smaller buffer. That implementation remains at the pinned head; a later rewritten consumer sample is not used as retained attribution. [Credited repair](#source-development-credit) · [Retained transport](#source-scripted-fixtures).

### Selection boundary

Dual Rust/C# contracts, scripted fixtures, numerical measurement helpers and optional OpenTAP integration add a distinct developer workflow alongside PyVISA-Sim. Separately packaged vendor activity is outside this repository identity. No upstream suite or physical instrument workflow was independently executed; mock behavior is not physical interoperability evidence. [Canonical implementation](#source-code).
