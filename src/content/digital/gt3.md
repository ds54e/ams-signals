---
name: "GT3"
aliases: []
description: "Predictive 3 nm GAAFET PDK for digital physical implementation and emerging-technology evaluation, with standard-cell layouts, device models, extraction technology data and executable DRC/LVS rules. The documented commercial-tool setup carries separate access requirements, and the research platform does not establish manufacturing qualification."
scope:
  layout: { ai: false }
access: "BSD-3-Clause PDK source and technology assets. The documented Custom Compiler and IC Validator workflow requires separately licensed EDA tools; public PDK files do not establish a fully open execution flow."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
relations: []
sources:
  - id: 'code'
    title: "Canonical GT3 PDK implementation and setup documentation"
    url: "https://github.com/azadnaeemi/GT3"
    purpose: code
  - id: 'activity'
    title: "December 9 LVT library, HVT model and asynchronous flip-flop additions"
    url: "https://github.com/azadnaeemi/GT3/commit/8a65aa3fb47d1bf4a0ec87f32e56e89e9b954ac1"
  - id: 'maintenance-earlier'
    title: "October 23 revision of VG/ACT physical design rules"
    url: "https://github.com/azadnaeemi/GT3/commit/fff4a84248421acac92f252389e93bc9d748c342"
  - id: 'paper'
    title: "GT3: An Open-Source 3-nm GAAFET PDK and Platform for End-to-End Evaluation of Emerging Technologies"
    url: "https://doi.org/10.1109/TED.2025.3540760"
    purpose: paper
  - id: 'license'
    title: "GT3 BSD-3-Clause license"
    url: "https://github.com/azadnaeemi/GT3/blob/main/LICENSE"
---

### Scope and limits

Layout covers the implemented 3 nm GAAFET technology platform: standard-cell geometry, extraction technology support and executable DRC/LVS rules for digital physical design. The paper frames it as an emerging-technology evaluation platform. Timing-library files and physical-verification rules do not by themselves establish separate logic-synthesis or RTL-verification implementations. [PDK implementation](#source-code) · [Evaluation scope](#source-paper).

### Implementation

The repository supplies standard-cell layout, schematic and abstract views, RVT and LVT library data, device-model cards and extraction technology files. The documented entry point registers the technology and imports cell views into Custom Compiler; IC Validator runsets perform physical checks. These conventional assets and rules support Layout with AI false. The source uses BSD-3-Clause, while the documented EDA tools require separate access. [Technology setup and assets](#source-code) · [Library expansion](#source-activity) · [Repository license](#source-license).

### Maintenance evidence

The October 23, 2026 change revises the VG/ACT DRC rule set by removing a vertical-spacing check. The December 9, 2026 change adds an LVT library, an HVT device model and asynchronous set/reset flip-flop variants, while updating RVT implementation assets. These separate checkpoints on the reviewed main first-parent history show both physical-rule maintenance and library development beyond the initial kit. [Physical-rule revision](#source-maintenance-earlier) · [Model and cell additions](#source-activity).

### Development provenance

The reviewed implementation and maintenance evidence do not establish a credited, retained AI code contribution. No AI-development label is assigned; this does not assert exclusively human development. [Canonical implementation](#source-code) · [Reviewed library contribution](#source-activity).

### Selection boundary

GT3 provides a distinct 3 nm GAAFET implementation and technology-evaluation baseline, separate from GT2N's 2 nm nanosheet platform. The reusable contribution is the PDK and its physical-design support. Published evaluations and EDA flows were not independently reproduced for this entry; commercial-tool enablement establishes neither an entirely open flow nor manufacturing qualification. No qualifying relation to an existing Golden company was established by the reviewed sources. [Platform and research boundary](#source-paper) · [Public implementation](#source-code).
