---
name: "SCPI Instrument Control"
aliases:
  - "SCPI-Instrument-Control"
description: "Python SCPI instrument library and CLI providing vendor-dialect control, LAN auto-discovery, waveform acquisition, FFT and distortion analysis, and pass/fail waveform limit-mask testing. Optional report analysis invokes a configured language model to interpret computed results; supported features and physical validation vary by instrument."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: true
  test:
    ai: false
access: "MIT; Python with optional VISA, GUI, gateway and report/LLM dependencies; instrument compatibility and physical validation vary by driver."
addedAt: "2026-11-28"
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: "Canonical SCPI Instrument Control implementation"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control"
    purpose: code
  - id: readme
    title: "Supported instrument workflow and validation limits"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/blob/f0fd42134c1ef30e5de9bd39b052069316e9e931/README.md"
  - id: activity
    title: "October 4 trigger-source channel warning and regression integration"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/commit/e252a04dd33d57a543f5a65280cadfbaa634a4a5"
  - id: earlier
    title: "July 15 waveform-analysis gateway implementation"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/commit/c47fd9aa1641f3b519d57fc3089e4921f5f4669e"
  - id: trigger
    title: "Retained model-aware trigger configuration"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/blob/f0fd42134c1ef30e5de9bd39b052069316e9e931/scpi_control/trigger.py"
  - id: capture
    title: "Waveform acquisition and metadata"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/blob/f0fd42134c1ef30e5de9bd39b052069316e9e931/scpi_control/waveform.py"
  - id: analysis
    title: "FFT and harmonic-distortion computation"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/blob/f0fd42134c1ef30e5de9bd39b052069316e9e931/scpi_control/analysis.py"
  - id: model-analysis
    title: "Optional LLM report interpretation and tool-backed questions"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/blob/f0fd42134c1ef30e5de9bd39b052069316e9e931/scpi_control/report_generator/llm/analyzer.py"
  - id: tests
    title: "Trigger warning regression tests"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/blob/f0fd42134c1ef30e5de9bd39b052069316e9e931/tests/test_trigger_coercion_warnings.py"
  - id: release-v7-4-0
    title: "Version 7.4.0 unified SCPI CLI and auto-discovery release"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/releases/tag/v7.4.0"
  - id: mask-testing-merge
    title: "December 2026 waveform mask testing and CLI merge"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/commit/d08ebecd816e6c947aee1f495a4a3a85dc4fd9b9"
  - id: mask-module
    title: "Waveform limit-mask testing implementation"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/blob/d08ebecd816e6c947aee1f495a4a3a85dc4fd9b9/scpi_control/mask.py"
  - id: cli-runner
    title: "Unified SCPI command-line interface and mask subcommand"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/blob/d08ebecd816e6c947aee1f495a4a3a85dc4fd9b9/scpi_control/cli.py"
  - id: mask-tests
    title: "Waveform limit-mask regression tests"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/blob/d08ebecd816e6c947aee1f495a4a3a85dc4fd9b9/tests/test_mask.py"
  - id: ci-runner-update
    title: "December 2026 CI workflow runner-OS matrix commit"
    url: "https://github.com/little-did-I-know/SCPI-Instrument-Control/commit/eb36d3ed90db14fb1b1c9fb94d1079f0beae1c28"
---

### Scope and limits

The library combines instrument identification, LAN auto-discovery and dialect handling with waveform acquisition, metadata persistence, signal analysis and repeatable waveform limit-mask testing. Control, Acquisition and Test are deterministic; the optional report analyzer invokes a configured language model to interpret measurement context and answer tool-backed report questions, establishing AI Analysis while numerical FFT and harmonic-distortion routines remain deterministic. Waveform mask testing (`scpi mask`) compares captures directly against time/voltage envelopes without time alignment, so golden and tested waveforms must share a trigger setup, and this feature currently sits on `main` post-v7.4.0 ahead of the next tagged release. A successful SCPI write or warning does not prove readback state; physical validation distinguishes exercised Siglent paths from manual- and mock-backed Tektronix and LeCroy drivers, and LLM report commentary is not a calibrated measurement or compliance verdict. [Overview](#source-readme) · [Mask module](#source-mask-module) · [Optional analyzer](#source-model-analysis).

### Implementation

Model-aware trigger and dialect configuration plus `discover_and_connect()` establish Control, while waveform transfer and metadata capture establish Acquisition. Numerical FFT and harmonic-distortion calculations alongside the optional LLM report analyzer establish Analysis. On `main`, `WaveformMask.from_waveform()`, `mask.test()`, `MaskResult` violation intervals and the `scpi mask create`/`scpi mask test` CLI workflow (returning exit code 0 on pass and 3 on mask failure, with optional failure capture saving) establish deterministic pass/fail Test coverage backed by unit regressions. [Trigger implementation](#source-trigger) · [Acquisition](#source-capture) · [Numerical analysis](#source-analysis) · [Mask module](#source-mask-module) · [CLI runner](#source-cli-runner) · [Mask tests](#source-mask-tests).

### Maintenance evidence

Version 7.4.0 (December 12, 2026) adds the unified `scpi` CLI (`demo`, `discover`, `idn`, `screenshot`, `capture` with `--mock` support) and core LAN `discover_and_connect()` across oscilloscope, power-supply, function-generator and Keysight DAQ classes. On December 24, 2026, PR #185 merged deterministic waveform mask testing (`scpi_control/mask.py`, `scpi_control/cli.py`, `tests/test_mask.py`) onto `main`. Earlier checkpoints include October 4 trigger-source channel warnings and July 15 waveform-analysis gateway operations. Dates use UTC commit history. [Mask testing merge](#source-mask-testing-merge) · [Version 7.4.0 release](#source-release-v7-4-0) · [October checkpoint](#source-activity) · [Trigger tests](#source-tests) · [Gateway change](#source-earlier).

### Development provenance

No AI-ASSISTED label is assigned. PR #182 (`eb36d3ed`) carries Claude Sonnet 5 co-author credit, but modifies only the CI workflow runner-OS matrix in `.github/workflows/ci.yml` rather than executable project code or scripts; under the shared provenance policy, that declarative CI matrix edit does not establish AI-ASSISTED implementation. [CI workflow commit](#source-ci-runner-update).

### Selection boundary

Distinct from generic SCPI transports such as PyVISA, SCPI Instrument Control pairs multi-vendor instrument dialects and LAN auto-discovery with a unified CLI, waveform capture, FFT/distortion analysis, repeatable waveform limit-mask testing and optional LLM report interpretation. Source inspection only; upstream hardware and test suites were not independently exercised. [Canonical repository](#source-code).
