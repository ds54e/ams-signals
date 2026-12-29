---
name: "probe-rs"
aliases: []
description: "Rust libraries and command-line tools for programming and debugging supported Arm, RISC-V and Xtensa devices. In addition to probe access, flash, reset and RTT, its on-target runner executes and reports tests built with the separate embedded-test harness."
scope:
  control: { ai: false }
  test: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited on serializing CMSIS-DAP requests for a supported micro:bit probe."
  sources: [activity, development-retained]
  reviewedAt: "2026-11-24"
access: "MIT or Apache-2.0; supported hardware depends on target and probe."
addedAt: "2026-11-24"
reviewedAt: "2026-12-29"
sources:
  - id: website
    title: "Official project website or documentation"
    url: "https://probe.rs/"
    purpose: official
  - id: code
    title: "Canonical implementation"
    url: "https://github.com/probe-rs/probe-rs"
    purpose: code
  - id: activity
    title: "Reviewed implementation or canonical integration"
    url: "https://github.com/probe-rs/probe-rs/commit/02d10bdec3891bcf0b469286ee706440f0b1ad20"
  - id: maintenance-20261229
    title: "Detect core exit from semihosting file call (PR #4886)"
    url: "https://github.com/probe-rs/probe-rs/commit/8565f868dfd14b821e2b57f7648b9f401db52435"
  - id: cortex-m-generic
    title: "Drive all Cortex-M cores with one generic driver (PR #4942)"
    url: "https://github.com/probe-rs/probe-rs/commit/4ebe1d6bc75cb19a249ff3240f1b06fed692406f"
  - id: stlink-raw-usb
    title: "Expose raw USB commands on the ST-Link driver (PR #4973)"
    url: "https://github.com/probe-rs/probe-rs/commit/838af4af2aed010468fdb12cb580524283077cc5"
  - id: ftdi-reset-pin
    title: "Support a reset pin on FTDI probes (PR #4982)"
    url: "https://github.com/probe-rs/probe-rs/commit/5819b06b2d5b6ea357ae217a664c58bc5727839e"
  - id: test-runner
    title: "Implemented on-target runner and test options"
    url: "https://github.com/probe-rs/probe-rs/blob/569e0d0db7f700f1d70fee31e326dc9ac85d8143/probe-rs-tools/src/bin/probe-rs/cmd/run.rs"
  - id: embedded-test
    title: "Target-side embedded-test harness"
    url: "https://github.com/probe-rs/embedded-test"
  - id: development-retained
    title: "Retained CMSIS-DAP micro:bit compatibility logic"
    url: "https://github.com/probe-rs/probe-rs/blob/569e0d0db7f700f1d70fee31e326dc9ac85d8143/probe-rs/src/probe/cmsisdap/tools.rs"
---

### Scope and limits

The reviewed CMSIS-DAP request fix follows v0.32.0. Reset cleanup can attempt release without proving physical release if transport fails. This is a distinct target and tooling ecosystem from the Arm-focused pyOCD.

[Reviewed upstream implementation](#source-activity).

Test is grounded in the host runner registering test cases, executing them against the device and reporting results with the separate target harness. Generic debugger or flash scripting alone would not justify it. [Runner](#source-test-runner) · [Target harness](#source-embedded-test).

### Maintenance evidence

Reviewed December 29, 2026: late-December first-parent merges on `master` add FTDI probe reset-pin support (`5819b06b2d5b6ea357ae217a664c58bc5727839e`, PR #4982), consolidate Cortex-M cores onto one generic driver (`4ebe1d6bc75cb19a249ff3240f1b06fed692406f`, PR #4942), expose raw USB commands on the ST-Link driver (`838af4af2aed010468fdb12cb580524283077cc5`, PR #4973), and detect core exit from semihosting file calls (`8565f868dfd14b821e2b57f7648b9f401db52435`, PR #4886, December 29, 2026 UTC committer date). [FTDI reset pin](#source-ftdi-reset-pin) · [Generic Cortex-M driver](#source-cortex-m-generic) · [ST-Link raw USB](#source-stlink-raw-usb) · [Semihosting exit handling](#source-maintenance-20261229).
