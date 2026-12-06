---
name: "IHP Open PDK"
aliases: ["IHP-Open-PDK","SG13G2","SG13CMOS5L"]
description: "IHP process kit providing executable custom-layout PyCells, device models and KLayout/Magic verification and extraction support for analog, mixed-signal and RF design. SG13G2 remains early access and SG13CMOS5L preview, so these public process-specific implementations should not be treated as production-qualified PDK releases."
scope:
  simulation:
    ai: false
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude-credited commit adds SG13CMOS5L Xschem hierarchy-selection Tcl logic, including custom-view lookup and fallback. The contribution is integrated into main, whose reviewed xschemrc retains the executable procedures."
  sources: ["dev-hierarchy","hierarchy"]
  reviewedAt: "2026-12-06"
access: "Apache-2.0 source with external EDA dependencies and process-specific setup. SG13G2 is early access and SG13CMOS5L preview; neither open PDK is currently intended for production use."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: "code"
    title: "Canonical IHP Open PDK repository"
    url: "https://github.com/IHP-GmbH/IHP-Open-PDK"
    purpose: code
  - id: "official"
    title: "Official IHP Open PDK documentation"
    url: "https://ihp-open-pdk-docs.readthedocs.io/en/latest/"
    purpose: official
  - id: "overview"
    title: "Process contents, tool support and early-access/preview status"
    url: "https://github.com/IHP-GmbH/IHP-Open-PDK/blob/e73adb4045731ddec21634146d536380057f6a26/README.md"
  - id: "guard-ring"
    title: "Executable SG13G2 guard-ring geometry generation"
    url: "https://github.com/IHP-GmbH/IHP-Open-PDK/blob/e73adb4045731ddec21634146d536380057f6a26/ihp-sg13g2/libs.tech/klayout/python/sg13g2_pycell_lib/ihp/guard_ring_code.py"
  - id: "dev-hierarchy"
    title: "Claude-credited SG13CMOS5L Xschem hierarchy integration"
    url: "https://github.com/IHP-GmbH/IHP-Open-PDK/commit/1b6bab004b99d1fbe5b7f6ca68d44af1e24efb5a"
  - id: "hierarchy"
    title: "Retained hierarchy-selection dialog and schematic lookup"
    url: "https://github.com/IHP-GmbH/IHP-Open-PDK/blob/e73adb4045731ddec21634146d536380057f6a26/ihp-sg13cmos5l/libs.tech/xschem/xschemrc"
  - id: "activity"
    title: "First-parent integration of guard-ring and device-geometry improvements"
    url: "https://github.com/IHP-GmbH/IHP-Open-PDK/commit/e73adb4045731ddec21634146d536380057f6a26"
  - id: "maintenance-earlier"
    title: "First-parent integration of technology-aware PCell and netlist-import repairs"
    url: "https://github.com/IHP-GmbH/IHP-Open-PDK/commit/331c00484213b13414777eec1336ef5c29b969bd"
---

### Scope and limits

Simulation covers runnable device models and supported electrical evaluation setup. Layout covers process-specific PyCells, device geometry and KLayout/Magic checking and extraction support. The open SG13G2 release is early access and SG13CMOS5L is preview; the status of the underlying fabrication process does not make these releases production-qualified. [Contents and status](#source-overview).

### Implementation

The maintained custom-layout code computes process-aware device and guard-ring geometry, including contact spacing and minimum ring dimensions. Models and technology integrations connect the kit to external simulators and layout tools. These operations are conventional; agent instruction files alone do not establish runtime AI. [Guard-ring implementation](#source-guard-ring) · [Tool and model coverage](#source-overview).

### Maintenance evidence

August 25, 2026 main integration includes technology-aware PCell/library lookup and netlist-import repairs. The November 10, 2026 first-parent main integration includes guard-ring generation and further device-geometry fixes. The checkpoints are default-branch integrations, rather than unmerged development-branch work. [Earlier integration](#source-maintenance-earlier) · [Activity checkpoint](#source-activity) · [Retained geometry](#source-guard-ring).

### Development provenance

The SG13CMOS5L Xschem integration commit credits Claude through an Anthropic co-author trailer. Beyond copied symbols and schematic links, its diff adds executable Tcl for selecting primitive, subcircuit or custom views and resolving a custom schematic with fallback. The commit is an ancestor of the reviewed main head, which retains these procedures; the label is based on that code, not static PDK data or agent instructions. [Credited integration](#source-dev-hierarchy) · [Retained Tcl](#source-hierarchy).

### Selection boundary

The distinct contribution is maintained process-specific BiCMOS/CMOS custom-layout code and runnable model integration beyond generic editors, extractors and layout frameworks. Source inspection supports this entry; electrical accuracy, DRC/LVS closure and silicon qualification were not independently reproduced. [Kit boundary](#source-overview) · [Executable geometry](#source-guard-ring).
