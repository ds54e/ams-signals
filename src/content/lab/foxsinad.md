---
name: "foxsinad"
aliases: []
description: "RF receiver sensitivity and desense characterization using a stepped PicoFox source and sound-card SINAD measurements. CLI sweeps and a browser session workflow coordinate trials, estimate thresholds and compare saved runs; results are estimates rather than calibrated laboratory measurements."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
  test: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is credited for the integrated saved-session implementation. Session discovery and guarded deletion methods remain in the application engine."
  sources: [development-credit, session-engine]
  reviewedAt: '2026-12-20'
access: "MIT host software; requires PicoFox hardware, sound-card audio, sinad_meter and separate firmware/foxctl dependencies. PicoFox firmware uses CC BY-NC-SA 4.0, so the complete system is not wholly open-source software."
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/km6am/foxsinad"
    purpose: code
  - id: activity
    title: "Latest meaningful first-parent maintenance checkpoint"
    url: "https://github.com/km6am/foxsinad/commit/3f0ca085c5ea07d728665a85abed562027b3846e"
  - id: earlier-maintenance
    title: "Earlier substantive engineering maintenance"
    url: "https://github.com/km6am/foxsinad/commit/ff8074f99b73c65bf51807b333ae225d5e50cea1"
  - id: license
    title: "Project license terms"
    url: "https://github.com/km6am/foxsinad/blob/3f0ca085c5ea07d728665a85abed562027b3846e/LICENSE"
  - id: project-guide
    title: "Project workflows, dependencies and limitations"
    url: "https://github.com/km6am/foxsinad/blob/3f0ca085c5ea07d728665a85abed562027b3846e/README.md"
  - id: receiver-sweep
    title: "Stepped receiver testing and threshold fitting"
    url: "https://github.com/km6am/foxsinad/blob/3f0ca085c5ea07d728665a85abed562027b3846e/foxsinad/sweep.py"
  - id: audio-analyzer
    title: "Live audio capture and SINAD window analysis"
    url: "https://github.com/km6am/foxsinad/blob/3f0ca085c5ea07d728665a85abed562027b3846e/foxsinad/analyzer.py"
  - id: repeatability-analysis
    title: "Saved-sweep repeatability comparisons"
    url: "https://github.com/km6am/foxsinad/blob/3f0ca085c5ea07d728665a85abed562027b3846e/foxsinad/repeatability.py"
  - id: session-engine
    title: "Retained saved-session discovery and guarded deletion"
    url: "https://github.com/km6am/foxsinad/blob/3f0ca085c5ea07d728665a85abed562027b3846e/foxsinad/app/engine.py"
  - id: development-credit
    title: "Credited executable development contribution"
    url: "https://github.com/km6am/foxsinad/commit/3f0ca085c5ea07d728665a85abed562027b3846e"
---

### Scope and limits

The host software is MIT-licensed, while PicoFox firmware has noncommercial CC BY-NC-SA terms and the sinad_meter submodule has separate MIT terms. Physical operation needs PicoFox hardware, its firmware and driver, and a sound-card audio path. The project describes SINAD values as estimates; reported repeatability is not independently reproduced calibration evidence. [Project guide](#source-project-guide) · [Host license](#source-license).

### Implementation

The sweep configures source frequency, attenuation, tone and cabled mode through the external driver, then performs coarse and fine trials with settling, averaging, target checks, CSV recording and RF-off cleanup. A sounddevice input stream supplies audio windows; the analyzer rejects clipped or overflowed windows and applies filtering and the external SINAD algorithm. Threshold fitting and saved-sweep repeatability analysis provide separate measured-data operations. [Receiver sweep](#source-receiver-sweep) · [Audio analyzer](#source-audio-analyzer) · [Repeatability analysis](#source-repeatability-analysis).

### Maintenance evidence

November 3, 2026 adds persisted-session discovery and guarded deletion with browser controls and tests. October 26, 2026 separately repairs ID-overlap rejection, prevents pooling incompatible cabled and over-air level references and handles older boards without numeric attenuation. These UTC first-parent changes address concrete workflow and measurement-protocol issues. [Session maintenance](#source-activity) · [Earlier corrections](#source-earlier-maintenance).

### Development provenance

Claude Opus 5.5 is credited on the integrated session change. The executable session-listing and guarded-deletion methods remain in the application engine at the pinned head. This establishes attributed development without claiming runtime AI in receiver characterization. [Development credit](#source-development-credit) · [Retained engine](#source-session-engine).

### Selection boundary

The stepped-source and sound-card SINAD threshold procedure provides a narrower receiver-test workflow than a general RF solver, SDR frontend or transport library, and is distinct from rf-bench and RFlect. No hardware tests, upstream suite or measurement claims were independently reproduced. [Canonical implementation](#source-code).
