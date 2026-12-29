---
name: "rfx"
aliases: []
description: "JAX-based differentiable 3D FDTD electromagnetic simulator for RF structures that computes time-domain fields, S-parameters and design-variable sensitivities through automatic differentiation. Automatic differentiation is numerical gradient computation rather than runtime AI, and accuracy depends on mesh, port and settling limits."
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited on coaxial-port vector-padding logic and contract tests in rfx/stepping/vector_pad.py, and Claude and Codex are credited on magnetic-coefficient setup in rfx/boundaries/magnetic_coefficient.py, retained on main."
  sources: [activity, ai-cpml, development-retained]
  reviewedAt: "2026-11-29"
access: "MIT-licensed Python/JAX package; GPU or multi-device runs require compatible JAX accelerator runtimes."
addedAt: "2026-11-29"
reviewedAt: "2026-12-29"
sources:
  - id: code
    title: "Canonical rfx repository"
    url: "https://github.com/bk-squared/rfx"
    purpose: code
  - id: website
    title: "Official rfx documentation"
    url: "https://remilab.ai/rfx/"
    purpose: official
  - id: activity
    title: "Pass coaxial port entries through vector padding (#3101)"
    url: "https://github.com/bk-squared/rfx/commit/e67b841e9d39a88554ddff7cea5ef6d887385871"
  - id: ai-cpml
    title: "Precompute H-update coefficients and CPML face windows (#3089)"
    url: "https://github.com/bk-squared/rfx/commit/6e1786c12d06028fa4a1dbae6dbfa60f9ff9e06d"
  - id: development-retained
    title: "Retained vector-padding implementation at reviewed head"
    url: "https://github.com/bk-squared/rfx/blob/e67b841e9d39a88554ddff7cea5ef6d887385871/rfx/stepping/vector_pad.py"
  - id: earlier
    title: "Fix coaxial termination resistor discretization"
    url: "https://github.com/bk-squared/rfx/commit/7f34df565c02bd6da41d3c414246bb2da045bded"
  - id: release-2-3-1
    title: "rfx version 2.3.1 release with port_power gain/efficiency and ringdown records"
    url: "https://github.com/bk-squared/rfx/releases/tag/v2.3.1"
  - id: maintenance-20261229
    title: "Laminates with dispersion, coaxial ports, round wires and size reports (#3913)"
    url: "https://github.com/bk-squared/rfx/commit/18ae5cc6bc8474c2bda9bd05428049dd2f9f9059"
---

### Scope and limits

rfx covers conventional full-wave RF electromagnetic Simulation using JAX-accelerated 3D FDTD with S-parameter extraction, realized-gain/radiation-efficiency port power accounting and differentiable sensitivities. Automatic differentiation is deterministic numerical sensitivity analysis rather than model-driven runtime AI. [Documentation](#source-website) · [Version 2.3.1 release](#source-release-2-3-1).

### Maintenance evidence

September 30, 2026 fixed coaxial termination-resistor discretization, and November 27, 2026 integrated coaxial-port vector padding and precomputed CPML magnetic-coefficient setup on `main` with contract and unit tests. Version `v2.3.1` (published 2026-12-25T11:02:59Z) adds `rfx.port_power` for realized gain and radiation efficiency from lumped or wire ports, enables wire-port radii with subpixel smoothing, exports `rfx.ringdown.identification_record` and protects HDF5 exports against partial writes on failure. On `main`, the latest reviewed meaningful first-parent checkpoint is `18ae5cc6bc8474c2bda9bd05428049dd2f9f9059` (2026-12-29T12:50:01Z, PR #3913), repairing laminates with dispersion, coaxial ports, round wires and size reports across seven closed issues. [Latest meaningful checkpoint](#source-maintenance-20261229) · [Version 2.3.1 release](#source-release-2-3-1) · [Earlier coax fix](#source-earlier) · [CPML update](#source-ai-cpml) · [Vector padding](#source-activity).

### Development provenance

Commit `e67b841e` credits Claude (`Co-Authored-By: Claude Opus 5.5`) for executable updates and contract tests in `rfx/stepping/vector_pad.py`, and commit `6e1786c1` credits both Claude and Codex on `rfx/boundaries/magnetic_coefficient.py` and `rfx/boundaries/cpml.py`, retained at head `e67b841e`. [Vector padding commit](#source-activity) · [CPML commit](#source-ai-cpml) · [Retained module](#source-development-retained).

### Selection boundary

Alongside openEMS and Palace, rfx adds native JAX automatic differentiation across 3D FDTD field solves, complementing circuit-level RF tools such as ParamRF. Source inspection only; no electromagnetic solve or gradient benchmark was independently executed.
