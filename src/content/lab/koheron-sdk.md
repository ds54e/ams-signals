---
name: "Koheron SDK"
aliases:
  - "Koheron"
description: "FPGA/Linux SDK for building measurement instruments with C++23 board servers, Linux FPGA Manager overlays and Python clients. Its V1.0 implementations include phase-noise acquisition, signed cross-spectral processing and a Red Pitaya hardware-test suite; V1 board images and clients are incompatible with V0 and calibration remains setup-specific."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  test:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Koheron credits Codex for the ALPHA250 chirp instrument’s FPGA logic, C++ driver and Python script. This evidence applies to that example, not the separate phase-noise instrument."
  sources:
    - chirp
    - chirp-code
    - development-retained
  reviewedAt: '2026-11-24'
access: "Public SDK code; board, FPGA IP, Vivado/Vitis host toolchain and OS image terms are separate."
addedAt: '2026-11-24'
reviewedAt: '2026-12-25'
sources:
  - id: website
    title: "Project documentation"
    url: "https://www.koheron.com/software-development-kit/"
    purpose: official
  - id: code
    title: "Canonical project source"
    url: "https://github.com/Koheron/koheron-sdk"
    purpose: code
  - id: activity
    title: "Earlier reviewed implementation or test change"
    url: "https://github.com/Koheron/koheron-sdk/commit/77861da8b5bc853b633cd0eed9ab8980b547f97f"
  - id: phase-noise
    title: "Phase-noise implementation notes"
    url: "https://github.com/Koheron/koheron-sdk/blob/199b8abb1388a41018c113a6877f713ab5e0d3d0/server/drivers/phase-noise/README.md"
  - id: chirp
    title: "Koheron account of the chirp instrument"
    url: "https://www.koheron.com/blog/2026/09/29/from-prompt-to-instrument/"
  - id: chirp-code
    title: "Merged ALPHA250 chirp instrument"
    url: "https://github.com/Koheron/koheron-sdk/commit/b813f1460b2610ca6e1458d61f4761e15d748d41"
  - id: board-support
    title: "Reviewed ALPHA250 board support and build configuration"
    url: "https://github.com/Koheron/koheron-sdk/tree/199b8abb1388a41018c113a6877f713ab5e0d3d0/boards/alpha250"
  - id: hardware-test
    title: "Executable Red Pitaya BIST workloads and failure checks"
    url: "https://github.com/Koheron/koheron-sdk/blob/199b8abb1388a41018c113a6877f713ab5e0d3d0/examples/red-pitaya/bist/tests/hardware_checks.py"
  - id: development-retained
    title: "Retained credited ALPHA250 capture logic"
    url: "https://github.com/Koheron/koheron-sdk/blob/199b8abb1388a41018c113a6877f713ab5e0d3d0/examples/alpha250/adc-dma-chirp/adc_capture_v1_0/adc_capture.v"
  - id: cross-spectrum
    title: "Streaming Welch auto-spectral and signed cross-spectral estimator"
    url: "https://github.com/Koheron/koheron-sdk/blob/199b8abb1388a41018c113a6877f713ab5e0d3d0/server/drivers/phase-noise/streaming-welch.hpp"
  - id: saved-analysis
    title: "Reopen saved phase-noise segments for spectral plotting"
    url: "https://github.com/Koheron/koheron-sdk/blob/199b8abb1388a41018c113a6877f713ab5e0d3d0/examples/alpha250-4/phase-noise-analyzer/python/plot_data.py"
  - id: quad-pna
    title: "ALPHA250-4 instrument revisions and hardware-validation boundaries"
    url: "https://github.com/Koheron/koheron-sdk/blob/199b8abb1388a41018c113a6877f713ab5e0d3d0/examples/alpha250-4/phase-noise-analyzer/README.md"
  - id: release-v1-0
    title: "Version 1.0 stable toolchain and board runtime release"
    url: "https://github.com/Koheron/koheron-sdk/releases/tag/V1.0"
  - id: v1-python-migration
    title: "December PyPI koheron 1.0.0 client migration"
    url: "https://github.com/Koheron/koheron-sdk/commit/4b04d0f9c1c4c851eecf92014dc582c147bef457"
  - id: maintenance-20261218
    title: "December Red Pitaya BRAM time-axis correction"
    url: "https://github.com/Koheron/koheron-sdk/commit/4f8158002a4a90d4f07705e46c0931c3a0dcfd73"
---

### Scope and limits

ADC range, reference clock, overflow, detrending response and absolute noise-floor calibration remain setup-specific. V1.0 is a source release requiring a V1 board OS image that cannot run legacy V0 instruments, with Ubuntu 24.04 and Vivado/Vitis 2025.1 documented as the reference host environment. The ALPHA250-4 documentation distinguishes its split-filter configuration from earlier 200 MHz measurements, and board support directories provide build configuration rather than a board fabrication package, so Design is omitted. [Version 1.0 release](#source-release-v1-0) · [Instrument revision boundaries](#source-quad-pna) · [Board support](#source-board-support).

### Implementation

The V1 instruments configure FPGA registers, DMA and BRAM capture paths and C++23 board servers through Linux FPGA Manager overlays and Python clients for Control and Acquisition. The shared phase-noise estimator computes Hann-windowed auto spectra and signed complex cross density, while the ALPHA250-4 Python workflow reopens saved segments for offline spectral plotting, establishing Analysis; overlapping segment counts do not represent independent averages. Test is supported by the Red Pitaya BIST suite, whose executable hardware checks repeat live workloads, verify per-metric verdicts, exercise missing-loopback failure and recovery paths and save JSON reports given the required physical loopback setup. [Processing guide](#source-phase-noise) · [Estimator](#source-cross-spectrum) · [Saved-record analysis](#source-saved-analysis) · [Hardware test suite](#source-hardware-test).

### Maintenance evidence

Version 1.0 (December 17, 2026) ships the first stable V1 toolchain and board runtime, introducing memory-map configuration, environment checks, Linux FPGA Manager deployment, board images for ALPHA, Red Pitaya STEMlab, KR260 and ZedBoard, and migration across SDK examples and commands to the PyPI koheron 1.0.0 client. Pre-release December 17 fixes also corrected ALPHA250-4 phase-noise carrier power scaling and ALPHA15 19-bit ADC scaling and DMA freshness waits. The latest meaningful first-parent checkpoint on December 18, 2026 corrects the Red Pitaya BRAM example sampling frequency and time-axis calculation in executable test code, advancing past the earlier October checkpoint. Dates use UTC commit history. [December 18 fix](#source-maintenance-20261218) · [Version 1.0 release](#source-release-v1-0) · [PyPI client migration](#source-v1-python-migration) · [Earlier checkpoint](#source-activity).

### Development provenance

Koheron credits Codex for the ALPHA250 chirp instrument's FPGA logic, C++ driver and Python script, with capture logic retained in the repository. This AI-ASSISTED attribution applies to that credited example and does not cover the separate phase-noise instrument or establish runtime AI. [Chirp account](#source-chirp) · [Merged chirp commit](#source-chirp-code) · [Retained capture logic](#source-development-retained).

### Selection boundary

Koheron SDK provides an end-to-end FPGA instrument runtime, spectral processing stack and hardware self-test framework for Zynq-class boards, distinct from standalone vendor firmware or general host-only acquisition tools. No board images, hardware tests or phase-noise calibrations were independently executed for this review. [Canonical project source](#source-code) · [Documentation](#source-website).
