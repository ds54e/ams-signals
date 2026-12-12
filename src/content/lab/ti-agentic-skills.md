---
name: "TI Agentic Skills"
aliases: ["ti-agentic-skills"]
description: "Agent-hosted TI SDK workflows for DUT configuration, live thermal and GPIO/pinmux inspection, diagnosis and verification. Model-directed decisions support control, analysis and test while measurement collection remains deterministic; operation requires an external agent host, SDK and target board, with Zephyr workflows explicitly in preview."
scope:
  control: { ai: true }
  acquisition: { ai: false }
  analysis: { ai: true }
  test: { ai: true }
access: "BSD-3-Clause; requires a compatible external agent host, the applicable TI SDK and toolchain, model access, and a supported target board with the connections required by the chosen workflow. Zephyr support is explicitly preview, and GPIO write validation on hardware is limited."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
relations:
  - company: texas-instruments
    kind: organization-named-in-source
    source: license
sources:
  - id: code
    title: "Official TI Agentic Skills repository"
    url: "https://github.com/TexasInstruments/ti-agentic-skills"
    purpose: code
  - id: activity
    title: "Add Zephyr Twister workflow, hardware-run script and executable result summarizer"
    url: "https://github.com/TexasInstruments/ti-agentic-skills/commit/7df8139f820ca8b3ab9db6483c6cbe663aa57164"
  - id: maintenance-earlier
    title: "Repair setup behavior and expand MCP CI coverage"
    url: "https://github.com/TexasInstruments/ti-agentic-skills/commit/c324eea9d65e76f7746b66b8b3af09c751d752bd"
  - id: license
    title: "BSD-3-Clause license and Texas Instruments copyright notice"
    url: "https://github.com/TexasInstruments/ti-agentic-skills/blob/master/LICENSE"
  - id: linux-guide
    title: "Linux SDK agent setup and supported workflows"
    url: "https://github.com/TexasInstruments/ti-agentic-skills/blob/master/docs/linux-sdk-guide.md"
  - id: gpio-workflow
    title: "Implemented Linux GPIO and pinmux workflow with hardware-validation limits"
    url: "https://github.com/TexasInstruments/ti-agentic-skills/blob/master/skills/ti-linux-sdk-skills/ti-linux-gpio-pinmux/SKILL.md"
---

### Scope and limits

The Linux workflows connect model-directed diagnosis and decisions to live thermal snapshots, GPIO/pinmux inspection, configuration and verification. These operations support runtime AI in Control, Analysis and Test. Acquisition remains deterministic because the measurement collectors themselves do not make model-driven decisions. Zephyr support is explicitly preview, and GPIO write validation on hardware is limited. [Linux workflow guide](#source-linux-guide) · [GPIO implementation and limits](#source-gpio-workflow) · [Availability](#source-code).

### Implementation

The skills run in an external agent host with the applicable TI SDK, target profile, toolchain and physical board connections. Their stage-specific instructions connect decisions to implemented device operations. The Zephyr Twister workflow includes a hardware-run script and executable result summarizer, but its preview status remains part of the access boundary. Project code is BSD-3-Clause. [Linux setup](#source-linux-guide) · [Device workflow](#source-gpio-workflow) · [Twister implementation](#source-activity) · [License](#source-license).

### Maintenance evidence

The November 30, 2026 first-parent change on `master` repairs setup behavior and expands MCP CI coverage. The December 10, 2026 change adds the Zephyr Twister workflow, hardware-run script and result summarizer. These separate changes establish setup maintenance and executable test-workflow development; dates are UTC committer dates. [Setup and CI repair](#source-maintenance-earlier) · [Twister workflow](#source-activity).

### Development provenance

The reviewed evidence does not establish a credited AI contribution to retained executable project code. Model-hosted skills and runtime agent decisions do not establish AI-assisted development provenance, so no development label is assigned. [Canonical repository](#source-code) · [Reviewed workflow change](#source-activity).

### Selection boundary

Selection rests on substantive device decisions connected to implemented inspection, configuration and verification, beyond documentation retrieval alone. The Company relation records Texas Instruments as named in the license copyright notice without inferring a maintenance commitment. Review did not independently validate target-board operation or the model's diagnoses. [Device workflow](#source-gpio-workflow) · [Organization attribution](#source-license).
