---
name: SpiceGenTcl
description: Tcl-native circuit construction and simulation automation with editable device objects, netlist generation and numerical sizing workflows. It runs separately installed SPICE simulators and processes their outputs; supported backends and external simulator licenses constrain the available analyses.
scope:
  design:
    ai: false
  simulation:
    ai: false
access: MIT source; requires Tcl, simulator packages and their dependencies. LTspice has separate proprietary and platform terms.
addedAt: '2026-12-22'
reviewedAt: '2026-12-22'
sources:
- id: code
  title: Canonical SpiceGenTcl implementation
  url: https://github.com/georgtree/SpiceGenTcl
  purpose: code
- id: activity
  title: Build and simulator-test portability repairs
  url: https://github.com/georgtree/SpiceGenTcl/commit/352ea6099abb47f8ad413e26ceab07fb061b44fc
- id: maintenance-correctness
  title: Reviewed SpiceGenTcl technical maintenance
  url: https://github.com/georgtree/SpiceGenTcl/commit/0466faa628e011d6852ae0b6f8ff5a0f111865d4
- id: earlier-maintenance
  title: Earlier SpiceGenTcl correctness maintenance
  url: https://github.com/georgtree/SpiceGenTcl/commit/e8aa45cee7053ebbd92af029f27ee2d6d31ed6ec
- id: overview
  title: SpiceGenTcl workflow and operating requirements
  url: https://github.com/georgtree/SpiceGenTcl/blob/352ea6099abb47f8ad413e26ceab07fb061b44fc/README.md
- id: circuit-objects
  title: Circuit objects implementation
  url: https://github.com/georgtree/SpiceGenTcl/blob/352ea6099abb47f8ad413e26ceab07fb061b44fc/src/generalClasses.tcl
- id: inverter-optimization
  title: Inverter optimization implementation
  url: https://github.com/georgtree/SpiceGenTcl/blob/352ea6099abb47f8ad413e26ceab07fb061b44fc/examples/ngspice/advanced/inverter_optimization.tcl
- id: ngspice-backend
  title: Ngspice backend implementation
  url: https://github.com/georgtree/SpiceGenTcl/blob/352ea6099abb47f8ad413e26ceab07fb061b44fc/src/ngspice/specSimulatorClassesNgspice.tcl
---

### Scope and limits

Requires Tcl and separately installed simulator/dependency packages. LTspice remains proprietary and platform-dependent. Numerical optimization is conventional, not AI. No Layout stage; no independent electrical-accuracy or performance reproduction. [Project requirements](#source-overview).

### Implementation

Design: circuit/device objects, pin and parameter operations and netlist assembly. [Implementation](#source-circuit-objects).

Design: transistor-width optimization with an executable electrical cost function; Simulation: runs ngspice and measures waveforms. [Implementation](#source-inverter-optimization).

Simulation: Batch.runAndRead executes ngspice and reads raw outputs; Shared supports the shared-library backend. [Implementation](#source-ngspice-backend).

### Maintenance evidence

November 30 maintenance preserves Tcl library paths under MSYS, avoids Wine installer hangs through direct MSI extraction and improves ngspice test diagnostics. The latest reviewed meaningful first-parent checkpoint is `352ea6099abb47f8ad413e26ceab07fb061b44fc`, committed 2026-11-30T23:26:41Z. [Activity checkpoint](#source-activity).

2026-08-11T19:33:39Z UTC committer checkpoint `e8aa45cee7053ebbd92af029f27ee2d6d31ed6ec`: Corrects actOnPin -get and actOnParam -get to return the underlying node/value instead of Tcl object references; adds regression tests. [Reviewed change](#source-earlier-maintenance).

2026-09-24T23:09:41Z UTC committer checkpoint `0466faa628e011d6852ae0b6f8ff5a0f111865d4`: Adds default destruction of previous RawFile objects plus an explicit -nocleanup option to simulator backends, with tests. [Reviewed change](#source-maintenance-correctness).

These are verified default-branch first-parent technical checkpoints; the pinned overview may include later changes. Source inspection does not independently reproduce electrical accuracy or performance.

### Development provenance

Reviewed public history and documentation did not establish a credited AI contribution to executable code. Omission of a label does not assert exclusively human development. [Canonical history](#source-code) · [Overview](#source-overview).

### Selection boundary

Reusable TclOO circuit construction, editing, optimization and multi-simulator execution. This is a substantive netlist object model and results-processing package, not a thin CLI/MCP adapter. Adds a Tcl-native alternative to the retained Python-oriented circuit automation tools. [Canonical implementation](#source-code).
