---
name: "AutoEIS"
aliases: ["Auto EIS"]
description: "Python package for interpreting measured electrochemical impedance spectra through evolutionary equivalent-circuit discovery and Bayesian parameter inference. It ranks statistically plausible models for expert inspection using a Python/Julia environment; statistical preference does not establish a physically unique circuit or provide instrument control and acquisition."
scope:
  analysis: { ai: true }
access: "MIT; requires measured impedance data and the documented Python/Julia dependencies. Julia dependencies are installed on first import, and example notebooks require an interactive notebook environment. Saved-data analysis needs no connected instrument; model selection does not by itself establish physical uniqueness."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical AutoEIS implementation"
    url: "https://github.com/AUTODIAL/AutoEIS"
    purpose: code
  - id: activity
    title: "Repair invalid-length detection in parameter refinement with regression coverage"
    url: "https://github.com/AUTODIAL/AutoEIS/commit/f6fed6c546d920c3477f4293522bdd095b5abd86"
  - id: maintenance-earlier
    title: "Respect serial and parallel execution during initial-parameter refinement"
    url: "https://github.com/AUTODIAL/AutoEIS/commit/31772d54853371129c236217a39b8e6ba4451e89"
  - id: license
    title: "AutoEIS MIT license"
    url: "https://github.com/AUTODIAL/AutoEIS/blob/main/LICENSE"
  - id: paper
    title: "JOSS paper describing AutoEIS"
    url: "https://joss.theoj.org/papers/10.21105/joss.06256"
    purpose: paper
  - id: documentation
    title: "Official AutoEIS documentation and examples"
    url: "https://autodial.github.io/AutoEIS/"
    purpose: official
---

### Scope and limits

Analysis covers evolutionary search for equivalent-circuit models and Bayesian inference of their parameters from measured electrochemical impedance spectra. These implemented search and inference operations establish runtime AI in Analysis. The listing does not add Control or Acquisition, and statistical model preference does not prove that a circuit is the unique physical explanation of the measurements. [Method and measurement context](#source-paper) · [Implemented workflow](#source-code).

### Implementation

The workflow preprocesses impedance data, generates candidate circuits, filters them, performs Bayesian inference and evaluates competing models for expert inspection. Python and Julia dependencies are required; the supplied examples use an interactive notebook environment. The MIT license covers the project software. [Workflow and environment](#source-documentation) · [Package setup](#source-code) · [License](#source-license).

### Maintenance evidence

The March 20, 2026 first-parent change on `main` makes initial-parameter refinement respect serial versus parallel execution. The March 24, 2026 change repairs invalid-length detection in refinement and adds regression coverage. These separate corrections maintain execution behavior and parameter-validation correctness; dates are UTC committer dates. [Execution-mode correction](#source-maintenance-earlier) · [Validation repair](#source-activity).

### Development provenance

The reviewed evidence does not establish a credited AI contribution to retained executable project code. Evolutionary search and Bayesian inference are runtime behavior, not evidence of AI-assisted software authorship, so no development label is assigned. [Canonical implementation](#source-code) · [Reviewed correction](#source-activity).

### Selection boundary

The reusable operation interprets measured impedance spectra through model discovery and uncertainty-aware inference. This entry is bounded to that measurement-analysis workflow rather than general circuit simulation. Review covered public implementation, documentation and maintenance evidence without independently benchmarking model recovery or collecting impedance measurements. [Measurement-analysis method](#source-paper) · [Usage documentation](#source-documentation).
