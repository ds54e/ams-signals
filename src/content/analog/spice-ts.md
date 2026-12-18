---
name: "spice-ts"
aliases: ["spicets"]
description: "TypeScript-native SPICE circuit simulator with optional WebAssembly acceleration and an MCP interface for DC, AC, transient, noise, corner and Monte Carlo analyses. Runs in Node or the browser without an external ngspice binary and publishes ngspice accuracy benchmarks."
scope:
  simulation:
    ai: false
access: "MIT-licensed TypeScript and WebAssembly implementation; runs in Node or browser environments with no external SPICE binary required."
addedAt: "2026-12-05"
reviewedAt: '2026-12-18'
sources:
  - id: code
    title: "Canonical spice-ts repository"
    url: "https://github.com/spicets/spice-ts"
    purpose: code
  - id: website
    title: "Official spice-ts project site"
    url: "https://spicets.com"
    purpose: official
  - id: activity
    title: "Optimize native AM source delay in MCP workflow (#2497)"
    url: "https://github.com/spicets/spice-ts/commit/a3c782eb2d2b133709a947dc45a3a082ef9ff3ab"
  - id: simulate
    title: "Core circuit simulation driver"
    url: "https://github.com/spicets/spice-ts/blob/a3c782eb2d2b133709a947dc45a3a082ef9ff3ab/packages/core/src/simulate.ts"
  - id: benchmarks
    title: "Public ngspice accuracy benchmark suite"
    url: "https://github.com/spicets/spice-ts/blob/a3c782eb2d2b133709a947dc45a3a082ef9ff3ab/benchmarks/accuracy.ts"
  - id: mesfet-area-repair
    title: "December 18 whitespace-separated MESFET area parsing repair"
    url: "https://github.com/spicets/spice-ts/commit/419df21847eda85ad4b6a4ca913462657fde959c"
  - id: core-release-050
    title: "spice-ts core 0.5.0 release"
    url: "https://github.com/spicets/spice-ts/releases/tag/%40spice-ts/core%400.5.0"
  - id: mesfet-parser
    title: "MESFET device parser at the reviewed checkpoint"
    url: "https://github.com/spicets/spice-ts/blob/419df21847eda85ad4b6a4ca913462657fde959c/packages/core/src/parser/z-device-parser.ts"
---

### Scope and limits

Core netlist parsing, modified nodal analysis, device evaluation, transient/AC/DC/Monte Carlo solvers and structured result reporting serve Simulation conventionally. Its MCP package exposes structured JSON inputs and diagnostics to external clients rather than performing model-driven circuit synthesis. [Project site](#source-website) · [Simulation driver](#source-simulate) · [Accuracy benchmarks](#source-benchmarks).

### Maintenance evidence

The December 18, 2026 first-parent checkpoint integrates PR #2925, fixing whitespace-separated MESFET `AREA value` parsing. Previously, this form silently simulated an area of 1; `mes-area-whitespace.test.ts` provides regression coverage. The repair follows the core 0.5.0 release and is not attributed to that release. PMF and multiplicity remain unsupported. [Area-parsing repair](#source-mesfet-area-repair) · [Parser implementation](#source-mesfet-parser) · [Core 0.5.0 release](#source-core-release-050).

No qualifying development attribution was established in the reviewed recent commits, so AI-ASSISTED remains absent. [Reviewed checkpoint](#source-mesfet-area-repair).

Active development since April 2026 continues on `main` through December 4, 2026, adding native SFFM timing corners, Monte Carlo source controls and WebAssembly BJT exponential transient support. [Recent commit](#source-activity).

### Selection boundary

spice-ts adds a standalone TypeScript and WebAssembly SPICE solver with structured agent-oriented MCP output and reproducible ngspice parity checks rather than wrapping an existing C simulator. Source inspection only; solver accuracy and convergence benchmarks were not independently rerun.
