---
name: "GDSFactory SKY130"
aliases: ["skywater130","sky130"]
description: "SKY130-specific Python PCells and routing generate custom CMOS layouts with multifinger MOS devices, shared source/drain geometry, wells and guard rings. The public MIT source currently requires proprietary gdsfactoryplus as a mandatory dependency, with vendor license/API-key access, so installation is not a wholly open toolchain."
scope:
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude-credited merged commit adds the executable layer-stack documentation generator and wires it into build targets. The reviewed main head retains the Python generator; the attribution concerns executable tooling, not documentation prose alone."
  sources: ["dev-layer-stack","layer-stack","build"]
  reviewedAt: "2026-12-06"
access: "MIT project source with mandatory proprietary gdsfactoryplus, doroutes and compatible GDSFactory dependencies. GDSFactory+ requires vendor license/API-key access; process data and external verification tools retain separate requirements."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: "code"
    title: "Canonical GDSFactory SKY130 repository"
    url: "https://github.com/gdsfactory/skywater130"
    purpose: code
  - id: "official"
    title: "Official GDSFactory SKY130 documentation"
    url: "https://gdsfactory.github.io/skywater130/"
    purpose: official
  - id: "dependencies"
    title: "Mandatory gdsfactoryplus and other package dependencies"
    url: "https://github.com/gdsfactory/skywater130/blob/c96f8e56423d11082493016812cffd4afb45c3c8/pyproject.toml"
  - id: "licensing"
    title: "GDSFactory+ vendor licensing and API-key requirements"
    url: "https://www.gdsfactory.com/plus/v2/faq/"
  - id: "devices"
    title: "Multifinger MOS geometry, shared diffusion and guard-ring options"
    url: "https://github.com/gdsfactory/skywater130/blob/c96f8e56423d11082493016812cffd4afb45c3c8/sky130/pcells/mosfets.py"
  - id: "dev-layer-stack"
    title: "Claude-credited executable layer-stack generator integration"
    url: "https://github.com/gdsfactory/skywater130/commit/9a16d3fa1d31f6b0caeaeba443a099da8059befc"
  - id: "layer-stack"
    title: "Retained layer-stack extraction and SVG/JavaScript generator"
    url: "https://github.com/gdsfactory/skywater130/blob/c96f8e56423d11082493016812cffd4afb45c3c8/.github/write_layer_stack.py"
  - id: "build"
    title: "Documentation build targets invoking the generator"
    url: "https://github.com/gdsfactory/skywater130/blob/c96f8e56423d11082493016812cffd4afb45c3c8/Makefile"
  - id: "activity"
    title: "Repair routing strategies that produced no route geometry"
    url: "https://github.com/gdsfactory/skywater130/commit/21f1383543b5b7dc5bd917a6135884c726fff2af"
  - id: "maintenance-earlier"
    title: "Repair wire-corner radius geometry"
    url: "https://github.com/gdsfactory/skywater130/commit/190b87f0f56e7880d2efdfbd73ef79d27211ea7b"
---

### Scope and limits

Layout covers process-specific custom device geometry and metal routing. The package declares gdsfactoryplus as a mandatory dependency; its vendor requires license/API-key access, so public MIT source does not establish a wholly open installation stack. The generic vendor's AI features are not attributed to these PCells. [Dependency declaration](#source-dependencies) · [Vendor access terms](#source-licensing) · [Device implementation](#source-devices).

### Implementation

The MOS generators compute process-specific multifinger geometry, source/drain sharing, wells, contacts and guard-ring options. Routing maintenance fixes cell registration, coordinate conversion and waypoint handling; the checkpoint still records expected failures for some turning A* routes. These deterministic geometry operations support conventional Layout. [MOS implementation](#source-devices) · [Routing implementation and limits](#source-activity).

### Maintenance evidence

February 20, 2026 integration repairs wire-corner radius geometry. The October 12, 2026 first-parent main checkpoint repairs routing strategies that previously emitted no geometry, adds missing metal-route cells and tests route connectivity. Later documentation-tooling contributions do not replace this verified physical-layout activity checkpoint. [Corner repair](#source-maintenance-earlier) · [Routing checkpoint](#source-activity).

### Development provenance

The layer-stack generator commit explicitly credits Claude through Anthropic co-author trailers. Its diff adds executable Python that extracts PDK stack/cross-section data and generates interactive SVG/JavaScript, plus build targets that invoke it. The commit is an ancestor of the reviewed main head, which retains the generator and invocation; executable documentation tooling qualifies independently of prose-only changes. [Attributed diff](#source-dev-layer-stack) · [Retained generator](#source-layer-stack) · [Build integration](#source-build).

### Selection boundary

The independently useful contribution is SKY130-specific device geometry and routing beyond the generic GDSFactory framework and the GF180 implementation. Source and dependency inspection support the entry; layout closure, vendor access and physical signoff were not independently exercised. [Device code](#source-devices) · [Routing evidence](#source-activity) · [Access boundary](#source-dependencies).
