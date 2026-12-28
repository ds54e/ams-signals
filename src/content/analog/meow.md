---
name: MEOW
aliases:
  - Modeling of Eigenmodes and Overlaps
description: Python 3D Eigenmode Expansion (EME) simulator for photonic waveguides and integrated passive devices, computing cross-sectional mode overlaps, propagation and cascaded S-matrices from extruded GDSII and gdsfactory layer stacks. Relies on pluggable external 2D finite-difference eigenmode backends such as Tidy3D, MEEP, EigenLight or Lumerical alongside SAX and klujax cascading.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 4.6 is co-credited on merged PR 61, which replaces deprecated Matplotlib colormap lookup in executable MaterialBase._lumadd logic within src/meow/materials.py. That updated colormap lookup remains retained at the reviewed main head.
  sources:
    - development-materials-commit
    - materials-model
  reviewedAt: '2026-12-28'
access: Apache-2.0 Python package. Requires an installed 2D eigenmode backend (Tidy3D, MEEP, EigenLight or licensed Lumerical) plus SAX and klujax for S-matrix cascading.
addedAt: '2026-12-28'
reviewedAt: '2026-12-28'
relations: []
sources:
  - id: code
    title: Canonical MEOW implementation
    url: https://github.com/gdsfactory/meow
    purpose: code
  - id: website
    title: Official MEOW documentation
    url: https://gdsfactory.github.io/meow/
    purpose: official
  - id: activity
    title: Field-plotting z-range masking and cell-centered coordinate fix
    url: https://github.com/gdsfactory/meow/commit/1a9cc5973bd7e6a9eb06051f7c72560963be2f45
  - id: layerstack-extrusion
    title: Addition of gdsfactory LayerStack extrusion support
    url: https://github.com/gdsfactory/meow/commit/575825f8adfb1b26d3f26a9b7ebc3ce46988ea76
  - id: meep-backend
    title: Addition of MEEP 2D finite-difference eigenmode backend
    url: https://github.com/gdsfactory/meow/commit/0cde1ae8e37221f27ca64e3cf92a7cb1acda9a9d
  - id: earlier-lossy-fix
    title: Lossy eigenmode-expansion projection correction and unit tests
    url: https://github.com/gdsfactory/meow/commit/753602dd9bb9b90b56363c1fe8700b0fa1d9ed6e
  - id: development-materials-commit
    title: Claude Opus 4.6 co-credited Matplotlib colormap compatibility fix
    url: https://github.com/gdsfactory/meow/commit/f2c1c18a6bd3bda07f3d4b41e628969e2920f4f8
  - id: eme-solver
    title: Eigenmode expansion S-matrix solver implementation
    url: https://github.com/gdsfactory/meow/blob/ce71c48f56ba5b2043796f664b0c32083452590b/src/meow/eme/solve.py
  - id: eme-cascade
    title: SAX and klujax scattering-matrix cascading routines
    url: https://github.com/gdsfactory/meow/blob/ce71c48f56ba5b2043796f664b0c32083452590b/src/meow/eme/cascade.py
  - id: fde-dispatch
    title: Pluggable 2D finite-difference eigenmode backend dispatcher
    url: https://github.com/gdsfactory/meow/blob/ce71c48f56ba5b2043796f664b0c32083452590b/src/meow/fde/default.py
  - id: gds-structures
    title: GDSII and gdsfactory layer-stack structure extrusion
    url: https://github.com/gdsfactory/meow/blob/ce71c48f56ba5b2043796f664b0c32083452590b/src/meow/gds_structures.py
  - id: materials-model
    title: Retained material definitions with updated colormap lookup
    url: https://github.com/gdsfactory/meow/blob/ce71c48f56ba5b2043796f664b0c32083452590b/src/meow/materials.py
---

### Scope and limits

Simulation covers 3D Eigenmode Expansion (EME) electromagnetic modeling of photonic waveguides and integrated passive devices, computing cross-sectional mode overlaps, cell propagation, field plots and cascaded scattering matrices. Extruding GDSII and `gdsfactory` `LayerStack` geometry serves field simulation rather than physical IC Layout, and MEOW does not provide an integrated circuit or topology optimizer, so Design and Layout are omitted. All eigenmode overlap and S-matrix calculations are conventional numerical routines. [EME solver](#source-eme-solver) · [GDS extrusion](#source-gds-structures) · [Documentation](#source-website).

Cross-sectional 2D eigenmode solving depends on external pluggable FDE backends (`tidy3d`, `meep`, `eigenlight` or licensed `lumerical`), and multi-cell S-matrix cascading relies on `sax` and `klujax`. Solver accuracy and backend interoperability were not independently rerun. [FDE dispatcher](#source-fde-dispatch) · [S-matrix cascading](#source-eme-cascade).

### Implementation

MEOW slices extruded 3D photonic structures along the propagation axis, dispatches 2D cross-sectional eigenmode solves through pluggable FDE adapters (`src/meow/fde/default.py` and backend-specific modules), computes interface overlap matrices and propagation phases (`src/meow/eme/solve.py`), and cascades scattering matrices via `sax` and `klujax` (`src/meow/eme/cascade.py`). Material definitions (`src/meow/materials.py`) support anisotropic and spatially varying media alongside `gdsfactory` `LayerStack` extrusion (`src/meow/gds_structures.py`). [EME solver](#source-eme-solver) · [S-matrix cascading](#source-eme-cascade) · [FDE dispatcher](#source-fde-dispatch) · [Materials](#source-materials-model).

### Maintenance evidence

First-parent `main` history spans seven active months across 2026 with sustained solver and backend engineering. The March 11, 2026 merge (`753602dd9bb9b90b56363c1fe8700b0fa1d9ed6e`, PR 52) fixes lossy EME right-to-left projection with unit tests, and the September 16, 2026 merge (`0cde1ae8e37221f27ca64e3cf92a7cb1acda9a9d`, PR 62) adds the MEEP FDE backend. On December 9, 2026, PR 83 (`575825f8adfb1b26d3f26a9b7ebc3ce46988ea76`) adds `gdsfactory` `LayerStack` extrusion immediately before the latest reviewed meaningful checkpoint `1a9cc5973bd7e6a9eb06051f7c72560963be2f45` (2026-12-09T18:26:44Z, PR 84), which masks the z range and uses cell-centered y coordinates in `plot_fields`. Subsequent v0.16.0 version-bump and changelog commits through `ce71c48f56ba5b2043796f664b0c32083452590b` are excluded from the meaningful checkpoint. [Earlier lossy fix](#source-earlier-lossy-fix) · [MEEP backend](#source-meep-backend) · [LayerStack extrusion](#source-layerstack-extrusion) · [Latest meaningful checkpoint](#source-activity).

### Development provenance

Merged first-parent commit `f2c1c18a6bd3bda07f3d4b41e628969e2920f4f8` (2026-06-16T21:51:44Z, PR 61) explicitly credits `Claude Opus 4.6` and updates executable Python code in `src/meow/materials.py` (`MaterialBase._lumadd`) to replace deprecated `matplotlib.cm.get_cmap` calls with `mpl.colormaps["jet"]`, which remains retained at `main` head `ce71c48f56ba5b2043796f664b0c32083452590b`. Under the shared provenance policy, this isolated retained executable fix qualifies for `AI-ASSISTED` without attributing unrelated solver modules or runtime Simulation to AI; separate docs-configuration commits with Claude trailers are not cited as qualifying code. [Credited commit](#source-development-materials-commit) · [Retained materials module](#source-materials-model).

### Selection boundary

MEOW contributes a dedicated 3D Eigenmode Expansion (EME) S-matrix extractor tailored to elongated, tapered and multimode-interference photonic-IC waveguides, complementing full-3D FDTD solvers, finite-element tools and circuit-level S-parameter simulators already in the catalog. Static source review only; no eigenmode or S-parameter benchmarks were rerun. [Canonical implementation](#source-code) · [Latest meaningful checkpoint](#source-activity).
