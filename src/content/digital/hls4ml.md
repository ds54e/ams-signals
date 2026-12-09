---
name: "hls4ml"
aliases: []
description: "Compiler that converts supported neural-network representations into configurable HLS hardware across multiple backends, with simulation/co-simulation and optional FPGA physical implementation. Network conversion and implementation use conventional compiler and tool flows; supported layers, numeric formats and vendor tools constrain the generated designs."
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
access: "Apache-2.0 Python source requiring the selected model frontend and backend dependencies. HLS synthesis, co-simulation and FPGA implementation need compatible external tool installations and device support; the reviewed Vivado place-and-route path requires Vivado, with vendor licensing where applicable."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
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
---

### Scope and limits

Design covers conversion and configuration of supported neural-network representations; Synthesis covers the resulting HLS flow. Verification covers simulation/co-simulation, and Layout includes the supported Vivado physical-implementation path. Layer, precision and backend support bound the workflow; not every frontend/backend combination exposes all recorded stages. [Project workflow](#source-code) · [Documentation](#source-official) · [Physical implementation](#source-maintenance-earlier).

### Implementation

The compiler maps supported network operations to configurable hardware representations and backend HLS code, then orchestrates selected simulation, synthesis and implementation operations. These paths use conventional compiler and EDA mechanisms. A neural network is the workload being implemented, which does not itself make the design-tool stages AI-driven. [Compiler implementation](#source-code) · [Backend documentation](#source-official).

### Maintenance evidence

October 27, 2026 work integrates Vivado place-and-route and implementation reports into the build interface. The December 8, 2026 default-branch change repairs legacy ONNX Softmax conversion semantics and adds regression coverage. These separate flow-extension and conversion-correctness changes establish technical follow-through. Dates follow the reviewed first-parent UTC committer history. [Implementation integration](#source-maintenance-earlier) · [Softmax repair](#source-activity).

### Development provenance

The reviewed sources do not establish a credited AI code contribution with verified canonical integration and current retention. No development badge is assigned. Machine-learning inputs and generated inference hardware do not establish that AI authored the compiler or its tests. [Project source](#source-code) · [Reviewed correctness change](#source-activity).

### Selection boundary

The reusable contribution is multi-backend neural datapath compilation with configurable conversion and executable validation/build paths. It is distinct from a single model example or a dataset intended for future synthesis. Source review supports the entry; model accuracy, co-simulation and physical performance were not independently reproduced. [Compiler and supported workflows](#source-code) · [Usage documentation](#source-official).
