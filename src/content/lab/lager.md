---
name: "Lager"
aliases: ["Lager Data hardware test automation"]
description: "Remote hardware-test platform mapping named bench signals to instruments and embedded targets on Linux or Mac Box hosts. A CLI and on-host executor support configuration, acquisition, firmware programming and repeatable wired tests; recent releases add audio workflows and camera controls."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  test: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for executable PicoScope reinstall handling and tests in PR #907, which also identifies Claude Code. The integrated logic remains in cli/deployment/macos_box.py."
  sources: [development-credit, development-retained]
  reviewedAt: '2026-12-14'
access: "Apache-2.0; requires a configured Linux or supported Mac Box bench host, compatible devices and network access."
addedAt: "2026-11-25"
reviewedAt: '2026-12-14'
sources:
  - id: website
    title: "Project documentation"
    url: "https://docs.lagerdata.com/"
    purpose: official
  - id: code
    title: "Canonical implementation"
    url: "https://github.com/lagerdata/lager"
    purpose: code
  - id: activity
    title: "December 11 lock-state and control-flow corrections"
    url: "https://github.com/lagerdata/lager/commit/ef55c40eaf36332e9307c3c134d97757df285b5a"
  - id: prior-activity
    title: "Reviewed implementation or canonical integration"
    url: "https://github.com/lagerdata/lager/commit/d0201d58ee3a55aff9277fa1d2f9baa00964240a"
  - id: debug-verdict
    title: "September flash verification and error propagation correction"
    url: "https://github.com/lagerdata/lager/commit/c550fd4b8193940a6adc9900b72dafb70ae56b45"
  - id: scope-correction
    title: "October oscilloscope acquisition-state correction"
    url: "https://github.com/lagerdata/lager/commit/39495d4da891b6eea7d1d59ca3fd8decd984d2f8"
  - id: boot-config
    title: "Retained LabJack power-up configuration implementation"
    url: "https://github.com/lagerdata/lager/blob/bded23b4ca07ae8782d196b204fe085c6f566d04/box/lager/io/gpio/labjack_boot_config.py"
  - id: script-executor
    title: "Bench-host script execution and run lifecycle"
    url: "https://github.com/lagerdata/lager/blob/bded23b4ca07ae8782d196b204fe085c6f566d04/box/lager/python/executor.py"
  - id: gpio-test
    title: "Executable wired GPIO loopback test"
    url: "https://github.com/lagerdata/lager/blob/bded23b4ca07ae8782d196b204fe085c6f566d04/test/integration/io/gpio_aardvark_loopback.sh"
  - id: overview
    title: "Bench architecture and optional MCP interface"
    url: "https://github.com/lagerdata/lager/blob/bded23b4ca07ae8782d196b204fe085c6f566d04/README.md"
  - id: release-069
    title: "Version 0.69.0 audio workflows"
    url: "https://github.com/lagerdata/lager/releases/tag/v0.69.0"
  - id: release-070
    title: "Version 0.70.0 camera controls and Mac Box support"
    url: "https://github.com/lagerdata/lager/releases/tag/v0.70.0"
  - id: macos-reinstall
    title: "PR 907 PicoScope reinstall handling and Claude Code attribution"
    url: "https://github.com/lagerdata/lager/pull/907"
  - id: development-credit
    title: "Claude-credited executable correction"
    url: "https://github.com/lagerdata/lager/commit/af51a216e47462dea7ad73f400febb8b32bffdf8"
  - id: development-retained
    title: "Retained credited implementation"
    url: "https://github.com/lagerdata/lager/blob/ef55c40eaf36332e9307c3c134d97757df285b5a/cli/deployment/macos_box.py"
---

### Scope and limits

Lager's named nets bind application-level signals to concrete instrument channels and buses. The bench host provides control and acquisition operations, and runs test scripts close to hardware. Unlike labgrid's resource and fixture abstraction, this workflow also exposes instrument-oriented operations through the named-net CLI. The wired GPIO loopback script exercises real outputs and inputs and reports failures; it requires the specified physical connections. [Architecture](#source-overview) · [Script executor](#source-script-executor) · [Wired test](#source-gpio-test).

The optional MCP server exposes bench discovery and test-planning interfaces to an external agent. This alone does not establish a model-driven implementation of a functional stage. Use access controls and a trusted network, check instrument limits and verify physical state independently of command completion. [MCP interface](#source-overview).

### Maintenance evidence

September 2026 corrects J-Link flash verification failure handling and error propagation, including a device-specific uncached readback exception. October separates lost scope capture-card state from device disconnect and corrects trace presentation. November adds LabJack GPIO boot configuration; the retained code accounts for device-wide saved settings and distinguishes the T7's lack of direct stored-level readback. [Flash verdict](#source-debug-verdict) · [Scope correction](#source-scope-correction) · [Boot configuration change](#source-prior-activity) · [Retained implementation](#source-boot-config).


Current releases also support Mac Box deployments alongside Linux bench hosts. Version 0.69.0 adds audio-level, detection and wait workflows; values are in dBFS, not calibrated acoustic units. Version 0.70.0 expands camera controls and recording. Device and deployment dependencies still determine available operations. [Audio release](#source-release-069) · [Camera and Mac Box release](#source-release-070) · [Mac deployment implementation](#source-development-retained).

The December 11, 2026 first-parent checkpoint adds lock-state validation and control-flow/test corrections. It is later than those release capabilities. Reviewed December 14 from source; no physical bench or upstream regression run was independently reproduced. [Current checkpoint](#source-activity).

### Development provenance

Claude is credited for executable PicoScope reinstall handling and tests in PR #907, which also identifies Claude Code. The integrated logic remains in cli/deployment/macos_box.py. [Credited implementation](#source-development-credit) · [Retained code](#source-development-retained).
