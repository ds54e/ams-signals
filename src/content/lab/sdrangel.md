---
name: "SDRangel"
aliases: []
description: "Cross-platform desktop and headless HTTP REST software-defined radio transceiver supporting TX, RX and MIMO RF hardware control, wideband I/Q and SigMF capture, spectrum, waterfall and ENR noise-figure analysis, and built-in Packet Error Rate (PER) testing. Live RF operation requires supported hardware drivers, and absolute RF power or noise-figure accuracy requires external calibration."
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
  summary: "Claude Opus 5.6 is co-authored on commit 83c1195d fixing right-hand linear ENR extrapolation above the last calibration point in Interpolation::linear(), merged into master via PR #3448 and retained in sdrbase/util/interpolation.h."
  sources:
    - ai-enr-fix
    - pr-3448-merge
    - enr-interpolation
  reviewedAt: "2027-01-02"
access: "GPL-3.0 C++/Qt/OpenGL desktop application and headless HTTP REST server built with CMake; live TX/RX requires supported SDR hardware and drivers, while SigMF and file plugins replay saved captures offline and absolute RF power or noise-figure accuracy requires external calibration."
addedAt: "2027-01-02"
reviewedAt: "2027-01-02"
sources:
  - id: code
    title: "Canonical SDRangel repository"
    url: "https://github.com/f4exb/sdrangel"
    purpose: code
  - id: activity
    title: "Merge PR #3457 fixing NCO inline definition"
    url: "https://github.com/f4exb/sdrangel/commit/ee07d1d6d0ac5fd502723713eecb91ca9d2791f0"
  - id: release-v8-4-0
    title: "SDRangel v8.4.0 release"
    url: "https://github.com/f4exb/sdrangel/releases/tag/v8.4.0"
  - id: ai-enr-fix
    title: "Claude-co-authored Noise Figure ENR right-hand extrapolation fix"
    url: "https://github.com/f4exb/sdrangel/commit/83c1195d65b866d3751f2872fd1d3a64a59ed8f4"
  - id: pr-3448-merge
    title: "Merge PR #3448 integrating PER tester, star tracker and ENR interpolation fixes"
    url: "https://github.com/f4exb/sdrangel/commit/7b67af2c4ca10668595af485805325857b23274d"
  - id: pr-3447-merge
    title: "Merge PR #3447 fixing SigMF and SoapySDR handling"
    url: "https://github.com/f4exb/sdrangel/commit/8903200dcdcf628a3165a9087d130d945f3d1f3d"
  - id: readme
    title: "SDRangel README and supported hardware overview"
    url: "https://github.com/f4exb/sdrangel/blob/ee07d1d6d0ac5fd502723713eecb91ca9d2791f0/Readme.md"
  - id: license
    title: "GPL-3.0 license text"
    url: "https://github.com/f4exb/sdrangel/blob/ee07d1d6d0ac5fd502723713eecb91ca9d2791f0/LICENSE"
  - id: desktop-app
    title: "Desktop Qt/OpenGL transceiver entry point"
    url: "https://github.com/f4exb/sdrangel/blob/ee07d1d6d0ac5fd502723713eecb91ca9d2791f0/app/main.cpp"
  - id: server-app
    title: "Headless HTTP REST server entry point"
    url: "https://github.com/f4exb/sdrangel/blob/ee07d1d6d0ac5fd502723713eecb91ca9d2791f0/appsrv/main.cpp"
  - id: spectrum-vis
    title: "FFT spectrum and waterfall visualization engine"
    url: "https://github.com/f4exb/sdrangel/blob/ee07d1d6d0ac5fd502723713eecb91ca9d2791f0/sdrbase/dsp/spectrumvis.cpp"
  - id: webapi-mapper
    title: "HTTP REST WebAPI control and telemetry request mapper"
    url: "https://github.com/f4exb/sdrangel/blob/ee07d1d6d0ac5fd502723713eecb91ca9d2791f0/sdrbase/webapi/webapirequestmapper.cpp"
  - id: per-tester
    title: "Built-in Packet Error Rate (PER) tester feature worker"
    url: "https://github.com/f4exb/sdrangel/blob/ee07d1d6d0ac5fd502723713eecb91ca9d2791f0/plugins/feature/pertester/pertesterworker.cpp"
  - id: enr-interpolation
    title: "Retained right-hand ENR linear extrapolation in Interpolation::linear()"
    url: "https://github.com/f4exb/sdrangel/blob/ee07d1d6d0ac5fd502723713eecb91ca9d2791f0/sdrbase/util/interpolation.h#L53-L59"
---

### Scope and limits

SDRangel provides conventional Control, Acquisition, Analysis and Test for RF software-defined radio workflows. Control covers interactive and headless HTTP REST tuning, gain, clock, TX/RX and MIMO frontend configuration across supported SDR plugins; Acquisition covers wideband I/Q streaming and SigMF/file capture; Analysis covers real-time and offline FFT spectrum and waterfall displays, channel demodulators and ENR-based Noise Figure calculations; Test covers the built-in Packet Error Rate (`PER`) tester feature coordinating packet stimulus and received-packet verification. Live RF capture and transmission require supported hardware and host drivers, while absolute RF power and noise-figure accuracy require external calibrated reference standards. [README](#source-readme) · [License](#source-license).

### Implementation

The GPL-3.0 C++/Qt/OpenGL suite builds with CMake into both a desktop GUI (`app/main.cpp`) and a headless server (`appsrv/main.cpp`) exposing device, channel and feature state through an HTTP REST WebAPI (`sdrbase/webapi/webapirequestmapper.cpp`). Core DSP and test components include `sdrbase/dsp/spectrumvis.cpp` for spectrum and waterfall rendering, `sdrbase/util/interpolation.h` for calibration-table interpolation and extrapolation, and `plugins/feature/pertester/pertesterworker.cpp` for repeatable PER evaluation. [Desktop entry point](#source-desktop-app) · [Server entry point](#source-server-app) · [WebAPI mapper](#source-webapi-mapper) · [Spectrum engine](#source-spectrum-vis) · [PER tester](#source-per-tester).

### Maintenance evidence

First-parent history on `master` carries active releases and plugin/DSP fixes into early 2027: December 24, 2026 publishes release `v8.4.0` (Analog cellular and TETRA), January 1, 2027 merges PR #3447 fixing SigMF and SoapySDR handling, immediately followed on January 1, 2027 by PR #3448 fixing PER tester, star tracker and Noise Figure ENR interpolation, and PR #3457 fixing NCO inline definitions. All dates are UTC committer or release publication dates. [Release v8.4.0](#source-release-v8-4-0) · [PR #3447 merge](#source-pr-3447-merge) · [PR #3448 merge](#source-pr-3448-merge) · [PR #3457 merge](#source-activity).

### Development provenance

Commit `83c1195d65b866d3751f2872fd1d3a64a59ed8f4` on December 31, 2026 carries a `Co-Authored-By: Claude Opus 5.6` trailer for fixing `Interpolation::linear()` so Noise Figure ENR queries above the last calibration point extrapolate from the final two calibration points instead of mis-detecting the upper bound. The commit merged into `master` via PR #3448 on January 1, 2027 (`7b67af2c4ca10668595af485805325857b23274d`), and the right-extrapolation branch remains retained at lines 53–59 of `sdrbase/util/interpolation.h`. This establishes AI-ASSISTED for that credited retained fix without attributing unrelated code to AI; all runtime AI stage flags remain false. [Claude-co-authored ENR fix](#source-ai-enr-fix) · [PR #3448 merge](#source-pr-3448-merge) · [Retained interpolation](#source-enr-interpolation).

### Selection boundary

SDRangel complements receive-focused desktop GUIs like SDR++ and general-purpose flowgraph runtimes like GNU Radio by combining TX/RX/MIMO hardware control, a headless REST WebAPI, SigMF replay, Noise Figure analysis and a built-in PER tester in one turnkey application. Supported SDR hardware names denote compatible frontends rather than a Golden Company relation. Review covered public source code and commit history only; no SDR hardware, noise source or RF accuracy claim was independently tested. [Canonical repository](#source-code) · [Release v8.4.0](#source-release-v8-4-0).
