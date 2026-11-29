---
name: "MAHOS"
aliases: []
description: "Distributed Python measurement automation and orchestration framework coordinating confocal microscopy, optically detected magnetic resonance (ODMR), microwave/optical pulse sequences, instrument control and curve fitting for solid-state spin characterization. Live experiments require configured laboratory instruments; numerical fitting is conventional rather than runtime AI."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  test:
    ai: false
access: "BSD-3-Clause Python framework (including mahos-dq measurement modules); physical experiments require configured laboratory hardware and drivers, with mock modes for offline testing."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
sources:
  - id: code
    title: "Canonical MAHOS repository"
    url: "https://github.com/ToyotaCRDL/mahos"
    purpose: code
  - id: website
    title: "Official MAHOS documentation"
    url: "https://toyotacrdl.github.io/mahos/"
    purpose: official
  - id: paper
    title: "MAHOS JOSS publication"
    url: "https://doi.org/10.21105/joss.05938"
    purpose: paper
  - id: activity
    title: "Clarify Kikusui PAN-E power-supply current ramp interface"
    url: "https://github.com/ToyotaCRDL/mahos/commit/608799e3f113ed20bbecae52f7ab2962f819c247"
  - id: timestamp-fix
    title: "Prevent confocal trace timestamp collisions with regression tests"
    url: "https://github.com/ToyotaCRDL/mahos/commit/c2a9bae5f015713d556704caf4e9dec4a69dcbec"
  - id: earlier
    title: "Fix ODMR sweep pulse-generator completion race"
    url: "https://github.com/ToyotaCRDL/mahos/commit/a76c2ac8e64f0b26387722f136bc5100e0d05e18"
---

### Scope and limits

MAHOS (together with its in-repository `mahos-dq` modules) covers conventional Control (power supplies, microwave sources, pulse generators and optical stages), Acquisition (confocal and time-tagged photon/signal traces), Analysis (ODMR and Rabi curve fitting) and Test (repeatable orchestrated measurement sequences). Offline mock modes are distinct from verified hardware performance, and deterministic curve fitting is not runtime AI. [Documentation](#source-website) · [JOSS paper](#source-paper).

### Maintenance evidence

July 8, 2026 resolved a pulse-generator completion race in ODMR sweeps, October 5, 2026 fixed confocal trace timestamp collisions with regression tests, and October 13, 2026 refined the Kikusui PAN-E power-supply current-ramp interface on `main`. [ODMR race fix](#source-earlier) · [Timestamp collision fix](#source-timestamp-fix) · [Power-supply update](#source-activity).

### Selection boundary

Alongside general acquisition frameworks such as PyMoDAQ and superconducting qubit suites such as Qibocal, MAHOS adds distributed optical-and-microwave measurement orchestration tailored to solid-state defect-spin characterization. Source inspection only; no physical instrument run was independently executed, and development provenance was not assigned without credited retained-code evidence.
