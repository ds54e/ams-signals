---
name: Brownout
description: TypeScript mixed-signal circuit engine with Arduino and RP2040 firmware co-simulation for browser and Node applications. Its separate SPICE runner supports a limited netlist subset with fixed-step transient analysis and no MCU execution, while the main engine couples firmware to electrical behavior.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.5 is credited for a resistor-array SIP mapping repair in executable solver tests, retained at the reviewed head.
  sources:
    - credited-implementation
    - retained-implementation
  reviewedAt: '2026-12-21'
access: MIT source with TypeScript entry points and a Rust core; MCU emulators and browser or Node dependencies follow the repository setup.
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: Canonical Brownout implementation
    url: https://github.com/devkapa/brownout
    purpose: code
  - id: activity
    title: Brownout latest meaningful technical integration
    url: https://github.com/devkapa/brownout/commit/e51d183e43147cfe144f962e2da452116694ad9a
  - id: earlier-maintenance
    title: Brownout earlier technical maintenance
    url: https://github.com/devkapa/brownout/commit/baa1d2ed184c08fbe538e50e8c62675163e8f1de
  - id: credited-implementation
    title: Credited executable Brownout contribution
    url: https://github.com/devkapa/brownout/commit/bbcf01b0de94faca7799bce16bfd7b57eff2cca2
  - id: retained-implementation
    title: Retained credited Brownout executable code
    url: https://github.com/devkapa/brownout/blob/aedb3ccd49b28587cc6a824c9deebb99a779421a/core/src/solve/variable_tests.rs
  - id: simulation-engine
    title: Brownout simulation implementation
    url: https://github.com/devkapa/brownout/blob/aedb3ccd49b28587cc6a824c9deebb99a779421a/src/sim/engine/sim-engine.ts
  - id: model-interface
    title: Brownout model and execution interfaces
    url: https://github.com/devkapa/brownout/blob/aedb3ccd49b28587cc6a824c9deebb99a779421a/src/sim/engine/spice/run.ts
  - id: analysis-execution
    title: Brownout analysis operations
    url: https://github.com/devkapa/brownout/blob/aedb3ccd49b28587cc6a824c9deebb99a779421a/src/sim/engine/arduino.ts
  - id: workflow-operations
    title: Brownout workflow implementation
    url: https://github.com/devkapa/brownout/blob/aedb3ccd49b28587cc6a824c9deebb99a779421a/src/sim/engine/rp2040.ts
  - id: overview
    title: Brownout capabilities, setup and documented limits
    url: https://github.com/devkapa/brownout/blob/aedb3ccd49b28587cc6a824c9deebb99a779421a/README.md
---

### Scope and limits

SPICE runner supports a subset, is MCU-free and uses a fixed transient step; firmware co-simulation is a different engine entry point. 0.x APIs can change. No full HDL/Verilog-AMS implementation claimed. [Documented limits](#source-overview) · [Implementation](#source-simulation-engine).

### Implementation

The simulation engine couples continuous electrical solving to Arduino and RP2040 execution; its SPICE runner is a separate, MCU-free entry point. [Engine](#source-simulation-engine) · [Execution interfaces](#source-model-interface).

### Maintenance evidence

The meaningful first-parent checkpoint is e51d183e43147cfe144f962e2da452116694ad9a at 2026-12-06T13:15:26Z; the earlier checkpoint is 2026-11-09T08:41:03Z. Earlier November work corrects MCU supply/USB power behavior, including operating-point and PTC handling; latest repairs the resistor-array SIP placement guard. The intervening release integration adds the SIP mapping in executable compiler/device code. The small credited test repair qualifies under the policy without attributing the solver to AI. [Latest integration](#source-activity) · [Earlier work](#source-earlier-maintenance).

### Development provenance

Claude Opus 5.5 is credited for a resistor-array SIP mapping repair in executable solver tests, retained at the reviewed head. The credited commit is integrated into the pinned default head and its executable contribution remains present; this does not attribute the entire project to AI. [Credit and diff](#source-credited-implementation) · [Retained code](#source-retained-implementation).

### Selection boundary

A reusable electrical and firmware engine is independently usable outside the parent graphical application. Source and history were reviewed; numerical accuracy, performance and installation were not independently reproduced. [Canonical implementation](#source-code) · [Follow-up work](#source-activity).
