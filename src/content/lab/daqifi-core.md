---
name: "DAQiFi Core"
aliases: []
description: "DAQiFi acquisition SDK and MCP interface for configuring channels, streaming timestamped samples and applying a timed digital step or pulse during capture. Hardware-frame decoding, SD-card import and repeatable stimulus-response procedures are deterministic; MCP exposure and capture querying do not imply runtime AI."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  test:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is credited for the integrated CsvExporter.FormatRelative correction using decimal arithmetic and seven fractional digits. The implementation remains in CsvExporter.cs; this is export formatting, not hardware timing accuracy."
  sources:
    - development-credit
    - file-4
  reviewedAt: '2026-12-14'
access: "MIT; requires supported DAQiFi Nyquist hardware and compatible firmware capabilities."
addedAt: '2026-12-14'
reviewedAt: '2026-12-25'
sources:
  - id: code
    title: "Canonical project source"
    url: "https://github.com/daqifi/daqifi-core"
    purpose: code
  - id: activity
    title: "December 13 mixed-sample alignment correction"
    url: "https://github.com/daqifi/daqifi-core/commit/460e7f6105e03503b813e4fa6b34981b102777b4"
  - id: maintenance-earlier
    title: "September discovery and version-check cancellation repair"
    url: "https://github.com/daqifi/daqifi-core/commit/68f15cbfcde3ccff3609f30a69f2acb2fa1e1d09"
  - id: file-1
    title: "Project license terms"
    url: "https://github.com/daqifi/daqifi-core/blob/460e7f6105e03503b813e4fa6b34981b102777b4/LICENSE"
  - id: file-2
    title: "Deterministic MCP device facade and stimulus-capture routine"
    url: "https://github.com/daqifi/daqifi-core/blob/460e7f6105e03503b813e4fa6b34981b102777b4/src/Daqifi.Mcp/DaqifiAgent.cs"
  - id: file-3
    title: "Hardware analog and digital stream frame decoder"
    url: "https://github.com/daqifi/daqifi-core/blob/460e7f6105e03503b813e4fa6b34981b102777b4/src/Daqifi.Core/Device/Internal/StreamFrameDecoder.cs"
  - id: file-4
    title: "Decimal relative-timestamp CSV exporter"
    url: "https://github.com/daqifi/daqifi-core/blob/460e7f6105e03503b813e4fa6b34981b102777b4/src/Daqifi.Core/Export/CsvExporter.cs"
  - id: file-5
    title: "Project overview and device requirements"
    url: "https://github.com/daqifi/daqifi-core/blob/460e7f6105e03503b813e4fa6b34981b102777b4/README.md"
  - id: development-credit
    title: "Claude-credited CSV relative-timestamp precision fix"
    url: "https://github.com/daqifi/daqifi-core/commit/9e4a2a05d02e829b39f6813c08b4aeca77ef916f"
  - id: maintenance-20261224
    title: "December staged analog-output disconnect reset fix"
    url: "https://github.com/daqifi/daqifi-core/commit/0f9009b654c4d15b25547d10ceea901d565e1129"
  - id: release-v2-2-0
    title: "Version 2.2.0 SD bucket import and frame validation release"
    url: "https://github.com/daqifi/daqifi-core/releases/tag/v2.2.0"
  - id: release-v2-4-0
    title: "Version 2.4.0 faster board discovery and SD reliability release"
    url: "https://github.com/daqifi/daqifi-core/releases/tag/v2.4.0"
---

### Scope and limits

DaqifiAgent is a deterministic device facade exposed over MCP, not an embedded language-model agent. Stimulus scheduling is software-timed and does not establish hardware-trigger synchronization or calibrated timing. Frame decoding, scaling, bounded capture querying and CSV export do not independently establish a separate Analysis stage, and export formatting precision is not device timebase accuracy. [Device facade](#source-file-2) · [CSV exporter](#source-file-4) · [License](#source-file-1).

### Implementation

The SDK and MCP facade configure analog channels, digital and analog outputs and sample rates for Control, while live streaming and frame decoding drain analog and digital hardware payloads for Acquisition. DriveAndCaptureAsync establishes a digital baseline, applies a delayed step or pulse, restores state and returns stimulus timing alongside measured response samples, establishing repeatable bench Test coverage. [Device facade](#source-file-2) · [Stream decoder](#source-file-3) · [Project overview](#source-file-5).

### Maintenance evidence

Releases v2.2.0 through v2.4.0 (December 14–23, 2026) add SD bucket-folder import beyond 65 logs, damaged USB analog frame rejection, protection of prior SD recordings during USB streaming, forward compatibility for device firmware 3.10.0, faster multi-transport board discovery and macOS USB board-restart recovery. Post-v2.4.0 main commits add deterministic MCP channel naming, scaling and capture-file window or threshold queries, culminating in the December 24, 2026 meaningful checkpoint resetting staged analog-output voltages when a connection ends. This builds on the December 13 mixed-sample alignment fix and September 28 cancellation repair. Dates use UTC commit history. [December 24 fix](#source-maintenance-20261224) · [Version 2.4.0](#source-release-v2-4-0) · [Version 2.2.0](#source-release-v2-2-0) · [December 13 fix](#source-activity) · [September repair](#source-maintenance-earlier).

### Development provenance

Claude Opus 5.5 is credited for the integrated CsvExporter.FormatRelative correction using decimal arithmetic and seven fractional digits. The implementation remains in CsvExporter.cs; this is export formatting, not hardware timing accuracy. [Credited change](#source-development-credit) · [Retained implementation](#source-file-4).

### Selection boundary

DAQiFi Core serves Nyquist acquisition boards with native transport, frame decoding, SD-card log management and software-timed stimulus-response capture exposed both as a .NET SDK and an MCP server. No hardware measurements or upstream regression runs were independently reproduced for this review. [Canonical source](#source-code).
