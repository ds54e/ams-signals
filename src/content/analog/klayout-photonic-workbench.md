---
name: "KLayout Photonic Workbench"
aliases: []
description: "KLayout extension for interactive photonic component placement, waveguide routing, path measurement and physical connectivity extraction. It requires editor mode; bundled General Photonics components do not establish foundry qualification, and connectivity extraction does not provide electrical simulation."
scope:
  layout:
    ai: false
access: "MPL-2.0 public source. Requires KLayout editor mode. Bundled General Photonics components are not evidence of foundry qualification. Netlist extraction and path measurement do not establish electrical Simulation or independent circuit Design."
addedAt: '2026-12-18'
reviewedAt: '2026-12-18'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: https://github.com/keikawa/klayout-photonic-workbench
    purpose: code
  - id: license
    title: "MPL-2.0 license"
    url: https://github.com/keikawa/klayout-photonic-workbench/blob/a4ae18d6e33b60e67df68913e5038969b9835661/LICENSE
  - id: activity
    title: "December 17 view-callback and UI/export error handling"
    url: https://github.com/keikawa/klayout-photonic-workbench/commit/470c3f1e05594aa1511392316ef23921ce406cbf
  - id: earlier-maintenance
    title: "December 12 persisted-route compatibility repair"
    url: https://github.com/keikawa/klayout-photonic-workbench/commit/174afe3cef8853a22a82efb76d6ca3874c24e353
  - id: release-02320
    title: "Photonic Workbench v0.23.20 release"
    url: https://github.com/keikawa/klayout-photonic-workbench/releases/tag/v0.23.20
  - id: release-02319
    title: "Photonic Workbench v0.23.19 release"
    url: https://github.com/keikawa/klayout-photonic-workbench/releases/tag/v0.23.19
  - id: release-02318
    title: "Photonic Workbench v0.23.18 release"
    url: https://github.com/keikawa/klayout-photonic-workbench/releases/tag/v0.23.18
  - id: waveguide-router
    title: "Interactive waveguide routing implementation"
    url: https://github.com/keikawa/klayout-photonic-workbench/blob/a4ae18d6e33b60e67df68913e5038969b9835661/package/python/photonic_workbench/router.py
  - id: route-planner
    title: "Photonic route planning implementation"
    url: https://github.com/keikawa/klayout-photonic-workbench/blob/a4ae18d6e33b60e67df68913e5038969b9835661/package/python/photonic_workbench/route_planner.py
  - id: connectivity-extractor
    title: "Physical connectivity extraction implementation"
    url: https://github.com/keikawa/klayout-photonic-workbench/blob/a4ae18d6e33b60e67df68913e5038969b9835661/package/python/photonic_workbench/extractor.py
---

### Scope and limits

The workbench provides conventional Layout operations inside KLayout and requires editor mode. Its bundled General Photonics components do not establish foundry qualification. Netlist extraction and path measurement describe physical connectivity; they do not establish electrical Simulation or independent circuit Design. No EDA or model run was independently reproduced. [Implementation](#source-code) · [Connectivity extraction](#source-connectivity-extractor) · [MPL-2.0 license](#source-license).

### Implementation

Interactive component placement and PCell geometry connect to waveguide routing and route planning. The extractor derives physical connectivity from the resulting layout. No model inference was established in these operations. [Waveguide router](#source-waveguide-router) · [Route planner](#source-route-planner) · [Connectivity extractor](#source-connectivity-extractor).

### Maintenance evidence

The December 12, 2026 checkpoint restores persisted route names and compatibility with v0.23.17 designs. On December 17, 2026, the later first-parent checkpoint detaches stale view callbacks and handles runtime failures in UI and export operations. The subsequent head changes release-version metadata only. [Persistence repair](#source-earlier-maintenance) · [Callback and error-handling repair](#source-activity).

Version 0.23.18 was published on December 12, 2026; v0.23.19 and v0.23.20 followed on December 17, 2026. [Version 0.23.18](#source-release-02318) · [Version 0.23.19](#source-release-02319) · [Version 0.23.20](#source-release-02320).

### Development provenance

Reviewed commit credits and project disclosures did not establish a credited, retained executable AI contribution. Runtime-AI references, agent configuration and Dependabot coauthors alone do not establish that provenance. [Public implementation](#source-code).

### Selection boundary

The project adds an interactive photonic placement, waveguide-routing and connectivity workflow to KLayout. Its scope is physical layout preparation and inspection, with process qualification remaining separate. [Routing](#source-waveguide-router) · [Extraction](#source-connectivity-extractor).
