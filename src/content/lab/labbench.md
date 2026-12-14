---
name: "labbench"
aliases: []
description: "Python framework for reusable instrument racks, concurrent procedure steps, table-driven experiments and structured logging. It coordinates user-supplied laboratory procedures and resources; instrument control and acquisition capabilities depend on the supplied device bindings."
scope:
  test: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for restoring structured logging arguments in a finally block in _Formatter.format. The repair was integrated by the November 23 first-parent merge and remains in src/labbench/util.py."
  sources: [development-credit, file-4, development-integration]
  reviewedAt: '2026-12-14'
access: "Custom NIST software notice with notice and acknowledgment conditions; no MIT/BSD or SPDX license classification is asserted. Version pinning is recommended."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: code
    title: "Canonical project source"
    url: "https://github.com/usnistgov/labbench"
    purpose: code
  - id: activity
    title: "Reviewed meaningful first-parent implementation checkpoint"
    url: "https://github.com/usnistgov/labbench/commit/1ff8a4c73fe601d940876c8da447e42f72ca9978"
  - id: maintenance-earlier
    title: "Earlier technical maintenance checkpoint"
    url: "https://github.com/usnistgov/labbench/commit/192609feef400072c8e20e7ddbe8beacfe895052"
  - id: file-1
    title: "Pinned LICENSE.md"
    url: "https://github.com/usnistgov/labbench/blob/10d1510f71e7a46cc082e8c3cebcabdc9ee1aec0/LICENSE.md"
  - id: file-2
    title: "Pinned src/labbench/_rack.py"
    url: "https://github.com/usnistgov/labbench/blob/10d1510f71e7a46cc082e8c3cebcabdc9ee1aec0/src/labbench/_rack.py"
  - id: file-3
    title: "Pinned src/labbench/_backends.py"
    url: "https://github.com/usnistgov/labbench/blob/10d1510f71e7a46cc082e8c3cebcabdc9ee1aec0/src/labbench/_backends.py"
  - id: file-4
    title: "Pinned src/labbench/util.py"
    url: "https://github.com/usnistgov/labbench/blob/10d1510f71e7a46cc082e8c3cebcabdc9ee1aec0/src/labbench/util.py"
  - id: file-5
    title: "Pinned README.md"
    url: "https://github.com/usnistgov/labbench/blob/10d1510f71e7a46cc082e8c3cebcabdc9ee1aec0/README.md"
  - id: development-credit
    title: "Claude-credited executable contribution"
    url: "https://github.com/usnistgov/labbench/commit/619908c757eeab8504e417a1c6c958723233fcac"
  - id: development-integration
    title: "First-parent integration of credited contribution"
    url: "https://github.com/usnistgov/labbench/commit/e30d47f1d60814f18abcfa390969d3a120b14e5d"
---

### Selection boundary

BoundSequence coordinates declared steps, input signatures, concurrent calls and cleanup. Rack and Sequence compose reusable laboratory procedures, and iterate_from_csv runs a procedure for each row of experimental conditions. This experiment layer is distinct from the PyVISA transport dependency. [_rack.py](#source-file-2).

### Scope and limits

Test is the reviewed stage. Generic backend write/query methods and external device collections do not independently establish Control or Acquisition for this entry. Users supply device bindings and procedures, and API changes may arrive without deprecation warnings. The NIST notice permits use, modification and redistribution subject to its notice and acknowledgment terms. [_backends.py](#source-file-3) · [LICENSE.md](#source-file-1).

### Maintenance evidence

December 9, 2026 integrates runtime and type-compatibility fixes with backend, rack, logging and serialization regression work through PR #35. August 27 separately corrects VISA timeout conversion from milliseconds to seconds. The later README-only head is excluded from meaningful activity. [Current checkpoint](#source-activity) · [Earlier maintenance](#source-maintenance-earlier).

Reviewed December 14, 2026 from source and the supplied repository-history review. No hardware measurements or upstream regression runs were independently reproduced.

### Development provenance

Claude is credited for restoring structured logging arguments in a finally block in _Formatter.format. The repair was integrated by the November 23 first-parent merge and remains in src/labbench/util.py. [Credited change](#source-development-credit) · [Retained implementation](#source-file-4). [Canonical integration](#source-development-integration).
