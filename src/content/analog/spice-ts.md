---
name: "spice-ts"
aliases: ["spicets"]
description: "TypeScript-native SPICE circuit simulator with optional WebAssembly acceleration and an MCP interface for DC, AC, transient, noise, corner and Monte Carlo analyses. Runs in Node or the browser without an external ngspice binary and publishes ngspice accuracy benchmarks."
scope:
  simulation:
    ai: false
access: "MIT-licensed TypeScript and WebAssembly implementation; runs in Node or browser environments with no external SPICE binary required."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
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
---

### Scope and limits

Core netlist parsing, modified nodal analysis, device evaluation, transient/AC/DC/Monte Carlo solvers and structured result reporting serve Simulation conventionally. Its MCP package exposes structured JSON inputs and diagnostics to external clients rather than performing model-driven circuit synthesis. [Project site](#source-website) · [Simulation driver](#source-simulate) · [Accuracy benchmarks](#source-benchmarks).

### Maintenance evidence

Active development since April 2026 continues on `main` through December 4, 2026, adding native SFFM timing corners, Monte Carlo source controls and WebAssembly BJT exponential transient support. [Recent commit](#source-activity).

### Selection boundary

spice-ts adds a standalone TypeScript and WebAssembly SPICE solver with structured agent-oriented MCP output and reproducible ngspice parity checks rather than wrapping an existing C simulator. Source inspection only; solver accuracy and convergence benchmarks were not independently rerun.
