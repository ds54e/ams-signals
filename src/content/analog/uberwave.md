---
name: uberWAVE
aliases: []
description: Open-source waveform viewer for large ngspice RAW, UwRaw, Spectre PSF/PSFXL and scalar mixed-signal VCD datasets with memory-mapped loading, min/max decimation and hierarchical caching. WP5 v1.2 completes docking plots, automatic waveform measurements, multi-analysis workspaces, HTTPS URL loading and shareable browser sessions; FST remains unsupported.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: The canonical GitLab commit explicitly credits GLM-5.3 via OpenCode for multi-source sessions, source-bound panes, measurements and browser support. The current session implementation retains the credited source identity and lifecycle behavior.
  sources:
    - development-20261124-code
    - development-20261124-retained
  reviewedAt: '2026-11-24'
access: Public C++20 source with a GPLv2 license file and separate third-party terms. Completed WP5 releases provide Windows, Linux and WebAssembly browser builds.
addedAt: '2026-10-26'
reviewedAt: '2026-12-26'
sources:
  - id: site
    title: Official NLnet project introduction
    url: https://nlnet.nl/project/uberWAVE/
    purpose: official
  - id: code
    title: Canonical uberWAVE GitLab repository
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave
    purpose: code
  - id: release
    title: WP5 Alpha 1 evaluation release, October 22, 2026
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/releases/wp5-alpha1
  - id: wp4-release
    title: WP4 technology demonstrator v1.1
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/tags/wp4-v1.1
  - id: readme
    title: WP5 alpha features and development roadmap
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/blob/53480275199affda8d86dba6a60110dc37bb3b5a/README.md
  - id: building
    title: Released Windows, Linux and browser build requirements
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/blob/53480275199affda8d86dba6a60110dc37bb3b5a/Docs/Building.md
  - id: engine
    title: Released reader, decimation, cache and import implementation
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/tree/53480275199affda8d86dba6a60110dc37bb3b5a/wp3-data-engine/src
  - id: session
    title: Released viewer file detection and multi-analysis session implementation
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/tree/53480275199affda8d86dba6a60110dc37bb3b5a/wp5-viewer/session
  - id: psf-tests
    title: Released ASCII, binary and PSF-XL regression fixtures and checks
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/tree/53480275199affda8d86dba6a60110dc37bb3b5a/wp3-data-engine/tools/psf_tests
  - id: wp4-report
    title: WP4 formats, progressive conversion preview and prototype limits
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/blob/c75a89c8fae0eecdf18a3b31c4f2b55af56b1ae2/Docs/WP4_Report.md
  - id: license
    title: License text shipped with WP5 Alpha 1
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/blob/53480275199affda8d86dba6a60110dc37bb3b5a/LICENSE
  - id: development-20261124-code
    title: Explicit AI attribution with executable multi-source viewer changes
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/commit/c37f94eed3476237b7c8db86584355c21cef255d
  - id: development-20261124-retained
    title: Current canonical session implementation retains source-bound behavior
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/blob/b6d23971e025eb64e9b65e46fdd2c8c0ec8036c2/wp5-viewer/session/Session.cpp
  - id: release-wp5-v1-1
    title: Completed WP5 v1.1 full visualization engine release
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/releases/wp5-v1.1
  - id: release-wp5-v1-2
    title: WP5 v1.2 full visualization engine release
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/releases/wp5-v1.2
  - id: commit-wp5-v1-2
    title: WP5 v1.2 release commit on canonical GitLab repository
    url: https://gitlab.symbioticeda.com/Juan_25/uberwave/-/commit/d962524f3b076be6b56a8cb0462ecea4bb02fb3a
---

### Scope and limits

The viewer inspects simulator outputs rather than executing a circuit solver. Docking multi-pane plots, linked/independent axes, X-Y and nested sweep views, A/B cursors, automatic waveform measurements and multi-analysis sessions support electrical-result inspection, giving conventional Simulation coverage. Mixed-signal VCD support added in `wp5-v1.1` is explicitly limited to scalar VCD signals, no FST reader is established, and Spectre regression fixtures do not claim universal proprietary-format coverage. [Official introduction](#source-site) · [WP5 v1.1 release](#source-release-wp5-v1-1) · [WP5 v1.2 release](#source-release-wp5-v1-2).

### Implementation

The C++20 data engine supports ngspice ASCII and binary RAW, internal UwRaw, Spectre ASCII/binary PSF and PSF-XL directories, and scalar mixed-signal VCD. `RawBinaryReader` selects Windows `CreateFileMappingW`/`MapViewOfFile` or POSIX `mmap` with a buffered fallback, `Decimator` retains ordered first/minimum/maximum/last samples per viewport bucket, `SignalCache` builds bounded hierarchical min/max pyramids in a background thread, and `SignalQueryEngine` selects cached levels or direct decimation. Browser WebAssembly builds use bounded reads rather than native memory mapping and require WebGL2 and cross-origin isolation. [Parsers and converters](#source-engine) · [Viewer dispatch and sessions](#source-session) · [Format checks](#source-psf-tests) · [Platform boundary](#source-building).

Progressive preview displays partial data while an existing file is converted; live viewing while a simulator is actively writing new results was not independently verified. Upstream performance figures and test counts remain author-reported. [WP4 conversion preview](#source-wp4-report) · [Project status](#source-readme).

### Maintenance evidence

Completed visualization-engine releases `wp5-v1.1` (November 30, 2026) and `wp5-v1.2` (December 19, 2026, commit `d962524f3b076be6b56a8cb0462ecea4bb02fb3a`) supersede the October 22, 2026 WP5 Alpha 1 (`53480275199affda8d86dba6a60110dc37bb3b5a`) and July 17, 2026 WP4 v1.1 demonstrator releases. `wp5-v1.1` adds default-docking plots, waveform drag-and-drop, linked/independent axes, X-Y and nested sweep plotting, scalar mixed-signal VCD, A/B cursors, automatic waveform measurements, named annotation save/load, multi-source/multi-analysis workspaces and workspace preservation on invalid RAW/UwRaw opens. `wp5-v1.2` adds folder-browsing multi-file import, improved large-simulation responsiveness and stacked plot layouts, direct waveform loading from HTTPS URLs and shareable/restorable browser viewer sessions. [Latest WP5 v1.2 release](#source-release-wp5-v1-2) · [WP5 v1.2 commit](#source-commit-wp5-v1-2) · [WP5 v1.1 release](#source-release-wp5-v1-1) · [Earlier alpha release](#source-release) · [Earlier demonstrator](#source-wp4-release).

The repository ships GNU GPL version 2 license text and separately documents third-party terms. This review inspected source and release metadata without executing the viewer, its tests or its bundled binaries. The activity strip uses the December 19, 2026 `wp5-v1.2` release (`release-wp5-v1-2`) as one reviewed public signal, without fabricating monthly commit history. [License file](#source-license) · [Latest WP5 v1.2 release](#source-release-wp5-v1-2).

### Development provenance

The canonical GitLab commit explicitly credits GLM-5.3 via OpenCode for multi-source sessions, source-bound panes, measurements and browser support. The session implementation retains the credited source identity and lifecycle behavior. This supports AI-ASSISTED software development without making waveform viewing a runtime AI operation. [Attributed implementation](#source-development-20261124-code) · [Retained session code](#source-development-20261124-retained).

### Selection boundary

Alongside RTL waveform viewers in Digital and general SPICE GUIs, uberWAVE provides a dedicated high-throughput native and WebAssembly analog/mixed-signal waveform viewer with memory-mapped RAW/UwRaw, Spectre PSF/PSFXL and scalar VCD handling. [Canonical repository](#source-code) · [Official introduction](#source-site).
