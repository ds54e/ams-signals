---
name: "vyges-formal"
aliases: []
description: "Formal property-campaign runner with monitor binding, proof preparation, counterexample replay and mutation workflows. It coordinates external proof and simulation tools; reset assumptions, bounded outcomes and unreplayed counterexamples remain explicit interpretation limits."
scope:
  verification:
    ai: false
access: "Apache-2.0 public source; external proof/simulation tools and a Liberty model are required."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/vyges-tools/formal"
    purpose: code
  - id: "activity"
    title: "Latest reviewed meaningful first-parent implementation"
    url: "https://github.com/vyges-tools/formal/commit/1bdff6c96ca4aa5c4e488b8b88cf3aa34677503e"
  - id: "license"
    title: "Apache-2.0 license"
    url: "https://github.com/vyges-tools/formal/blob/9e81af68404e16806fd2ef42e2b989ef542ed1e9/LICENSE"
  - id: "flow"
    title: "Property proof, replay and mutation flow"
    url: "https://github.com/vyges-tools/formal/blob/9e81af68404e16806fd2ef42e2b989ef542ed1e9/src/flow.rs"
  - id: "release"
    title: "Release v0.1.57"
    url: "https://github.com/vyges-tools/formal/releases/tag/v0.1.57"
  - id: "prover-reporting"
    title: "Record deciding prover and depth"
    url: "https://github.com/vyges-tools/formal/commit/fd72f4c35d04545c5ccffa0960f93e07de815ac0"
---

### Implementation

The flow binds monitors, prepares proof models, runs individual proofs and coordinates replay and mutation workflows. Yosys synthesis is internal proof preparation rather than an independent user-facing Synthesis stage. These implemented operations support conventional Verification. [Flow implementation](#source-flow).

### Scope and limits

External proof/simulation tools and a Liberty model are prerequisites. Reset assumptions and bounded proof depth constrain verdicts; an unreplayed counterexample is not equivalent to a successfully reproduced simulation failure. No qualifying AI-development attribution was established in the supplied review. [Flow](#source-flow) · [License](#source-license).

### Maintenance evidence

The December 4, 2026 first-parent checkpoint changes Linux executable allocation to TCMalloc. Earlier November 20 work records the actual deciding prover and depth. Version v0.1.57 was released December 10; its version/dependency bump is distinct from meaningful executable activity. [Checkpoint](#source-activity) · [Prover reporting](#source-prover-reporting) · [Release](#source-release).
