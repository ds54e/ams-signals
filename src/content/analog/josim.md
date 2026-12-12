---
name: "JoSIM"
aliases: []
description: "C++ simulator for superconducting electrical circuits with Josephson-junction models and voltage/phase transient analysis. It provides a specialist simulation workflow alongside conventional SPICE tools; it is not a general Verilog-AMS language compiler."
scope:
  simulation: { ai: false }
access: "Public MIT C++ source with project build and simulation documentation; intended for supported superconducting circuit models and transient analyses."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical JoSIM superconducting-circuit implementation"
    url: "https://github.com/JoeyDelp/JoSIM"
    purpose: code
  - id: official
    title: "JoSIM model and simulation documentation"
    url: "https://joeydelp.github.io/JoSIM/"
    purpose: official
  - id: license
    title: "JoSIM MIT license"
    url: "https://github.com/JoeyDelp/JoSIM/blob/master/LICENSE"
  - id: activity
    title: "November 7 capacitor initial-state handling with phase and controlled sources"
    url: "https://github.com/JoeyDelp/JoSIM/commit/febd56f6fc97773c14d6ff02267cb6d9c851bbb4"
  - id: maintenance-earlier
    title: "December 15 piecewise-sinusoidal interpolation and input validation repair"
    url: "https://github.com/JoeyDelp/JoSIM/commit/272ed111763d782cb7a44bb3c6662398cbecef7d"
relations: []
---

### Scope and limits

Josephson-junction modeling and voltage/phase transient analysis establish Analog Simulation through conventional numerical execution. JoSIM specializes in superconducting electrical circuits; this scope does not establish a general AMS HDL compiler or comprehensive compatibility with other SPICE implementations. [Model and analysis documentation](#source-official).

### Implementation

The public C++ implementation provides a reusable superconducting-circuit simulator with Josephson-junction models. Its maintained execution paths include capacitor initial states, phase and controlled sources, and piecewise-sinusoidal input handling. The source is MIT licensed. [Canonical implementation](#source-code) · [Initial-state behavior](#source-activity) · [Input handling](#source-maintenance-earlier) · [License](#source-license).

### Maintenance evidence

The reviewed master first-parent history includes piecewise-sinusoidal interpolation repair and time/value-sequence validation on December 15, 2025 at 12:48:05 UTC. The November 7, 2026 checkpoint at 08:52:23 UTC implements capacitor initial-state handling with phase and controlled sources. These separate periods demonstrate substantive maintenance; the latter checkpoint records concrete transient behavior rather than a general accuracy certification. [Earlier interpolation repair](#source-maintenance-earlier) · [Initial-state checkpoint](#source-activity).

### Development provenance

No qualifying public AI implementation attribution was verified. Although codex-prefixed branch names occur, branch naming alone does not establish an identified AI actor's executable contribution or its retained integration. The development label is omitted without asserting exclusively human authorship. [Reviewed canonical source](#source-code).

### Selection boundary

Superconducting device models and voltage/phase analysis provide a distinct specialist choice alongside conventional SPICE simulators. Selection rests on implemented operation and later numerical/input-handling work, not popularity or repository age. The catalog did not build JoSIM or independently reproduce its simulation results. [Documented workflow](#source-official) · [Technical maintenance](#source-activity).
