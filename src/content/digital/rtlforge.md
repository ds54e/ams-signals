---
name: "RTLForge"
aliases: []
description: "Model-driven pipeline that generates and repairs SystemVerilog, testbenches and formal properties from specifications and tool feedback. Its design and verification loops require model access; measured lint and simulation depend on configured native tools, and synthesizable output alone does not establish a synthesis workflow."
scope:
  design:
    ai: true
  verification:
    ai: true
access: "AGPL-3.0-or-later JavaScript source, with optional commercial licensing. Requires Node.js/npm and a supported hosted model API or local model endpoint. Tool-backed lint and simulation need Verilator; formal paths use additional tools such as Yosys. The browser workflow needs the local execution backend for measured tool results."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: "code"
    title: "Canonical RTLForge repository"
    url: "https://github.com/riadhbenabdelhamid/RTLForge"
    purpose: code
  - id: "pipeline"
    title: "RTLForge implemented pipeline specification"
    url: "https://github.com/riadhbenabdelhamid/RTLForge/blob/main/docs/completed-specification.md"
    purpose: official
  - id: "generation"
    title: "RTL-generation implementation and AGPL-3.0-or-later SPDX grant"
    url: "https://github.com/riadhbenabdelhamid/RTLForge/blob/main/src/pipeline/nodes/rtl_generate.js"
  - id: "license"
    title: "RTLForge GNU Affero General Public License text"
    url: "https://github.com/riadhbenabdelhamid/RTLForge/blob/main/LICENSE"
  - id: "activity"
    title: "Reconcile specification evidence and select RTL candidates earlier"
    url: "https://github.com/riadhbenabdelhamid/RTLForge/commit/cc29d5f754e1372590bc1513acf1fa7b814d44c9"
  - id: "maintenance-earlier"
    title: "Recover from empty model responses on OpenAI-compatible servers"
    url: "https://github.com/riadhbenabdelhamid/RTLForge/commit/a70e927fe8b174b782c0e670282f69ab5aeb8783"
---

### Scope and limits

Design covers model-generated RTL and iterative repair; Verification covers model-generated testbenches, formal properties and feedback-driven diagnosis. Native tool results require configured execution tools; the browser's model-estimation fallback is not measured verification. Synthesizable output and Yosys use for formal checking do not alone justify Synthesis. [Pipeline scope](#source-pipeline) · [Execution prerequisites](#source-code).

### Implementation

The pipeline calls models to generate SystemVerilog and verification artifacts, then feeds tool failures and prior candidates into later iterations. The RTL-generation node distinguishes initial generation from repair contexts. These material model-driven generation and diagnosis operations establish AI in Design and Verification. [Generation implementation](#source-generation) · [Pipeline specification](#source-pipeline).

### Maintenance evidence

The August 15, 2026 change repairs recovery from empty responses on OpenAI-compatible model servers. The September 17, 2026 change implements specification-evidence reconciliation and earlier RTL-candidate selection, with pipeline tests. These separate compatibility and pipeline changes show follow-through on the reviewed first-parent default-branch history; dates use UTC committer dates. [Response recovery](#source-maintenance-earlier) · [Pipeline change](#source-activity).

### Development provenance

The reviewed sources do not establish a credited AI code contribution retained in the project, so no development badge is assigned. Model-generated user RTL is runtime behavior and does not establish authorship of RTLForge's own implementation. [Project source](#source-code) · [Generation node](#source-generation).

### Selection boundary

The contribution is an executable RTL-generation and verification pipeline with repair feedback. Implementation SPDX headers specify AGPL-3.0-or-later; the project also offers commercial licensing. The review did not execute model/EDA workflows or independently establish output correctness, coverage or synthesis quality. [SPDX grant](#source-generation) · [License text](#source-license) · [Project licensing and workflow](#source-code).
