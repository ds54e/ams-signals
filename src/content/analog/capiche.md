---
name: "Capiche"
aliases: ["capiche"]
description: "Parasitic-capacitance characterization tools that generate and validate coefficients from foundry metal stacks and merge them into Magic extraction technology files. Direct 2D solving, coefficient fitting and process-specific integration support PDK extraction development; remaining geometry and model approximations prevent treating the output as foundry signoff."
scope:
  layout: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "The maintainer credits Claude with implementing the PDK extraction-file merger. The canonical revision retains merge_extract.py with executable coefficient integration for SKY130, GF180 and IHP technology files."
  sources: ["dev-merger", "merger"]
  reviewedAt: '2026-12-12'
access: "Public source under GNU GPL version 2; no separate or-later declaration was established. Requires process stack inputs and the tools needed by the chosen characterization and Magic integration workflow."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical Capiche implementation"
    url: "https://github.com/RTimothyEdwards/capiche"
    purpose: code
  - id: overview
    title: "Pinned characterization usage and PDK integration guide"
    url: "https://github.com/RTimothyEdwards/capiche/blob/85905e8810982bd89966cbf8b7e9d3fd1e922d42/README.md"
  - id: dev-merger
    title: "Claude-credited PDK extraction-file merger implementation"
    url: "https://github.com/RTimothyEdwards/capiche/commit/53125a1197369f975ffae2e262ec7e2cef144a7e"
  - id: merger
    title: "Retained SKY130, GF180 and IHP extraction coefficient merger"
    url: "https://github.com/RTimothyEdwards/capiche/blob/85905e8810982bd89966cbf8b7e9d3fd1e922d42/src/capiche/merge_extract.py"
  - id: activity
    title: "November 11 IHP dielectric-stack, regeneration and cache fixes"
    url: "https://github.com/RTimothyEdwards/capiche/commit/85905e8810982bd89966cbf8b7e9d3fd1e922d42"
  - id: maintenance-earlier
    title: "November 3 direct 2D solver and coefficient-calculation corrections"
    url: "https://github.com/RTimothyEdwards/capiche/commit/bf6bee7d77650f0423cef7178d491f666e1bd19d"
relations: []
---

### Scope and limits

Layout covers dedicated parasitic-extraction infrastructure: metal-stack characterization, capacitance coefficient generation and integration into Magic technology files. Numerical field solving serves this extraction workflow rather than establishing a separate general circuit Simulation stage. Upstream retains extraction-model approximations, so generated coefficients are not a foundry-signoff claim. [Workflow and limitations](#source-overview).

### Implementation

The public implementation generates and validates capacitance coefficients, including a direct 2D solver and fitting logic. The merger reads generated nominal, high-capacitance and low-capacitance results and updates supported coefficient lines in process-specific Magic extraction sections. It preserves unrelated lines and reports unmatched coefficients or unsupported variants. Profiles cover SKY130, GF180 and IHP; running the merger without its write option produces a report. [Canonical source](#source-code) · [Solver and fitting changes](#source-maintenance-earlier) · [Merger implementation](#source-merger).

### Maintenance evidence

The November 3, 2026 main first-parent commit at 16:42:35 UTC adds the executable direct 2D solver and corrects sidewall calculations, stack models and fitting. The November 11 checkpoint at 01:49:07 UTC repairs IHP dielectric-stack handling, coefficient regeneration and cache invalidation. Together these document successive numerical and integration maintenance, not merely regenerated data or version metadata. The dates are UTC committer dates. [Earlier technical work](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The maintainer explicitly credits Claude Opus 5.5 with providing the extraction-file merger. Its attributed diff implements profile selection, coefficient lookup and replacement, reporting and optional writing. The reviewed canonical revision retains that executable merger for SKY130, GF180 and both IHP process profiles. This supports assisted development for the merger, independently of contribution size and without implying runtime AI or attributing all solver code to AI. [Credited implementation](#source-dev-merger) · [Retained merger](#source-merger).

### Selection boundary

Capiche fills a process-characterization and extraction-coefficient integration role alongside Magic and FasterCap. Its independently usable solver, fitting and merging operations provide a distinct contribution beyond a generic field solver or layout editor. Source and maintenance review supports this entry; the characterization flows and resulting coefficient accuracy were not independently reproduced. [Usage and engineering boundary](#source-overview) · [Implementation](#source-code).
