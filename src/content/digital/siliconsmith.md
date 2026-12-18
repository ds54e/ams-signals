---
name: "Siliconsmith"
aliases: []
description: "Tiny Tapeout-oriented workflow in which a hosting model writes RTL and requirement-linked tests, with two simulators, fixed sky130 synthesis, gate simulation, equivalence and mutation checks. Equivalence has unsupported constructs and timeouts, and fixed-delay gate simulation does not provide timing signoff or Layout."
scope:
  design:
    ai: true
  synthesis:
    ai: false
  verification:
    ai: true
access: "AGPL-3.0-or-later implementation, Apache-2.0 skills/examples and an output exception; requires a hosting agent and configured EDA environment."
addedAt: "2026-12-18"
reviewedAt: "2026-12-18"
relations: []
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/RFingAdam/siliconsmith"
    purpose: code
  - id: "activity"
    title: "December 16 repository-wide physical-board bring-up checkpoint"
    url: "https://github.com/RFingAdam/siliconsmith/commit/b337bc5a72f271e4471de6c1f43b9e842baf0d94"
  - id: "earlier-maintenance"
    title: "November 12 sky130 gate simulation and RTL comparison"
    url: "https://github.com/RFingAdam/siliconsmith/commit/dbd1f5883b476f2e77482a2b8b47e01f02f20dec"
  - id: "license"
    title: "AGPL-3.0-or-later implementation license"
    url: "https://github.com/RFingAdam/siliconsmith/blob/b337bc5a72f271e4471de6c1f43b9e842baf0d94/LICENSE"
  - id: "design-workflow"
    title: "Model-hosted chip design and verification workflow"
    url: "https://github.com/RFingAdam/siliconsmith/blob/b337bc5a72f271e4471de6c1f43b9e842baf0d94/src/siliconsmith/skills/chip-design-loop/SKILL.md"
  - id: "rtl-writer"
    title: "RTL writing tool"
    url: "https://github.com/RFingAdam/siliconsmith/blob/b337bc5a72f271e4471de6c1f43b9e842baf0d94/src/siliconsmith/tools/write_rtl.py"
  - id: "test-runner"
    title: "Requirement-linked test execution"
    url: "https://github.com/RFingAdam/siliconsmith/blob/b337bc5a72f271e4471de6c1f43b9e842baf0d94/src/siliconsmith/tools/run_tests.py"
  - id: "mutation-checker"
    title: "Mutation and weak-test checking"
    url: "https://github.com/RFingAdam/siliconsmith/blob/b337bc5a72f271e4471de6c1f43b9e842baf0d94/src/siliconsmith/tools/check_mutation.py"
  - id: "equivalence-checker"
    title: "RTL equivalence checking"
    url: "https://github.com/RFingAdam/siliconsmith/blob/b337bc5a72f271e4471de6c1f43b9e842baf0d94/src/siliconsmith/tools/check_equivalence.py"
  - id: "synthesis-script"
    title: "Fixed Yosys sky130 synthesis script"
    url: "https://github.com/RFingAdam/siliconsmith/blob/b337bc5a72f271e4471de6c1f43b9e842baf0d94/src/siliconsmith/worker/synth_script.py"
  - id: "license-scoping"
    title: "License allocation for implementation, skills and examples"
    url: "https://github.com/RFingAdam/siliconsmith/blob/b337bc5a72f271e4471de6c1f43b9e842baf0d94/REUSE.toml"
  - id: "output-exception"
    title: "Generated-output licensing exception"
    url: "https://github.com/RFingAdam/siliconsmith/blob/b337bc5a72f271e4471de6c1f43b9e842baf0d94/OUTPUT-EXCEPTION.md"
  - id: "digital-maintenance"
    title: "Mutation and weak-test checking"
    url: "https://github.com/RFingAdam/siliconsmith/commit/b0d50a3c20cc5e8ab01d227caf3d870bba87d4d3"
---

### Scope and limits

Siliconsmith targets Tiny Tapeout-oriented design and verification and requires an external hosting agent and configured EDA environment. Equivalence checking has unsupported constructs and timeouts; fixed-delay gate simulation does not establish timing signoff. Layout is not implemented, and timing or DRC instructions do not supply it. Physical-board bring-up falls outside this Digital scope. [Equivalence checker](#source-equivalence-checker) · [Design workflow](#source-design-workflow).

The implementation uses AGPL-3.0-or-later, with Apache-2.0 skills and examples and an output exception. No published GitHub release was identified. [License](#source-license) · [License allocation](#source-license-scoping) · [Output exception](#source-output-exception).

### Implementation

The shipped workflow directs a hosting model to author RTL from requirements, revise it from checks, write requirement-linked cocotb tests and diagnose discrepancies. Two simulators, mutation testing and equivalence checks provide deterministic evaluation of those model-driven Design and Verification decisions. [Design workflow](#source-design-workflow) · [RTL writer](#source-rtl-writer) · [Test runner](#source-test-runner) · [Mutation checks](#source-mutation-checker) · [Equivalence checks](#source-equivalence-checker).

Fixed Yosys sky130 mapping and utilization reporting provide conventional Synthesis. No distinct model-selected synthesis strategy was established. [Synthesis script](#source-synthesis-script).

### Maintenance evidence

On December 16, 2026, the directly Digital integration adds mutation and weak-test checking; the later repository-wide meaningful checkpoint adds physical-board bring-up. Earlier maintenance on November 12, 2026 added sky130 gate simulation, separate waveform and results handling, and gate-versus-RTL comparison. [Digital integration](#source-digital-maintenance) · [Repository checkpoint](#source-activity) · [Earlier simulation work](#source-earlier-maintenance).

### Development provenance

The reviewed credits and disclosures did not establish a credited, retained executable AI contribution. Runtime use of a hosting model does not itself establish AI-assisted development. [Canonical implementation](#source-code).

### Selection boundary

The integrated RTL, test-generation and deterministic checking workflow supplies a distinct Tiny Tapeout-oriented operation, with subsequent verification maintenance. No upstream EDA, model or end-to-end experiment was reproduced, and no source-grounded relation to an existing Golden Company was established. [Canonical project](#source-code).
