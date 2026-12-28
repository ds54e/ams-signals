---
name: DeviceLayout.jl
aliases:
  - DeviceLayout
description: Julia CAD framework for superconducting and quantum microwave integrated circuits, combining schematic-driven layout assembly, curvilinear waveguide routing, polygon clipping, layout rule checks and GDSII/DXF export. Generates OpenCASCADE and Gmsh 3D solid models with design velocities and mesh morphing for downstream solvers; requires external EM tools for field simulation.
scope:
  layout:
    ai: false
access: MIT-licensed Julia package developed at the AWS Center for Quantum Computing. Requires a Julia runtime, Gmsh and OpenCASCADE dependencies for 3D solid modeling, and external electromagnetic solvers such as Palace for field simulation.
addedAt: '2026-12-28'
reviewedAt: '2026-12-28'
relations:
  - company: amazon
    kind: developed-by
    source: readme
sources:
  - id: code
    title: Canonical DeviceLayout.jl implementation
    url: https://github.com/aws-cqc/DeviceLayout.jl
    purpose: code
  - id: website
    title: Official DeviceLayout.jl documentation
    url: https://aws-cqc.github.io/DeviceLayout.jl
    purpose: official
  - id: readme
    title: Package overview and AWS Center for Quantum Computing attribution
    url: https://github.com/aws-cqc/DeviceLayout.jl/blob/e35566fca3bc005de4fbff4c93046572d9dc2038/README.md
  - id: license
    title: MIT license and Amazon copyright notice
    url: https://github.com/aws-cqc/DeviceLayout.jl/blob/e35566fca3bc005de4fbff4c93046572d9dc2038/LICENSE.md
  - id: activity
    title: Scratch-model placement for moved XAO solid-model imports
    url: https://github.com/aws-cqc/DeviceLayout.jl/commit/e35566fca3bc005de4fbff4c93046572d9dc2038
  - id: design-velocities
    title: SolidModel design velocities and mesh morphing integration
    url: https://github.com/aws-cqc/DeviceLayout.jl/commit/1317912664532794f46c6e13b9c28858c711ea38
  - id: earlier-offset-reverse
    title: Offset-segment reverse methods for curvilinear path layout
    url: https://github.com/aws-cqc/DeviceLayout.jl/commit/2c860ce71ed7e288ff2adfe8b53de2e91e1846a6
  - id: schematic-layout
    title: Schematic-driven layout graph and component assembly
    url: https://github.com/aws-cqc/DeviceLayout.jl/blob/e35566fca3bc005de4fbff4c93046572d9dc2038/src/schematics/SchematicDrivenLayout.jl
  - id: layout-checks
    title: Geometry and layout rule checking module
    url: https://github.com/aws-cqc/DeviceLayout.jl/blob/e35566fca3bc005de4fbff4c93046572d9dc2038/src/schematics/check.jl
  - id: channel-autorouter
    title: Planar channel autorouter for microwave traces
    url: https://github.com/aws-cqc/DeviceLayout.jl/blob/e35566fca3bc005de4fbff4c93046572d9dc2038/src/paths/channel_autorouter.jl
  - id: gds-backend
    title: GDSII layout export backend
    url: https://github.com/aws-cqc/DeviceLayout.jl/blob/e35566fca3bc005de4fbff4c93046572d9dc2038/src/backends/gds.jl
  - id: solid-models
    title: OpenCASCADE and Gmsh 3D solid-model generation
    url: https://github.com/aws-cqc/DeviceLayout.jl/blob/e35566fca3bc005de4fbff4c93046572d9dc2038/src/solidmodels/solidmodels.jl
  - id: mesh-morphing
    title: 3D mesh morphing support for downstream sensitivity studies
    url: https://github.com/aws-cqc/DeviceLayout.jl/blob/e35566fca3bc005de4fbff4c93046572d9dc2038/src/solidmodels/morph.jl
---

### Scope and limits

Layout covers deterministic 2D planar and curvilinear layout generation, schematic-driven component placement, channel autorouting, Clipper2 polygon operations, layout rule checks (`check!`), GDSII/DXF export and 3D OpenCASCADE/Gmsh solid-model preparation for quantum and superconducting microwave integrated circuits. `SchematicDrivenLayout` uses connectivity graphs specifically to place, route, check and render physical layouts rather than performing SPICE netlisting, sizing or electrical optimization, so it stays within Layout rather than adding Design. Preparing 3D solid models, design velocities and mesh morphs feeds external electromagnetic solvers such as AWS Palace without implementing field simulation itself. All geometry, routing and morphing operations are conventional; repository agent-instruction files do not establish runtime AI. [Overview](#source-readme) · [Schematic layout](#source-schematic-layout) · [Layout checks](#source-layout-checks) · [Solid models](#source-solid-models).

Using 3D solid-model generation and mesh morphing requires external Gmsh and OpenCASCADE binaries, and electromagnetic analysis requires an external solver. Static source review did not build meshes, execute downstream solves or verify tapeout flows. [License](#source-license) · [Documentation](#source-website).

### Implementation

The Julia package organizes planar path rendering (coplanar waveguides, tapers, BSplines and channel autorouting), Clipper2 polygon boolean/offsetting and GDSII/DXF backends alongside `SchematicDrivenLayout` component-variant graphs and rule checks. Its `solidmodels` subsystem translates planar layouts into 3D OpenCASCADE/Gmsh geometry with design velocities and mesh morphing for downstream parameter studies. [Channel autorouter](#source-channel-autorouter) · [GDSII backend](#source-gds-backend) · [Solid models](#source-solid-models) · [Mesh morphing](#source-mesh-morphing).

### Maintenance evidence

First-parent `main` history spans all twelve months of 2026 with sustained engineering across planar routing, schematic-driven assembly and 3D solid modeling. The March 31, 2026 checkpoint (`2c860ce71ed7e288ff2adfe8b53de2e91e1846a6`) adds reverse methods for offset segments in PR 186. On December 14, 2026, first-parent merges introduce SolidModel design velocities and mesh morphing (`1317912664532794f46c6e13b9c28858c711ea38`, PR 373) followed by the latest reviewed meaningful checkpoint `e35566fca3bc005de4fbff4c93046572d9dc2038` (2026-12-14T18:01:12Z, PR 419), which isolates moved `.xao` imports in a scratch model. [Earlier path checkpoint](#source-earlier-offset-reverse) · [Design velocities](#source-design-velocities) · [Latest meaningful checkpoint](#source-activity).

### Development provenance

No `AI-ASSISTED` label is assigned. History review identified only a March 24, 2026 Claude-coauthored PR modifying docstrings across 22 source files with no runtime behavior changes and a July 2026 `.gitignore` edit, neither of which qualifies as retained executable code under the shared provenance policy. [Canonical implementation](#source-code).

### Selection boundary

DeviceLayout.jl complements Python/KLayout superconducting-IC layout tools and external finite-element solvers with a native Julia schematic-driven layout, curvilinear microwave routing and Gmsh/OpenCASCADE mesh-morphing workflow. The README and MIT license explicitly attribute development to the AWS Center for Quantum Computing (Amazon), grounding the `developed-by` company relation. [Overview](#source-readme) · [License](#source-license).
