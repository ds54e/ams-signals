---
name: "Coriolis"
aliases: []
description: "ASIC implementation environment combining the Hurricane design database, Etesian placement, Katana routing and Python flow automation. Supported Verilog/SystemVerilog synthesis through Yosys and simulation through Icarus complement its Alliance heritage, with external tools and suitable technology data required for a usable flow."
scope:
  synthesis:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
access: "GPL-2.0 project with component-specific terms, including LGPL Hurricane and Apache-2.0 LEF/DEF drivers. Requires its C++/Python environment, external synthesis/simulation tools and compatible technology data."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: "code"
    title: "Canonical Coriolis repository"
    url: "https://github.com/lip6/coriolis"
    purpose: code
  - id: "official"
    title: "Official Coriolis project website"
    url: "https://coriolis.lip6.fr/"
    purpose: official
  - id: "synthesis"
    title: "Implemented Verilog/SystemVerilog Yosys flow"
    url: "https://github.com/lip6/coriolis/blob/e162797da8ad7a6efe2ea88f7b35266f4cb84c44/cumulus/src/designflow/yosys.py"
  - id: "simulation"
    title: "Implemented Icarus compilation and simulation tasks"
    url: "https://github.com/lip6/coriolis/blob/e162797da8ad7a6efe2ea88f7b35266f4cb84c44/cumulus/src/designflow/iverilog.py"
  - id: "history"
    title: "Reviewed default-branch history"
    url: "https://github.com/lip6/coriolis/commits/e162797da8ad7a6efe2ea88f7b35266f4cb84c44"
  - id: "activity"
    title: "Fix routing-constraint nondeterminism"
    url: "https://github.com/lip6/coriolis/commit/acb20014efe11071f3f80752d5ec76f676119c1a"
  - id: "maintenance-earlier"
    title: "Separate Verilog and Alliance VHDL design flows"
    url: "https://github.com/lip6/coriolis/commit/355924db03f6829b7a9d05becd01edac20203bb0"
---

### Scope and limits

Synthesis covers the supported Yosys flow; Verification covers Icarus compilation and simulation; Layout covers the Coriolis placement and routing environment. The Verilog/SystemVerilog implementation is explicit, so Alliance/VHDL heritage does not define its language boundary. [Synthesis adapter](#source-synthesis) · [Simulation adapter](#source-simulation) · [Project architecture](#source-official).

### Implementation

Python flow tasks configure Yosys source loading, technology libraries and netlist outputs, while the Icarus task invokes both iverilog and vvp. Hurricane supplies the physical database for the Etesian/Katana implementation environment. These inspected operations use conventional algorithms and tool execution. [Yosys tasks](#source-synthesis) · [Icarus tasks](#source-simulation) · [Backend environment](#source-official).

### Maintenance evidence

August 19, 2026 work disentangles Verilog and Alliance VHDL handling across catalog, naming and netlist paths. The December 5, 2026 first-parent main checkpoint sorts supporting contacts by stable IDs rather than pointers to repair routing-constraint nondeterminism. [Language-flow changes](#source-maintenance-earlier) · [Routing repair](#source-activity).

### Development provenance

Review of recent default-branch commit messages and trailers, the cited technical diffs, and AI-attribution commit/merged-PR searches did not establish a credited retained AI code contribution. No development label is assigned; this is a limit of public evidence, not a claim of exclusively human authorship. [Reviewed history](#source-history) · [Technical checkpoint](#source-activity).

### Selection boundary

Coriolis adds an independently usable placement/routing engine and programmable database environment alongside OpenROAD-based flows. Selection rests on source and maintenance review; synthesis, simulation and place-and-route results were not independently reproduced. [Project architecture](#source-official) · [Implemented flow](#source-synthesis).
