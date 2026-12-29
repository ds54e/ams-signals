---
name: repath
aliases: []
description: Browser-local schematic and breadboard editor with a Rust/WASM mixed-signal circuit simulator, CLI and MCP server. Couples modified nodal analog analysis with event-driven digital logic for DC, AC, transient and small-signal noise experiments across versions 0.6.0 through 0.8.0, while excluding sparse solving, distortion analysis and short-channel MOSFET models.
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5 is co-credited on the September 22 diode AC series-resistance correction and digital-loop error handling. The current semiconductor implementation retains the corrected series-resistance stamp.
  sources:
    - earlier
    - diode
  reviewedAt: '2026-11-28'
access: MIT-licensed browser application, CLI, MCP server and Rust/WASM engine; runs in-browser or from a local Rust, Node.js and wasm-pack build.
addedAt: '2026-11-28'
reviewedAt: '2026-12-29'
sources:
  - id: code
    title: Canonical repath source
    url: https://github.com/repath-sim/repath
    purpose: code
  - id: readme
    title: Browser workflow and explicit simulator limits
    url: https://github.com/repath-sim/repath/blob/be973dba0e7af3e16b731f536b2b07d91d6af253/README.md
  - id: activity
    title: November 21 interactive execution and editor integration
    url: https://github.com/repath-sim/repath/commit/be973dba0e7af3e16b731f536b2b07d91d6af253
  - id: earlier
    title: September 22 credited solver and diode AC corrections
    url: https://github.com/repath-sim/repath/commit/79de9a5c5db54c81890594ab9581c53b472a11c0
  - id: diode
    title: Retained diode small-signal stamp
    url: https://github.com/repath-sim/repath/blob/be973dba0e7af3e16b731f536b2b07d91d6af253/crates/repath-core/src/elements/semiconductor.rs
  - id: bridge
    title: Analog/digital thresholds and bridge implementations
    url: https://github.com/repath-sim/repath/blob/be973dba0e7af3e16b731f536b2b07d91d6af253/crates/repath-core/src/bridge.rs
  - id: solver
    title: Coupled transient scheduler and analog solver
    url: https://github.com/repath-sim/repath/blob/be973dba0e7af3e16b731f536b2b07d91d6af253/crates/repath-core/src/solver.rs
  - id: editor
    title: Retained browser schematic editing implementation
    url: https://github.com/repath-sim/repath/blob/be973dba0e7af3e16b731f536b2b07d91d6af253/web/src/lib/canvas/editor.ts
  - id: interactive-test
    title: Interactive execution workload
    url: https://github.com/repath-sim/repath/blob/be973dba0e7af3e16b731f536b2b07d91d6af253/crates/repath-core/examples/press_storm.rs
  - id: readme-v070
    title: Version 0.7.0 overview, breadboard workflow and explicit solver limits
    url: https://github.com/repath-sim/repath/blob/942ab0fd65ebeab4d02a4aeafad86b2f5b12faeb/README.md
  - id: release-v060
    title: Unified repath version 0.6.0 release across web app, CLI, MCP and engine
    url: https://github.com/repath-sim/repath/releases/tag/v0.6.0
  - id: release-v061
    title: Version 0.6.1 inductive-kickback charge-recovery and timer accuracy release
    url: https://github.com/repath-sim/repath/releases/tag/v0.6.1
  - id: release-v070
    title: Version 0.7.0 LC ringing precision, current animation and rotated-symbol release
    url: https://github.com/repath-sim/repath/releases/tag/v0.7.0
  - id: lc-ringing-fix
    title: LC ringing local truncation error solver precision fix
    url: https://github.com/repath-sim/repath/commit/def1f21e45b125a0590db2c63f351c7bcabe9a03
  - id: maintenance-20261227
    title: Non-mirrored rotated symbol faces and board tests integration
    url: https://github.com/repath-sim/repath/commit/ef841e8e49afb4cd45ad19e51d5baf3f4ed3e080
  - id: release-v080
    title: Version 0.8.0 release with part-number search, pinout labels and breadboard chips
    url: https://github.com/repath-sim/repath/releases/tag/v0.8.0
  - id: maintenance-20261229
    title: Decode 1-Wire, DHT, WS2812 and servo device buses (PR #342)
    url: https://github.com/repath-sim/repath/commit/78fb954d8d45db6bb517527c5819d6c0a9c8e68f
  - id: readme-20261229
    title: December 29 README documenting implemented noise analysis and solver limits
    url: https://github.com/repath-sim/repath/blob/78fb954d8d45db6bb517527c5819d6c0a9c8e68f/README.md
  - id: noise-solver
    title: Implemented small-signal noise analysis module in repath-core
    url: https://github.com/repath-sim/repath/blob/78fb954d8d45db6bb517527c5819d6c0a9c8e68f/crates/repath-core/src/noise.rs
---

### Scope and limits

Design covers interactive browser schematic and 830-hole breadboard editing (including part-number search with pinout/label annotation, shareable URL circuits and embeddable views); Simulation covers conventional modified-nodal analog analysis coupled with event-driven digital components for DC, AC, transient and small-signal noise experiments via browser WASM, CLI or MCP server. Both stages remain conventional; exposing a generic MCP server interface does not establish runtime AI. [December 29 README](#source-readme-20261229) · [Version 0.8.0 release](#source-release-v080) · [Version 0.6.0 release](#source-release-v060).

The reviewed scope targets interactive circuit and behavioral experiments rather than full HDL co-simulation, foundry-PDK verification or transistor-level signoff. At the December 29 head, small-signal noise analysis is implemented in `crates/repath-core/src/noise.rs` and documented under the README's Noise section (thermal, shot, MOSFET channel, op-amp input and `KF` flicker noise, excluding BJT terminal resistances), even though the top Status and Roadmap paragraphs of the same README still list noise as unimplemented alongside sparse solving, distortion analysis and short-channel MOSFET models, which remain absent. Upstream tests and performance claims were not independently reproduced. [December 29 README](#source-readme-20261229) · [Noise module](#source-noise-solver) · [Version 0.7.0 overview](#source-readme-v070) · [Diode implementation](#source-diode).

### Implementation

The SvelteKit/TypeScript browser editor (`web/src/lib/canvas/editor.ts`) and Rust/WASM simulation engine (`crates/repath-core`, `crates/repath-wasm`) expose a direct local schematic- and breadboard-to-simulation workflow without a backend server, alongside a companion CLI and MCP server unified under versioned releases starting in version 0.6.0. ADC bridges detect and interpolate threshold crossings while DAC bridges drive finite transition ramps, and the transient solver uses trapezoidal/backward-Euler companion models with gmin and source-stepping fallbacks. Versions 0.6.0 through 0.8.0 add DC motor and breadboard relay models, inductive-kickback charge-recovery fixes, 555/LM393/LM339 timing corrections, LC ringing LTE precision fixes, live current-flow animation, non-mirrored rotated part displays, 80 pluggable catalog chips on breadboards, direct part-number search with automatic pinouts/labels across the UI/CLI/MCP and implemented small-signal noise analysis (`noise.rs`). Post-v0.8.0 `main` adds protocol decoders for 1-Wire, DHT, WS2812 and servo device buses. [Editor](#source-editor) · [Bridges](#source-bridge) · [Solver](#source-solver) · [Noise module](#source-noise-solver) · [Version 0.8.0 release](#source-release-v080) · [Version 0.7.0 release](#source-release-v070) · [Bus decoder PR](#source-maintenance-20261229).

### Maintenance evidence

First-parent `main` history advances continuously from the September 22 diode AC and zero-delay digital-loop repair (`79de9a5c5db54c81890594ab9581c53b472a11c0`) and November 21 interactive-execution checkpoint (`be973dba0e7af3e16b731f536b2b07d91d6af253`) through unified releases `v0.6.0` (December 22), `v0.6.1` (December 23), `v0.7.0` (December 27, preceded by PR #213 `def1f21e45b125a0590db2c63f351c7bcabe9a03` and PR #217 `ef841e8e49afb4cd45ad19e51d5baf3f4ed3e080`) and `v0.8.0` (published 2026-12-29T00:46:10Z, adding part-number search, pinout labels and breadboard chip packages). On `main`, the latest reviewed meaningful first-parent checkpoint is `78fb954d8d45db6bb517527c5819d6c0a9c8e68f` (2026-12-29T12:41:21Z, PR #342 `decode/device-buses`), adding 1-Wire, DHT, WS2812 and servo signal decoders. [Latest meaningful checkpoint](#source-maintenance-20261229) · [Version 0.8.0 release](#source-release-v080) · [December 27 checkpoint](#source-maintenance-20261227) · [LC ringing fix](#source-lc-ringing-fix) · [Version 0.7.0 release](#source-release-v070) · [Version 0.6.1 release](#source-release-v061) · [Version 0.6.0 release](#source-release-v060) · [November checkpoint](#source-activity) · [Earlier repair](#source-earlier) · [Interactive workload](#source-interactive-test).

### Development provenance

Claude Opus 5 is co-credited on the September 22 diode AC series-resistance correction and digital-loop error handling (`79de9a5c5db54c81890594ab9581c53b472a11c0`), and the corrected semiconductor stamp remains retained in `crates/repath-core/src/elements/semiconductor.rs`. This development provenance is independent of conventional runtime Design and Simulation. [Credited repair](#source-earlier) · [Retained diode stamp](#source-diode).

### Selection boundary

repath combines a server-free browser schematic and 3D breadboard editor with a local Rust/WASM mixed-signal MNA/event-driven engine, CLI and MCP server, distinct from browser frontends backed by remote SPICE servers or standalone solver libraries. [Canonical source](#source-code) · [December 29 README](#source-readme-20261229) · [Earlier overview](#source-readme).
