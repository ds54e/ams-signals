---
name: "CoreSpice"
aliases: []
description: "Swift circuit simulator with a netlist parser, command-line interface, electrical analyses and OSDI compact-model execution. Its original code is MIT licensed, while the directly linked swift-osdi component is GPL-3.0-only; the combined distribution is not MIT-only."
scope:
  simulation: { ai: false }
access: "Original Swift code is MIT; directly linked swift-osdi is GPL-3.0-only, the copied OSDI header retains GPL terms, and translated LAPACK algorithms have BSD-style three-clause terms. External compact models retain separate terms."
addedAt: '2026-12-12'
reviewedAt: '2027-01-02'
sources:
  - id: code
    title: "Canonical CoreSpice implementation"
    url: "https://github.com/1amageek/CoreSpice"
    purpose: code
  - id: cli-docs
    title: "Pinned CoreSpice command-line simulation documentation"
    url: "https://github.com/1amageek/CoreSpice/blob/2b22cd478a03e2d119587d583b3e8e8a870f3de8/Sources/CoreSpiceCLI/README.md"
  - id: licensing
    title: "Exact mixed-license distribution inventory"
    url: "https://github.com/1amageek/CoreSpice/blob/2b22cd478a03e2d119587d583b3e8e8a870f3de8/docs/distribution-licensing.md"
  - id: activity
    title: "December 27 BSIM450 physical setup bindings and verification checks"
    url: "https://github.com/1amageek/CoreSpice/commit/cb2a05db92f016b36e442735322cc316dd1661b6"
  - id: activity-202610
    title: "October 20 exact OSDI simulation-parameter preservation"
    url: "https://github.com/1amageek/CoreSpice/commit/82eb35e8bc57402880db3529c8a1dc2045349d87"
  - id: maintenance-earlier
    title: "July 9 analysis-option, initial-condition and input-validation hardening"
    url: "https://github.com/1amageek/CoreSpice/commit/40d70bf21d90b5666a0e6dfa2cd1cd8ee51ca60e"
relations: []
---

### Scope and limits

CoreSpice exposes conventional electrical simulation through a Swift implementation and CLI, establishing Simulation without runtime AI. Source availability and implemented analyses do not establish production qualification or universal compact-model compatibility. External models retain their own compatibility and licensing requirements. [CLI workflow](#source-cli-docs) · [Licensing inventory](#source-licensing).

### Implementation

The public implementation includes a netlist parser, electrical analyses and OSDI compact-model execution. Its original code is MIT, directly linked swift-osdi is GPL-3.0-only, the copied OSDI header retains GPL terms, and translated LAPACK algorithms carry BSD-style three-clause terms. The linked product must not be described as MIT-only. The reviewed tree removed the older restricted native compact-model implementations. [Canonical source](#source-code) · [CLI](#source-cli-docs) · [Exact distribution terms](#source-licensing).

### Maintenance evidence

The main first-parent history records analysis-option handling, initial-condition and input-validation hardening on July 9, 2026 at 23:43:33 UTC and exact OSDI simulation-parameter preservation across preparation and persistence on October 20, 2026 at 20:25:13 UTC. The latest reviewed meaningful first-parent checkpoint on `main` is `cb2a05db92f016b36e442735322cc316dd1661b6` (2026-12-27T19:59:42Z), binding the accepted BSIM450 program and original circuit equations to verified physical setups with executable verification checks in `tools/PR20Verification/`. These separate periods demonstrate technical follow-through on inputs, model execution and verification harnesses; the checkpoint is not a production-validation claim. [Earlier hardening](#source-maintenance-earlier) · [October OSDI checkpoint](#source-activity-202610) · [December 27 BSIM450 verification checkpoint](#source-activity).

### Development provenance

No qualifying credited AI implementation was verified in the reviewed public sources. Instruction files alone do not establish executable contribution, integration and retention, so the development label is omitted. This is an evidence limit, not a claim of exclusively human authorship. [Reviewed implementation](#source-code).

### Selection boundary

An independently usable Swift simulator, netlist entry point and OSDI execution path supply a distinct implementation choice. Selection rests on public code and substantive maintenance; the catalog did not build the simulator or reproduce numerical results. The exact distribution inventory remains necessary context for use of the linked product. [CLI entry point](#source-cli-docs) · [Latest checkpoint](#source-activity) · [October OSDI checkpoint](#source-activity-202610) · [Distribution inventory](#source-licensing).
