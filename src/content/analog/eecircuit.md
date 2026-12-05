---
name: "EEcircuit"
description: "Browser schematic editor and circuit simulator using ngspice compiled to WebAssembly, with simulation profiles, WebGL plots and CSV export. The reviewed default branch is gen2-next; its browser autosave preserves circuit setup, while EEcircuit-Next layout, process-corner and Monte Carlo features are outside this implementation."
scope:
  design:
    ai: false
  simulation:
    ai: false
access: "MIT-licensed application source; runs in a browser with the ngspice/WebAssembly engine, and source builds require the sibling EEcircuit-schematic package."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: "code"
    title: "Canonical EEcircuit repository"
    url: "https://github.com/eelab-dev/EEcircuit"
    purpose: "code"
  - id: "readme"
    title: "Reviewed browser workflow, build requirements and EEcircuit-Next exclusions"
    url: "https://github.com/eelab-dev/EEcircuit/blob/0db7d45870bfe5b9a2103fff149318cd9904228c/README.md"
  - id: "repository"
    title: "Canonical identity and gen2-next default branch"
    url: "https://api.github.com/repos/eelab-dev/EEcircuit"
  - id: "activity"
    title: "October 6 first-parent browser-project autosave implementation"
    url: "https://github.com/eelab-dev/EEcircuit/commit/0db7d45870bfe5b9a2103fff149318cd9904228c"
  - id: "simulation-controller"
    title: "Generated or manual netlist execution and result handling"
    url: "https://github.com/eelab-dev/EEcircuit/blob/0db7d45870bfe5b9a2103fff149318cd9904228c/src/controllers/simulationController.ts"
  - id: "simulation-worker"
    title: "Browser worker invoking the circuit engine"
    url: "https://github.com/eelab-dev/EEcircuit/blob/0db7d45870bfe5b9a2103fff149318cd9904228c/src/workers/simulationWorker.ts"
  - id: "maintenance-profiles"
    title: "September simulation-profile management and execution repairs"
    url: "https://github.com/eelab-dev/EEcircuit/commit/005396d3348f9e8d2915a3f2a4ed8d19b7c8434a"
---

### Scope and limits

Design covers manual schematic editing and authored netlists; Simulation covers local ngspice/WebAssembly execution, result plotting and CSV export. Both stages are conventional. The actual default branch is `gen2-next`, despite its name; it must not be confused with the separate EEcircuit-Next implementation. [Workflow and boundaries](#source-readme) · [Default branch](#source-repository) · [Execution](#source-simulation-controller).

### Implementation

The simulation controller chooses the edited netlist or generates one from the selected profile, dispatches execution, handles failures and installs results. A browser worker initializes `eecircuit-engine`, supplies the netlist and calls its simulation method. The application requires the sibling schematic package when built from source. [Controller](#source-simulation-controller) · [Worker](#source-simulation-worker) · [Build requirements](#source-readme).

The selective browser-autosave port retains EEcircuitV2 schematic and simulation setup, manual netlists and session settings. It does not integrate EEcircuit-Next layout, PDK/process/corner controls, Monte Carlo, transmission-line models or shared parameters. Saved simulation results and undo history are also excluded. Dependency component families do not establish application support. [Explicit port boundary](#source-readme) · [Integrated autosave diff](#source-activity).

### Maintenance evidence

The activity source is `0db7d45870bfe5b9a2103fff149318cd9904228c`, an October 6, 2026 UTC first-parent commit on `gen2-next`. It implements validated browser snapshots, transactional saves, recovery and clean-session isolation with regressions. Separate-period work on September 7 restored independent simulation-profile creation, selection, updating and persistence, including analysis-command generation and tests. Both are technical implementation changes, not repository timestamp signals. [October activity](#source-activity) · [September profile repairs](#source-maintenance-profiles).

### Development provenance

Reviewed project documentation, implementation diffs and commit credits did not establish a directly attributed AI code contribution retained in this repository. The autosave port's relationship to EEcircuit-Next does not transfer provenance from that separate implementation without qualifying attribution. `aiDevelopment` is omitted; this is not a claim that no AI tools were used. [Project disclosure and port boundary](#source-readme) · [Reviewed autosave commit](#source-activity) · [Profile implementation](#source-maintenance-profiles).

### Selection boundary

EEcircuit provides a usable browser schematic-to-simulation workflow with local electrical execution, configurable analyses and plot/export outputs. It complements embeddable solvers and desktop frontends; it is not a separately implemented numerical engine or an IC layout tool. Source and regression diffs were inspected without rerunning browser simulations or accuracy comparisons. [Public workflow](#source-readme) · [Engine invocation](#source-simulation-worker).
