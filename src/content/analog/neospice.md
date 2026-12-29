---
name: neospice
description: "C++ SPICE engine with C++/Python analysis APIs and a browser Circuit Lab for editing analog and mixed-signal schematics, probes and saved projects. Version 0.3.0 adds XSPICE digital/analog mixed-signal simulation, the ngspice-47 default compact-model suite, TRNOISE/TRRANDOM and binned MOS; Verilog-A, CIDER, RF ports, .control scripts and .disto remain unimplemented."
scope:
  design:
    ai: false
  simulation:
    ai: false
access: "Public C++ source with PyPI beta wheels (v0.3.0, Python 3.10–3.14) for Linux x86_64/aarch64 and macOS 15+ Apple Silicon, plus the zero-install browser Circuit Lab; no Windows wheels are published, and macOS 14/Intel Macs require building from source."
addedAt: '2026-11-16'
reviewedAt: "2026-12-29"
sources:
- id: "official"
  title: "Official project website"
  url: "https://razorback16.github.io/neospice/"
  purpose: "official"
- id: code
  title: Canonical public implementation
  url: https://github.com/razorback16/neospice
  purpose: code
- id: readme
  title: Reviewed workflow and access boundaries
  url: https://github.com/razorback16/neospice/blob/0f1841250088d2de118c15e190aee2d2aa9aea28/README.md
- id: activity
  title: Reviewed first-parent integration of substantive implementation
  url: https://github.com/razorback16/neospice/commit/3783d5bf4b19d9bfc7373b1bc4acb3d8e8aeece7
- id: implementation
  title: Reviewed implementation and validation change
  url: https://github.com/razorback16/neospice/commit/3783d5bf4b19d9bfc7373b1bc4acb3d8e8aeece7
- id: retained
  title: Current implementation at review
  url: https://github.com/razorback16/neospice/blob/2b5e53234796bfabd6e4ac47d52c12732bb47e2c/src/parser/netlist_parser.cpp
- id: review-20261124-editor
  title: "Schematic document editing, persistence and netlist export"
  url: https://github.com/razorback16/neospice/blob/0f1841250088d2de118c15e190aee2d2aa9aea28/web/src/App.tsx
- id: review-20261124-capabilities
  title: "Current analysis and validation coverage"
  url: https://github.com/razorback16/neospice/blob/0f1841250088d2de118c15e190aee2d2aa9aea28/docs/capabilities.md
- id: release-0-3-0
  title: "neospice version 0.3.0 beta release with XSPICE mixed-signal and ngspice-47 models"
  url: https://github.com/razorback16/neospice/releases/tag/v0.3.0
- id: probe-param-fix
  title: "Keep node names in behavioral-source probes apart from parameters"
  url: https://github.com/razorback16/neospice/commit/f0e11b3e76dd987d9705b5cff929ebea358b9ed8
- id: maintenance-20261229
  title: "Add digital parts and nine examples to Circuit Lab"
  url: https://github.com/razorback16/neospice/commit/324e19214144beb23a8b285bd8a7af33b90a4afb
---

### Scope and limits

Design covers interactive schematic authoring, component/probe editing, project persistence and runnable netlist export in the browser Circuit Lab (now including digital gates, D flip-flops, switches and logic probes). Simulation covers conventional C++/Python/WASM SPICE execution, expanded in beta release `v0.3.0` to include XSPICE digital/analog code models, analog/digital bridges, PSpice `U` primitives, the default ngspice-47 compact-model suite (BSIM1/2/3/4, BSIM3SOI, SOI3, MESA, MOS6, HiSIM_HV 1.x, HICUM 2, URC/TXL/CPL lines, and self-heating VDMOS/diodes), `TRNOISE`/`TRRANDOM`, `.if` blocks and binned MOS models. Gradient/sensitivity APIs and future learned-solver plans remain conventional numerical tools or unshipped ideas, so Design and Simulation AI flags stay false and Layout is not assigned. [v0.3.0 release](#source-release-0-3-0) · [Editor implementation](#source-review-20261124-editor) · [Earlier coverage](#source-review-20261124-capabilities).

Version `0.3.0` remains a beta release (1.0 is reserved for stable APIs) with explicit boundaries: Verilog-A models, CIDER devices, RF ports, `.control` scripts and `.disto` are not implemented, the Python circuit builder lacks helper methods for XSPICE/digital/`U`/`Y`/`P` devices (requiring `parse` or `load`), external-code netlists (`d_process`/`d_cosim`) require explicit opt-in via `set_allow_external_code(True)`, and no Windows PyPI wheels are distributed. Published ngspice-47 comparisons cover documented matrices and test corpora rather than certifying universal equivalence. Code and release notes were inspected statically; no simulation or ngspice-47 comparison was independently rerun. [v0.3.0 release](#source-release-0-3-0) · [Workflow](#source-readme).

### Implementation

The C++ core exposes C++, Python and WebAssembly bindings alongside the browser Circuit Lab frontend (`web/src/`). Release `v0.3.0` migrates the default ngspice-47 device-model suite and event-driven XSPICE mixed-signal semantics into the engine, surfacing digital events via Python `events`/`transient_events` and rejecting previously ignored constructs such as `.control` blocks or unknown source parameters. Subsequent parser fixes in `src/parser/expression.cpp`, `netlist_parser.cpp` and `subcircuit_expand.cpp` prevent behavioral `E`/`G`/`B` probes (`v(...)`) from substituting same-named parameters, while the Circuit Lab update adds digital parts, logic traces, WebAssembly bindings and nine analog/mixed-signal gallery examples. [v0.3.0 release](#source-release-0-3-0) · [Probe parser fix](#source-probe-param-fix) · [Circuit Lab digital update](#source-maintenance-20261229) · [Retained parser](#source-retained).

### Maintenance evidence

Canonical `main` history advances from the earlier November 2026 parser and implementation checkpoint (`3783d5bf4b19d9bfc7373b1bc4acb3d8e8aeece7`) through the December 29, 2026 `v0.3.0` beta release (published 05:46:16Z) and two immediate post-release executable commits on `main` at 2026-12-29T06:33:27Z: `f0e11b3e76dd987d9705b5cff929ebea358b9ed8` (behavioral-source probe/parameter disambiguation and regression tests in `src/parser/` and `tests/devices/asrc/`) and the latest reviewed meaningful first-parent checkpoint `324e19214144beb23a8b285bd8a7af33b90a4afb`, adding digital parts, WASM bindings, nine gallery examples and browser/WASM tests to Circuit Lab. [Earlier integration](#source-activity) · [v0.3.0 release](#source-release-0-3-0) · [Probe parser fix](#source-probe-param-fix) · [Latest meaningful checkpoint](#source-maintenance-20261229).

### Development provenance

No `AI-ASSISTED` label is assigned. Both December 29 commits (`f0e11b3e76dd987d9705b5cff929ebea358b9ed8` and `324e19214144beb23a8b285bd8a7af33b90a4afb`) include a `Claude-Session` commit trailer pointing to a private Claude Code session identifier rather than an explicit AI co-author credit or publicly inspectable attribution record. Because the referenced session cannot be inspected to verify what executable code Claude authored versus human edits—and the catalog does not treat opaque `Claude-Session` trailers alone as verified AI-implementation credit—provenance remains unbadged pending clearer public attribution. [Probe parser fix](#source-probe-param-fix) · [Latest meaningful checkpoint](#source-maintenance-20261229).

### Selection boundary

neospice pairs a modern C++/Python SPICE engine carrying ngspice-47 compact models and XSPICE mixed-signal semantics with a zero-install WebAssembly Circuit Lab schematic editor, complementing standalone CLI simulators and schematic-only tools. Static review only; upstream ngspice-47 parity claims and KiCad operating-point experiments were not independently reproduced. [Canonical implementation](#source-code) · [Official website](#source-official).
