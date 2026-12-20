---
name: "LabOrchestra"
aliases: []
description: "Browser workspace with a C# instrument-streaming engine and Python measurement procedures. It configures PicoScope hardware, streams waveforms, displays spectra and coordinates repeatable RF detuning scans; physical operation requires compatible instruments and vendor drivers."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
  test: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is credited for executable reading formatting, refresh cadence and channel-label changes retained in the trace display. This attribution covers that integrated contribution."
  sources: [development-credit, trace-display]
  reviewedAt: '2026-12-20'
access: "GPL-3.0-or-later for server/client, with Apache-2.0 SDKs and documented component exceptions; PicoSDK and compatible hardware are required for physical acquisition."
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/stephtr/LabOrchestra"
    purpose: code
  - id: activity
    title: "Latest meaningful first-parent maintenance checkpoint"
    url: "https://github.com/stephtr/LabOrchestra/commit/c82870355f4bee7d72eac96405dbf9b2b6b4c7a3"
  - id: earlier-maintenance
    title: "Earlier substantive engineering maintenance"
    url: "https://github.com/stephtr/LabOrchestra/commit/61592f4e86c2be42e4da2e6e88e60179462f7578"
  - id: license
    title: "Project license terms"
    url: "https://github.com/stephtr/LabOrchestra/blob/28322b436d78957427cbb9b7d062acb9f65a92d5/LICENSE"
  - id: project-guide
    title: "Project workflows, dependencies and limitations"
    url: "https://github.com/stephtr/LabOrchestra/blob/28322b436d78957427cbb9b7d062acb9f65a92d5/README.md"
  - id: component-licensing
    title: "License boundaries for the server, client and SDKs"
    url: "https://github.com/stephtr/LabOrchestra/blob/28322b436d78957427cbb9b7d062acb9f65a92d5/LICENSING.md"
  - id: picoscope-driver
    title: "PicoScope configuration and live waveform streaming"
    url: "https://github.com/stephtr/LabOrchestra/blob/28322b436d78957427cbb9b7d062acb9f65a92d5/server/Plugins/Picoscope/PicoscopeBase.cs"
  - id: spectrum-analysis
    title: "Captured-waveform spectral power calculation"
    url: "https://github.com/stephtr/LabOrchestra/blob/28322b436d78957427cbb9b7d062acb9f65a92d5/server/LabOrchestra.Sdk/Oscilloscopes/Fft.cs"
  - id: detuning-procedure
    title: "RF detuning characterization procedure"
    url: "https://github.com/stephtr/LabOrchestra/blob/28322b436d78957427cbb9b7d062acb9f65a92d5/workspace/procedures/detuning_scan.py"
  - id: trace-display
    title: "Retained reading formatting and trace display"
    url: "https://github.com/stephtr/LabOrchestra/blob/28322b436d78957427cbb9b7d062acb9f65a92d5/client/src/TraceWidget.tsx"
  - id: development-credit
    title: "Credited executable development contribution"
    url: "https://github.com/stephtr/LabOrchestra/commit/c82870355f4bee7d72eac96405dbf9b2b6b4c7a3"
---

### Scope and limits

LabOrchestra is a pre-release instrument workspace with continuous acquisition; triggered acquisition remains planned. Physical operation depends on PicoSDK, vendor drivers and compatible instruments, while the browser demonstration uses simulated devices. AI-facing interfaces do not establish model-driven measurement decisions. [Project guide](#source-project-guide) · [Component licensing](#source-component-licensing) · [License](#source-license).

### Implementation

The PicoScope driver configures channels and the signal generator, then retrieves ADC samples through streaming callbacks. Spectral power is computed from captured samples. A Python detuning procedure steps RF offsets, records each dwell with metadata and restores the initial frequency even when the procedure exits through an error. These paths support Control, Acquisition, Analysis and repeatable Test. [PicoScope driver](#source-picoscope-driver) · [Spectral calculation](#source-spectrum-analysis) · [Detuning procedure](#source-detuning-procedure).

### Maintenance evidence

December 16, 2026 adds executable browser demonstration paths and improves measurement display. December 11, 2026 separately repairs settings persistence so renamed oscilloscope fields save correctly while older settings remain readable. Both are substantive first-parent changes; the later workspace-layout head is not the activity checkpoint. Dates follow UTC repository history. [Latest change](#source-activity) · [Settings compatibility](#source-earlier-maintenance).

### Development provenance

Claude Opus 5.5 is credited on the integrated December 16 change. Reading formatting, refresh cadence and channel-label expressions remain in the pinned trace display; this supports development attribution without assigning runtime AI to the measurement stages. [Development credit](#source-development-credit) · [Retained display](#source-trace-display).

### Selection boundary

The live browser workspace, native C# scope pipeline and Python procedures add a distinct entry point alongside QCoDeS and PyMeasure. Source and history evidence establish implemented operations, not calibrated accuracy; no upstream test suite or physical instrument workflow was independently run. [Canonical implementation](#source-code).
