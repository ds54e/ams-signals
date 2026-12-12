---
name: "Dali"
aliases: []
description: "Standard-cell placer providing analytical placement, mixed-height legalization, detailed placement and well-aware physical constraints in LEF/DEF workflows. It supports placement and I/O-pin organization; routing and signoff require downstream tools and suitable technology data."
scope:
  layout:
    ai: false
access: "GPL-2.0-or-later C++ source requiring a compiler, CMake/Make, ACT, the Si2 LEF/DEF parser, PhyDB and OpenMP. Runs need LEF/DEF design and technology data; the gridded well-placement flow also uses cell configuration. Optional GUI and experimental solver paths have additional dependencies."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: "code"
    title: "Canonical Dali repository"
    url: "https://github.com/asyncvlsi/Dali"
    purpose: code
  - id: "placer"
    title: "Dali placement flows, legalization and I/O constraints"
    url: "https://github.com/asyncvlsi/Dali/blob/main/dali/placer/README.md"
    purpose: official
  - id: "license-grant"
    title: "Dali source-file GPL version 2 or later grant and flow orchestration"
    url: "https://github.com/asyncvlsi/Dali/blob/main/dali/dali.cc"
  - id: "license"
    title: "Dali GNU General Public License text"
    url: "https://github.com/asyncvlsi/Dali/blob/main/LICENSE"
  - id: "activity"
    title: "Add mixed-height standard-cell legalization on fixed DEF rows"
    url: "https://github.com/asyncvlsi/Dali/commit/2872933a6dd2bf84c4c1a722bcf2bc9bbeb25bf4"
  - id: "maintenance-earlier"
    title: "Add I/O-pin edge constraints and tests"
    url: "https://github.com/asyncvlsi/Dali/commit/fc8dd2f1f8989476a99e18ea76db555407244efc"
---

### Scope and limits

Layout covers analytical placement, legalization, detailed placement, well-aware constraints and I/O-pin placement. Standard-cell and gridded well-placement flows use different legalizers and technology inputs. This is a placement specialist; routing and signoff remain downstream responsibilities. [Placement flows](#source-placer) · [Build and inputs](#source-code).

### Implementation

The C++ flow orchestrates global placement, legalization and placement completion. Mixed-height legalization reserves tall-cell footprints across DEF rows, then packs shorter cells into the remaining legal segments. These implemented geometric and numerical operations support conventional Layout classification. [Flow implementation](#source-license-grant) · [Legalization behavior](#source-placer).

### Maintenance evidence

The July 24, 2026 change adds I/O-pin edge constraints with associated tests. The November 25, 2026 change adds mixed-height standard-cell legalization on fixed DEF rows, including tall-cell footprint reservation and placement-legality checks. These separate placement features establish technical maintenance across distinct periods on the reviewed first-parent default-branch history; dates use UTC committer dates. [Pin constraints](#source-maintenance-earlier) · [Mixed-height legalization](#source-activity).

### Development provenance

The reviewed sources do not establish a credited AI code contribution retained in the current implementation. No development badge is assigned; this is an evidence limit rather than a claim of exclusively human development. [Project implementation](#source-code) · [Reviewed technical change](#source-activity).

### Selection boundary

Dali adds an independently usable LEF/DEF placement workflow with mixed-height and well-aware constraints. The source-file grant specifies GPL-2.0-or-later alongside the repository's GPL text. Placement quality, legality results and runtime claims were not independently reproduced. [Source license grant](#source-license-grant) · [License text](#source-license) · [Placement documentation](#source-placer).
