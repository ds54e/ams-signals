---
name: "HardPy"
aliases: []
description: "Pytest-based hardware test-bench runner with a browser operator panel for starting, stopping, interacting with and persisting structured device test runs to JSON, CouchDB or StandCloud. It orchestrates test execution and reporting rather than bundling instrument or DUT drivers."
scope:
  test:
    ai: false
access: "GPL-3.0 Python package and web UI; device communication requires user-supplied instrument drivers, while local JSON storage works without StandCloud."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
sources:
  - id: code
    title: "Canonical HardPy repository"
    url: "https://github.com/everypinio/hardpy"
    purpose: code
  - id: website
    title: "Official HardPy documentation"
    url: "https://everypinio.github.io/hardpy/"
    purpose: official
  - id: activity
    title: "Merge 0.25.2 StandCloud .env path fix to main (PR #293)"
    url: "https://github.com/everypinio/hardpy/commit/4b5613dd292bdee5fac2568b4b5c7f4911dff51a"
  - id: hotfix
    title: "Fix StandCloud .env configuration search path"
    url: "https://github.com/everypinio/hardpy/commit/32dba1491400dfeee4583f589f308fcb1b568a40"
  - id: earlier
    title: "HardPy 0.24.0 release with run history and storage status menu"
    url: "https://github.com/everypinio/hardpy/releases/tag/0.24.0"
---

### Scope and limits

HardPy covers conventional Test orchestration, wrapping pytest suites with an operator browser UI, interactive prompts and persisted pass/fail test records. Because hardware drivers are supplied externally by users, Control and Acquisition are not claimed; local JSON storage operates without StandCloud. [Documentation](#source-website).

### Maintenance evidence

May 26, 2026 shipped v0.24.0 adding test-history browsing and storage-status menus, and June 9, 2026 merged PR #293 onto `main` delivering the v0.25.2 `.env` search-path fix for StandCloud credentials. [v0.24.0 release](#source-earlier) · [Path fix](#source-hotfix) · [PR #293 merge](#source-activity).

### Selection boundary

Alongside phase-based test frameworks such as OpenHTF, HardPy lets benches reuse existing pytest suites inside an operator-facing browser station. Source inspection only; no bench test run was independently executed, and development provenance was not assigned without credited retained-code evidence.
