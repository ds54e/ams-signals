---
name: TorchFDTD
aliases: []
description: Python/CUDA electromagnetic FDTD workbench with conventional numerical inverse design. An optional shipped model-hosted simulation skill guides source, material and monitor setup, warning interpretation, reference normalization and mesh convergence through implemented operations; the field kernels themselves are conventional.
scope:
  design:
    ai: false
  simulation:
    ai: true
access: MIT source; CUDA acceleration requires compatible hardware and dependencies. The optional simulation skill requires a configured model host.
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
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
relations: []
---

### Scope and limits

Design covers bounded differential-evolution optimization; Simulation includes conventional FDTD and an optional model-hosted skill. Mesh convergence, material assumptions and backend support constrain results. Geometry ingestion alone does not implement Layout, and reported performance has not been independently reproduced. [Overview](#source-overview) · [License](#source-license).

### Implementation

The numerical optimizer evaluates bounded proposals through BatchRunner. The shipped simulate skill directs source/material/monitor choices, warning interpretation, same-mesh reference normalization and finer-mesh comparison through MCP/Python operations. This substantive optional procedure establishes AI Simulation; PyTorch and CUDA alone do not. [Optimization](#source-optimization) · [Simulation skill](#source-simulation-skill) · [Tool operations](#source-simulation-tools).

### Maintenance evidence

The December 16, 2026 UTC first-parent integration splits filtered-pole magnetic transpose kernels and supports two exchanged ghost cells, with regression tests. The December 14, 2026 UTC integration adds the banded cylindrical solver. Release v1.8.2 was published December 16; later December 18 documentation changes do not advance solver activity. [Latest integration](#source-activity) · [Earlier solver work](#source-earlier-maintenance).

### Selection boundary

The integrated PyTorch/CUDA field solver and numerical optimization workflow provides a distinct simulation environment alongside layout generators and geometry translators. Review on December 20, 2026 used source evidence; upstream numerical, model and EDA experiments were not independently rerun. [Implementation](#source-code).
