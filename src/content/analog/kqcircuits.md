---
name: "KQCircuits"
aliases: ["KQC"]
description: "KLayout Python library for superconducting microwave components, chip and mask layout, connectivity extraction and electromagnetic simulation workflows. Supports Elmer and commercial solver integrations, with separate setup and licensing requirements for the chosen solver."
scope:
  simulation:
    ai: false
  layout:
    ai: false
access: "GPL-3.0-or-later source; requires KLayout with Python or its standalone Python module and project dependencies. Simulation requires a configured backend such as Elmer; Ansys HFSS/Q3D and Sonnet workflows additionally require the corresponding proprietary installations and licenses."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical KQCircuits repository"
    url: "https://github.com/iqm-finland/KQCircuits"
    purpose: code
  - id: official
    title: "KQCircuits documentation"
    url: "https://iqm-finland.github.io/KQCircuits/"
    purpose: official
  - id: license
    title: "Project overview, IQM development and GPL-3.0-or-later grant"
    url: "https://github.com/iqm-finland/KQCircuits/blob/d77850f6fdeda0cc77ed643f7608c7a335813903/README.rst"
  - id: activity
    title: "ElmerWorkflow configuration, execution and Slurm integration"
    url: "https://github.com/iqm-finland/KQCircuits/commit/565e0c032c00698412f1bfb2d2073b4b3b2f2f4e"
  - id: maintenance-earlier
    title: "Floating-element support in netlist extraction"
    url: "https://github.com/iqm-finland/KQCircuits/commit/b0ae60f8be3ff85e02e3bf72c36395e9b0603dff"
---

### Scope and limits

Layout covers microwave and superconducting PCells, chip and mask geometry, and connectivity extraction. Simulation covers exporting and executing electromagnetic workflows with supported backends. The reviewed operations are conventional; solver availability, material assumptions and process rules remain requirements of each design. [Workflow documentation](#source-official).

### Implementation

The KLayout Python library assembles parameterized elements into multilayer chip and mask layouts and provides netlist extraction and simulation preparation. Elmer and commercial EM integrations connect geometry to electrical evaluation. GPL-3.0-or-later licensing of KQCircuits does not supply licenses for proprietary solver backends. [Canonical implementation](#source-code) · [Project overview and license](#source-license).

### Maintenance evidence

The September 21, 2026 checkpoint adds floating-element support to netlist extraction. The November 26, 2026 checkpoint implements `ElmerWorkflow`, including validated configuration, exported settings, parallel execution and Slurm handling. Both are verified first-parent checkpoints on `main`; their dates are UTC committer dates and do not independently establish when the changes landed. [Earlier extraction change](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The project explicitly identifies IQM as its developer. No Golden Company relation is added because IQM is absent from the reviewed Company set. The reviewed sources do not verify credited AI implementation retained in executable code, so development provenance remains unclassified rather than asserting human-only authorship. [Project development statement](#source-license).

### Selection boundary

KQCircuits combines a maintained microwave layout library with connectivity extraction and executable EM workflows. Its reusable geometry and simulation machinery supports a separate entry alongside generic layout frameworks. Physical verification, solver convergence and fabricated-device performance were not independently reproduced for this article. [Implementation](#source-code) · [Documented workflows](#source-official).
