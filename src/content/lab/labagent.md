---
name: "LabAgent"
aliases: []
description: "Instrument-aware experiment framework with deterministic hardware drivers and runtime LLM paths for measurement selection, analysis generation and result interpretation. Implemented electrical-characterization procedures include IV and transistor sweeps; other templates can use simulator fallbacks, so template availability alone does not establish hardware support."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: true }
  test: { ai: true }
access: "MIT; requires the Python environment and configured model-provider access for LLM features. Real measurements require supported instruments, appropriate transport and driver dependencies, and an implemented hardware procedure; other templates may fall back to simulation."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: code
    title: "Canonical LabAgent implementation"
    url: "https://github.com/Anai-Guo/LabAgent"
    purpose: code
  - id: executor
    title: "Hardware measurement procedures and simulator fallback implementation"
    url: "https://github.com/Anai-Guo/LabAgent/blob/main/src/lab_harness/orchestrator/executor.py"
  - id: guided-experiment
    title: "Guided experiment workflow"
    url: "https://github.com/Anai-Guo/LabAgent/blob/main/docs/features/guided-experiment.md"
  - id: activity
    title: "Add AI measurement-selection and fallback regression tests"
    url: "https://github.com/Anai-Guo/LabAgent/commit/219d906f6b10b87cb98547d077ec32a33d9c549a"
  - id: maintenance-earlier
    title: "Repair campaign persistence across system encodings"
    url: "https://github.com/Anai-Guo/LabAgent/commit/f42be4e9a72a64d88c8ebeeb86976f56c9a4c17e"
---

### Scope and limits

Control and Acquisition cover deterministic instrument configuration and retrieval of measured values. Test includes LLM selection of measurement procedures, while Analysis includes generated analysis and model interpretation of results. Hardware-backed IV and transistor sweeps are distinct from templates that fall back to simulated data. [Executor](#source-executor) · [Guided workflow](#source-guided-experiment).

### Implementation

The guided workflow selects a procedure, executes it through the measurement orchestrator, persists campaign results and produces analysis. The executor contains real hardware procedures alongside simulator fallbacks; model access and compatible instrument drivers must be configured for the selected path. A listed instrument brand or measurement template does not prove every combination is implemented. [Procedure execution](#source-executor) · [Experiment workflow](#source-guided-experiment) · [Setup and dependencies](#source-code).

### Maintenance evidence

November 2, 2026 maintenance repairs campaign persistence across system encodings. The November 23 first-parent change on `main` adds substantive tests for AI measurement selection and fallback branches. These separate changes maintain stored campaign data and exercise the model-selection workflow beyond its initial implementation; dates are UTC committer dates. [Persistence repair](#source-maintenance-earlier) · [Selection and fallback tests](#source-activity).

### Development provenance

Review did not establish credited AI contributions to retained executable project code. Runtime LLM orchestration does not establish how the framework was developed, and no AI-development label is assigned. [Canonical implementation](#source-code) · [Reviewed tests](#source-activity).

### Selection boundary

The reusable contribution is instrument-aware orchestration joining implemented electrical-characterization procedures with model-selected experiments and interpretation. Simulation outputs and advertised template breadth do not establish physical coverage. Review covered public source and maintenance evidence, without operating instruments or independently validating generated analysis. [Hardware and fallback boundary](#source-executor) · [Guided workflow](#source-guided-experiment).
