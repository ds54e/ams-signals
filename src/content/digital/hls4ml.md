---
name: "hls4ml"
aliases: []
description: "Compiler that converts supported neural-network representations into configurable HLS hardware across Vitis, Vitis Unified, Google XLS, Altera, Coyote and Catapult backends, with simulation/co-simulation and optional FPGA physical implementation. Conversion and implementation use conventional compiler and EDA flows; supported layers, numeric formats and vendor tools constrain generated designs."
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
access: "Apache-2.0 Python source requiring the selected model frontend and backend dependencies. Vitis is the default backend as of v1.4.0 while Keras 2, QKeras and Vivado backends are deprecated and Quartus is retired; HLS synthesis, co-simulation and FPGA place-and-route require compatible external toolchains and vendor licenses where applicable."
addedAt: '2026-12-09'
reviewedAt: '2026-12-26'
sources:
  - id: "code"
    title: "Canonical hls4ml repository"
    url: "https://github.com/fastmachinelearning/hls4ml"
    purpose: code
  - id: "official"
    title: "hls4ml conversion and backend documentation"
    url: "https://fastmachinelearning.org/hls4ml/"
    purpose: official
  - id: "activity"
    title: "Fix legacy ONNX Softmax conversion and add regression coverage"
    url: "https://github.com/fastmachinelearning/hls4ml/commit/74c0c12c7ba512d25319e98589db922993c5ec9f"
  - id: "maintenance-earlier"
    title: "Integrate Vivado place-and-route and implementation reports"
    url: "https://github.com/fastmachinelearning/hls4ml/commit/1259e2b25ed082e000e749b8ba97b449f4e613a9"
  - id: "release-v1-4-0"
    title: "hls4ml v1.4.0 release with Vitis default, XLS, Vitis Unified, Altera and Coyote backends"
    url: "https://github.com/fastmachinelearning/hls4ml/releases/tag/v1.4.0"
  - id: "broadcasting-merge-fix"
    title: "Fix broadcasting merge layers in io_parallel for Vivado and Vitis backends"
    url: "https://github.com/fastmachinelearning/hls4ml/commit/06cb93d68d6fabe5d78e23d4714f801d4bdf43f2"
---

### Scope and limits

Design covers conversion and configuration of supported neural-network representations; Synthesis covers the resulting HLS flow. Verification covers simulation/co-simulation, and Layout includes the supported FPGA physical-implementation and place-and-route paths. As of `v1.4.0`, Vitis is the default backend alongside newly added Google XLS, Vitis Unified and Coyote backends, while the `oneAPI` backend is renamed to Altera, Quartus is retired, and Keras 2 (with QKeras/HGQ on Keras 2) and Vivado backends are deprecated for removal after `1.4.0`. Layer, precision and backend support bound the workflow; not every frontend/backend combination exposes all recorded stages. [Project workflow](#source-code) · [Documentation](#source-official) · [Physical implementation](#source-maintenance-earlier) · [v1.4.0 release](#source-release-v1-4-0).

### Implementation

The compiler maps supported network operations to configurable hardware representations and backend HLS code, then orchestrates selected simulation, synthesis and implementation operations across supported targets including Vitis, Vitis Unified, Google XLS, Altera (with streamed multi-head attention and runtime parameter banks), Coyote and Catapult. These paths use conventional compiler and EDA mechanisms. A neural network is the workload being implemented, which does not itself make the design-tool stages AI-driven. [Compiler implementation](#source-code) · [Backend documentation](#source-official) · [v1.4.0 release](#source-release-v1-4-0).

### Maintenance evidence

October 27, 2026 work integrates Vivado place-and-route and implementation reports into the build interface, and December 8, 2026 default-branch work repairs legacy ONNX Softmax conversion semantics with regression coverage. On December 23, 2026 UTC, `v1.4.0` shipped Google XLS, Vitis Unified and Coyote backends, promoted Vitis to default, renamed `oneAPI` to Altera and retired Quartus. Post-release `main` commits through December 26, 2026 UTC repaired XLS activation/softmax edge cases, Catapult/Altera fixed-point Embedding, Keras 3 `hard_sigmoid`, PyTorch slicing guards and `io_parallel` broadcasting merge layers on Vivado and Vitis (`06cb93d68d6fabe5d78e23d4714f801d4bdf43f2`). Dates follow the reviewed first-parent UTC committer history. [Implementation integration](#source-maintenance-earlier) · [Softmax repair](#source-activity) · [v1.4.0 release](#source-release-v1-4-0) · [Broadcasting merge fix](#source-broadcasting-merge-fix).

### Development provenance

The reviewed sources through December 26, 2026 do not establish a credited AI code contribution with verified canonical integration and current retention; checked post-review matches consisted only of automated `pre-commit-ci` formatting and human-implemented fixes responding to Copilot review comments. No development badge is assigned. Machine-learning inputs and generated inference hardware do not establish that AI authored the compiler or its tests. [Project source](#source-code) · [Reviewed correctness change](#source-activity) · [Latest meaningful commit](#source-broadcasting-merge-fix).

### Selection boundary

The reusable contribution is multi-backend neural datapath compilation with configurable conversion and executable validation/build paths. It is distinct from a single model example or a dataset intended for future synthesis. Source review supports the entry; model accuracy, co-simulation and physical performance were not independently reproduced. [Compiler and supported workflows](#source-code) · [Usage documentation](#source-official).
