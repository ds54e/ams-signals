---
name: "gds_fdtd"
aliases: ["gds-fdtd"]
description: "Photonic GDS-to-FDTD workflow translating geometry and materials into solver inputs, excitation and monitoring, then producing standardized S-matrices and compact-model outputs. Supports multiple solver backends whose licensing, setup and capabilities differ."
scope:
  simulation:
    ai: false
access: "MIT Python implementation; requires geometry and material definitions, core numerical and GDS dependencies, and a configured FDTD backend. BeamZ runs through its separate solver package, Tidy3D requires cloud-service access, and Lumerical requires a licensed local installation with its Python API."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical gds_fdtd repository"
    url: "https://github.com/SiEPIC/gds_fdtd"
    purpose: code
  - id: solver-architecture
    title: "Solver architecture and backend implementation guide"
    url: "https://github.com/SiEPIC/gds_fdtd/blob/9f616647428137752c74e578014771f94e8911b1/docs/adding_a_solver.md"
    purpose: official
  - id: license
    title: "MIT license"
    url: "https://github.com/SiEPIC/gds_fdtd/blob/9f616647428137752c74e578014771f94e8911b1/LICENSE"
  - id: activity
    title: "BeamZ 0.5.3 adapter migration and reference-plane corrections"
    url: "https://github.com/SiEPIC/gds_fdtd/commit/ec278976c134cf8228154370a580e00ce094299c"
  - id: maintenance-earlier
    title: "Abutting-polygon union before angled-sidewall extrusion"
    url: "https://github.com/SiEPIC/gds_fdtd/commit/ede51370873685aad8c6581d5bdf6b2cba901d71"
---

### Scope and limits

Simulation covers translation of photonic geometry and materials, excitation and monitoring, solver execution and S-matrix generation. GDS ingestion serves field simulation and does not establish physical Layout coverage. The reviewed workflow is conventional, while backend capabilities, licensing and numerical assumptions vary. [Solver architecture](#source-solver-architecture).

### Implementation

The Python implementation connects GDS-based structures to multiple FDTD engines and standardizes their simulation outputs for analysis and compact-model workflows. Backend adapters handle geometry, source and monitor conventions rather than only forwarding a command. The MIT source license is separate from the access requirements of BeamZ, Tidy3D and Lumerical. [Implementation and dependencies](#source-code) · [Backend contract](#source-solver-architecture) · [License](#source-license).

### Maintenance evidence

The July 16, 2026 checkpoint unions abutting polygons before extrusion to avoid artificial gaps with angled sidewalls. The October 5, 2026 checkpoint implements the BeamZ 0.5.3 adapter migration, including geometry and API changes plus source and monitor reference-plane corrections. Both are verified first-parent checkpoints on `main`; their dates are UTC committer dates rather than independently verified landing times. [Earlier geometry repair](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The reviewed evidence does not establish a credited AI contribution to retained executable code, so development provenance remains unclassified. Commercial solver compatibility does not establish company development or maintenance of this project, and no company relation is inferred from backend support. [Canonical implementation](#source-code) · [Backend integration](#source-solver-architecture).

### Selection boundary

The reusable contribution is a photonic simulation workflow with substantive geometry translation, backend implementations and standardized S-matrix outputs. It complements layout frameworks and numerical engines while exposing its own simulation operations. Solver runs, cross-backend agreement and compact-model accuracy were not independently reproduced for this article. [Architecture and implementation boundary](#source-solver-architecture).
