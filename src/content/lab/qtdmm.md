---
name: "QtDMM"
aliases: []
description: "Cross-platform Qt desktop application for connecting to digital multimeters over serial and network interfaces, acquiring live measurements, plotting real-time traces and logging recorded sessions. Relies on supported DMM protocols and user hardware rather than providing automated test-sequence orchestration."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude-attributed commit fixed a re-entrant send race in InstrumentWorker and TcpRawLink connection handling, merged via PR #748 with regression tests retained in master."
  sources: ["dev-worker-commit", "activity", "dev-retained-device"]
  reviewedAt: "2026-12-05"
access: "GPL-3.0 C++ and Qt application; requires compatible digital multimeter hardware or supported network/serial meter interfaces for live acquisition."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: code
    title: "Canonical QtDMM repository"
    url: "https://github.com/qtdmm/QtDMM"
    purpose: code
  - id: website
    title: "Official QtDMM website"
    url: "http://www.qtdmm.de"
    purpose: official
  - id: activity
    title: "Merge PR #748 fixing InstrumentWorker re-entrant send"
    url: "https://github.com/qtdmm/QtDMM/commit/c02ab5e7edab21ef6174d82187667439a08731ad"
  - id: dev-worker-commit
    title: "Claude-attributed InstrumentWorker and TcpRawLink fix"
    url: "https://github.com/qtdmm/QtDMM/commit/1413d5f46cc07fa58c969eb7ae9d9eb43a3cdfe9"
  - id: dev-retained-device
    title: "Retained network instrument device implementation"
    url: "https://github.com/qtdmm/QtDMM/blob/c02ab5e7edab21ef6174d82187667439a08731ad/src/device/instrument/instrumentdevice.cpp"
---

### Scope and limits

Configuring serial/network meter links covers Control, streaming live readings covers Acquisition and plotting, statistics and session log inspection cover Analysis. All stages are conventional; QtDMM targets bench multimeter capture rather than multi-instrument test-plan execution. [Website](#source-website) · [Instrument device](#source-dev-retained-device).

### Maintenance evidence

Continuously maintained since 2015 on `master`, December 2026 pull requests (#745–#748) added network device address configuration and fixed `TcpRawLink` / `InstrumentWorker` connection reliability. [PR #748 merge](#source-activity).

### Development provenance

Commit `1413d5f46cc07fa58c969eb7ae9d9eb43a3cdfe9`, explicitly co-authored by Claude and integrated into `master` via PR #748, resolved a socket reset crash in `InstrumentWorker` and `TcpRawLink` with network regression tests retained in `src/device/instrument/`. [Attributed commit](#source-dev-worker-commit) · [Integration merge](#source-activity) · [Retained implementation](#source-dev-retained-device).

### Selection boundary

QtDMM provides a mature cross-platform desktop DMM logger and plotter supporting dozens of serial and network multimeter protocols independently of sigrok or Python VISA scripts. Source inspection only; no live multimeter hardware was connected.
