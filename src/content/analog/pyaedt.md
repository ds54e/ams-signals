---
name: "PyAEDT"
aliases: ["pyaedt"]
description: "Python API for circuit construction, Nexxim and Twin Builder analysis, HFSS electromagnetic simulation, Q3D extraction and HFSS 3D Layout automation. These solver workflows require proprietary Ansys Electronics Desktop installations and licenses."
scope:
  design:
    ai: false
  simulation:
    ai: false
  layout:
    ai: false
access: "MIT Python client implementation; requires a compatible Python environment and a licensed proprietary Ansys Electronics Desktop installation for the selected circuit, electromagnetic, extraction or layout workflow. Remote workflows also require the documented AEDT gRPC connection configuration."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
relations:
  - { company: synopsys, kind: organization-named-in-source, source: license }
sources:
  - id: code
    title: "Canonical PyAEDT repository"
    url: "https://github.com/ansys/pyaedt"
    purpose: code
  - id: official
    title: "PyAEDT stable documentation"
    url: "https://aedt.docs.pyansys.com/version/stable/"
    purpose: official
  - id: license
    title: "MIT license and copyright statement naming Synopsys and ANSYS"
    url: "https://github.com/ansys/pyaedt/blob/48df2f8153cd121857e19cfc116a11368bce7add/LICENSE"
  - id: activity
    title: "AMI contour-eye symbol-error-rate options and report-context handling"
    url: "https://github.com/ansys/pyaedt/commit/f5cdbff1943bd8227f4db4fe287e1ba4c9b88fb1"
  - id: maintenance-earlier
    title: "Remote gRPC connection validation and port requirement repairs"
    url: "https://github.com/ansys/pyaedt/commit/70188ec9bd21c8ed3a1a358818f770d6c30d53a4"
---

### Scope and limits

Design covers circuit construction; Simulation covers supported circuit and electromagnetic analyses; Layout covers dedicated extraction and HFSS 3D Layout operations. The reviewed operations are conventional. Generic CLI-agent guidance does not establish stage-specific runtime AI, and the open client license does not provide the proprietary solvers. [Documented operations](#source-official) · [License](#source-license).

### Implementation

The Python API exposes engineering operations across Nexxim, Twin Builder, HFSS, Q3D and HFSS 3D Layout, with maintained connection, setup and report handling. It supplies a substantial implementation and tests around AEDT workflows. Users must match the client and Python environment to their installed AEDT release and available solver licenses. [Canonical implementation](#source-code) · [Compatibility and usage](#source-official).

### Maintenance evidence

The December 3, 2026 checkpoint fixes remote gRPC connection validation and port requirements. The December 9, 2026 checkpoint implements symbol-error-rate options and report-context handling for AMI contour-eye reports. Both are verified first-parent checkpoints on `main`; their UTC committer dates are evidence of repository history rather than independently confirmed landing timestamps. [Earlier connection repair](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The license copyright statement names Synopsys and ANSYS. The Synopsys relation records that explicit mention without assigning a broader development or maintenance role. The reviewed evidence does not establish a credited AI contribution to retained executable code, so no development-provenance classification is assigned. [Copyright evidence](#source-license) · [Implementation](#source-code).

### Selection boundary

The contribution is a maintained engineering API for circuit, electromagnetic, extraction and layout automation with reusable setup and reporting logic. Its usability depends on external AEDT installations and licenses. Solver runs, remote connections and numerical results were not independently reproduced for this article. [Workflow and access boundary](#source-official).
