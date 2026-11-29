---
name: OpenVLSI
aliases: ["ICE"]
description: "IC design environment (formerly ICE) with schematic capture, layout, ngspice and Python procedural geometry. Its shared C++ core supports native hierarchical GDSII/OASIS interchange and LVS against drawn schematics or text SPICE; SystemVerilog comparisons are port-level only. Formats and APIs can still change without migration support."
scope:
  design:
    ai: false
  simulation:
    ai: false
  layout:
    ai: false
access: MIT-licensed source on the default main branch; source builds and compatible PDK/simulator dependencies are required.
addedAt: '2026-11-16'
reviewedAt: '2026-11-29'
sources:
- id: code
  title: Canonical OpenVLSI repository (formerly ldapx/ice)
  url: https://github.com/openvlsi/openvlsi
  purpose: code
- id: readme
  title: Reviewed workflow and access boundaries
  url: https://github.com/openvlsi/openvlsi/blob/1005261b1436fb74371732225b72144a0677eccb/README.md
- id: earlier-dev-activity
  title: "Hierarchical SPICE/HDL composition and netlist LVS regression tests (prior dev branch)"
  url: https://github.com/openvlsi/openvlsi/commit/e222cf370632a85bfdb5b64b4577e48c85a97524
- id: implementation
  title: "Native hierarchical GDSII/OASIS implementation and tests"
  url: https://github.com/openvlsi/openvlsi/commit/82110557bf00d5ce170aef26ef936b177727f046
- id: retained
  title: Current implementation at review
  url: https://github.com/openvlsi/openvlsi/blob/1005261b1436fb74371732225b72144a0677eccb/src/icelib/operations.cpp
- id: activity
  title: "Edit schematic icons in an embedded tab on main"
  url: https://github.com/openvlsi/openvlsi/commit/5cb1bde424537010f7105fa30c50d6d5eb3cd8e9
---

### Implementation

Recent hierarchical port-name netlisting and PDK initialization fixes include core regression tests. The repository renamed and moved from `ldapx/ice` (`dev`) to `openvlsi/openvlsi` (`main`) under the same GitHub repository identity (`1409348397`); development capability is not presented as a stable release. [Workflow](#source-readme) · [Implementation change](#source-implementation) · [Retained code](#source-retained).

### Scope and limits

Canonical default-branch history was checked, including first-parent integration of the reviewed implementation. Activity capture is separate from this substantive review. Code and tests were inspected; upstream EDA runs, benchmark results and numerical accuracy were not independently reproduced. [Prior dev integration](#source-earlier-dev-activity).

### Maintenance evidence

Reviewed November 19, 2026. The development line natively imports and exports hierarchical GDSII and OASIS without KLayout or an intermediate GDS file. GDSII references outside the internal orthogonal/mirror transform model flatten on import with a warning. The LVS comparator accepts recursively flattened SPICE subcircuits and checks HDL module ports, not functional equivalence. Source and regression cases were inspected, not independently executed. [Interchange](#source-implementation) · [Composition and LVS](#source-earlier-dev-activity).

Reviewed November 29, 2026. Following the rename from ICE to OpenVLSI (`openvlsi/openvlsi`, default branch `main`), November 27 landed schematic icon editing in an embedded tab alongside layout device-binding validation fixes and OpenROAD source-path capture repairs. [November 27 update](#source-activity).
