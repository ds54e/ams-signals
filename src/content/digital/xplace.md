---
name: "Xplace"
aliases: []
description: "GPU-accelerated placement environment with timing-driven and routability-driven optimization, integrated global routing and timing-analysis operations. The reviewed default branch uses numerical placement methods; its placement DEF and routing guides still require downstream detailed routing and signoff."
scope:
  layout:
    ai: false
access: "BSD-3-Clause C++/Python source requiring the documented Linux build environment, CMake, compiler, CUDA, PyTorch and native dependencies. Runs need compatible GPU hardware and design/technology inputs such as LEF/DEF, with timing libraries for timing analysis. The optional Innovus detailed-routing and design-rule-checking workflow requires a separate installation and license."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: "code"
    title: "Canonical Xplace repository"
    url: "https://github.com/cuhk-eda/Xplace"
    purpose: code
  - id: "global-router"
    title: "Xplace integrated GPU global-router documentation"
    url: "https://github.com/cuhk-eda/Xplace/blob/main/cpp_to_py/gpugr/README.md"
    purpose: official
  - id: "license"
    title: "Xplace BSD-3-Clause license"
    url: "https://github.com/cuhk-eda/Xplace/blob/main/LICENSE"
  - id: "activity"
    title: "Integrate the placement-coordinate bounds correction"
    url: "https://github.com/cuhk-eda/Xplace/commit/49cf66bc75ba9908f145bb6686f03cde692367cf"
  - id: "maintenance-earlier"
    title: "Repair dataset setup checks and preserve existing data directories"
    url: "https://github.com/cuhk-eda/Xplace/commit/364d4ed7cc57f165a70674ad3b6862987480ced8"
---

### Scope and limits

Layout covers timing-driven and routability-driven placement, GPU global routing and physical timing analysis. The flow produces placement DEF and global-routing guides; detailed routing and signoff require downstream tools. Input-format support and timing operations depend on the supplied design and technology data. [Project workflows](#source-code) · [Global router](#source-global-router).

### Implementation

C++/CUDA kernels and a Python/PyTorch driver implement numerical placement and integrate global-routing feedback. GPU execution and PyTorch use do not establish Runtime AI. Neural work on a separate branch is not evidence of a model-driven operation in the reviewed default branch, so Layout remains conventional. [Default-branch implementation](#source-code) · [Routing component](#source-global-router).

### Maintenance evidence

The June 26, 2026 change repairs dataset setup with archive/error checks and preservation of existing data directories. The July 8, 2026 first-parent merge integrates a placement-coordinate bounds correction removing an erroneous die-offset contribution. The low-frequency history contains substantive setup and numerical-correctness maintenance; dates use reviewed default-branch UTC committer dates. [Dataset repair](#source-maintenance-earlier) · [Coordinate repair](#source-activity).

### Development provenance

The reviewed sources do not establish a credited AI code contribution retained in the current implementation, so no development badge is assigned. GPU acceleration, PyTorch infrastructure and separate neural experiments do not establish development provenance. [Project source](#source-code) · [Reviewed implementation change](#source-activity).

### Selection boundary

The contribution is an integrated placement, global-routing and timing environment with executable GPU operations. The source is BSD-3-Clause; optional commercial downstream tools retain separate requirements. Placement quality, routing metrics and acceleration claims were not independently reproduced. [Implementation](#source-code) · [License](#source-license) · [Routing documentation](#source-global-router).
