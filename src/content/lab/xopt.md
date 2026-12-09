---
name: "Xopt"
aliases: []
description: "Python optimization engine that selects trial conditions, calls a user-supplied evaluation function and uses observations to guide subsequent trials. Bayesian generators support adaptive, constrained and multi-objective characterization; physical measurements depend on the evaluation function's instrument integration."
scope:
  test: { ai: true }
access: "Apache-2.0; requires the Python package and dependencies for the selected optimization generator. Hardware experiments require a user-supplied evaluation function, instrument drivers and access to the measurement system."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: code
    title: "Canonical Xopt implementation"
    url: "https://github.com/xopt-org/Xopt"
    purpose: code
  - id: documentation
    title: "Xopt optimization workflows and accelerator applications"
    url: "https://xopt.xopt.org/"
    purpose: official
  - id: activity
    title: "Add elapsed-time stopping conditions, execution changes and tests"
    url: "https://github.com/xopt-org/Xopt/commit/248a907c218b8dfd11d985925c59d5b8762dffc3"
  - id: maintenance-earlier
    title: "Repair interrupted evaluator handling"
    url: "https://github.com/xopt-org/Xopt/commit/d48ec24b831285d82445aaced419342062665f12"
---

### Scope and limits

Test covers an adaptive trial loop that generates conditions, invokes an evaluation callback and feeds observations into later trials. Bayesian optimization supplies the runtime AI path; selecting another generator does not necessarily use a learned model. Instrument configuration and acquisition belong to the user's evaluation function and are not separate capabilities of this listing. [Algorithms and evaluation workflow](#source-documentation) · [Canonical implementation](#source-code).

### Implementation

The Python interface separates the optimization problem, candidate generator and evaluator. This supports constrained, multi-objective and noise-aware searches over measured responses as well as simulation objectives. Execution and stopping conditions coordinate when trials run and when optimization ends. [Workflow documentation](#source-documentation) · [Execution and stopping implementation](#source-activity).

### Maintenance evidence

The October 22, 2026 change repairs interrupted evaluator handling. The October 27 first-parent change on `main` adds elapsed-time stopping conditions with execution changes and tests. These separate technical changes improve interruption handling and run termination beyond the existing optimization loop; dates are UTC committer dates. [Evaluator repair](#source-maintenance-earlier) · [Stopping conditions](#source-activity).

### Development provenance

Review did not establish credited AI contributions to retained executable project code. Runtime Bayesian optimization does not establish AI-development provenance, and no development label is assigned. [Canonical implementation](#source-code) · [Reviewed change](#source-activity).

### Selection boundary

Xopt adds a programmatic engine for adaptive characterization beyond fixed sweeps. Badger uses that engine in an operator-facing application with reusable routines and run management; the shared dependency does not provide independent algorithm evidence. Review covered implementation and maintenance, without running an instrument campaign or independently benchmarking optimization performance. [Engine and applications](#source-documentation) · [Repository](#source-code).
