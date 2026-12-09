---
name: "DREAMPlace"
aliases: []
description: "Analytical VLSI placement engine with CPU and GPU execution, macro placement, legalization, detailed placement and timing-driven optimization for netlist/LEF/DEF workflows. PyTorch automatic differentiation accelerates numerical placement objectives rather than runtime AI; CUDA is needed for GPU acceleration, and routing and full signoff remain outside its placement workflow."
scope:
  layout:
    ai: false
access: "BSD-3-Clause C++/Python source with PyTorch and native dependencies; GPU acceleration requires compatible CUDA hardware and software. CPU execution is supported; external design data and timing dependencies have separate requirements."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
relations:
  - company: nvidia
    kind: organization-named-in-source
    source: company-paper
sources:
  - id: "code"
    title: "Canonical DREAMPlace repository"
    url: "https://github.com/limbo018/DREAMPlace"
    purpose: code
  - id: "overview"
    title: "Placement features, supported inputs and build dependencies"
    url: "https://github.com/limbo018/DREAMPlace/blob/4adf954dfce83712c4cbee541b5208ca315fda11/README.md"
  - id: "placement"
    title: "Numerical placement objectives and optimizer orchestration"
    url: "https://github.com/limbo018/DREAMPlace/blob/4adf954dfce83712c4cbee541b5208ca315fda11/dreamplace/NonLinearPlace.py"
  - id: "history"
    title: "Reviewed default-branch history"
    url: "https://github.com/limbo018/DREAMPlace/commits/4adf954dfce83712c4cbee541b5208ca315fda11"
  - id: "activity"
    title: "First-parent merge repairing multiline DEF ROW output handling"
    url: "https://github.com/limbo018/DREAMPlace/commit/4adf954dfce83712c4cbee541b5208ca315fda11"
  - id: "maintenance-earlier"
    title: "Automatically enable macro placement for movable macros"
    url: "https://github.com/limbo018/DREAMPlace/commit/6627f3327e6cc17db7782c0b90073a498531ca3c"
  - id: "company-paper"
    title: "DREAMPlace: Deep Learning Toolkit-Enabled GPU Acceleration for Modern VLSI Placement"
    url: "https://research.nvidia.com/publication/2019-06_dreamplace-deep-learning-toolkit-enabled-gpu-acceleration-modern-vlsi-placement"
    purpose: "paper"
---

### Scope and limits

Layout covers analytical global placement, macro handling, legalization, detailed placement and timing-driven optimization. The project accepts physical-design inputs including netlist/LEF/DEF workflows; placement results still require downstream routing and signoff. [Features and inputs](#source-overview).

### Implementation

The placement driver constructs numerical objectives and applies gradient-based optimization, with CPU/GPU kernels and optional timing feedback. PyTorch and automatic differentiation are numerical implementation mechanisms here; their use does not establish learned-model inference or AI-directed placement decisions, so Layout remains conventional. [Placement driver](#source-placement).

### Maintenance evidence

July 18, 2026 integration enables macro-placement settings automatically when movable macros are detected. The November 10, 2026 first-parent master merge repairs consumption of multiline DEF ROW statements in the writer and adds regression coverage. These are separate functional and file-correctness changes. [Macro configuration](#source-maintenance-earlier) · [DEF repair](#source-activity).

### Development provenance

Recent default-branch commits and trailers, the cited technical changes, and AI-attribution commit/merged-PR searches did not establish a credited retained AI code contribution. No development badge is assigned; the project's deep-learning-toolkit terminology concerns implementation infrastructure and does not prove development provenance. [Reviewed history](#source-history) · [Implementation context](#source-overview).

### Selection boundary

The [DREAMPlace publication page](#source-company-paper) identifies Mark Haoxing Ren as affiliated with NVIDIA.

The independently usable contribution is a placement research engine with accelerated numerical kernels and configurable objectives. Source and history inspection support the entry; published speedups, placement quality and timing results were not independently reproduced. [Placement implementation](#source-placement) · [Project documentation](#source-overview).
