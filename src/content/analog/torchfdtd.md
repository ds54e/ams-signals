---
name: TorchFDTD
aliases: []
description: Python and CUDA electromagnetic FDTD workbench with differentiable and differential-evolution inverse design, 3D waveguide S-parameter extraction, checkpointed runs and GDS-to-project tooling. An optional shipped model-hosted simulation skill guides setup, warning interpretation, reference normalization and mesh convergence through implemented operations; the field kernels themselves are conventional.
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
access: MIT source; CUDA acceleration requires compatible hardware and dependencies. The optional simulation skill requires a configured model host.
addedAt: '2026-12-20'
reviewedAt: '2026-12-25'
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
relations: []
---

### Scope and limits

Design covers conventional bounded differential-evolution and differentiable adjoint inverse design; Simulation includes conventional FDTD (with 3D waveguide S-parameter extraction, graded matched absorbers, checkpointed runs and photonic-IC GDS-to-project simulation tooling) plus an optional model-hosted skill. Mesh convergence, material assumptions and backend support constrain results. Consuming GDS geometry for electromagnetic simulation does not implement IC mask Layout, and reported performance has not been independently reproduced. [Overview](#source-overview) · [License](#source-license) · [Version 1.10.0 release](#source-release-v1100).

### Implementation

The numerical optimizer evaluates bounded proposals through BatchRunner, while differentiable simulation adds multistep spectral adjoint gradients for inverse design. Version 1.9.0 adds resident CUDA multistep execution, and version 1.10.0 adds graded matched absorbers, checkpoint/resume for resident runs, `device_s_parameters` complex S-matrix extraction across 3D waveguide ports and photonic-IC MCP server tools (`inspect_gds`, `project_from_gds`, `waveguide_modes`, `device_s_parameters`). The shipped simulate skill directs source/material/monitor choices, warning interpretation, same-mesh reference normalization and finer-mesh comparison through MCP/Python operations. This substantive optional procedure establishes AI Simulation; PyTorch, CUDA and generic MCP tools alone do not. [Optimization](#source-optimization) · [Simulation skill](#source-simulation-skill) · [Tool operations](#source-simulation-tools) · [Multistep adjoint merge](#source-maintenance-20261225).

### Maintenance evidence

Versions 1.9.0 (December 22, 2026) and 1.10.0 (December 23, 2026) follow the earlier December 16 v1.8.2 release, introducing resident CUDA multistep execution, graded absorbers, run checkpointing, 3D waveguide S-parameter extraction and photonic-IC MCP tools. On December 25, 2026 at 08:09:20 UTC, first-parent merge `b4688a1ca50581a5bd97e47a4dae80eec5731a23` (PR 23) added multistep spectral adjoint support across solver modules, tests and benchmarks, forming the latest reviewed meaningful checkpoint. Earlier December 14–16 integrations added the banded cylindrical solver and split filtered-pole magnetic transpose kernels with two exchanged ghost cells. [Version 1.9.0](#source-release-v190) · [Version 1.10.0](#source-release-v1100) · [Latest checkpoint](#source-maintenance-20261225) · [Earlier December checkpoint](#source-activity) · [Earlier solver work](#source-earlier-maintenance).

### Development provenance

PR 24 (`966eb2d2650c9cd9053a119e97206edff67839d4`, merged onto `main` by Hyoseok Park on December 25, 2026 at 06:54:08 UTC) integrates commit `fc735ed59ffee4b5a1b1ee7881d0ba5f13160316` authored by `Claude` with `Co-Authored-By: Claude Opus 5.6`, adding executable Python inverse-design examples (`examples/metalens_inverse_design.py`, `examples/metasurface_with_network.py`), the site build script (`scripts/build_site.py`) and executable pytest suites (`tests/test_site.py`, `tests/test_compatibility_policy.py`). Verified retention of these executable files at the reviewed `main` head supports `AI-ASSISTED` independently of runtime Design and Simulation classifications. [Credited commit](#source-development-pr24-commit) · [Canonical merge](#source-development-pr24-merge) · [Retained example](#source-development-retained-example).

### Selection boundary

The integrated PyTorch/CUDA field solver, differentiable/evolutionary inverse design and photonic-IC S-parameter tooling provide a distinct simulation environment alongside layout generators and geometry translators. Review on December 25, 2026 used source evidence; upstream numerical, model and EDA experiments were not independently rerun. [Implementation](#source-code) · [Latest checkpoint](#source-maintenance-20261225).
