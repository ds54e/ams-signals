---
name: "DAQiFi Core"
aliases: []
description: "DAQiFi acquisition SDK and MCP interface for configuring channels, streaming timestamped samples and applying a timed digital step or pulse during capture. Hardware-frame decoding and repeatable stimulus-response procedures are deterministic; MCP exposure does not imply runtime AI."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  test: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is credited for the integrated CsvExporter.FormatRelative correction using decimal arithmetic and seven fractional digits. The implementation remains in CsvExporter.cs; this is export formatting, not hardware timing accuracy."
  sources: [development-credit, file-4]
  reviewedAt: '2026-12-14'
access: "MIT; requires supported DAQiFi Nyquist hardware and compatible firmware capabilities."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: code
    title: "Canonical project source"
    url: "https://github.com/daqifi/daqifi-core"
    purpose: code
  - id: activity
    title: "Reviewed meaningful first-parent implementation checkpoint"
    url: "https://github.com/daqifi/daqifi-core/commit/460e7f6105e03503b813e4fa6b34981b102777b4"
  - id: maintenance-earlier
    title: "Earlier technical maintenance checkpoint"
    url: "https://github.com/daqifi/daqifi-core/commit/68f15cbfcde3ccff3609f30a69f2acb2fa1e1d09"
  - id: file-1
    title: "Pinned LICENSE"
    url: "https://github.com/daqifi/daqifi-core/blob/460e7f6105e03503b813e4fa6b34981b102777b4/LICENSE"
  - id: file-2
    title: "Pinned src/Daqifi.Mcp/DaqifiAgent.cs"
    url: "https://github.com/daqifi/daqifi-core/blob/460e7f6105e03503b813e4fa6b34981b102777b4/src/Daqifi.Mcp/DaqifiAgent.cs"
  - id: file-3
    title: "Pinned src/Daqifi.Core/Device/Internal/StreamFrameDecoder.cs"
    url: "https://github.com/daqifi/daqifi-core/blob/460e7f6105e03503b813e4fa6b34981b102777b4/src/Daqifi.Core/Device/Internal/StreamFrameDecoder.cs"
  - id: file-4
    title: "Pinned src/Daqifi.Core/Export/CsvExporter.cs"
    url: "https://github.com/daqifi/daqifi-core/blob/460e7f6105e03503b813e4fa6b34981b102777b4/src/Daqifi.Core/Export/CsvExporter.cs"
  - id: file-5
    title: "Pinned README.md"
    url: "https://github.com/daqifi/daqifi-core/blob/460e7f6105e03503b813e4fa6b34981b102777b4/README.md"
  - id: development-credit
    title: "Claude-credited executable contribution"
    url: "https://github.com/daqifi/daqifi-core/commit/9e4a2a05d02e829b39f6813c08b4aeca77ef916f"
---

### Selection boundary

The device facade configures analog channels, digital and analog outputs and sample rates. Live capture drains actual sample streams, while the frame decoder handles analog and digital payloads. DriveAndCaptureAsync establishes a digital baseline, applies a delayed step or pulse, restores state and returns stimulus timing alongside measured response samples. This specific characterization procedure supports Test. [DaqifiAgent.cs](#source-file-2) · [StreamFrameDecoder.cs](#source-file-3).

### Scope and limits

DaqifiAgent is a deterministic facade, not an embedded language-model agent. Stimulus scheduling is software-timed and does not establish hardware-trigger synchronization or calibrated timing. Decoding, scaling and CSV export do not independently establish an Analysis stage; export precision is not device timebase accuracy. [DaqifiAgent.cs](#source-file-2) · [CsvExporter.cs](#source-file-4) · [LICENSE](#source-file-1).

### Maintenance evidence

December 13, 2026 corrects alignment of the first mixed input sample when the analog payload is absent, with regression coverage. September 28 separately repairs cancellation propagation during discovery and version checks. [Current checkpoint](#source-activity) · [Earlier maintenance](#source-maintenance-earlier).

Reviewed December 14, 2026 from source and the supplied repository-history review. No hardware measurements or upstream regression runs were independently reproduced.

### Development provenance

Claude Opus 5.5 is credited for the integrated CsvExporter.FormatRelative correction using decimal arithmetic and seven fractional digits. The implementation remains in CsvExporter.cs; this is export formatting, not hardware timing accuracy. [Credited change](#source-development-credit) · [Retained implementation](#source-file-4).
