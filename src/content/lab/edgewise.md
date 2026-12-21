---
name: "Edgewise"
aliases: []
description: "Logic-analyzer workspace for physical FX2 capture, protocol decoding, timing checks and comparison of recorded traces. Its native USB driver feeds a waveform viewer and deterministic analysis; mixed-signal storage and rendering do not establish analog acquisition on every supported device."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is explicitly credited on the integrated zoom-and-pan implementation. The executable viewPath routine remains in the pinned waveform-view source."
  sources:
    - ai-credit-commit
    - ai-retained-impl
  reviewedAt: '2026-12-21'
access: "MIT project code; compatible FX2 hardware, device firmware and USB access are required for physical capture, with separate external firmware and decoder terms."
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/mtharrison/edgewise"
    purpose: code
  - id: activity
    title: "December mixed-signal storage and rendering integration"
    url: "https://github.com/mtharrison/edgewise/commit/2aeb0e83102f16725f70e32c76a83a64a33b3353"
  - id: earlier-maintenance
    title: "November timing-contract and capture-comparison corrections"
    url: "https://github.com/mtharrison/edgewise/commit/3b515782c9e376cf06eb43d4276e6dd0377fd7de"
  - id: readme
    title: "Project workflows and hardware prerequisites"
    url: "https://github.com/mtharrison/edgewise/blob/cc80e22b3c87c6617c2f705a10000e409b7837ce/README.md"
  - id: license
    title: "Project license terms"
    url: "https://github.com/mtharrison/edgewise/blob/cc80e22b3c87c6617c2f705a10000e409b7837ce/LICENSE"
  - id: ai-credit-commit
    title: "Claude-credited waveform zoom and pan implementation"
    url: "https://github.com/mtharrison/edgewise/commit/5ea7c256da2d3761a8000f00b88857563e37bac9"
  - id: ai-retained-impl
    title: "Retained waveform view interpolation"
    url: "https://github.com/mtharrison/edgewise/blob/cc80e22b3c87c6617c2f705a10000e409b7837ce/src/renderer/src/view.ts"
  - id: fx2-capture
    title: "Native FX2 configuration and USB sample acquisition"
    url: "https://github.com/mtharrison/edgewise/blob/cc80e22b3c87c6617c2f705a10000e409b7837ce/crates/logic-core/src/devices/fx2lafw.rs"
  - id: protocol-decoder
    title: "Captured I2C transaction decoding"
    url: "https://github.com/mtharrison/edgewise/blob/cc80e22b3c87c6617c2f705a10000e409b7837ce/crates/logic-core/src/decoders/i2c.rs"
  - id: timing-contracts
    title: "Measured timing relationship checks"
    url: "https://github.com/mtharrison/edgewise/blob/cc80e22b3c87c6617c2f705a10000e409b7837ce/crates/logic-core/src/contracts.rs"
  - id: capture-diff
    title: "Recorded trace comparison"
    url: "https://github.com/mtharrison/edgewise/blob/cc80e22b3c87c6617c2f705a10000e409b7837ce/crates/logic-core/src/diff.rs"
---

### Scope and limits

Physical capture requires supported FX2 hardware and device firmware. Analog sample storage and mixed-signal rendering are implemented, but do not imply analog capture through every physical driver. External sigrok decoders and firmware retain their own installation and licensing requirements. [Project guide](#source-readme) · [License](#source-license) · [Mixed-signal integration](#source-activity).

### Implementation

The FX2 driver configures sample rate, starts acquisition and receives bulk USB sample payloads. I2C decoding, timing-contract evaluation and trace comparison expose measurement analysis. These conventional operations support Control, Acquisition and Analysis; saved-record checks and package tests do not establish a separate bench Test procedure. [Capture driver](#source-fx2-capture) · [Decoder](#source-protocol-decoder) · [Timing checks](#source-timing-contracts) · [Trace comparison](#source-capture-diff).

### Maintenance evidence

December 21, 2026 integrates analog sample storage, rendering and mixed-signal pipeline support. November 30 separately corrects simultaneous-edge handling in timing contracts and half-open bounds in capture comparison, demonstrating follow-through after those features were introduced. The later documentation head is not the meaningful activity checkpoint. Dates use UTC commit history. [December integration](#source-activity) · [November corrections](#source-earlier-maintenance).

### Development provenance

The September 30 integration is attributed to claude[bot], explicitly identifies Claude Code and includes an Anthropic-address Claude coauthor. Its executable viewPath interpolation remains in the pinned source. This establishes AI-ASSISTED development for that contribution, independently of the conventional acquisition and analysis algorithms. [Credited implementation](#source-ai-credit-commit) · [Retained view routine](#source-ai-retained-impl).

### Selection boundary

Native physical capture combined with protocol and timing inspection gives this workspace a distinct Lab role, even though it also imports simulator traces. No upstream tests, hardware captures or rate and accuracy measurements were independently run for this review. [Canonical implementation](#source-code).
