---
name: "mflowgen"
aliases: []
description: "Flow generator that turns parameterized graphs of isolated implementation steps into Make or Ninja builds for synthesis, simulation and physical design. Explicit artifact dependencies, parameter expansion and node assertions support reusable ASIC/FPGA experiments; each flow still requires its selected tools and technology data."
scope:
  synthesis:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
access: "BSD-3-Clause Python source requiring its Python dependencies and a supported Make or Ninja build environment. Flow nodes require separately installed EDA tools and an appropriate design kit; commercial licenses, libraries and PDK access depend on the chosen flow."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: "code"
    title: "Canonical mflowgen repository"
    url: "https://github.com/mflowgen/mflowgen"
    purpose: code
  - id: "official"
    title: "mflowgen graph, node and build documentation"
    url: "https://mflowgen.readthedocs.io/en/latest/"
    purpose: official
  - id: "activity"
    title: "Fix placement padding for multiple cell patterns"
    url: "https://github.com/mflowgen/mflowgen/commit/369af902b4de4f2834e40e1c49796a7b0052674c"
  - id: "maintenance-earlier"
    title: "Repair Calibre and Innovus integration"
    url: "https://github.com/mflowgen/mflowgen/commit/7c656b22f04d0fe00641f5d4b8c818de6f1d79e1"
---

### Scope and limits

Synthesis, Verification and Layout cover reusable nodes for synthesis, simulation, placement, clock-tree synthesis, routing and signoff. Actual execution depends on the graph, its design kit and installed tools. Generic graph construction alone is not the basis for these stages; the reviewed EDA nodes provide the implemented workflows. [Public flow nodes](#source-code) · [Flow documentation](#source-official).

### Implementation

A Python graph API connects nodes through declared input and output artifacts and expands parameters into separate builds. Generated Make/Ninja files execute isolated steps, with preconditions and postconditions checking node behavior. These dependency, sweep and assertion mechanisms are conventional and do not establish AI-driven decisions. [Graph and build model](#source-official).

### Maintenance evidence

Earlier Calibre–Innovus integration repairs are followed by the June 18, 2026 default-branch fix for placement padding across multiple cell patterns. The changes address distinct tool-integration and physical-configuration problems, providing maintenance evidence beyond the first usable generator. The dated checkpoint uses the reviewed first-parent UTC committer date. [Integration repair](#source-maintenance-earlier) · [Padding repair](#source-activity).

### Development provenance

The reviewed sources do not establish a credited retained AI code contribution. No development badge is assigned, without asserting that private AI use was absent. Tool integrations and design-space exploration terminology do not independently establish software-development provenance. [Project source](#source-code) · [Reviewed maintenance](#source-activity).

### Selection boundary

The reusable contribution is an explicit graph and artifact model for composing implementation experiments, with parameter expansion and node assertions. This offers a distinct flow-authoring choice alongside SiliconCompiler. Source review supports the entry; complete builds and reported physical results were not independently reproduced. [Graph interface and examples](#source-official) · [Implementation](#source-code).
