---
name: "Vyges LVS"
aliases: []
description: "Experimental layout-versus-schematic comparator with rule-deck reading, device extraction, ERC and traced property tolerances. Structural refinement and explicit device/net bijection support development-time comparison; supported primitives, extraction coverage and deck interpretation limit compatibility and do not establish foundry qualification."
scope:
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is co-credited for implementing the release workflow guard that checks a tag against the crate version. The canonical workflow retains this executable build check; it does not establish AI authorship of the shared extraction dependency."
  sources: [development-code-20261022, development-retained-20261022]
  reviewedAt: '2026-10-22'
access: "Public Rust implementation; supported SPICE inputs or separately prepared extraction artifacts are required."
addedAt: "2026-10-22"
reviewedAt: '2026-12-18'
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/vyges-tools/lvs"
    purpose: "code"
  - id: "readme"
    title: "Project overview at the reviewed revision"
    url: "https://github.com/vyges-tools/lvs/blob/e88382a0a14e7988492f57ba0d389401444b6c1e/README.md"
  - id: "implementation-1"
    title: "Reviewed source: src/compare.rs"
    url: "https://github.com/vyges-tools/lvs/blob/e88382a0a14e7988492f57ba0d389401444b6c1e/src/compare.rs"
  - id: "implementation-2"
    title: "Reviewed source: src/main.rs"
    url: "https://github.com/vyges-tools/lvs/blob/e88382a0a14e7988492f57ba0d389401444b6c1e/src/main.rs"
  - id: "activity"
    title: "Reviewed meaningful change: CLI diagnostics through vyges-events: errors and warnings as structured events under this engine's own codes, the usage plain"
    url: "https://github.com/vyges-tools/lvs/commit/e5c882dd541a600fce48fc48d0aa721535a16bb7"
  - id: development-code-20261022
    title: Credited executable development contribution
    url: https://github.com/vyges-tools/lvs/commit/e59538bdb1b2744e9e49f46e22b888d24052f99b
  - id: development-retained-20261022
    title: Retained executable contribution at the reviewed head
    url: https://github.com/vyges-tools/lvs/blob/94a82bf411d0bfa3e40091f2d4bbeb83133eb146/.github/workflows/release.yml
  - id: website
    title: Official project website and documentation
    url: https://vyges.com/products/loom/lvs/
    purpose: official
  - id: rule-deck-integration
    title: "December 10 rule-deck extraction, ERC and tolerance integration"
    url: "https://github.com/vyges-tools/lvs/commit/7cbce1a35f9f7d01941ce61f89cda1e835470f9d"
  - id: release-0157
    title: "Vyges LVS v0.1.57 release"
    url: "https://github.com/vyges-tools/lvs/releases/tag/v0.1.57"
  - id: rule-deck-reader
    title: "Rule-deck reading and interpretation implementation"
    url: "https://github.com/vyges-tools/lvs/blob/7cbce1a35f9f7d01941ce61f89cda1e835470f9d/src/lvs_deck.rs"
---

### Scope and limits

The exposed operations support Layout. The reviewed operations are conventional; a CLI, API, MCP interface or software-development assistance alone does not add a runtime AI prefix.

The meaningful checkpoint is 2026-10-16T18:48:09Z (`e5c882dd541a600fce48fc48d0aa721535a16bb7`), reviewed independently from later cosmetic or version-only changes. [Implementation activity](#source-activity).

Review was static: public implementation and published tests/documentation were inspected. No external EDA, model/API benchmark, foundry qualification or numerical-accuracy experiment was independently rerun.

### Implementation

The comparator confirms structural refinement with an explicit bijection. Device parameters are compared only when present on both sides, with supported primitive/engineering-suffix handling and stated tolerance; omitted values are not proven equivalent. The December checkpoint extends the limited extraction front end with rule-deck-driven device extraction and ERC.

[Project overview](#source-readme); [Source 1](#source-implementation-1); [Source 2](#source-implementation-2).

### Maintenance evidence

On December 10, 2026, the first-parent integration adds rule-deck reading, device extraction, ERC and traced property tolerances. Relative `TRACE PROPERTY` values are interpreted as percentages. These operations extend the extraction front end, while supported primitives and deck interpretation continue to limit compatibility. [Rule-deck integration](#source-rule-deck-integration) · [Reader implementation](#source-rule-deck-reader).

Version 0.1.57 is documented separately. Neither this release nor the reviewed implementation establishes universal commercial-deck compatibility or foundry qualification. [Release](#source-release-0157).

### Development provenance

Claude is co-credited for implementing the release workflow guard that checks a tag against the crate version. The canonical workflow retains this executable build check; it does not establish AI authorship of the shared extraction dependency. This supports AI-ASSISTED. [Credited change](#source-development-code-20261022) · [Retained implementation](#source-development-retained-20261022).
