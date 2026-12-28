---
name: TorchFDTD
aliases: []
description: Python and CUDA electromagnetic FDTD workbench with multi-GPU execution, differentiable spectral-adjoint and evolutionary inverse design, Bloch multistep kernels, waveguide S-parameter extraction and GDS tooling. An optional shipped model-hosted simulation skill guides setup, warning interpretation and mesh convergence through implemented operations; the field kernels remain conventional.
scope:
  design:
    ai: false
  simulation:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: Merged PR 24 integrates a December 2026 commit authored by Claude and co-authored with Claude Opus 5.6 adding executable inverse-design examples, site build scripts and pytest checks. Those files, including examples/metalens_inverse_design.py, remain retained at the reviewed main head.
  sources:
    - development-pr24-commit
    - development-pr24-merge
    - development-retained-example
  reviewedAt: '2026-12-25'
access: MIT source; single- and multi-GPU CUDA acceleration require compatible hardware and dependencies. The optional simulation skill requires a configured model host.
addedAt: '2026-12-20'
reviewedAt: '2026-12-28'
sources:
  - id: code
    title: Canonical TorchFDTD implementation
    url: https://github.com/hyoseokp/TorchFDTD
    purpose: code
  - id: activity
    title: Latest meaningful first-parent implementation checkpoint
    url: https://github.com/hyoseokp/TorchFDTD/commit/a25cc845af9cd8053bdb06b291f7c1233a075dce
  - id: earlier-maintenance
    title: Earlier substantive implementation and maintenance
    url: https://github.com/hyoseokp/TorchFDTD/commit/c949ba7cccdd12f57fa97523e4e6ba8863a0b9de
  - id: overview
    title: TorchFDTD workflows and operating requirements
    url: https://github.com/hyoseokp/TorchFDTD/blob/0d9537749e0eacf3646d49842b7e14cb62fbc27b/README.md
  - id: license
    title: TorchFDTD source license
    url: https://github.com/hyoseokp/TorchFDTD/blob/0d9537749e0eacf3646d49842b7e14cb62fbc27b/LICENSE
  - id: optimization
    title: Bounded differential-evolution design implementation
    url: https://github.com/hyoseokp/TorchFDTD/blob/0d9537749e0eacf3646d49842b7e14cb62fbc27b/torchfdtd/design.py
  - id: simulation-skill
    title: Model-hosted electromagnetic simulation procedure
    url: https://github.com/hyoseokp/TorchFDTD/blob/0d9537749e0eacf3646d49842b7e14cb62fbc27b/plugins/torchfdtd/skills/simulate/SKILL.md
  - id: simulation-tools
    title: Implemented simulation tool operations
    url: https://github.com/hyoseokp/TorchFDTD/blob/0d9537749e0eacf3646d49842b7e14cb62fbc27b/torchfdtd/mcp_server.py
  - id: release-v190
    title: TorchFDTD version 1.9.0 release with resident CUDA multistep execution
    url: https://github.com/hyoseokp/TorchFDTD/releases/tag/v1.9.0
  - id: release-v1100
    title: TorchFDTD version 1.10.0 release with waveguide S-parameters and checkpointing
    url: https://github.com/hyoseokp/TorchFDTD/releases/tag/v1.10.0
  - id: maintenance-20261225
    title: Multistep spectral adjoint support for differentiable inverse design
    url: https://github.com/hyoseokp/TorchFDTD/commit/b4688a1ca50581a5bd97e47a4dae80eec5731a23
  - id: development-pr24-commit
    title: Claude Opus 5.6 credited inverse-design examples, site builder and tests
    url: https://github.com/hyoseokp/TorchFDTD/commit/fc735ed59ffee4b5a1b1ee7881d0ba5f13160316
  - id: development-pr24-merge
    title: Canonical main merge of PR 24 with credited executable examples and tests
    url: https://github.com/hyoseokp/TorchFDTD/commit/966eb2d2650c9cd9053a119e97206edff67839d4
  - id: development-retained-example
    title: Retained executable metalens inverse-design example at reviewed head
    url: https://github.com/hyoseokp/TorchFDTD/blob/b4688a1ca50581a5bd97e47a4dae80eec5731a23/examples/metalens_inverse_design.py
  - id: release-v1110
    title: TorchFDTD version 1.11.0 release with Bloch multistep CUDA kernels and spectral adjoints
    url: https://github.com/hyoseokp/TorchFDTD/releases/tag/v1.11.0
  - id: release-v1111
    title: TorchFDTD version 1.11.1 release fixing spectral-adjoint permittivity aliasing
    url: https://github.com/hyoseokp/TorchFDTD/releases/tag/v1.11.1
  - id: release-v1120
    title: TorchFDTD version 1.12.0 release adding multi-GPU simulation and spectral gradients
    url: https://github.com/hyoseokp/TorchFDTD/releases/tag/v1.12.0
  - id: multi-gpu-merge
    title: Multi-GPU simulation and spectral-gradient integration
    url: https://github.com/hyoseokp/TorchFDTD/commit/08ebfa19a9099e312472bb72ce7bf53ff05e9bcb
  - id: maintenance-20261227
    title: Single-order spectral-adjoint drive integration and tests
    url: https://github.com/hyoseokp/TorchFDTD/commit/8a30438842cf5b216368ba3c0b392689310e2276
relations: []
---

### Scope and limits

Design covers conventional bounded differential-evolution and differentiable spectral-adjoint inverse design; Simulation includes conventional FDTD (with single- and multi-GPU execution, 3D waveguide S-parameter extraction, graded matched absorbers, checkpointed runs and photonic-IC GDS-to-project tooling) plus an optional model-hosted skill. Multi-GPU execution in version 1.12.0 enables domains exceeding single-GPU memory, while dispersive and tensor materials, subpixel interfaces, TFSF sources and PMC faces remain single-GPU limits. Consuming GDS geometry for electromagnetic simulation does not implement IC mask Layout, and author-reported GH200 speedups and numerical benchmarks have not been independently reproduced. [Overview](#source-overview) · [License](#source-license) · [Version 1.12.0 release](#source-release-v1120).

### Implementation

The numerical optimizer evaluates bounded proposals through BatchRunner, while differentiable simulation adds experimental `DifferentiableSimulation(..., gradient="spectral")` with `SpectralAdjointOptions` and multistep spectral adjoint gradients for inverse design. Version 1.9.0 introduced resident CUDA multistep execution, and version 1.10.0 added graded matched absorbers, checkpoint/resume, `device_s_parameters` 3D waveguide S-matrix extraction and photonic-IC MCP tools (`inspect_gds`, `project_from_gds`, `waveguide_modes`, `device_s_parameters`). Versions 1.11.0 through 1.12.0 extend fused CUDA multistep kernels to Bloch boundary faces (up to 4 steps per launch in 3D and 8 in 2D), fix short-adjoint-pulse permittivity aliasing alongside FP64 frequency and TF32 accuracy issues, and add multi-GPU single-simulation and spectral-gradient execution (`Simulation(project, devices=N)` and `torchfdtd run --devices`). The shipped simulate skill directs source/material/monitor choices, warning interpretation, same-mesh reference normalization and finer-mesh comparison through MCP/Python operations, establishing AI Simulation independently of PyTorch, CUDA and generic MCP interfaces. [Optimization](#source-optimization) · [Simulation skill](#source-simulation-skill) · [Tool operations](#source-simulation-tools) · [Version 1.11.0 release](#source-release-v1110) · [Version 1.11.1 release](#source-release-v1111) · [Multi-GPU merge](#source-multi-gpu-merge).

### Maintenance evidence

Versions 1.11.0 (December 26, 2026), 1.11.1 (December 26, 2026) and 1.12.0 (December 27, 2026) follow versions 1.9.0 and 1.10.0 with Bloch fused CUDA multistep kernels, spectral-adjoint permittivity-gradient aliasing repairs, and multi-GPU single-simulation and spectral-gradient support (`08ebfa19a9099e312472bb72ce7bf53ff05e9bcb`, PR 32). The latest reviewed meaningful `main` first-parent checkpoint is `8a30438842cf5b216368ba3c0b392689310e2276` (2026-12-27T07:00:06Z), updating `torchfdtd/spectral_adjoint.py` and `tests/test_spectral_adjoint.py` to drive the spectral adjoint in one order, chosen ahead of subsequent changelog, validation-JSON and benchmark commits through `v1.12.0` head `46a43611858c5e24a64a771ba048982caf1c4ffb`. This continues directly from December 25 multistep spectral adjoint merge `b4688a1ca50581a5bd97e47a4dae80eec5731a23` and earlier December 14–16 solver checkpoints. [Version 1.12.0 release](#source-release-v1120) · [Version 1.11.1 release](#source-release-v1111) · [Version 1.11.0 release](#source-release-v1110) · [Multi-GPU merge](#source-multi-gpu-merge) · [Latest checkpoint](#source-maintenance-20261227) · [Earlier December checkpoint](#source-maintenance-20261225) · [Version 1.10.0](#source-release-v1100) · [Version 1.9.0](#source-release-v190) · [Earlier solver work](#source-earlier-maintenance) · [Initial December checkpoint](#source-activity).

### Development provenance

PR 24 (`966eb2d2650c9cd9053a119e97206edff67839d4`, merged onto `main` by Hyoseok Park on December 25, 2026 at 06:54:08 UTC) integrates commit `fc735ed59ffee4b5a1b1ee7881d0ba5f13160316` authored by `Claude` with `Co-Authored-By: Claude Opus 5.6`, adding executable Python inverse-design examples (`examples/metalens_inverse_design.py`, `examples/metasurface_with_network.py`), the site build script (`scripts/build_site.py`) and executable pytest suites (`tests/test_site.py`, `tests/test_compatibility_policy.py`). Verified retention of these executable files supports `AI-ASSISTED` independently of runtime Design and Simulation classifications. [Credited commit](#source-development-pr24-commit) · [Canonical merge](#source-development-pr24-merge) · [Retained example](#source-development-retained-example).

### Selection boundary

The integrated PyTorch/CUDA multi-GPU field solver, differentiable spectral-adjoint and evolutionary inverse design, photonic-IC S-parameter tooling and optional simulation skill provide a distinct simulation environment alongside layout generators and JAX-based FDTD frameworks. Review on December 28, 2026 used source evidence; upstream numerical, GH200 benchmark and EDA experiments were not independently rerun. [Implementation](#source-code) · [Latest checkpoint](#source-maintenance-20261227).
