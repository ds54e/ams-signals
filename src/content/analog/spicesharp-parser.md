---
name: "SpiceSharpParser"
aliases: ["SpiceSharp-Parser"]
description: "SPICE netlist frontend for SpiceSharp with dependency loading, measurements, reusable subcircuits and circuit optimization helpers for .NET applications. Its optional agent skill guides topology, sizing, analysis planning and diagnosis through implemented parser and simulator APIs; numerical execution remains conventional, LTspice compatibility is partial, and extended devices require a companion package."
scope:
  design:
    ai: true
  simulation:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: "Copilot is credited on the April 30 code-and-test change that corrected culture-dependent numeric parameter output. The canonical main branch retains invariant-culture formatting in BaseWriter."
  sources: ["development-code", "development-retained"]
  reviewedAt: "2026-12-05"
access: "MIT-licensed .NET source and NuGet packages; requires SpiceSharp, with extended devices in SpiceSharpParser.CustomComponents and an external model-hosted agent for the optional skill."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: "code"
    title: "Canonical SpiceSharpParser repository"
    url: "https://github.com/SpiceSharp/SpiceSharpParser"
    purpose: "code"
  - id: "readme"
    title: "Reviewed parser APIs, analyses, dependencies and optional devices"
    url: "https://github.com/SpiceSharp/SpiceSharpParser/blob/d8fb6dc1051a5c5c5fe823c54f8196a55fc77828/README.md"
  - id: "activity"
    title: "November 30 first-parent integer-truncation correction and regression tests"
    url: "https://github.com/SpiceSharp/SpiceSharpParser/commit/aa88b0f3fd2e135abda9bb15601198f3a3e3c871"
  - id: "reader"
    title: "Parsed-netlist translation into SpiceSharp models and diagnostics"
    url: "https://github.com/SpiceSharp/SpiceSharpParser/blob/d8fb6dc1051a5c5c5fe823c54f8196a55fc77828/src/SpiceSharpParser/SpiceSharpReader.cs"
  - id: "design-explorer"
    title: "Implemented parameter search, electrical measurements and objective evaluation"
    url: "https://github.com/SpiceSharp/SpiceSharpParser/blob/d8fb6dc1051a5c5c5fe823c54f8196a55fc77828/src/SpiceSharpParser/Analysis/DesignSpaceExplorer.cs"
  - id: "agent-workflow"
    title: "Bundled agent workflow for circuit design, analysis planning and diagnosis"
    url: "https://github.com/SpiceSharp/SpiceSharpParser/blob/d8fb6dc1051a5c5c5fe823c54f8196a55fc77828/.agents/skills/spicesharp-circuit-design/SKILL.md"
  - id: "agent-execution"
    title: "Agent workflow references concrete parsing, simulation and measurement APIs"
    url: "https://github.com/SpiceSharp/SpiceSharpParser/blob/d8fb6dc1051a5c5c5fe823c54f8196a55fc77828/.agents/skills/spicesharp-circuit-design/references/testing-patterns.md"
  - id: "maintenance-passives"
    title: "June nonlinear capacitor and inductor implementation"
    url: "https://github.com/SpiceSharp/SpiceSharpParser/commit/3fb7b41070ffd907eac0ed45ce8ac449067a6645"
  - id: "development-code"
    title: "Copilot-credited executable writer corrections and tests"
    url: "https://github.com/SpiceSharp/SpiceSharpParser/commit/157e334b6fcc7065588d8a05ff998b514a2ff298"
  - id: "development-retained"
    title: "Invariant-culture numeric parameter output retained on main"
    url: "https://github.com/SpiceSharp/SpiceSharpParser/blob/d8fb6dc1051a5c5c5fe823c54f8196a55fc77828/src/SpiceSharpParser/ModelWriters/CSharp/BaseWriter.cs"
---

### Scope and limits

Simulation covers translating netlists and analysis controls into executable SpiceSharp circuits, collecting exports and measurements, and handling included libraries. Design covers implemented circuit parameter exploration and objective-based selection. Broad SPICE/PSpice/LTspice syntax support does not imply complete LTspice equivalence; extended behavioral devices require the optional CustomComponents package. [Supported interface](#source-readme) · [Translation](#source-reader) · [Design exploration](#source-design-explorer).

The bundled model-hosted skill directs topology selection, component sizing and netlist changes, supporting Design's AI flag. It also selects analyses and acceptance measurements and diagnoses electrical failures through the documented parse/read/run workflow, supporting Simulation's AI flag. These optional operations require an external agent; the parser, search loops and SpiceSharp numerical solver remain conventional. [Stage-specific agent decisions](#source-agent-workflow) · [Executable API workflow](#source-agent-execution).

### Implementation

`SpiceSharpReader` translates parsed statements into circuit and simulation objects with diagnostics. `DesignSpaceExplorer` varies component values, runs the resulting analyses, extracts successful measurements and ranks feasible candidates against objectives and constraints. This is a reusable simulation frontend and design operation rather than a text-only parser. [Reader](#source-reader) · [Explorer](#source-design-explorer).

### Maintenance evidence

The activity source is `aa88b0f3fd2e135abda9bb15601198f3a3e3c871`, a November 30, 2026 UTC first-parent commit on default branch `main`. It replaces a 32-bit integer cast with truncation toward zero and adds regressions for negative and large values. The later README and package-version changes do not replace that technical checkpoint. Separate-period work on June 21 implemented nonlinear capacitor and inductor behaviors with parser integration and tests. [Activity diff](#source-activity) · [Earlier device work](#source-maintenance-passives).

### Development provenance

The April 30, 2026 commit explicitly credits Copilot using its GitHub identity and changes executable writer logic and tests. Inspection of the attributed diff and current `main` confirms that `BaseWriter` retains invariant-culture formatting for evaluated and literal numeric parameters; the credited commit is an ancestor of the reviewed head. This supports AI-ASSISTED for that contribution without attributing the entire parser or SpiceSharp dependency to AI. Agent instructions alone are not the provenance evidence. [Credited code](#source-development-code) · [Retained implementation](#source-development-retained).

### Selection boundary

The separately installable frontend adds netlist compilation, diagnostics, measurements, reusable subcircuit loading and design helpers beyond SpiceSharp's in-process circuit solver. Its optional agent workflow uses those implemented operations. Source and regression diffs were inspected; numerical compatibility and the agent workflow were not independently executed. [Public entry points](#source-readme) · [Design implementation](#source-design-explorer) · [Agent execution contract](#source-agent-execution).
