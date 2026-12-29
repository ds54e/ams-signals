---
name: "OpenOSC"
aliases: []
description: "Open-source embedded firmware (FULL and OpenOSC LITE builds) replacing the stock software on ZOYI ZT703S and ZT706S handheld oscilloscope-multimeter-generator instruments across STM32 and GD32 targets with live waveform acquisition, on-device measurements, calibration routines, loadable .OPL plugins and desktop SCPI extensions. Requires flashing compatible handheld hardware and does not provide independent PC test orchestration."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude-attributed commit updated SCPI command queueing behind waiting frame queries in the firmware parser and engine, merged into main via PR #411 with retained source files."
  sources: ["dev-scpi-commit", "dev-scpi-merge", "dev-retained-engine"]
  reviewedAt: "2026-12-05"
access: "GPL-3.0 C++ embedded firmware built with PlatformIO; requires compatible ZT703S or ZT706S handheld scopemeter hardware."
addedAt: "2026-12-05"
reviewedAt: "2026-12-29"
sources:
  - id: code
    title: "Canonical OpenOSC repository"
    url: "https://github.com/bve/OpenOSC"
    purpose: code
  - id: activity
    title: "Avoid RCC reads during ZT703S interleave gain calibration"
    url: "https://github.com/bve/OpenOSC/commit/97241f845eddf19b29c8674e089ee5bedf9862af"
  - id: release-0-24-8
    title: "OpenOSC v0.24.8 release"
    url: "https://github.com/bve/OpenOSC/releases/tag/v0.24.8"
  - id: maintenance-20261229
    title: "Add OpenOSC LITE for ZT703S and ZT706S on STM32 and GD32"
    url: "https://github.com/bve/OpenOSC/commit/95877f9a6d55e83c60b942a5ca7f55e53ec959a5"
  - id: abi-04-streams
    title: "Add ABI 0.4 Scope streams and Cortex-M7 DSP acceleration"
    url: "https://github.com/bve/OpenOSC/commit/d5b7fef50b20e76ae07a07fa892e559c5d01cd96"
  - id: analysis
    title: "On-device waveform analysis header"
    url: "https://github.com/bve/OpenOSC/blob/97241f845eddf19b29c8674e089ee5bedf9862af/include/openosc/acquisition/analysis.hpp"
  - id: dev-scpi-commit
    title: "Claude-attributed SCPI frame-query queueing fix"
    url: "https://github.com/bve/OpenOSC/commit/b12a8c0773f077ffe36af92c6cfe06b98dceb239"
  - id: dev-scpi-merge
    title: "Merge PR #411 integrating SCPI held-input handling"
    url: "https://github.com/bve/OpenOSC/commit/150cdbcf104cd7cc7b9fed377f79011c570e9b87"
  - id: dev-retained-engine
    title: "Retained SCPI engine implementation"
    url: "https://github.com/bve/OpenOSC/blob/97241f845eddf19b29c8674e089ee5bedf9862af/src/scpi/engine.cpp"
---

### Scope and limits

Signal-generator configuration, trigger/timebase setup and SCPI command handling cover Control; ADC capture pipelines cover Acquisition; and on-device waveform measurements and interleave gain calibration cover Analysis. All operations are conventional firmware routines specific to supported ZOYI handheld hardware. [Analysis header](#source-analysis) · [SCPI engine](#source-dev-retained-engine).

### Maintenance evidence

Rapid sustained development on `main` since November 13, 2026 reached v0.23.14 across more than 400 pull requests, including December 4, 2026 interleave gain calibration and SCPI query queueing fixes. Reviewed December 29, 2026: development continued through `v0.24.8` (December 28, 2026) and December 29, 2026 commits adding ABI 0.4 Scope streams with Cortex-M7 DSP acceleration (`d5b7fef50b20e76ae07a07fa892e559c5d01cd96`) and OpenOSC LITE builds for STM32 and GD32 targets (`95877f9a6d55e83c60b942a5ca7f55e53ec959a5`, UTC committer date). [Calibration fix](#source-activity) · [Release v0.24.8](#source-release-0-24-8) · [ABI 0.4 Scope streams](#source-abi-04-streams) · [OpenOSC LITE](#source-maintenance-20261229).

### Development provenance

Commit `b12a8c0773f077ffe36af92c6cfe06b98dceb239` carries an explicit Claude co-author trailer modifying `include/openosc/scpi/parser.hpp` and `src/scpi/engine.cpp` to hold back queued SCPI input behind waiting frame queries, integrated into `main` via PR #411. [Attributed commit](#source-dev-scpi-commit) · [Integration merge](#source-dev-scpi-merge) · [Retained SCPI engine](#source-dev-retained-engine).

### Selection boundary

OpenOSC brings open-source firmware and programmable SCPI remote control to widely used handheld oscilloscope-multimeters, complementing desktop acquisition hosts and standalone bench probes. Source inspection only; no firmware was flashed or measured on hardware.
