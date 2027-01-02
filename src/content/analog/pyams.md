---
name: PyAMS
aliases: []
description: Python environment for analog behavioral modeling, schematic authoring and electrical simulation with binary digital signals and analog/digital interfaces. Versions 1.0.0 through 1.2.0 and subsequent main updates add voltage-domain nonlinear, PID and transfer-function control blocks plus live display widgets and meter symbols; timestep-dependent accuracy, unfiltered PID derivative action and absent full X/Z semantics limit coverage.
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: The originally credited Claude Sonnet 5.5 repair adds executable VS Code extension guards against polluted Python paths in src/vscode-extension/librarySync.js. Following a December 28 history rewrite onto main (a5312c20), the guard code remains retained; attribution concerns the extension component, not the entire solver.
  sources:
    - ai-change
    - library-sync
  reviewedAt: '2027-01-02'
access: Public Python source under the current MIT license; use the repository setup for current models, simulation and editor integration. The hosted manual predates some implemented features.
addedAt: '2026-12-12'
reviewedAt: '2027-01-02'
sources:
  - id: code
    title: Canonical PyAMS implementation and integrated editor extension
    url: https://github.com/d-fathi/PyAMS
    purpose: code
  - id: official
    title: PyAMS modeling and simulation documentation
    url: https://pyams-lib.readthedocs.io/en/latest/
    purpose: official
  - id: license
    title: Current PyAMS MIT license
    url: https://github.com/d-fathi/PyAMS/blob/main/LICENSE
  - id: activity
    title: January 1 live widget updates and compact horizontal Voltmeter/Ammeter symbols
    url: https://github.com/d-fathi/PyAMS/commit/457d0596f002eb0b3cedd4cbfc348a6d46bc4273
  - id: maintenance-20261231
    title: December 31 Logic Probe, multi-digit 7-segment bus displays and analog LED bar
    url: https://github.com/d-fathi/PyAMS/commit/3eb9cd4c78de3ceba138acf3b8ece99d9af3d6f8
  - id: release-1-2-0
    title: PyAMS version 1.2.0 release
    url: https://github.com/d-fathi/PyAMS/releases/tag/v1.2.0
  - id: maintenance-v120
    title: PyAMS version 1.2.0 integration on rewritten main
    url: https://github.com/d-fathi/PyAMS/commit/70b43c0358adf077625d1209d99c358928dc4a60
  - id: pv-model
    title: Rewritten main commit for PVCell model and slope-preserving exponential continuation
    url: https://github.com/d-fathi/PyAMS/commit/020f383b84f358b60fb31fa9598552510614cfff
  - id: maintenance-earlier
    title: November 12 digital signals, bus behavior and analog/digital interfaces
    url: https://github.com/d-fathi/PyAMS/commit/f434b16d94bb22a28fbc6333a6dc1caee01dd9f3
  - id: ai-change
    title: Rewritten main commit for Python-path pollution guards in the VS Code extension
    url: https://github.com/d-fathi/PyAMS/commit/a5312c202917d84ca67aeff7bb798ab714b67290
  - id: library-sync
    title: Retained PYTHONPATH pollution guards in src/vscode-extension/librarySync.js
    url: https://github.com/d-fathi/PyAMS/blob/457d0596f002eb0b3cedd4cbfc348a6d46bc4273/src/vscode-extension/librarySync.js
  - id: maintenance-current
    title: Rewritten main commit for PyAMS version 1.0.0 integration
    url: https://github.com/d-fathi/PyAMS/commit/ebc7106922376350bd8c543850e6ad6a0153fbda
  - id: release-current
    title: PyAMS version 1.0.0 release
    url: https://github.com/d-fathi/PyAMS/releases/tag/v1.0.0
  - id: control-blocks
    title: Rewritten main commit for nonlinear, PID and transfer-function control blocks
    url: https://github.com/d-fathi/PyAMS/commit/c6b686f60a6c33db9c34cebaa7545da2d75e1aef
relations: []
---

### Scope and limits

Behavioral-model and schematic authoring establish Design, while the project's own electrical model/simulation infrastructure establishes Simulation. Both are conventional implemented operations. Digital modeling is binary without full X/Z semantics; the hosted manual is older than some current repository features and must not be treated as a complete account of the digital interfaces. [Documentation](#source-official) · [Current implementation](#source-code) · [Digital interface work](#source-maintenance-earlier).

### Implementation

PyAMS supplies Python analog behavioral models, schematic authoring and electrical simulation rather than only wrapping an external simulator. Implemented dsignal behavior includes buses, edges, delays and A/D–D/A interfacing, alongside PVCell nonlinear continuation, voltage-domain control/PID/transfer-function blocks and interactive live-simulation widgets (7-segment displays, Logic Probe, LED bar, Voltmeter and Ammeter models). The current project license is MIT. [Modeling workflow](#source-official) · [Digital implementation](#source-maintenance-earlier) · [Nonlinear models](#source-pv-model) · [Live widgets checkpoint](#source-activity) · [License](#source-license).

### Maintenance evidence

On December 28, 2026, `main` history after mid-November was rewritten while preserving the earlier November 12 digital-interface ancestor (`f434b16d94bb22a28fbc6333a6dc1caee01dd9f3`); all previously pinned post-November commit links were re-anchored onto the canonical rewritten `main` lineage. Rewritten commits retain the PVCell/continuation work (`020f383b84f3`), nonlinear/PID/TF1/TF2 control blocks (`c6b686f60a6c`, noting unfiltered PID derivative action and timestep-dependent transfer-function accuracy) and `v1.0.0` (`ebc710692237`, published December 19, 2026). Subsequent releases advance through `v1.2.0` (`70b43c0358ad`, published December 30, 2026 at 20:42:30 UTC), December 31 Logic Probe, multi-digit 7-segment bus displays and analog LED bar models (`3eb9cd4c78de3ceba138acf3b8ece99d9af3d6f8`, 2026-12-31T20:45:27Z), and the latest reviewed meaningful first-parent checkpoint `457d0596f002eb0b3cedd4cbfc348a6d46bc4273` (2027-01-01T09:56:05Z), refining `liveWidget.js`, display/meter models and grid-aligned horizontal Voltmeter and Ammeter symbols. [Latest meaningful checkpoint](#source-activity) · [December 31 widgets commit](#source-maintenance-20261231) · [Version 1.2.0 release](#source-release-1-2-0) · [Version 1.2.0 commit](#source-maintenance-v120) · [Version 1.0.0 release](#source-release-current) · [Control blocks](#source-control-blocks) · [PVCell model](#source-pv-model) · [Earlier interface work](#source-maintenance-earlier).

### Development provenance

The original November 14, 2026 commit (previously inspected on December 12 as `b675d37d664d`) carried an explicit `Co-Authored-By: Claude Sonnet 5.5` trailer for executable VS Code extension guards against polluted Python paths in `src/vscode-extension/librarySync.js`. During the December 28 history rewrite onto `main`, that commit was rebased as `a5312c202917d84ca67aeff7bb798ab714b67290` without the trailer while keeping the guard implementation intact in `src/vscode-extension/librarySync.js` at `457d0596f002`. Assisted development remains scoped to this extension component and does not attribute the entire solver or modeling system to AI. [Rewritten guard commit](#source-ai-change) · [Retained guard implementation](#source-library-sync) · [Canonical repository](#source-code).

### Selection boundary

The combination of independently usable modeling, schematic authoring and native simulation infrastructure supplies a distinct engineering workflow. Selection relies on inspected implementation and continued technical releases through `v1.2.0` and January 1 live-widget updates, not only documentation or editor integration. The catalog did not build PyAMS or reproduce electrical results. [Public implementation](#source-code) · [Documented workflow](#source-official).
