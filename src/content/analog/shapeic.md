---
name: ShapeIC
description: Rust platform for hierarchical analog circuit exploration using device lookup tables, small-signal models and propagated circuit requirements. Electrical evaluation and a bounded OTA layout/PEX workflow support comparisons with ngspice; supported PDKs, generated tables and fixed layout policies constrain the demonstrated coverage.
scope:
  design:
    ai: false
  simulation:
    ai: false
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is credited for implementing native polynomial expressions and numeric MNA while making Symbolica optional. The executable expression implementation remains in shapeic-mna/src/expr.rs."
  sources: [development-code, development-retained]
  reviewedAt: '2026-12-14'
access: "Public Apache-2.0 Rust source with separate cellkit/LUT resources. Numeric MNA no longer requires Symbolica; optional closed-form symbolic solving retains Symbolica requirements and restrictions. Examples need compatible PDK tables, and the physical flow needs Python layout tools, Magic, ngspice and configured PDK paths."
addedAt: '2026-10-31'
reviewedAt: '2026-12-14'
sources:
- id: activity-20261211
  title: "Per-PDK offline environments and physical-verification paths"
  url: https://github.com/ShapeIC/shapeic/commit/ec50ee88ae497cf208703901a758bf57366e2365
- id: development-retained
  title: "Retained credited implementation"
  url: https://github.com/ShapeIC/shapeic/blob/174b7cc142007b01a0146b9a20fef8e3c1a4ebbe/shapeic-mna/src/expr.rs
- id: development-code
  title: "Credited executable code contribution"
  url: https://github.com/ShapeIC/shapeic/commit/c7c86ce43241ecb99d8a1c958bc66b5f6cbe3b3f
- id: "official"
  title: "Official project website"
  url: "https://shapeic.readthedocs.io/en/latest/"
  purpose: "official"
- id: code
  title: Canonical public implementation
  url: https://github.com/ShapeIC/shapeic
  purpose: code
- id: readme
  title: Reviewed project workflow and boundaries
  url: https://github.com/ShapeIC/shapeic/blob/b5e44f327a9dd2cd7c939bc9549fc46f8d7c04b9/README.md
- id: activity
  title: Reviewed substantive first-parent implementation
  url: https://github.com/ShapeIC/shapeic/commit/69243885839bd5d3abc66895dfc946e5d7e172db
- id: hierarchy
  title: Recursive electrical exploration
  url: https://github.com/ShapeIC/shapeic/blob/b5e44f327a9dd2cd7c939bc9549fc46f8d7c04b9/shapeic-core/src/macro_model/hierarchical_explore.rs
- id: example
  title: Hierarchical OTA operating boundaries
  url: https://github.com/ShapeIC/shapeic/blob/b5e44f327a9dd2cd7c939bc9549fc46f8d7c04b9/shapeic-core/examples/ota_4t_hierarchical/README.md
- id: physical
  title: OTA GDS and PEX comparison workflow
  url: https://github.com/ShapeIC/shapeic/blob/b5e44f327a9dd2cd7c939bc9549fc46f8d7c04b9/shapeic-core/examples/ota_4t_physical_verification/README.md
- id: layout
  title: Physical LUT schema limits
  url: https://github.com/ShapeIC/shapeic/blob/b5e44f327a9dd2cd7c939bc9549fc46f8d7c04b9/shapeic-layout/README.md
---

### Implementation

The recursive exploration implementation evaluates a parent preview, derives child requirements, explores implementations and projects accepted compact candidates back into the parent. This is conventional Design. Electrical MNA evaluation and ngspice comparison support Simulation; lookup tables and automated search do not themselves establish model-driven AI. The hierarchical OTA example is explicitly electrical-only and does not accept a physical LUT. [Implementation](#source-hierarchy) · [Example contract](#source-example).

The separate OTA physical-verification example takes selected dimensions, writes a complete OTA GDS, runs Magic extraction and checks connectivity before ngspice comparison. This concrete example supports Layout coverage, rather than a general placement/routing or signoff claim. Its local primitive parasitics differ from full routed PEX, and the physical LUT schema cannot preserve series resistance along a net with only one exposed port. [Physical example](#source-physical) · [LUT limitations](#source-layout).

### Maintenance evidence

The October 8 first-parent change adds geometry restrictions in primitive construction and sizing. The latest cellkit pointer update is captured separately, not used alone to infer sustained development. Dependencies, PDK availability and numerical accuracy were reviewed from source; no LUT generation, layout extraction or external EDA run was reproduced. [Implementation change](#source-activity) · [Source](#source-code).

The December 11 first-parent checkpoint adds per-PDK offline environment scripts and updates executable physical-verification paths. These improve environment setup without removing PDK, LUT or external-tool requirements. [Latest meaningful checkpoint](#source-activity-20261211).

### Development provenance

The December 3 first-parent contribution explicitly credits Claude Opus 5.5 for native polynomial expressions and numeric MNA, with retained implementation in `shapeic-mna/src/expr.rs`. Symbolica is now optional: numeric stamping and evaluation use the native expressions, while closed-form solving remains behind the `symbolic` feature and its separate dependency restrictions. This supports AI-ASSISTED development; Design, Simulation and Layout remain conventional. [Credited implementation](#source-development-code) · [Retained expressions](#source-development-retained).
