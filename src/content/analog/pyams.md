---
name: PyAMS
aliases: []
description: Python environment for analog behavioral modeling, schematic authoring and electrical simulation with binary digital signals and analog/digital interfaces. Version 1.0.0 includes voltage-domain nonlinear, PID and transfer-function control blocks; timestep-dependent accuracy, unfiltered PID derivative action and absent full X/Z semantics limit coverage.
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: A Claude Sonnet 5.5-credited repair adds executable VS Code extension guards against polluted Python paths. The guards remain integrated in PyAMS; this attribution concerns the extension component, not the entire solver.
  sources:
    - ai-change
    - code
  reviewedAt: '2026-12-12'
access: Public Python source under the current MIT license; use the repository setup for current models, simulation and editor integration. The hosted manual predates some implemented features.
addedAt: '2026-12-12'
reviewedAt: '2026-12-21'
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
    title: December 7 photovoltaic model and slope-preserving exponential continuation
    url: https://github.com/d-fathi/PyAMS/commit/822e64e4383a1a5a237b4d939b0869b7e359b42f
  - id: maintenance-earlier
    title: November 12 digital signals, bus behavior and analog/digital interfaces
    url: https://github.com/d-fathi/PyAMS/commit/f434b16d94bb22a28fbc6333a6dc1caee01dd9f3
  - id: ai-change
    title: Claude Sonnet 5.5-credited Python-path guards in the VS Code extension
    url: https://github.com/d-fathi/PyAMS/commit/b675d37d664daf0e8f26cb8407231fe383df5107
  - id: maintenance-current
    title: PyAMS version 1.0.0 integration
    url: https://github.com/d-fathi/PyAMS/commit/a29099127db8f9b5b7532495b489b1361aff18b2
  - id: release-current
    title: PyAMS version 1.0.0 release
    url: https://github.com/d-fathi/PyAMS/releases/tag/v1.0.0
  - id: control-blocks
    title: Nonlinear, PID and transfer-function control blocks
    url: https://github.com/d-fathi/PyAMS/commit/3f4058d79db80967a13cb4755407db69cd681765
relations: []
---

### Scope and limits

Behavioral-model and schematic authoring establish Design, while the project's own electrical model/simulation infrastructure establishes Simulation. Both are conventional implemented operations. Digital modeling is binary without full X/Z semantics; the hosted manual is older than some current repository features and must not be treated as a complete account of the digital interfaces. [Documentation](#source-official) · [Current implementation](#source-code) · [Digital interface work](#source-maintenance-earlier).

### Implementation

PyAMS supplies Python analog behavioral models, schematic authoring and electrical simulation rather than only wrapping an external simulator. Implemented dsignal behavior includes buses, edges, delays and A/D–D/A interfacing. Nonlinear-model work adds a photovoltaic cell and slope-preserving exponential continuation. The current project license is MIT. [Modeling workflow](#source-official) · [Digital implementation](#source-maintenance-earlier) · [Nonlinear models](#source-activity) · [License](#source-license).

### Maintenance evidence

Version 1.0.0 was committed December 19 at 20:48:52 UTC and published at 21:00:24 UTC. December 17 adds nonlinear, PID and first/second-order transfer-function blocks for voltage-domain control simulation. PID derivative action is unfiltered and transfer-function accuracy depends on timestep; this does not establish a general replacement for other system-modeling platforms. December 21 examples/editor fixes are subsequent maintenance, not v1.0.0 content. [Release commit](#source-maintenance-current) · [Release](#source-release-current) · [Control blocks](#source-control-blocks).

The reviewed main first-parent history contains digital signal/interface implementation on November 12, 2026 at 18:10:53 UTC and photovoltaic/nonlinear-model work on December 7 at 16:58:06 UTC. That is an earlier meaningful checkpoint. These separate periods establish follow-through across model and interface functionality; they do not establish complete mixed-signal language compatibility. [Earlier interface work](#source-maintenance-earlier) · [Model checkpoint](#source-activity).

### Development provenance

Commit b675d37d664daf0e8f26cb8407231fe383df5107 credits Claude Sonnet 5.5 for executable VS Code extension guards against polluted Python paths. The guards remain integrated in the reviewed canonical implementation. Assisted development applies to this component contribution and does not attribute the entire solver or modeling system to AI. [Credited repair](#source-ai-change) · [Retained canonical component](#source-code).

### Selection boundary

The combination of independently usable modeling, schematic authoring and native simulation infrastructure supplies a distinct engineering workflow. Selection relies on inspected implementation and later technical work, not only documentation or editor integration. The catalog did not build PyAMS or reproduce electrical results. [Public implementation](#source-code) · [Documented workflow](#source-official).
