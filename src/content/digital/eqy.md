---
name: "EQY"
aliases: []
description: "Yosys-based formal equivalence-checking flow that matches and partitions reference and transformed designs. Configurable proof strategies work on the partitions, making it possible to inspect which portions were proven and which remain failed, timed out or unproven."
scope:
  verification:
    ai: false
access: "Public source implementation; tool and environment requirements are documented by the project."
addedAt: "2026-09-05"
reviewedAt: '2026-12-21'
sources:
  - id: "code"
    title: "Canonical EQY repository"
    url: "https://github.com/YosysHQ/eqy"
    purpose: "code"
  - id: "readme"
    title: "README at the reviewed revision"
    url: "https://github.com/YosysHQ/eqy/blob/7a92d8441aa442dd1b5543458d6f1060a8f85dd1/README.md"
  - id: "implementation"
    title: "Reviewed implementation: src/eqy.py"
    url: "https://github.com/YosysHQ/eqy/blob/7a92d8441aa442dd1b5543458d6f1060a8f85dd1/src/eqy.py"
  - id: "activity"
    title: "Fix Windows CRLF in summary_targets.list breaking bash while-read (#100)"
    url: "https://github.com/YosysHQ/eqy/commit/4a72eb94fc253062464afee4d0018359017bb846"
  - id: "website"
    title: "Official project documentation"
    url: "https://yosyshq.readthedocs.io/projects/eqy/en/latest/"
    purpose: "official"
  - id: recode-fallback-fix
    title: "Repair recoded consumers and add fallback state encodings"
    url: "https://github.com/YosysHQ/eqy/commit/d35005d5a794d800484782baf840f8ccee88a649"
  - id: retained-recode-pass
    title: "Recoding implementation with reverse encoding and fallback validation"
    url: "https://github.com/YosysHQ/eqy/blob/d35005d5a794d800484782baf840f8ccee88a649/src/eqy_recode.cc"
  - id: recode-configuration
    title: "Configuration rules for fallback state mappings"
    url: "https://github.com/YosysHQ/eqy/blob/d35005d5a794d800484782baf840f8ccee88a649/docs/source/config.rst"
---

### Scope and limits

EQY provides conventional Verification through partitioned equivalence proofs. Yosys preparation and transformations serve the proof flow rather than a separate synthesis deliverable, and failed, timed-out or unproven partitions remain distinct from successful proofs. [Project overview](#source-readme) · [Proof driver](#source-implementation).

### Implementation

The flow prepares gold and gate designs, matches state and signals, partitions comparisons and schedules configured proof strategies. Recoded state-register consumers now use a reverse encoding; an optional fallback maps unlisted gold values to a specified gate value when partition cuts expose those values. Invalid fallback-only mappings are rejected. [Driver](#source-implementation) · [Recoding implementation](#source-retained-recode-pass) · [Fallback configuration](#source-recode-configuration).

### Maintenance evidence

The September 3, 2026 correction repaired Windows CRLF handling in generated summary targets. The latest reviewed meaningful checkpoint is the November 20 PR #107 integration at 08:18:51 UTC, which repairs recoding and adds fallback handling associated with the Yosys change. Supporting changes include configuration guidance, an FSM example and the timeout-test setup. No new December default-branch activity is established by this review. [Earlier maintenance](#source-activity) · [Recoding and fallback integration](#source-recode-fallback-fix).

### Development provenance

The reviewed recoding integration does not establish qualifying AI-development attribution. Verification remains conventional; this absence of a label is not a claim about all private development practices. [Reviewed contribution](#source-recode-fallback-fix).

### Selection boundary

Configurable matching, partitioning and per-partition proof outcomes give EQY a reusable equivalence-checking role beyond invoking a single solver. The review inspected source changes without rerunning proofs. [Project documentation](#source-website) · [Proof driver](#source-implementation).
