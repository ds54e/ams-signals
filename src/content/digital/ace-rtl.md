---
name: "ACE-RTL"
aliases: []
description: "Runtime agents for RTL generation, reflection, coordination and model-driven debugging. The executable agent implementation uses external model access and verification tools, with CVDP supplying evaluation tasks; evaluation results depend on the selected models, task data and tool environment."
scope:
  design:
    ai: true
  verification:
    ai: true
access: "Apache-2.0 for code and scripts; CC-BY-4.0 AND Apache-2.0 for mixed documentation and skill Markdown. Requires the documented Python environment, hosted model access or a configured external adapter, and verification tools such as Icarus Verilog, Verilator and Yosys. CVDP evaluation also requires its dataset and task-specific tools; commercial rows require separately licensed EDA tools."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
relations:
  - company: nvidia
    kind: organization-named-in-source
    source: license
sources:
  - id: "code"
    title: "Canonical ACE-RTL repository"
    url: "https://github.com/NVlabs/ACE-RTL"
    purpose: code
  - id: "agent-components"
    title: "ACE-RTL agent-component documentation"
    url: "https://github.com/NVlabs/ACE-RTL/blob/main/skills/ace-rtl/references/agent-components.md"
    purpose: official
  - id: "paper"
    title: "ACE-RTL research paper"
    url: "https://arxiv.org/abs/2602.10218"
    purpose: paper
  - id: "license"
    title: "ACE-RTL licensing and NVIDIA Corporation and Affiliates attribution"
    url: "https://github.com/NVlabs/ACE-RTL/blob/main/LICENSE"
  - id: "activity"
    title: "Rework the public model backend and compatibility client"
    url: "https://github.com/NVlabs/ACE-RTL/commit/65a990605dd354f228fb5c536bb32a42c180e18f"
  - id: "maintenance-earlier"
    title: "Harden HDL extraction and check native verification prerequisites"
    url: "https://github.com/NVlabs/ACE-RTL/commit/63cc66c09c67a3f7e7834910f2bf1351e4f356c8"
  - id: "maintenance-later"
    title: "Maintain dependencies in response to reported vulnerabilities"
    url: "https://github.com/NVlabs/ACE-RTL/commit/94754d796350d42502c9a32639a20d86f50e9678"
---

### Scope and limits

Design covers runtime RTL generation and repair. Verification covers model-driven debugging and feedback interpretation through external verification tools. CVDP provides evaluation tasks; it does not replace the independently implemented agents. Model access, task data and the required native or commercial tools remain execution prerequisites. [Agent components](#source-agent-components) · [Setup and evaluation](#source-code).

### Implementation

Executable generator, reflector and coordinator components work with model-driven debugging. The model backend and compatibility client connect these operations to configurable external models and handle their responses. Material model generation and diagnosis support AI in Design and Verification. [Component documentation](#source-agent-components) · [Model backend implementation change](#source-activity).

### Maintenance evidence

The July 20, 2026 change hardens HDL extraction and checks native verification-tool prerequisites. The July 21, 2026 implementation change reworks the public model backend and compatibility client, including external model adapters and response handling. September 20, 2026 dependency maintenance addresses reported vulnerabilities and provides later follow-through. Dates use the reviewed first-parent default-branch UTC committer history. [Extraction and prerequisites](#source-maintenance-earlier) · [Backend change](#source-activity) · [Dependency maintenance](#source-maintenance-later).

### Development provenance

The reviewed sources do not establish a credited AI code contribution retained in ACE-RTL itself, so no development badge is assigned. Runtime generation and debugging do not establish authorship of the agent implementation. The license explicitly names NVIDIA Corporation and Affiliates, supporting only the recorded organization-named-in-source relation. [Project source](#source-code) · [License and organization attribution](#source-license).

### Selection boundary

The catalog contribution is executable RTL-generation and debugging agents, with the paper providing research context. Code/scripts use Apache-2.0; mixed documentation and skill Markdown use CC-BY-4.0 AND Apache-2.0. The review did not execute the model/verification workflows or independently reproduce paper or benchmark results. [Research paper](#source-paper) · [Implementation](#source-code) · [Licensing](#source-license).
