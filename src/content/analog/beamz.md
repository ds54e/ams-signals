---
name: "BeamZ"
description: "Differentiable electromagnetic FDTD solver and photonic inverse-design toolkit using JAX gradients and numerical topology optimization. It implements field simulation and tensor material models; backend, GPU and material-model constraints apply, and numerical optimization does not itself imply runtime AI."
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited on the first-parent tensor-media implementation in commit 82e21533ebb6cf5bb5084eb3be81329fe72373d2. AnisotropicMedium and tensor-pole code remain in beamz/design/anisotropic.py."
  sources: [development-code, development-retained]
  reviewedAt: '2026-12-14'
access: "Public Apache-2.0 Python implementation with JAX and backend-specific CPU/GPU requirements. Tensor-media and native CUDA capabilities depend on the selected backend; material models and converged discretization remain user responsibilities."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: https://github.com/beamzorg/beamz
    purpose: code
  - id: activity
    title: "Latest reviewed meaningful first-parent checkpoint"
    url: https://github.com/beamzorg/beamz/commit/65f8df989f21a03b1eb511ac8a6b7e2f6b4aaa3c
  - id: readme
    title: "BeamZ solver and backend overview"
    url: https://github.com/beamzorg/beamz/blob/65f8df989f21a03b1eb511ac8a6b7e2f6b4aaa3c/README.md
  - id: license
    title: "Apache-2.0 license"
    url: https://github.com/beamzorg/beamz/blob/65f8df989f21a03b1eb511ac8a6b7e2f6b4aaa3c/LICENSE
  - id: optimization
    title: "TopologyProblem and differentiable numerical objectives"
    url: https://github.com/beamzorg/beamz/blob/65f8df989f21a03b1eb511ac8a6b7e2f6b4aaa3c/beamz/optimization/problem.py
  - id: simulation
    title: "Electromagnetic simulation API"
    url: https://github.com/beamzorg/beamz/blob/65f8df989f21a03b1eb511ac8a6b7e2f6b4aaa3c/beamz/simulation/api.py
  - id: release
    title: "BeamZ v0.7.0 release of December 11"
    url: https://github.com/beamzorg/beamz/releases/tag/v0.7.0
  - id: development-code
    title: "Claude-credited tensor media implementation"
    url: https://github.com/beamzorg/beamz/commit/82e21533ebb6cf5bb5084eb3be81329fe72373d2
  - id: development-retained
    title: "Retained anisotropic material and tensor-pole code"
    url: https://github.com/beamzorg/beamz/blob/65f8df989f21a03b1eb511ac8a6b7e2f6b4aaa3c/beamz/design/anisotropic.py
---

### Implementation

`TopologyProblem` implements numerical objectives and JAX gradients for photonic inverse design; the simulation API exposes electromagnetic field solving. The project owns solver and optimization machinery, giving it a distinct role from gds_fdtd's multi-solver geometry-translation workflow. [Optimization](#source-optimization) · [Simulation API](#source-simulation).

### Scope and limits

Numerical topology optimization supports Design and FDTD supports Simulation. Both are conventional operations: differentiability and gradient optimization do not establish learned inference. Consuming GDS geometry alone does not establish Layout. Tensor-media and GPU support vary by backend, and material assumptions, mesh convergence and numerical stability constrain results. Advertised speed and accuracy were not independently reproduced. [Overview](#source-readme) · [Material implementation](#source-development-retained) · [License](#source-license).

### Maintenance evidence

The November 26 first-parent change implements anisotropic, hyperbolic and gyrotropic media, including constitutive/material logic. Release v0.7.0 was published December 11. The later December 14 first-parent checkpoint `65f8df989f21a03b1eb511ac8a6b7e2f6b4aaa3c` repairs CUDA phase-launch selection using compile-time sharding; this is post-release implementation maintenance. [Earlier implementation](#source-development-code) · [Release](#source-release) · [Latest meaningful checkpoint](#source-activity).

### Development provenance

Commit `82e21533ebb6cf5bb5084eb3be81329fe72373d2` credits Claude for executable tensor-media implementation. `AnisotropicMedium` and tensor-pole logic remain in `beamz/design/anisotropic.py` at the reviewed head. This supports AI-ASSISTED development without changing the conventional runtime stage classifications. [Credited contribution](#source-development-code) · [Retained implementation](#source-development-retained).
