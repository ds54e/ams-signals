---
name: OpenParEM
aliases:
  - OpenParEM2D
  - OpenParEM3D
  - OpenParEMg
description: Parallel MPI and MFEM finite-element electromagnetic solver suite providing 2D waveguide and transmission-line modal analysis, 3D full-wave multi-port S-parameter and antenna pattern solving, and a Qt/OpenCASCADE GUI. It requires a Linux HPC solver stack and CAD meshing rather than direct GDSII or PDK layout import.
scope:
  simulation:
    ai: false
access: Public GPL-3.0-or-later C++ and C source requiring a Linux HPC dependency stack including MPI, MFEM, PETSc, SLEPc, PT-Scotch and Gmsh, plus Qt and OpenCASCADE for the OpenParEMg GUI.
addedAt: '2026-12-25'
reviewedAt: '2026-12-25'
sources:
  - id: site
    title: Official OpenParEM documentation and tutorials
    url: https://openparem.org/
    purpose: official
  - id: code
    title: Canonical OpenParEM repository
    url: https://github.com/OpenParEM/OpenParEM
    purpose: code
  - id: activity
    title: November 2026 shared CLI parser and GUI macro exit support
    url: https://github.com/OpenParEM/OpenParEM/commit/5ea3446fce2e4199338ff42e5007c7a132f0e040
  - id: earlier-maintenance
    title: October 2026 OpenParEMg 3D GUI and solver integration merge
    url: https://github.com/OpenParEM/OpenParEM/commit/6c1c33e3fe39d4a7f3eafff8d1599535d1e8b86c
  - id: december-build-fixes
    title: December 2026 release build-script fixes
    url: https://github.com/OpenParEM/OpenParEM/commit/5eda04b61521b54b6169c5601d7e2b2a131574c7
  - id: solver-2d
    title: OpenParEM2D finite-element waveguide and transmission-line eigensolver
    url: https://github.com/OpenParEM/OpenParEM/blob/624acc6378e5098f54ddd25bef42d5d3a8ffc129/src/OpenParEM2D/OpenParEM2D.cpp
  - id: solver-3d
    title: OpenParEM3D full-wave multi-port S-parameter and antenna solver
    url: https://github.com/OpenParEM/OpenParEM/blob/624acc6378e5098f54ddd25bef42d5d3a8ffc129/src/OpenParEM3D/OpenParEM3D.cpp
  - id: gui-frontend
    title: OpenParEMg Qt and OpenCASCADE 3D front-end application
    url: https://github.com/OpenParEM/OpenParEM/blob/624acc6378e5098f54ddd25bef42d5d3a8ffc129/src/OpenParEMg/OpenParEMg.cpp
---

### Scope and limits

Simulation covers parallel deterministic frequency-domain finite-element electromagnetic analysis across 2D waveguide/transmission-line modal solving, 3D full-wave S-parameter extraction and antenna radiation pattern computation. Design and Layout are absent: OpenParEM targets general RF, microwave, waveguide and transmission-line field simulation rather than schematic sizing, IC mask layout or parasitic extraction. Runtime AI is false. [Official documentation](#source-site) · [2D solver](#source-solver-2d) · [3D solver](#source-solver-3d).

Building and running OpenParEM requires a substantial native Linux HPC dependency stack (MPI, MFEM, PETSc, SLEPc, PT-Scotch and Gmsh, plus Qt and OpenCASCADE for `OpenParEMg`). Complex geometries rely on external CAD/meshing workflows or the built-in 3D GUI rather than direct GDSII or PDK layout import. [GUI front-end](#source-gui-frontend).

### Implementation

The GPL-3.0-or-later suite comprises `OpenParEM2D`, an arbitrary-order 2D FEM eigensolver computing dominant and higher-order propagation constants, characteristic impedances, dielectric/conductor/surface-roughness losses and modal fields; `OpenParEM3D`, an arbitrary-order 3D full-wave FEM solver with adaptive mesh refinement computing vector fields, wave-port multi-port S-parameters and antenna gain/directivity/efficiency under PEC, PMC, radiation and surface-roughness boundaries; and `OpenParEMg`, a native Qt/OpenGL/OpenCASCADE 3D front-end with macro scripting. [2D solver](#source-solver-2d) · [3D solver](#source-solver-3d) · [GUI front-end](#source-gui-frontend).

### Maintenance evidence

First-parent `main` history records 36 commits across October, November and December 2026 following earlier April–May 2025 releases. On October 15, 2026 (`6c1c33e3fe39d4a7f3eafff8d1599535d1e8b86c`, 14:22:45 UTC), PR 13 integrated the `OpenParEMg` 3D GUI front-end, tutorials and solver updates onto `main`. The reviewed meaningful first-parent checkpoint is `5ea3446fce2e4199338ff42e5007c7a132f0e040` (November 28, 2026 at 04:51:50 UTC), introducing shared command-line parsing across `OpenParEM2D`, `OpenParEM3D` and `OpenParEMg` plus macro `exit` support, followed by December 3, 2026 `v2.2.2` build-script fixes (`5eda04b61521b54b6169c5601d7e2b2a131574c7`). Static source inspection only; OpenParEM was not compiled and its regression suite was not run. [Latest checkpoint](#source-activity) · [GUI integration](#source-earlier-maintenance) · [Build fixes](#source-december-build-fixes).

### Development provenance

Inspection of all 66 commits on `main` found no AI actor attribution, trailers or credited code contributions. `scope.aiDevelopment` is omitted without asserting exclusively human development. [Canonical repository](#source-code).

### Selection boundary

OpenParEM adds an MPI/MFEM arbitrary-order 2D modal and 3D full-wave electromagnetic FEM suite with an integrated OpenCASCADE GUI alongside existing Analog EM entries such as Palace, openEMS, EMerge and Femwell. All 2026 default-branch commits cluster in October–December following earlier 2025 history and feature-branch GUI work; no Golden Company relation applies. [Canonical repository](#source-code) · [Latest checkpoint](#source-activity).
