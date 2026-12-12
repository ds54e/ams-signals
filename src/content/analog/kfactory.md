---
name: "kfactory"
aliases: ["KFactory"]
description: "KLayout-based Python framework for reusable photonic and electrical cells, ports, cross-sections, enclosures and routing. Provides optical and electrical bundle routing, including all-angle optical routes, as an independently usable layout implementation."
scope:
  layout:
    ai: false
access: "MIT Python package using KLayout's layout API and Python bindings. Physical designs require suitable layer, cross-section and process definitions; fabrication access and a foundry PDK are separate from the framework."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical kfactory repository"
    url: "https://github.com/gdsfactory/kfactory"
    purpose: code
  - id: routing
    title: "Optical and electrical routing overview"
    url: "https://github.com/gdsfactory/kfactory/blob/380796e9b38d8461869cc3e8e93d0f5aa3ff8c1c/docs/source/routing/overview.py"
    purpose: official
  - id: license
    title: "MIT license and copyright provenance"
    url: "https://github.com/gdsfactory/kfactory/blob/380796e9b38d8461869cc3e8e93d0f5aa3ff8c1c/LICENSE"
  - id: activity
    title: "Controlled cross-section mismatch handling and connection validation"
    url: "https://github.com/gdsfactory/kfactory/commit/1eb1603b90776428d96c8ded77b9d2c093700ef5"
  - id: maintenance-earlier
    title: "Mirrored-port instance connection repair with regression coverage"
    url: "https://github.com/gdsfactory/kfactory/commit/750d1e1ad668528fdfc1faa603a99b0e21c5eb70"
---

### Scope and limits

Layout covers cell construction, port connections, cross-sections, enclosures and optical or electrical routing. The reviewed operations use conventional geometry and routing algorithms. Process definitions and fabrication constraints must be supplied for the intended technology; framework support alone does not establish a manufacturable design. [Routing coverage](#source-routing).

### Implementation

The Python implementation builds reusable cell and connection abstractions on KLayout. Electrical and optical bundle routers, including all-angle optical routing, provide usable layout operations independently of higher-level frameworks that depend on kfactory. The code is distributed under MIT terms. [Canonical implementation](#source-code) · [Routing examples](#source-routing) · [License](#source-license).

### Maintenance evidence

The October 11, 2026 checkpoint fixes instance connections when the moving port is mirrored and adds regression coverage. The October 16, 2026 checkpoint adds controlled handling of cross-section mismatches and connection validation. These are verified first-parent checkpoints on `main`; their dates are UTC committer dates and do not establish exact landing times. [Earlier connection repair](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The reviewed sources do not establish credited AI-generated executable code retained in kfactory. No development-provenance classification is assigned, and omission does not imply exclusively human development. PsiQuantum appears in the copyright provenance, but no Golden Company relation is recorded for it. [Implementation](#source-code) · [Copyright provenance](#source-license).

### Selection boundary

kfactory supplies its own maintained layout and routing implementation even though GDSFactory uses it as a dependency. That independently usable cell-and-port framework supports a separate entry. Routing behavior and fabrication suitability were not independently reproduced in this review. [Implementation boundary](#source-code) · [Routing entry points](#source-routing).
