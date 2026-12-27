---
name: "RTLMeter"
aliases: []
description: "Descriptor-driven RTL simulation benchmarking and regression harness that compiles, executes and compares full-scale Verilog and SystemVerilog SoC and CPU designs with cycle-count checks and performance metrics. It currently targets Verilator as its primary backend, gates waveform tracing via runtime arguments and requires external Verilator and Python installations."
scope:
  verification:
    ai: false
access: "Public Apache-2.0 Python and C++ harness requiring Python 3.10 or newer and an external Verilator installation. Imported reference RTL designs retain their respective upstream licenses."
addedAt: '2026-12-26'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: "Canonical RTLMeter repository"
    url: "https://github.com/verilator/rtlmeter"
    purpose: code
  - id: official
    title: "RTLMeter documentation"
    url: "https://verilator.github.io/rtlmeter/"
    purpose: official
  - id: results
    title: "Nightly Verilator RTLMeter benchmark results dashboard"
    url: "https://verilator.github.io/verilator-rtlmeter-results/"
    purpose: results
  - id: activity
    title: "Use dedicated C++ simulation harness and gate waveform tracing on +trace"
    url: "https://github.com/verilator/rtlmeter/commit/17db338a932e7760b135dcbd1534d306241e1666"
  - id: maintenance-compare-json
    title: "Add JSON output format to compare subcommand for regression post-processing"
    url: "https://github.com/verilator/rtlmeter/commit/8a7b993d9efdeab8686bef1d6ac82a53f6849050"
  - id: maintenance-max-cycles
    title: "Add +max_cycles plusarg for early simulation termination"
    url: "https://github.com/verilator/rtlmeter/commit/0b0d7dbdbed57ec79f2192f56e74b2e436f4c86d"
  - id: verilator-backend
    title: "Verilator compilation and execution backend integration"
    url: "https://github.com/verilator/rtlmeter/blob/17db338a932e7760b135dcbd1534d306241e1666/src/rtlmeter/verilator.py"
  - id: run-subcommand
    title: "Simulation run orchestration and cycle-count verification"
    url: "https://github.com/verilator/rtlmeter/blob/17db338a932e7760b135dcbd1534d306241e1666/src/rtlmeter/subcommands/run.py"
  - id: reporting-subcommand
    title: "Metric comparison tables, JSON export and statistical outlier flagging"
    url: "https://github.com/verilator/rtlmeter/blob/17db338a932e7760b135dcbd1534d306241e1666/src/rtlmeter/subcommands/reporting.py"
  - id: harness-main
    title: "Dedicated C++ simulation main wrapper with runtime trace gating"
    url: "https://github.com/verilator/rtlmeter/blob/17db338a932e7760b135dcbd1534d306241e1666/rtl/__rtlmeter_main.cpp"
---

### Scope and limits

Verification covers descriptor-driven RTL simulation compilation, execution, cycle-count validation, optional waveform tracing and performance-metric comparison across full-scale open-source Verilog and SystemVerilog SoC and CPU designs. Design, Synthesis and Layout are omitted because RTLMeter neither transforms RTL representations nor performs logic synthesis or physical implementation. Although the reporting module uses `LocalOutlierFactor` alongside `zscore` for deterministic statistical outlier flagging in timing summary tables, Verification does not use model-driven verification decisions, search or failure diagnosis (`ai: false`). Verilator is currently the primary implemented backend and must be installed externally alongside Python 3.10 or newer. [Canonical repository](#source-code) · [Documentation](#source-official) · [Reporting module](#source-reporting-subcommand).

### Implementation

RTLMeter organizes real-world reference designs (including OpenTitan, XiangShan, Vortex, Caliptra, OpenPiton, BlackParrot, NVDLA and VeeR) through structured YAML descriptors that define source filelists, configurations, simulation workloads and expected cycle counts. Its CLI drives Verilator compilation and execution using a dedicated C++ main harness and SystemVerilog utility hooks, validates cycle counts and records compilation, runtime and memory metrics for tabular or JSON comparison across runs. [Verilator backend](#source-verilator-backend) · [Run orchestration](#source-run-subcommand) · [C++ simulation harness](#source-harness-main) · [Reporting module](#source-reporting-subcommand).

### Maintenance evidence

First-parent history on `main` shows continuous technical maintenance across all twelve months of 2026. On March 12, 2026 UTC, PR #29 added the `+max_cycles` plusarg for early simulation termination. On June 6, 2026 UTC, reporting was refactored to add `--format json` to `compare` for automated regression post-processing. On December 14, 2026 UTC, PR #79 introduced a dedicated C++ `main` simulation harness so waveform tracing is enabled only when `+trace` is supplied at runtime. Dates follow the reviewed first-parent UTC committer history. [Early termination plusarg](#source-maintenance-max-cycles) · [JSON comparison output](#source-maintenance-compare-json) · [Trace-gated simulation harness](#source-activity).

### Development provenance

Review of the repository commit history from 2024 through December 2026 found no credited AI code contributions or AI co-author trailers. No AI-development badge is assigned. [Canonical repository](#source-code) · [Latest meaningful commit](#source-activity).

### Selection boundary

RTLMeter fills a distinct role alongside `verilator` (the simulator compiler itself) and `sv-tests` (language-conformance testing): it provides a reusable, descriptor-driven verification and simulation performance benchmarking harness over full-scale open-source SoC and CPU workloads with cycle-count checks and regression comparisons. Imported benchmark designs remain third-party subjects under their own upstream licenses, and nightly dashboard measurements are upstream-reported rather than locally reproduced. [Canonical repository](#source-code) · [Nightly results](#source-results).
