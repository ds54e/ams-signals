---
name: "GT2N"
aliases: []
description: "Predictive 2 nm nanosheet PDK for digital physical implementation and technology benchmarking, with standard-cell layouts, multi-width and multi-threshold device models, backside power-delivery support and executable DRC/LVS rules. Process-corner coverage remains under development; the research platform does not establish manufacturing qualification or a fully open execution flow."
scope:
  layout: { ai: false }
access: "BSD-3-Clause PDK source and technology assets. The documented Custom Compiler and IC Validator setup requires separately licensed EDA tools; process-corner coverage is still under development."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
relations:
  - company: synopsys
    kind: organization-named-in-source
    source: author-acknowledgments
  - company: samsung
    kind: organization-named-in-source
    source: author-acknowledgments
sources:
  - id: 'code'
    title: "Canonical GT2N PDK implementation and setup documentation"
    url: "https://github.com/azadnaeemi/GT2N"
    purpose: code
  - id: 'activity'
    title: "December 10 addition of W10 and W20 SRAM-threshold BSIM-CMG model cards"
    url: "https://github.com/azadnaeemi/GT2N/commit/6d28c1ec62142af6b84e3b5c2dd1b9c30f8b433a"
  - id: 'maintenance-earlier'
    title: "September 17 refresh of multi-width and multi-threshold device models"
    url: "https://github.com/azadnaeemi/GT2N/commit/7354ae736550c5bc3b467a948b5470e6741807a9"
  - id: 'paper'
    title: "GT2N: An Open-Source 2nm Nanosheet PDK Enabling Multi-Width/VT Benchmarking"
    url: "https://doi.org/10.1109/ISCAS66217.2026.11562058"
    purpose: paper
  - id: 'license'
    title: "GT2N BSD-3-Clause license"
    url: "https://github.com/azadnaeemi/GT2N/blob/main/LICENSE"
  - id: 'author-acknowledgments'
    title: "Dongwon Jang's GT2N announcement and organization acknowledgments"
    url: "https://www.linkedin.com/posts/dongwon-jang-34599429a_opensource-semiconductors-vlsi-activity-7505970178405539840-Xs4T"
---

### Scope and limits

Layout covers a predictive 2 nm nanosheet technology platform for digital physical implementation, including standard-cell geometry, backside power-delivery support and executable physical-verification rules. The repository identifies process-corner coverage as under development. Liberty files alone do not establish a separate synthesis implementation, and DRC/LVS support belongs to this physical workflow. [PDK implementation and limits](#source-code) · [Multi-width and threshold benchmarking](#source-paper).

### Implementation

The kit combines standard-cell layout, schematic and abstract views with device models, LEF technology data, extraction technology files and IC Validator DRC/LVS runsets. Its setup documentation explains technology-library registration and cell import into Custom Compiler. These are conventional physical-design assets and rules, so Layout's AI flag is false. The BSD-3-Clause repository license does not supply licenses for the documented commercial EDA tools. [Implementation and setup](#source-code) · [Repository license](#source-license).

### Maintenance evidence

The September 17, 2026 change refreshes the device-model set across nanosheet widths and threshold variants. The December 10, 2026 change adds W10 and W20 SRAM-threshold BSIM-CMG model cards. These separate checkpoints on the reviewed main first-parent history establish continued model development; the SRAM device models do not establish a released SRAM compiler. [Earlier model refresh](#source-maintenance-earlier) · [SRAM-threshold models](#source-activity).

### Development provenance

The reviewed public implementation and maintenance evidence do not establish a credited, retained AI code contribution. No AI-development label is assigned; this does not assert exclusively human development. [Canonical implementation](#source-code) · [Reviewed model contribution](#source-activity).

### Selection boundary

GT2N adds an independently usable 2 nm technology-evaluation platform with width, threshold and backside power-delivery choices. It is a predictive research kit; published benchmarking results and EDA flows were not independently reproduced for this entry, and manufacturing qualification is not established. [Research scope](#source-paper) · [Usable PDK assets](#source-code).

The author acknowledges Synopsys personnel for technology specifications and EDA enablement, and Samsung personnel for nanosheet-width/threshold design-technology co-optimization guidance. This supports only the two organization-named-in-source relations; it does not establish either company as repository developer or maintainer. [Author acknowledgments](#source-author-acknowledgments).
