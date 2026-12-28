---
name: FDTDX
aliases: []
description: JAX-based 3D FDTD electromagnetic simulator and differentiable inverse-design framework supporting multi-GPU sharding, dispersive and anisotropic media, waveguide mode sources, S-parameter extraction and gdsfactory layer-stack extrusion. Exact adjoint, time-reversible and checkpointed gradients optimize device geometries deterministically; dispersive materials require checkpointed differentiation and waveguide mode solving uses optional tidy3d integration.
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Anthropic Claude Opus 5.5 and Sonnet 5.5 are co-credited on merged executable solver commits adding the adjoint gradient engine in src/fdtdx/fdtd/adjoint.py, gdsfactory layer-stack extrusion and scalar permeability broadcasting. Those executable implementations remain retained at the reviewed main head.
  sources:
    - development-adjoint-commit
    - development-modes-commit
    - adjoint-engine
  reviewedAt: '2026-12-28'
access: MIT-licensed Python/JAX package. Multi-GPU execution requires compatible JAX accelerator backends, and waveguide mode solving relies on optional external tidy3d integration.
addedAt: '2026-12-28'
reviewedAt: '2026-12-28'
relations: []
sources:
  - id: code
    title: Canonical FDTDX implementation
    url: https://github.com/ymahlau/fdtdx
    purpose: code
  - id: website
    title: Official FDTDX documentation
    url: https://fdtdx.readthedocs.io/en/latest/
    purpose: official
  - id: paper
    title: FDTDX differentiable 3D FDTD framework preprint
    url: https://arxiv.org/abs/2412.12360
    purpose: paper
  - id: earlier-paper
    title: Time-reversible FDTD inverse-design preprint
    url: https://arxiv.org/abs/2407.10273
  - id: activity
    title: Source anisotropy guard checking all permeability components
    url: https://github.com/ymahlau/fdtdx/commit/cfbf2845834d04af7f2a6821176f43b3da07f99b
  - id: earlier-sparams
    title: S-parameter calculation helper functions and simulation tests
    url: https://github.com/ymahlau/fdtdx/commit/804b9bf1fc57c637e56406a3ffaf5d4a1125f32f
  - id: development-adjoint-commit
    title: Claude Opus 5.5 co-credited adjoint gradient engine commit
    url: https://github.com/ymahlau/fdtdx/commit/4e85696489f0ddffeae30ec5fcf4604520b0c813
  - id: development-modes-commit
    title: Claude Sonnet 5.5 co-credited mode-solver permeability broadcasting fix
    url: https://github.com/ymahlau/fdtdx/commit/fb1070fdbcb0fa145bf4935a308821469d884987
  - id: development-gds-commit
    title: Claude Opus 5.5 co-credited gdsfactory layer-stack extrusion commit
    url: https://github.com/ymahlau/fdtdx/commit/56349227736c340e29e994131e53f19ec9731b3f
  - id: adjoint-engine
    title: Retained adjoint gradient engine at reviewed head
    url: https://github.com/ymahlau/fdtdx/blob/a5131a05681a82d91c5650d0852eb5a892efc9d1/src/fdtdx/fdtd/adjoint.py
  - id: fdtd-solver
    title: Core 3D Yee-grid FDTD simulation entry points
    url: https://github.com/ymahlau/fdtdx/blob/a5131a05681a82d91c5650d0852eb5a892efc9d1/src/fdtdx/fdtd/fdtd.py
  - id: dispersion-models
    title: Auxiliary differential equation dispersive material models
    url: https://github.com/ymahlau/fdtdx/blob/a5131a05681a82d91c5650d0852eb5a892efc9d1/src/fdtdx/dispersion.py
  - id: device-projection
    title: Constrained device parameterization and projection pipeline
    url: https://github.com/ymahlau/fdtdx/blob/a5131a05681a82d91c5650d0852eb5a892efc9d1/src/fdtdx/objects/device/parameters/projection.py
  - id: gds-extrusion
    title: GDSII and gdsfactory layer-stack geometry extrusion
    url: https://github.com/ymahlau/fdtdx/blob/a5131a05681a82d91c5650d0852eb5a892efc9d1/src/fdtdx/objects/static_material/gds_gdsfactory.py
  - id: sparams-utils
    title: S-parameter extraction helper routines
    url: https://github.com/ymahlau/fdtdx/blob/a5131a05681a82d91c5650d0852eb5a892efc9d1/src/fdtdx/utils/sparams.py
---

### Scope and limits

Design covers differentiable 3D electromagnetic inverse design and constrained device parameter optimization through exact/frequency-domain adjoint, time-reversible and checkpointed JAX gradients. Simulation covers GPU-accelerated 3D Yee-grid FDTD solving with CPML, PEC, PMC and Bloch boundaries, auxiliary differential equation (ADE) dispersive media, 3x3 anisotropic material tensors, mirror-symmetry reduction, waveguide mode sources/detectors and S-parameter calculation helpers. Consuming GDSII and `gdsfactory` layer-stack geometry for field simulation does not establish physical IC Layout. Both stages are conventional numerical methods; the repository's developer skill is non-user-invocable coding guidance rather than a runtime simulation agent. [FDTD solver](#source-fdtd-solver) · [Adjoint engine](#source-adjoint-engine) · [Device projection](#source-device-projection) · [GDS extrusion](#source-gds-extrusion).

Dispersive ADE materials restrict automatic differentiation to `method="checkpointed"`, raising `NotImplementedError` for reversible and adjoint modes. Waveguide mode solving depends on optional external `tidy3d` integration. Published benchmarks and optimization accuracy were not independently reproduced. [Dispersion models](#source-dispersion-models) · [Framework preprint](#source-paper) · [Earlier preprint](#source-earlier-paper).

### Implementation

The Python/JAX codebase pairs multi-GPU sharded 3D FDTD stepping (`src/fdtdx/fdtd/fdtd.py`) with exact/frequency-domain adjoint (`src/fdtdx/fdtd/adjoint.py`), time-reversal and checkpointed gradient engines. Device objects expose constrained material projection pipelines (`src/fdtdx/objects/device/parameters/projection.py`), while static geometry modules extrude GDSII and `gdsfactory` `LayerStack` structures and utility helpers extract port S-parameters. [FDTD solver](#source-fdtd-solver) · [Adjoint engine](#source-adjoint-engine) · [S-parameter helpers](#source-sparams-utils) · [Documentation](#source-website).

### Maintenance evidence

First-parent `main` history spans all twelve months of 2026 with sustained solver, boundary and inverse-design engineering. The April 22, 2026 checkpoint (`804b9bf1fc57c637e56406a3ffaf5d4a1125f32f`, PR 296) adds S-parameter helper routines, PML extension utilities and simulation tests. October integrations add the adjoint gradient engine (`4e85696489f0ddffeae30ec5fcf4604520b0c813`, PR 461) and `gdsfactory` layer-stack extrusion (`56349227736c340e29e994131e53f19ec9731b3f`, PR 475). The latest reviewed meaningful first-parent checkpoint is `cfbf2845834d04af7f2a6821176f43b3da07f99b` (2026-12-08T09:53:07Z, PR 486), fixing the source anisotropy guard to inspect all permeability components, chosen ahead of two later `dependabot[bot]` dependency bumps through `main` head `a5131a05681a82d91c5650d0852eb5a892efc9d1`. [Earlier S-parameter checkpoint](#source-earlier-sparams) · [Latest meaningful checkpoint](#source-activity).

### Development provenance

Multiple merged first-parent commits on `main` carry explicit Anthropic Claude co-author trailers on retained executable Python solver code: PR 461 (`4e85696489f0ddffeae30ec5fcf4604520b0c813`, `Claude Opus 5.5`) introduces the 1,438-line `src/fdtdx/fdtd/adjoint.py` engine and tests; PR 475 (`56349227736c340e29e994131e53f19ec9731b3f`, `Claude Opus 5.5`) adds `src/fdtdx/objects/static_material/gds_gdsfactory.py`; and PR 485 (`fb1070fdbcb0fa145bf4935a308821469d884987`, `Claude Sonnet 5.5`) fixes scalar permeability broadcasting in `src/fdtdx/core/physics/modes.py`. All three implementations remain retained at the reviewed `main` head, supporting `AI-ASSISTED` independently of conventional runtime Design and Simulation. [Adjoint commit](#source-development-adjoint-commit) · [Modes fix commit](#source-development-modes-commit) · [GDS extrusion commit](#source-development-gds-commit) · [Retained adjoint engine](#source-adjoint-engine).

### Selection boundary

FDTDX provides a JAX-native multi-GPU sharded 3D FDTD solver with time-reversible, checkpointed and exact/frequency-domain adjoint inverse design alongside mirror-symmetry reduction and direct `gdsfactory` `LayerStack` extrusion, distinct from PyTorch/CUDA and non-differentiable FDTD workbenches. Static source review only; no GPU runs or accuracy checks were independently executed. [Canonical implementation](#source-code) · [Latest meaningful checkpoint](#source-activity).
