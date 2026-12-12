---
name: "Luxtelligence PDK"
aliases: ["lxt_pdk_gf", "LXT PDK"]
description: "Public lithium-tantalate and lithium-niobate photonic PDK with optical/electrical layout building blocks and executable frequency-domain compact models for GDSFactory. It provides a sample of the foundry offering; advanced blocks, geometry variations and DRC runsets require separate access, and compact models approximate component behavior."
scope:
  simulation: { ai: false }
  layout: { ai: false }
access: "MIT public source with Python/GDSFactory dependencies. The public kit is a sample; advanced foundry building blocks, geometry variants and process-specific DRC runsets require separate access."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical Luxtelligence GDSFactory PDK implementation"
    url: "https://github.com/Luxtelligence/lxt_pdk_gf"
    purpose: code
  - id: official
    title: "Luxtelligence PDK component and model documentation"
    url: "https://luxtelligence.github.io/lxt_pdk_gf/"
    purpose: official
  - id: activity
    title: "June 1 Mach-Zehnder length-imbalance parameter correction"
    url: "https://github.com/Luxtelligence/lxt_pdk_gf/commit/d16db6a4882657feb1ce696c16c604ff6cb7ccfa"
  - id: maintenance-earlier
    title: "April 16 RF termination geometry correction"
    url: "https://github.com/Luxtelligence/lxt_pdk_gf/commit/fdd563bfa8b05e5480bc12d8de52cffcea277ef3"
relations: []
---

### Scope and limits

Simulation covers executable frequency-domain compact models of the photonic components; Layout covers optical and electrical building-block geometry for lithium-tantalate and lithium-niobate processes. The open implementation is explicitly a sample of the foundry offering. Advanced components, variations on standard geometry and process-specific DRC runsets require separate access. Compact models approximate component behavior and do not establish complete foundry validation. [Public scope and access](#source-code) · [Component documentation](#source-official).

### Implementation

The GDSFactory PDK pairs reusable physical component definitions with compact circuit models, providing process-specific optical and electrical building blocks. Mach-Zehnder path-imbalance handling and RF termination geometry are concrete maintained operations. This process implementation supplies a distinct layer above the generic layout framework; its model evaluation and geometry generation are conventional, with no verified runtime model-driven AI operation. [Implementation](#source-code) · [Mach-Zehnder correction](#source-activity) · [RF geometry correction](#source-maintenance-earlier).

### Maintenance evidence

The April 16, 2026 main first-parent commit at 16:06:00 UTC corrects RF termination geometry. The June 1 checkpoint at 20:45:11 UTC repairs Mach-Zehnder length-imbalance parameter handling. These technical corrections from separate periods support lower-frequency maintenance and fall within the reviewed annual freshness window and displayed 2026 activity months. They do not imply a December update or a broader release. Dates are UTC committer dates. [Earlier maintenance](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

No qualifying public AI attribution paired with retained executable implementation was established, so no assisted-development label is assigned. Omission does not assert exclusively human development, and the software's development provenance is separate from its conventional Simulation and Layout scope. [Public implementation](#source-code).

### Selection boundary

The useful distinction is a publicly inspectable sample of process-specific electro-optic building blocks and frequency-domain models, with demonstrated parameter and geometry corrections. It complements GDSFactory and other photonic PDKs without representing the full foundry offering. Source inspection supports the described operations; model accuracy, DRC completeness and fabrication results were not independently reproduced. [Kit boundary](#source-code) · [Supported components and models](#source-official).
