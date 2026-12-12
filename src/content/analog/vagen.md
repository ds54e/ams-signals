---
name: "vagen"
aliases: []
description: "Python API generating Verilog-A stimulus and behavioral models for AMS testbenches, including analog-domain digital pins, clocks, sequencing and state machines. It constructs models for an external Verilog-A simulator and includes export helpers; it does not supply a numerical simulator."
scope:
  simulation: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "The integrated September 23 commit explicitly credits AI-assisted implementation of executable validation, error handling, export support and tests. The added validation and tests remain in the reviewed canonical tree; no model identity is established."
  sources: ["activity", "code"]
  reviewedAt: '2026-12-12'
access: "Public MIT Python source; generated models require an external Verilog-A simulator. Cadence export helpers do not imply affiliation or supply a simulator license."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical vagen implementation and retained executable tests"
    url: "https://github.com/rpm2003rpm/vagen"
    purpose: code
  - id: overview
    title: "Pinned API documentation, examples and affiliation disclaimer"
    url: "https://github.com/rpm2003rpm/vagen/blob/c632252a46965309c31e0d3c1364e79fcaf4f8b5/README.md"
  - id: license
    title: "vagen MIT license"
    url: "https://github.com/rpm2003rpm/vagen/blob/main/LICENSE"
  - id: activity
    title: "September 23 executable validation, exports and tests with AI attribution"
    url: "https://github.com/rpm2003rpm/vagen/commit/d580b43f9e4baece3d7b013de0f9efe30c094597"
  - id: maintenance-earlier
    title: "February 28 optional ignore_hidden_state handling correction"
    url: "https://github.com/rpm2003rpm/vagen/commit/ebc483d28abf59e88a0dc01055107459157a4525"
relations: []
---

### Scope and limits

Verilog-A stimulus and behavioral-model generation supports Simulation through AMS testbench construction. The generated models run in an external simulator; vagen itself supplies no electrical solver. Its Python generation and validation operations are conventional, so runtime Simulation remains non-AI. [API and examples](#source-overview).

### Implementation

The independently usable Python API builds analog-domain digital pins, clocks, sequences and state machines, then exports Verilog-A models for simulation. The canonical implementation includes executable validation, error handling and export support. The project is MIT licensed, and its README explicitly disclaims Cadence affiliation despite providing export helpers. [Source](#source-code) · [Usage and disclaimer](#source-overview) · [License](#source-license).

### Maintenance evidence

The earlier main first-parent checkpoint, February 28, 2025 at 19:43:29 UTC, corrects optional ignore_hidden_state handling. The September 23, 2026 checkpoint at 16:55:50 UTC adds validation/error handling, export support and tests alongside restructuring. The older checkpoint documents prior maintenance; the substantive 2026 change supplies current activity evidence. [Earlier correction](#source-maintenance-earlier) · [Executable maintenance checkpoint](#source-activity).

### Development provenance

Commit d580b43f9e4baece3d7b013de0f9efe30c094597 explicitly attributes actual implementation to AI assistance. Added validation and executable tests remain integrated in the reviewed canonical tree. No specific AI model identity is established, and the judgment does not rely on the separate AI-generated-docstrings change or merely moved code. [Credited implementation](#source-activity) · [Retained code and tests](#source-code).

### Selection boundary

The reusable AMS stimulus/model API adds testbench construction beyond a single example or transport adapter. Its maintained generation and validation behavior supports selection, while simulator compatibility still depends on the user's external toolchain. The catalog did not execute the examples or reproduce simulations, and export-tool usage does not establish a company relation. [Documented workflow](#source-overview) · [Maintenance](#source-activity).
