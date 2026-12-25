---
name: "EEZ Studio"
aliases:
  - "Envox EEZ Studio"
description: "Cross-platform desktop workbench for controlling SCPI benchtop instruments over Ethernet, USB-TMC, VISA and serial links, logging live measurement streams and decoding saved DLOG waveform records. Instrument definitions, interactive terminals and BB3+ scope views drive deterministic bench workflows; VISA transport requires separate platform VISA libraries and instrument definitions."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is co-credited for implementing the project-editor Command Palette and its menu and toolbar integration. The canonical master head retains CommandPalette.tsx; this attribution does not cover the entire project."
  sources:
    - ai-credit-commit
    - ai-retained-impl
  reviewedAt: '2026-12-25'
access: "GPL-3.0; live instrument control requires compatible SCPI hardware, instrument definition files and platform VISA libraries when using VISA transport."
addedAt: '2026-12-25'
reviewedAt: '2026-12-25'
sources:
  - id: website
    title: "EEZ Studio introduction and documentation"
    url: "https://www.envox.eu/studio/studio-introduction/"
    purpose: official
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/eez-open/studio"
    purpose: code
  - id: activity
    title: "December BB3+ field history, scope recording and version 0.40.0 integration"
    url: "https://github.com/eez-open/studio/commit/069e6ccf4506fe540be5b8fc456af4fea37872e2"
  - id: earlier-maintenance
    title: "August instrument script syntax-error diagnostics improvement"
    url: "https://github.com/eez-open/studio/commit/3233867a65351077f6c2d4e565b9d8fe80f61d91"
  - id: license
    title: "Project license terms"
    url: "https://github.com/eez-open/studio/blob/069e6ccf4506fe540be5b8fc456af4fea37872e2/LICENSE.TXT"
  - id: instrument-connection
    title: "Multi-transport SCPI instrument connection engine"
    url: "https://github.com/eez-open/studio/blob/069e6ccf4506fe540be5b8fc456af4fea37872e2/packages/instrument/connection/connection-main.ts"
  - id: instrument-script
    title: "SCPI and JavaScript instrument script runner"
    url: "https://github.com/eez-open/studio/blob/069e6ccf4506fe540be5b8fc456af4fea37872e2/packages/instrument/window/script.ts"
  - id: bb3plus-history
    title: "Live BB3+ telemetry and session history model"
    url: "https://github.com/eez-open/studio/blob/069e6ccf4506fe540be5b8fc456af4fea37872e2/packages/instrument/bb3plus/HistoryModel.ts"
  - id: dlog-decoder
    title: "Saved DLOG waveform file decoder"
    url: "https://github.com/eez-open/studio/blob/069e6ccf4506fe540be5b8fc456af4fea37872e2/packages/instrument/window/waveform/dlog-file.ts"
  - id: scope-view
    title: "Multi-channel scope chart and measurement display"
    url: "https://github.com/eez-open/studio/blob/069e6ccf4506fe540be5b8fc456af4fea37872e2/packages/instrument/bb3plus/components/ScopePage.ts"
  - id: ai-credit-commit
    title: "Claude-credited project-editor Command Palette implementation"
    url: "https://github.com/eez-open/studio/commit/5c7f806c9509fe832beec23c102e78d78f25f320"
  - id: ai-retained-impl
    title: "Retained project-editor Command Palette component"
    url: "https://github.com/eez-open/studio/blob/069e6ccf4506fe540be5b8fc456af4fea37872e2/packages/project-editor/project/ui/CommandPalette.tsx"
  - id: eez-bb3plus-hardware
    title: "Separate EEZ BB3+ modular chassis hardware design"
    url: "https://github.com/eez-open/eez-bb3plus"
---

### Scope and limits

Live bench workflows depend on compatible instruments, Instrument Definition Files and, for VISA connections, platform-native VISA runtimes. Generic JavaScript, SCPI scripting and visual flows alone do not establish a dedicated bench Test harness, so Test is omitted. No physical instruments, VISA drivers or calibration checks were independently exercised for this review. [License](#source-license) · [Instrument connection engine](#source-instrument-connection) · [Script runner](#source-instrument-script).

### Implementation

The connection layer and interactive terminal steer SCPI instruments over Ethernet, USB-TMC, VISA and serial interfaces, establishing Control. Session history models and recording managers stream live BB3+ fields and DLOG captures for Acquisition. Saved DLOG decoding and multi-channel scope views inspect recorded waveforms with interactive cursors and measurement overlays for Analysis. All reviewed instrument control, logging and waveform-decoding paths are deterministic. [Connection engine](#source-instrument-connection) · [BB3+ history model](#source-bb3plus-history) · [DLOG decoder](#source-dlog-decoder) · [Scope display](#source-scope-view).

### Maintenance evidence

December 24, 2026 integrates BB3+ field history and recording models in the Scope view alongside expression code completion and version 0.40.0 packaging. August 8, 2026 separately improves JavaScript syntax-error reporting in the instrument script runner, following serial integer-array write support earlier that month. These changes demonstrate sustained technical maintenance across separate periods. Dates use UTC commit history. [December integration](#source-activity) · [August script diagnostics fix](#source-earlier-maintenance).

### Development provenance

The November 23, 2026 commit carries an explicit Anthropic co-author credit for Claude Opus 5.5 implementing the Electron and React project-editor Command Palette and its menu, toolbar and tab-store wiring. The executable component remains retained at the canonical master head. This establishes AI-ASSISTED development for that contribution independently of the deterministic instrument workflows. [Credited commit](#source-ai-credit-commit) · [Retained Command Palette](#source-ai-retained-impl).

### Selection boundary

EEZ Studio is a multi-vendor desktop SCPI/VISA workbench and DLOG waveform analyzer, distinct from the separate [EEZ BB3+ hardware design](#source-eez-bb3plus-hardware) listing that publishes KiCad schematics and fabrication files. Mention of third-party instrument families in documentation indicates protocol compatibility rather than organizational maintenance, so no Golden Company relation is recorded. [Canonical implementation](#source-code) · [Documentation](#source-website).
