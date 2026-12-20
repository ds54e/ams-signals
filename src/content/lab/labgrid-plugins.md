---
name: "labgrid-plugins"
aliases: []
description: "ADI FPGA-SoC labgrid extensions for board power, JTAG boot, recovery, leasing and hardware CI. An optional model-hosted skill selects test workflows, boot strategies and resource wiring for the implemented hardware-test interfaces."
scope:
  control: { ai: false }
  test: { ai: true }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Sonnet 5.5 is credited for the integrated BootVersalJTAG teardown repair. The soft_off state and its powered-off handling remain in the boot strategy."
  sources: [development-credit, versal-teardown]
  reviewedAt: '2026-12-20'
access: "Apache-2.0; requires labgrid, configured coordinator/exporter services and compatible boards and cables. Some workflows need vendor JTAG tools or MATLAB; AI testing needs an external model host."
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
relations:
  - company: analog-devices
    kind: organization-named-in-source
    source: project-guide
sources:
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/tfcollins/labgrid-plugins"
    purpose: code
  - id: activity
    title: "Latest meaningful first-parent maintenance checkpoint"
    url: "https://github.com/tfcollins/labgrid-plugins/commit/fcede426033aaebbdf45a0fd04d8a4a0aa062e89"
  - id: earlier-maintenance
    title: "Earlier substantive engineering maintenance"
    url: "https://github.com/tfcollins/labgrid-plugins/commit/ea0962d58ef5c251dbde63315d0495056ba6c99c"
  - id: license
    title: "Project license terms"
    url: "https://github.com/tfcollins/labgrid-plugins/blob/fcede426033aaebbdf45a0fd04d8a4a0aa062e89/LICENSE"
  - id: project-guide
    title: "Project workflows, dependencies and limitations"
    url: "https://github.com/tfcollins/labgrid-plugins/blob/fcede426033aaebbdf45a0fd04d8a4a0aa062e89/README.md"
  - id: power-control
    title: "SCPI power-supply control"
    url: "https://github.com/tfcollins/labgrid-plugins/blob/fcede426033aaebbdf45a0fd04d8a4a0aa062e89/adi_lg_plugins/drivers/scpidriver.py"
  - id: board-request
    title: "Board leasing, boot and endpoint verification"
    url: "https://github.com/tfcollins/labgrid-plugins/blob/fcede426033aaebbdf45a0fd04d8a4a0aa062e89/adi_lg_plugins/request/core.py"
  - id: hardware-test-skill
    title: "Optional model-hosted hardware-test decisions"
    url: "https://github.com/tfcollins/labgrid-plugins/blob/fcede426033aaebbdf45a0fd04d8a4a0aa062e89/.claude/skills/hardware-test-automation/SKILL.md"
  - id: hardware-ci
    title: "Reusable consumer hardware-test workflow"
    url: "https://github.com/tfcollins/labgrid-plugins/blob/fcede426033aaebbdf45a0fd04d8a4a0aa062e89/.github/workflows/hw-request.yml"
  - id: versal-teardown
    title: "Retained Versal boot and teardown strategy"
    url: "https://github.com/tfcollins/labgrid-plugins/blob/fcede426033aaebbdf45a0fd04d8a4a0aa062e89/adi_lg_plugins/strategies/bootversaljtag.py"
  - id: development-credit
    title: "Credited executable development contribution"
    url: "https://github.com/tfcollins/labgrid-plugins/commit/612e95a6f836c1f8bf031f1e65f804d7026bfe97"
---

### Scope and limits

The extensions provide Control and Test for configured ADI board laboratories. Deterministic drivers and CI operate without a model; the optional hardware-test skill requires an external model host. Returning an IIO endpoint to a consumer does not itself acquire measured payloads, and board configuration does not establish hardware Design. [Project guide](#source-project-guide) · [License](#source-license).

### Implementation

SCPI power control sends output commands and checks errors. Board requests select a matching resource, reserve and acquire it, boot it, verify its IIO endpoint and release it. Reusable CI and pytest entry points support consumer hardware tests. The shipped skill makes substantive choices among URI, flash and MATLAB workflows, boot abstractions, test markers, resource wiring and validation; this optional path establishes the Test AI flag. [Power driver](#source-power-control) · [Board requests](#source-board-request) · [Hardware CI](#source-hardware-ci) · [Test skill](#source-hardware-test-skill).

### Maintenance evidence

December 18, 2026 adds an opt-in plaintext LDAP compatibility path for a trusted in-cluster directory, with authentication tests. December 7, 2026 repairs Zynq-7000 initialization after SD boot by halting the running target and forcing physical-memory access before initialization. These separate UTC first-parent checkpoints show follow-up on coordinator and board-control behavior. [Coordinator change](#source-activity) · [JTAG repair](#source-earlier-maintenance).

### Development provenance

Claude Sonnet 5.5 is credited on the separate December 18 teardown correction. The integrated soft_off state and branch accepting it remain in BootVersalJTAG. This development evidence is distinct from the model-hosted testing workflow. [Credited repair](#source-development-credit) · [Retained strategy](#source-versal-teardown).

### Selection boundary

The independently installable provisioning, recovery, leasing and hardware-CI workflows justify a listing alongside labgrid, pyadi-iio and openFPGALoader without inheriting their activity or acquisition capabilities. The README explicitly names Analog Devices-specific drivers, resources and strategies, supporting an organization-named-in-source relation only. No upstream tests or physical board operations were independently executed. [Project guide](#source-project-guide) · [Canonical implementation](#source-code).
