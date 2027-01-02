---
name: "QtDMM"
aliases: []
description: "Cross-platform Qt desktop application for acquiring live multimeter readings, controlling SCPI power supplies and function generators over serial, USB-TMC or mDNS network links, plotting multi-axis graphs and running Python 3 measurement scripts with PASS/FAIL limit tests. Live bench operation depends on supported instrument protocols and user hardware, with simulated instruments available for testing."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  test:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude-attributed commit fixed a re-entrant send race in InstrumentWorker and TcpRawLink connection handling, merged via PR #748 with regression tests retained in master."
  sources:
    - dev-worker-commit
    - activity
    - dev-retained-device
  reviewedAt: '2026-12-05'
access: "GPL-3.0-or-later C++ and Qt application; live bench operation requires compatible multimeters, SCPI supplies or function generators over serial, USB or network links, while built-in simulated instruments run without hardware."
addedAt: '2026-12-05'
reviewedAt: '2027-01-02'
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
  - id: release-27-1-rc1
    title: "Pre-release 27.1-rc1 adding SCPI supplies, generators and Python scripting"
    url: "https://github.com/qtdmm/QtDMM/releases/tag/27.1-rc1"
  - id: alarm-quit-integration
    title: "Merge PR #976 adding alarm-triggered output shutoff and regression tests"
    url: "https://github.com/qtdmm/QtDMM/commit/4082f52cefe55341a5096d67dc35b70fbebbc7d2"
  - id: script-service
    title: "Embedded Python 3 measurement script service implementation"
    url: "https://github.com/qtdmm/QtDMM/blob/4082f52cefe55341a5096d67dc35b70fbebbc7d2/src/service/scriptservice.cpp"
  - id: output-device
    title: "Controlled power-supply and generator output-device implementation"
    url: "https://github.com/qtdmm/QtDMM/blob/4082f52cefe55341a5096d67dc35b70fbebbc7d2/src/core/outputdevice.cpp"
  - id: limit-test-docs
    title: "PASS/FAIL tolerance limit test documentation"
    url: "https://github.com/qtdmm/QtDMM/blob/4082f52cefe55341a5096d67dc35b70fbebbc7d2/docs/user/limit-test.md"
  - id: python-scripts-docs
    title: "Built-in Python 3 measurement script workflow and qtdmm package guide"
    url: "https://github.com/qtdmm/QtDMM/blob/4082f52cefe55341a5096d67dc35b70fbebbc7d2/docs/user/python.md"
  - id: release-27-1
    title: "Stable release 27.1 adding SCPI supply/AWG control, Python scripting and new graphing engine"
    url: "https://github.com/qtdmm/QtDMM/releases/tag/27.1"
  - id: maintenance-20270101
    title: "Merge PR #988 preserving manually re-enabled SCPI outputs and adding e-stop matrix tests"
    url: "https://github.com/qtdmm/QtDMM/commit/d5fc5227e4325b6f33efe0ab1a1ae2ac3faa2891"
---

### Scope and limits

QtDMM spans conventional Control, Acquisition, Analysis and Test. Control covers serial/USB-TMC/mDNS instrument links plus SCPI power-supply and function-generator configuration with emergency ALL OFF and alarm-driven output shutoff; Acquisition covers live multi-device readout and transient recording; Analysis covers multi-axis QCustomPlot graphing, cursors, XY/histogram/heatmap/Poincaré plots and session statistics; Test covers built-in PASS/FAIL tolerance limit tests with recorded verdicts, simulated meters/supplies/generators, and the integrated Python 3 measurement procedure runner with parameter forms, persisted Results tables and bundled characterization scripts (diode I-V, Bode plot, AC bandwidth and battery discharge). Stable release `27.1` ("from bench to lab") ships these PSU/AWG control, Python scripting and graphing capabilities, and `tools/qtdmm-mcp.py` remains a generic MCP interface that does not set any runtime AI stage flag. [Website](#source-website) · [Release 27.1](#source-release-27-1) · [Limit test guide](#source-limit-test-docs) · [Python scripting guide](#source-python-scripts-docs).

### Implementation

The C++/Qt application manages concurrent bench sessions over serial, USB-TMC and network SCPI/mDNS links (`instrumentdevice.cpp`, `outputdevice.cpp`) with a QCustomPlot graph engine and local SCPI server. `ScriptService` launches trusted Python 3 measurement scripts against the local SCPI server with scoped output permissions and the bundled `qtdmm` package (`sweep`, `wait_stable`, `results`), while `OutputGuard` and alarm actions enforce emergency and alarm-quit output shutoffs. [Instrument device](#source-dev-retained-device) · [Output device](#source-output-device) · [Script service](#source-script-service) · [Alarm-quit merge](#source-alarm-quit-integration).

### Maintenance evidence

Continuously maintained on `master`, December 4, 2026 merged PR #748 fixing `TcpRawLink` and `InstrumentWorker` re-entrant send reliability, December 14 published pre-release `27.1-rc1`, December 23 merged PR #976 hardening alarm-triggered output shutoff across core output handling, SCPI, scripting, UI guards and tests, December 31, 2026 published stable release `27.1` ("from bench to lab") delivering SCPI PSU/AWG control, embedded Python 3 scripting and the new graphing engine, and January 1, 2027 merged PR #988 (`d5fc5227`) ensuring manually re-enabled outputs stay on when a SCPI client disconnects alongside e-stop matrix tests. All dates are UTC committer or release publication dates. [PR #748 merge](#source-activity) · [Pre-release 27.1-rc1](#source-release-27-1-rc1) · [PR #976 merge](#source-alarm-quit-integration) · [Release 27.1](#source-release-27-1) · [PR #988 merge](#source-maintenance-20270101).

### Development provenance

Commit `1413d5f46cc07fa58c969eb7ae9d9eb43a3cdfe9`, explicitly co-authored by Claude and integrated into `master` via PR #748, resolved a socket reset crash in `InstrumentWorker` and `TcpRawLink` with network regression tests retained in `src/device/instrument/`. This establishes AI-ASSISTED for that retained fix without attributing unrelated code to AI; all runtime AI stage flags remain false. [Attributed commit](#source-dev-worker-commit) · [Integration merge](#source-activity) · [Retained implementation](#source-dev-retained-device).

### Selection boundary

QtDMM provides a cross-platform desktop multi-instrument bench environment combining legacy and modern multimeter logging, SCPI supply/generator control, PASS/FAIL limit testing and integrated Python characterization procedures independently of sigrok or standalone PyVISA stacks. Source inspection only; no live bench hardware was connected. [Canonical repository](#source-code) · [Release 27.1](#source-release-27-1).
