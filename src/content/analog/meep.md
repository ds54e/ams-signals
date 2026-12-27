---
name: Meep
aliases:
  - MIT Meep
description: Full-wave finite-difference time-domain electromagnetic simulator with C++, Python and Scheme interfaces for 1D, 2D, 3D and cylindrical structures, dispersive and nonlinear materials, eigenmode analysis and GDSII geometry import. Includes deterministic adjoint sensitivity and topology-optimization workflows, with optional MPI and GPU execution requiring separate build dependencies.
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.6 is co-credited on PR #3426 fixing DFT-monitor chunk iteration during field dump and load in src/fields_dump.cpp with regression tests. The updated monitor-dump logic remains retained at the reviewed master head.
  sources:
    - development-dft-dump
    - development-retained
  reviewedAt: '2026-12-26'
access: GPL-2.0-or-later C++, Python and Scheme source with Conda binary releases for Unix-like platforms. Source builds require HDF5, BLAS/LAPACK, Harminv, MPB and libctl, plus optional MPI, CUDA or ROCm toolchains.
addedAt: '2026-12-26'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: Canonical Meep implementation
    url: https://github.com/NanoComp/meep
    purpose: code
  - id: docs
    title: Official Meep documentation
    url: https://meep.readthedocs.io/en/latest/
    purpose: official
  - id: paper
    title: Original Meep FDTD methodology publication
    url: https://doi.org/10.1016/j.cpc.2009.11.008
    purpose: paper
  - id: activity
    title: Dual double- and single-precision build and runtime selection
    url: https://github.com/NanoComp/meep/commit/d3bc29567bcfcdf91e081c31e30ce1c2290a14fc
  - id: symmetry-fix
    title: Mirror-symmetry and Bloch-periodic boundary fix with tests
    url: https://github.com/NanoComp/meep/commit/a474eddeacb0924a1206ddb8048ddead33daf800
  - id: release-v1-36
    title: Published Meep v1.36.0 release
    url: https://github.com/NanoComp/meep/releases/tag/v1.36.0
  - id: fdtd-core
    title: Core C++ FDTD field timestepping implementation
    url: https://github.com/NanoComp/meep/blob/d3bc29567bcfcdf91e081c31e30ce1c2290a14fc/src/fields.cpp
  - id: adjoint-opt
    title: Adjoint optimization problem and sensitivity solver
    url: https://github.com/NanoComp/meep/blob/d3bc29567bcfcdf91e081c31e30ce1c2290a14fc/python/adjoint/optimization_problem.py
  - id: gds-import
    title: GDSII geometry reader for electromagnetic field simulation
    url: https://github.com/NanoComp/meep/blob/d3bc29567bcfcdf91e081c31e30ce1c2290a14fc/src/GDSIIgeom.cpp
  - id: development-dft-dump
    title: Claude-credited DFT-monitor field dump fix and regression tests
    url: https://github.com/NanoComp/meep/commit/aba2fbf6f3d09c38522d4d85a95c9f24222211d8
  - id: development-retained
    title: Retained DFT-monitor field dump implementation at reviewed head
    url: https://github.com/NanoComp/meep/blob/d3bc29567bcfcdf91e081c31e30ce1c2290a14fc/src/fields_dump.cpp
relations: []
---

### Scope and limits

Simulation covers full-wave 1D, 2D, 3D and cylindrical FDTD electromagnetic solving with dispersive, anisotropic and nonlinear materials, DFT and near-to-far monitors, MPB eigenmode sources and GDSII geometry import. Design covers gradient-based adjoint inverse design and topology optimization using spatial filters, projections and deterministic automatic differentiation. Consuming GDSII geometry for field simulation does not establish custom-IC Layout, and numerical adjoint gradients do not make Design or Simulation AI-backed. [Field solver](#source-fdtd-core) · [Adjoint optimization](#source-adjoint-opt) · [GDSII reader](#source-gds-import).

Source builds require C++, HDF5, BLAS/LAPACK, Harminv, MPB and libctl alongside optional MPI, CUDA or ROCm stacks. Solver accuracy and GPU/CPU performance were not independently benchmarked for this review. [Official documentation](#source-docs) · [Methodology paper](#source-paper).

### Implementation

The core electromagnetic engine is implemented in C++ with Python and Scheme frontends, distributed MPI execution and optional CUDA/HIP GPU backends. The Python adjoint module wraps forward and adjoint FDTD evaluations into differentiable optimization problems for waveguide, photonic and RF/microwave electromagnetic structures. [Canonical repository](#source-code) · [Field solver](#source-fdtd-core) · [Adjoint optimization](#source-adjoint-opt).

### Maintenance evidence

First-parent `master` history shows sustained monthly development throughout 2026, including release `v1.36.0` in November 2026. The February 27, 2026 checkpoint fixes mirror-symmetry and Bloch-periodic boundary interactions in `src/boundaries.cpp` with regression tests in `tests/symmetry.cpp`. The December 26, 2026 checkpoint (`d3bc29567bcfcdf91e081c31e30ce1c2290a14fc`) implements dual double- and single-precision builds selected at runtime via `MEEP_PRECISION` across CPU, CUDA/HIP backends and Python tests. [Boundary fix](#source-symmetry-fix) · [Latest checkpoint](#source-activity) · [Version 1.36.0 release](#source-release-v1-36).

### Development provenance

First-parent `master` commit `aba2fbf6f3d09c38522d4d85a95c9f24222211d8` (PR #3426, December 26, 2026) explicitly credits Claude Opus 5.6 via `Co-Authored-By` trailers for fixing DFT-monitor chunk iteration in `src/fields_dump.cpp` and adding regression tests in `python/tests/test_dump_load.py`. Inspection of `src/fields_dump.cpp` at the reviewed `master` head confirms the updated dump-and-load iteration remains retained. This establishes AI-ASSISTED software development without implying runtime AI in electromagnetic solving or adjoint optimization. [Credited commit](#source-development-dft-dump) · [Retained implementation](#source-development-retained).

### Selection boundary

Alongside FEM and JAX/Python electromagnetic tools such as Palace, OpenEMS, FEMWELL, BeamZ and TorchFDTD, Meep provides a widely maintained C++/Python/Scheme FDTD engine combining eigenmode coupling, GPU/MPI backends and mature adjoint inverse design. Static source inspection only; no field or optimization workload was executed. [Canonical repository](#source-code) · [Official documentation](#source-docs).
