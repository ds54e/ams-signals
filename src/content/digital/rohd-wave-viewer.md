---
name: "ROHD Wave Viewer"
aliases: ["rohd-wave-viewer"]
description: "Open-source Flutter and Dart waveform viewer for inspecting VCD simulation traces in desktop or browser environments and embedding inside ROHD debug workflows. Focuses on interactive signal browsing rather than RTL simulation or batch assertion scripting."
scope:
  verification:
    ai: false
access: "BSD-3-Clause Dart and Flutter implementation; requires Dart/Flutter tooling to build locally and VCD traces from external simulators."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
relations:
  - company: intel
    kind: organization-named-in-source
    source: code
sources:
  - id: code
    title: "Canonical ROHD Wave Viewer repository"
    url: "https://github.com/intel/rohd-wave-viewer"
    purpose: code
  - id: website
    title: "ROHD Wave Viewer API documentation"
    url: "https://intel.github.io/rohd-wave-viewer/api/"
    purpose: official
  - id: activity
    title: "Fix GUI test suite (#29)"
    url: "https://github.com/intel/rohd-wave-viewer/commit/c387203009d1248c054a681a1be0de78a2d74be1"
  - id: appbar
    title: "Fix container sizing bug in the app bar (#28)"
    url: "https://github.com/intel/rohd-wave-viewer/commit/f2d4e218ad2cc81b8bd544bc5f9d4d4ae8bfa602"
  - id: viewer
    title: "Embeddable waveform viewer widget entrypoint"
    url: "https://github.com/intel/rohd-wave-viewer/blob/c387203009d1248c054a681a1be0de78a2d74be1/lib/embedded_wave_viewer.dart"
---

### Scope and limits

Interactive VCD loading, hierarchy navigation and waveform rendering serve conventional Verification debugging. ROHD Wave Viewer is a separate user-facing GUI and embeddable Flutter widget from the core ROHD HDL framework, and does not perform simulation or synthesis. [API documentation](#source-website) · [Viewer widget](#source-viewer).

### Maintenance evidence

Maintained continuously since April 2024 under `intel/rohd-wave-viewer`, November 6, 2026 commits on `main` resolved an app-bar container sizing bug and updated GUI tests for the 0.1.2 release. [App-bar fix](#source-appbar) · [GUI test fix](#source-activity).

### Selection boundary

ROHD Wave Viewer adds a Dart/Flutter cross-platform and browser-embeddable VCD waveform viewer distinct from Rust/GTK desktop tools and Python trace libraries. Source inspection only; no Flutter build or trace inspection session was run.
