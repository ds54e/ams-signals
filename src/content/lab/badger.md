---
name: "Badger"
aliases: []
description: "Operator-facing optimization application with reusable routines, a GUI and CLI, machine-state recovery and run history. It uses Xopt algorithms, including Bayesian optimization, to coordinate adaptive trials; physical operation depends on configured machine environments and instrument interfaces."
scope:
  test: { ai: true }
access: "GPL-3.0; requires the Python application, Xopt and dependencies for the selected algorithms and interface. Physical experiments require configured machine-environment plugins, their driver dependencies and access to compatible equipment."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: code
    title: "Canonical Badger implementation"
    url: "https://github.com/xopt-org/Badger"
    purpose: code
  - id: documentation
    title: "Badger application and optimization workflow documentation"
    url: "https://xopt-org.github.io/Badger/"
    purpose: official
  - id: activity
    title: "Integrate YAML-template execution through the CLI and GUI"
    url: "https://github.com/xopt-org/Badger/commit/0b1e662e47001e1435adfca0dafaca67db2e51cf"
  - id: maintenance-earlier
    title: "Correct initial machine-state handling for seeded runs"
    url: "https://github.com/xopt-org/Badger/commit/54ab492f2d6e7c08069fd1d3ed6b8961035771d9"
---

### Scope and limits

Test covers repeatable optimization routines using machine environments and Xopt's algorithms. Runtime AI applies to the implemented Bayesian optimization path. Device-specific Control and Acquisition remain properties of the configured environment and its external plugins, so they are not inherited as additional stages. [Application documentation](#source-documentation) · [Canonical implementation](#source-code).

### Implementation

The application exposes optimization routines through a GUI and CLI, with reusable configurations, run history and machine-state handling. YAML-template execution passes through the execution process and plugin-loading workflow. Xopt remains the optimization engine; Badger supplies the operator workflow around it. [Application interfaces](#source-documentation) · [Template execution](#source-activity) · [Seeded-run state correction](#source-maintenance-earlier).

### Maintenance evidence

November 10, 2026 maintenance corrects initial machine-state handling for seeded runs. The December 1 first-parent integration on `main` adds YAML-template execution through both CLI and GUI, including execution-process and plugin-loading changes. These separate changes maintain run correctness and extend routine execution; dates are UTC committer dates. [State correction](#source-maintenance-earlier) · [Template integration](#source-activity).

### Development provenance

Review did not establish credited AI contributions to retained executable project code. Runtime use of Xopt's Bayesian algorithms does not establish AI-development provenance, and no development label is assigned. [Canonical implementation](#source-code) · [Reviewed integration](#source-activity).

### Selection boundary

Badger's independently usable GUI and CLI, reusable routines and state recovery justify a separate application entry alongside Xopt's programmatic engine. Their shared algorithms are a dependency relationship, not independent implementations. Review covered source and maintenance evidence, without operating a machine environment or validating recovery on physical equipment. [Operator workflow](#source-documentation) · [State handling](#source-maintenance-earlier).
