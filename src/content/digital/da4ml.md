---
name: "da4ml"
aliases: []
description: "Arithmetic compiler that optimizes fixed-point datapaths using distributed arithmetic, pipelining and supported Verilog generation. It provides Verilator-backed evaluation and executable Vivado/Quartus implementation scripts; hls4ml integration is optional, and its multiplier-reducing transformations are conventional algorithms rather than learned optimization."
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
access: "LGPL-3.0 source with Python and native dependencies. Verilog evaluation requires Verilator; FPGA implementation requires a compatible Vivado or Quartus installation and supported device data, with applicable vendor licensing. hls4ml and model-framework dependencies are needed only for the corresponding integration paths."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: "code"
    title: "Canonical da4ml repository"
    url: "https://github.com/calad0i/da4ml"
    purpose: code
  - id: "official"
    title: "da4ml standalone generation and integration guide"
    url: "https://calad0i.github.io/da4ml/getting_started.html"
    purpose: official
  - id: "activity"
    title: "Fix operation-index types during dead-code elimination"
    url: "https://github.com/calad0i/da4ml/commit/05bfb0963ac93bb0e80818db09ec21d07cf72484"
  - id: "maintenance-earlier"
    title: "Correct scalar-multiply precision derivation"
    url: "https://github.com/calad0i/da4ml/commit/0f01db7e2d0388cb6532fc459585044d234b8cfe"
---

### Scope and limits

Design covers arithmetic expression and tracing; Synthesis covers distributed-arithmetic optimization, pipelining and Verilog generation. Verification includes Verilator-backed evaluation, and Layout rests on executable Vivado/Quartus implementation scripts. Supported operations, quantization and device/tool compatibility constrain the flow. The standalone path does not require hls4ml. [Generation and evaluation workflow](#source-official) · [Implementation scripts](#source-code).

### Implementation

Symbolic arithmetic is transformed into optimized fixed-point datapaths, reducing multiplier use through distributed-arithmetic techniques before code generation. The supported Verilog path can be compiled for evaluation and passed through the provided implementation scripts. These are algorithmic transformations; neural-network applications and optional hls4ml integration do not establish runtime AI decisions. [Standalone compiler interface](#source-official) · [Public implementation](#source-code).

### Maintenance evidence

February 27, 2026 repairs correct scalar-multiply precision derivation. The March 13, 2026 default-branch change fixes operation-index types during dead-code elimination. These separate numerical-precision and compiler-bookkeeping repairs provide evidence of continued technical maintenance. Dates follow the reviewed first-parent UTC committer history. [Precision repair](#source-maintenance-earlier) · [Dead-code repair](#source-activity).

### Development provenance

The reviewed sources do not establish a credited retained AI code contribution. No development badge is assigned, without asserting that private AI use was absent. The project's machine-learning applications concern generated hardware workloads and do not establish software-development attribution. [Project source](#source-code) · [Reviewed maintenance](#source-activity).

### Selection boundary

The independently usable contribution is a standalone arithmetic compiler with multiplier-reducing optimization, supported Verilog output and executable evaluation/implementation paths. It remains distinct from its optional hls4ml integration. Source review supports the entry; arithmetic evaluation, FPGA builds and reported resource or latency results were not independently reproduced. [Standalone workflow](#source-official) · [Implementation](#source-code).
