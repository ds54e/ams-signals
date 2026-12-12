---
name: "Heracles"
aliases: []
description: "Physics-based Verilog-A ferroelectric-capacitor model with thermal and polarization behavior, variability support and simulation examples. Spectre is its strongest documented validation path; OSDI/ngspice assets are available, but compatibility and numerical validation remain simulator-specific."
scope:
  simulation: { ai: false }
access: "Public MIT model source and examples; execution requires a compatible simulator and its setup. Spectre and OSDI/ngspice workflows retain distinct compatibility requirements."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical Heracles device model and simulation assets"
    url: "https://github.com/ncas-tum/heracles"
    purpose: code
  - id: paper
    title: "Heracles ferroelectric-capacitor model paper"
    url: "https://arxiv.org/abs/2410.07791"
    purpose: paper
  - id: license
    title: "Heracles MIT license"
    url: "https://github.com/ncas-tum/heracles/blob/main/LICENSE"
  - id: activity
    title: "June 19 device-area instance parameter and model-interface update"
    url: "https://github.com/ncas-tum/heracles/commit/3f4c050e06d3a9236a5eb0441b6f89611e9e1a71"
  - id: maintenance-earlier
    title: "May 20 trap-assisted tunneling and nonpolar-phase behavior"
    url: "https://github.com/ncas-tum/heracles/commit/7967fb5aa8e21b17cb97ae9b35fed04b2096d299"
relations: []
---

### Scope and limits

The implemented Verilog-A device model supports electrical Simulation with thermal/polarization behavior and variability. Its numerical physics does not establish runtime AI. Spectre provides the strongest documented validation path; the presence of OSDI/ngspice assets does not establish identical compatibility or accuracy across simulators. [Model paper](#source-paper) · [Implementation and simulator assets](#source-code).

### Implementation

Heracles supplies reusable ferroelectric-capacitor model code and simulation examples, including trap-assisted tunneling, nonpolar-phase behavior and an instance-level device-area parameter. The public implementation is MIT licensed; users still need a compatible simulation environment. [Model implementation](#source-code) · [Additional physical behavior](#source-maintenance-earlier) · [Instance interface](#source-activity) · [License](#source-license).

### Maintenance evidence

The reviewed main first-parent history includes trap-assisted tunneling and nonpolar-phase implementation on May 20, 2026 at 09:29:06 UTC. The June 19 checkpoint at 09:54:32 UTC makes device area an instance parameter and updates the executable model interface. These separate changes establish physical-model and interface follow-through; the latter is the meaningful activity checkpoint, not evidence of additional work after June. [Earlier model work](#source-maintenance-earlier) · [Interface checkpoint](#source-activity).

### Development provenance

No qualifying public AI implementation attribution was verified for the reviewed code, so the development label is omitted. A physics model or its simulation examples do not by themselves establish AI-assisted authorship, and omission does not assert exclusively human development. [Reviewed source](#source-code).

### Selection boundary

Executable ferroelectric-capacitor modeling supplies a reusable specialist simulation operation beyond a paper's plots. Selection rests on source and subsequent model/interface maintenance. Published validation was not independently reproduced by the catalog, and simulator usage does not support a Cadence company relation. [Model evidence](#source-paper) · [Public implementation](#source-code).
