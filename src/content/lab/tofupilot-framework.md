---
name: "TofuPilot Framework"
aliases: []
description: "Rust manufacturing-test engine that coordinates YAML procedures, Python phases, retries and measurement-limit evaluation. Instrument access depends on user-provided plugs, hardware and dependencies; the repository does not include the full commercial deployment and investigation service."
scope:
  test: { ai: false }
access: "MIT; Python phases and instrument plugs require their own hardware and dependencies."
addedAt: "2026-12-18"
reviewedAt: "2026-12-18"
sources:
  - id: code
    title: "Canonical implementation"
    url: "https://github.com/tofupilot/framework"
    purpose: code
  - id: activity
    title: "December 16 keyword-argument transport through plug calls"
    url: "https://github.com/tofupilot/framework/commit/95ce7e49801731d3d853cd14f2f223714f405f1a"
  - id: license
    title: "MIT license"
    url: "https://github.com/tofupilot/framework/blob/95ce7e49801731d3d853cd14f2f223714f405f1a/LICENSE"
  - id: phase-execution
    title: "Procedure phase orchestration and resource handling"
    url: "https://github.com/tofupilot/framework/blob/95ce7e49801731d3d853cd14f2f223714f405f1a/src/orchestrator/execution.rs"
  - id: measurement-limits
    title: "Measurement-limit evaluation"
    url: "https://github.com/tofupilot/framework/blob/95ce7e49801731d3d853cd14f2f223714f405f1a/src/measurements/evaluation.rs"
  - id: python-worker
    title: "Python phase execution and instrument-plug calls"
    url: "https://github.com/tofupilot/framework/blob/95ce7e49801731d3d853cd14f2f223714f405f1a/python/tp_worker.py"
  - id: earlier-maintenance
    title: "November 20 delayed-retry scheduling correction"
    url: "https://github.com/tofupilot/framework/commit/40c00b40451410ed62320338cc9f54ad728f7167"
---

### Scope and limits

TofuPilot Framework is the Rust execution engine for manufacturing tests expressed as YAML procedures and Python phases. Instrument plugs require their own hardware and dependencies; their capabilities do not establish Control or Acquisition in the engine itself. The commercial CLI, dashboard, deployment service and connected AI investigations are outside this repository's scope. [Canonical engine](#source-code) · [Python worker](#source-python-worker).

### Implementation

The orchestrator spawns and coordinates procedure phases, including resource and error handling, while measurement evaluation checks results against limits. The Python worker executes phase logic and passes calls, including keyword arguments, to instrument plugs. Retries and limit evaluation make this a reusable test-execution workflow. [Phase orchestration](#source-phase-execution) · [Limit evaluation](#source-measurement-limits) · [Plug calls](#source-python-worker).

### Maintenance evidence

December 16, 2026 adds or corrects keyword-argument transport through plug calls. November 20, 2026 separately repairs delayed-retry scheduling with a single worker. These changes address procedure execution beyond the initial engine implementation. [Plug-call checkpoint](#source-activity) · [Retry correction](#source-earlier-maintenance).

### Selection boundary

The listing covers deterministic manufacturing-test orchestration, including procedures, retries and measurement verdicts. Separately offered commercial AI features do not establish runtime AI in this engine. No hardware workflow or upstream test was executed for this review; source inspection does not establish hardware accuracy. [Engine implementation](#source-code) · [Measurement evaluation](#source-measurement-limits).
