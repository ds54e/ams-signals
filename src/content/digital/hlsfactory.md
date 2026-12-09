---
name: "HLSFactory"
aliases: []
description: "Experiment framework that runs parameterized HLS designs through synthesis, simulation/co-simulation and supported FPGA implementation, then aggregates measured results across toolchains. It supplies reusable data-generation infrastructure; inspected search is heuristic, and graph extraction for machine-learning research does not make the execution stages AI-driven."
scope:
  synthesis:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
access: "AGPL-3.0 framework source; bundled datasets retain their respective licenses. Requires a compatible Python environment, selected HLS/simulation/FPGA implementation tools and target support, with vendor licenses where applicable; optional graph-extraction paths have additional dependencies."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: "code"
    title: "Canonical HLSFactory repository"
    url: "https://github.com/sharc-lab/HLSFactory"
    purpose: code
  - id: "official"
    title: "HLSFactory experiment, tool-flow and dataset documentation"
    url: "https://sharc-lab.github.io/HLSFactory/"
    purpose: official
  - id: "activity"
    title: "Extend multi-vendor result aggregation with tests"
    url: "https://github.com/sharc-lab/HLSFactory/commit/f5d3b1cea97711eb0ed98873ae046a8db067e33d"
  - id: "maintenance-earlier"
    title: "Add Altera HLS and implementation support"
    url: "https://github.com/sharc-lab/HLSFactory/commit/1821e391dc4441bb5f9f0c0836445c5b72d1c6a5"
---

### Scope and limits

Synthesis, Verification and Layout cover executed HLS experiments, simulation/co-simulation and supported FPGA implementation flows. Result aggregation packages the observed outputs of those tools. Coverage depends on the selected design and backend; datasets and installed vendor toolchains retain their own licensing and compatibility constraints. [Experiment workflows](#source-official) · [Implementation](#source-code).

### Implementation

Parameterized experiments connect design inputs, tool execution and result collection across backends. The inspected search is heuristic, while HARP/Balor paths extract graphs rather than perform learned optimization. Producing data for machine-learning research does not establish runtime AI in synthesis, verification or layout. [Framework and flow interfaces](#source-official) · [Public implementation](#source-code).

### Maintenance evidence

September 8, 2026 work adds Altera HLS and implementation support. The October 20, 2026 default-branch change extends multi-vendor result aggregation with tests. These separate toolchain and output-handling improvements demonstrate continued technical development. Dates follow the reviewed first-parent UTC committer history. [Altera support](#source-maintenance-earlier) · [Aggregation and tests](#source-activity).

### Development provenance

The reviewed sources do not establish a credited AI code contribution whose canonical integration and current retention are verified. No development badge is assigned. Machine-learning dataset generation does not establish AI authorship, and tool-vendor integrations do not establish developer-company relationships. [Project source](#source-code) · [Reviewed maintenance](#source-activity).

### Selection boundary

The reusable contribution is executable synthesis-data generation and experimental infrastructure across toolchains, including measured-result packaging. This serves a distinct role alongside HLS-Eval's model-evaluation workflow. Source review supports the entry; experiments, dataset measurements and cross-tool result comparability were not independently reproduced. [Framework documentation](#source-official) · [Aggregation implementation](#source-activity).
