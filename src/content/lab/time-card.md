---
name: "Time Card"
aliases: []
description: "GNSS-referenced timing card hardware and software with clock control, timestamp capture and desktop workspaces for timing measurements, servo comparisons and logging. Integrated macOS and Windows tools support Linux timing hosts and a read-only mobile companion; source integration does not imply updated Store applications or signed drivers."
scope:
  design:
    ai: false
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
access: "Public implementations under component-specific terms; production bitstreams have separate terms."
addedAt: '2026-11-24'
reviewedAt: '2026-12-21'
relations:
  - company: meta
    kind: developed-by
    source: company-origin
sources:
  - id: code
    title: "Canonical implementation"
    url: "https://github.com/Time-Appliances-Project/Time-Card"
    purpose: code
  - id: activity
    title: "Reviewed implementation or canonical integration"
    url: "https://github.com/Time-Appliances-Project/Time-Card/commit/fbb5f33be7117613cc4557390c869ad7ec2bd9cc"
  - id: bitstream-terms
    title: "Production FPGA bitstream terms"
    url: "https://github.com/Time-Appliances-Project/Time-Card/blob/af8becdae503f80ac8f74a5c6f207cf1b894852b/FPGA/Binary/Production/Binaries/LICENSE.md"
  - id: serial-session-integration
    title: "September 5 native macOS serial session implementation"
    url: "https://github.com/Time-Appliances-Project/Time-Card/commit/b5f54a2323496d189119383948cc8cdfc493080c"
  - id: serial-session-tests
    title: "Retained serial-session regression implementation"
    url: "https://github.com/Time-Appliances-Project/Time-Card/blob/af8becdae503f80ac8f74a5c6f207cf1b894852b/DRV/MacOS/Tests/SerialSessionTests.swift"
  - id: production-image-8011
    title: "November 19 published production LitePCIe image update"
    url: "https://github.com/Time-Appliances-Project/Time-Card/commit/af8becdae503f80ac8f74a5c6f207cf1b894852b"
  - id: image-notes
    title: "Image IDs, hashes, flash layout and fallback limits"
    url: "https://github.com/Time-Appliances-Project/Time-Card/blob/af8becdae503f80ac8f74a5c6f207cf1b894852b/FPGA/Binary/Production/Binaries/LitePCIe/README.md"
  - id: company-origin
    title: "Open sourcing a more precise time appliance"
    url: "https://engineering.fb.com/2021/08/11/open-source/time-appliance/"
  - id: timing-workspace-integration
    title: "December desktop timing workspace and mobile monitor integration"
    url: "https://github.com/Time-Appliances-Project/Time-Card/commit/a356fb0e0901768f732e0ac15dc33d3bd109bae5"
  - id: timing-workspace-pr
    title: "Timing workspace and read-only companion in pull request 154"
    url: "https://github.com/Time-Appliances-Project/Time-Card/pull/154"
  - id: clock-dynamics-capture
    title: "Timestamp capture, continuity checks and analysis windows"
    url: "https://github.com/Time-Appliances-Project/Time-Card/blob/a356fb0e0901768f732e0ac15dc33d3bd109bae5/DRV/MacOS/App/ClockDynamicsCapture.swift"
  - id: clock-dynamics-view
    title: "Timing analysis workspace and measurement presentation"
    url: "https://github.com/Time-Appliances-Project/Time-Card/blob/a356fb0e0901768f732e0ac15dc33d3bd109bae5/DRV/MacOS/App/ClockDynamicsView.swift"
  - id: remote-card-monitor
    title: "Remote timing-host monitoring and measurements"
    url: "https://github.com/Time-Appliances-Project/Time-Card/blob/a356fb0e0901768f732e0ac15dc33d3bd109bae5/DRV/MacOS/App/RemoteCardMonitor.swift"
  - id: telemetry-models
    title: "Timing telemetry records and interpretation"
    url: "https://github.com/Time-Appliances-Project/Time-Card/blob/a356fb0e0901768f732e0ac15dc33d3bd109bae5/DRV/MacOS/App/TelemetryModels.swift"
---

### Scope and limits

The project combines timing-card designs, FPGA and driver interfaces, and desktop timing workspaces. Physical operation requires compatible timing hardware and host support. The December integration adds macOS and Windows workspaces, Linux timing-host access and a read-only iPhone/iPad companion; it explicitly leaves published Store packages and signed driver releases unchanged. Configuration readback does not prove clock lock or settling, and these tools are not a close-in phase-noise analyzer. [Workspace integration boundaries](#source-timing-workspace-pr) · [Production bitstream terms](#source-bitstream-terms).

### Implementation

Card designs and interfaces provide Design, Control and timestamp Acquisition. The desktop workspace adds measurement logging, servo comparisons and timing Analysis. ClockDynamicsCapture records paired clock observations and monotonic timestamps, rejects duplicate observations and restarts analysis windows across gaps, clock discontinuities or cadence changes. Remote monitoring and telemetry connect these views to timing hosts; the mobile companion remains read-only. [Capture and continuity](#source-clock-dynamics-capture) · [Analysis view](#source-clock-dynamics-view) · [Remote monitoring](#source-remote-card-monitor) · [Telemetry](#source-telemetry-models) · [Platform integration](#source-timing-workspace-pr).

### Maintenance evidence

December 21, 2026 at 14:10:11 UTC integrates PR #154 with desktop timing workspaces, measurement and logging tools, Linux timing hosts and the mobile companion. This advances the meaningful source checkpoint beyond the September 5 native serial-session implementation and tests. [Latest meaningful integration](#source-timing-workspace-integration) · [PR #154](#source-timing-workspace-pr) · [Serial-session implementation](#source-serial-session-integration) · [Serial regressions](#source-serial-session-tests).

November 19 published production LitePCIe image 0x8011 and documented a warm-restart fallback correction involving flash capture edges. Binary publication does not establish reproducible HDL equivalence; a successfully configured but malfunctioning update image does not trigger the documented configuration-error fallback. Historical image and activity sources remain separate from the December source integration. [Image update](#source-production-image-8011) · [Image and fallback documentation](#source-image-notes) · [Earlier checkpoint](#source-activity).

### Development provenance

No additional qualifying AI implementation attribution was verified for this refresh. The integrated measurement, telemetry and analysis paths support conventional functional stages; source integration and PR review alone do not establish AI-ASSISTED development. [Reviewed integration](#source-timing-workspace-integration) · [Capture implementation](#source-clock-dynamics-capture).

### Selection boundary

The retained entry connects reusable timing hardware to host control, physical timestamp acquisition and measurement analysis. The Meta relation records the historical Facebook engineering origin described in the 2021 announcement, without asserting present maintenance of every component. No timing accuracy, driver installation or hardware workflow was independently reproduced. [Canonical project](#source-code) · [Historical development announcement](#source-company-origin).
