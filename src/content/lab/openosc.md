---
name: "OpenOSC"
aliases: []
description: "Open-source embedded firmware replacing the stock software on ZOYI ZT703S and ZT706S handheld oscilloscope-multimeter-generator instruments with live waveform acquisition, on-device measurements, calibration routines and desktop SCPI extensions. Requires flashing compatible handheld hardware and does not provide independent PC test orchestration."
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
reviewedAt: "2026-12-05"
sources:
  - id: code
    title: "Canonical OpenOSC repository"
    url: "https://github.com/bve/OpenOSC"
    purpose: code
  - id: activity
    title: "Avoid RCC reads during ZT703S interleave gain calibration"
    url: "https://github.com/bve/OpenOSC/commit/97241f845eddf19b29c8674e089ee5bedf9862af"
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

Rapid sustained development on `main` since November 13, 2026 reached v0.23.14 across more than 400 pull requests, including December 4, 2026 interleave gain calibration and SCPI query queueing fixes. [Calibration fix](#source-activity).

### Development provenance

Commit `b12a8c0773f077ffe36af92c6cfe06b98dceb239` carries an explicit Claude co-author trailer modifying `include/openosc/scpi/parser.hpp` and `src/scpi/engine.cpp` to hold back queued SCPI input behind waiting frame queries, integrated into `main` via PR #411. [Attributed commit](#source-dev-scpi-commit) · [Integration merge](#source-dev-scpi-merge) · [Retained SCPI engine](#source-dev-retained-engine).

### Selection boundary

OpenOSC brings open-source firmware and programmable SCPI remote control to widely used handheld oscilloscope-multimeters, complementing desktop acquisition hosts and standalone bench probes. Source inspection only; no firmware was flashed or measured on hardware.
