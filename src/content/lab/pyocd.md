---
name: "pyOCD"
aliases: []
description: "Python tools for programming and debugging supported Arm microcontrollers through a hardware probe. Flash programming, reset control, memory and register access and GDB integration can be used to provision and test evaluation-board firmware."
scope:
  control:
    ai: false
access: "Apache-2.0; target packs and flash algorithms may have separate conditions."
addedAt: '2026-11-24'
reviewedAt: '2026-12-28'
sources:
  - id: website
    title: "Official project website or documentation"
    url: "https://pyocd.io/"
    purpose: official
  - id: code
    title: "Canonical implementation"
    url: "https://github.com/pyocd/pyOCD"
    purpose: code
  - id: activity
    title: "Reviewed implementation or canonical integration"
    url: "https://github.com/pyocd/pyOCD/commit/8d378fa08f384df1c77622479bd3b5cd9855cd0b"
  - id: reset-context-fix
    title: "October 29 isolate halt-on-reset state to the reset debug sequence"
    url: "https://github.com/pyocd/pyOCD/commit/20c2dbc5d6c9db5fe7f49f351a9e17ab1fc9ebdd"
  - id: reset-context-retained
    title: "Retained Cortex-M reset and halt state handling"
    url: "https://github.com/pyocd/pyOCD/blob/0ce0fbd201010d617d7a4e3582c39b8e8561e33d/pyocd/coresight/cortex_m.py"
  - id: related-probe-rs
    title: "Separate multi-architecture debugger and on-target test runner"
    url: "https://github.com/probe-rs/probe-rs"
  - id: release-v0-47-0
    title: "Release v0.47.0 with cpackget, Cortex-M42 and ST-Link JTAG support"
    url: "https://github.com/pyocd/pyOCD/releases/tag/v0.47.0"
  - id: info-cmd-error-fix
    title: "Preserve original raised target error in info subcommand"
    url: "https://github.com/pyocd/pyOCD/commit/ac5e0f557d42096ad73a6087dd8ba53c39592de6"
  - id: stlink-jtag-support
    title: "Enable JTAG protocol support for ST-Link debug probes"
    url: "https://github.com/pyocd/pyOCD/commit/b35798555de0cae4a50468735a063f230259698d"
---

### Scope and limits

Flash programming, reset control, memory and register access, debug-probe discovery and GDB server operations establish conventional Control only. Command scripting or invocation by an external test runner does not supply an executable test workflow, and flash command success, independent readback and functional test verdicts remain separate outcomes. [Official documentation](#source-website) · [Release v0.47.0](#source-release-v0-47-0).

### Implementation

The Python package and CLI manage hardware debug probes, CoreSight target access, CMSIS-Pack target definitions and flash algorithms. Release `v0.47.0` introduces `cpackget`-based CMSIS-Pack management and an installed target index (deprecating legacy `pyocd pack`), adds Arm Cortex-M42 CoreSight support and ST-Link JTAG protocol support, deprecates the standalone `rtt` subcommand in favor of `run`, shows probe information in `info` even without a connected target, and unifies `gdbserver` and `run` logging. [Retained reset handling](#source-reset-context-retained) · [ST-Link JTAG support](#source-stlink-jtag-support) · [Release v0.47.0](#source-release-v0-47-0).

### Maintenance evidence

First-parent history on `main` shows ongoing technical maintenance across separate periods: October 27, 2026 repairs probe-lock recovery (`v0.46.1`), October 29 isolates halt-on-reset state inside the Cortex-M reset sequence, and December 10 lands ST-Link JTAG support and preserves the original target error in `pyocd/subcommands/info_cmd.py` immediately ahead of the `v0.47.0` release tag (the subsequent README release-news commit is excluded as the meaningful checkpoint). All dates are UTC committer dates. [Probe-lock fix](#source-activity) · [Reset correction](#source-reset-context-fix) · [ST-Link JTAG support](#source-stlink-jtag-support) · [Info error fix](#source-info-cmd-error-fix).

### Development provenance

No AI-ASSISTED label is assigned; commit-history review found no AI-credited executable contributions on canonical `main`. [Canonical implementation](#source-code).

### Selection boundary

The Arm CoreSight debug-sequence and CMSIS-Pack workflow is a distinct Control option alongside `probe-rs`, which also provides a multi-architecture on-target test runner. Software state cleanup or probe command status does not guarantee physical reset or flash integrity on target hardware. Source inspection only; no physical measurement, programming or upstream regression was independently executed. [Canonical implementation](#source-code) · [Related alternative](#source-related-probe-rs).
