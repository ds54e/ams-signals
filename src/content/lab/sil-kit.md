---
name: "SIL Kit"
aliases:
  - "Vector SIL Kit"
description: "Distributed SIL and HIL co-simulation middleware for driving virtual or bridged CAN, Ethernet, LIN, FlexRay, Data and RPC buses, capturing PCAP and MDF4 traffic with live monitor telemetry, and orchestrating deterministic time-synchronized test runs and trace replays. Connecting physical SocketCAN, TAP, GPIO, QEMU or FMU targets requires separate companion adapters."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  test:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Sonnet 5.5 and Claude Opus 5.5 are co-authored on commit c9afb184 (PR #482), which adds VAsioRegistry::SetTcpRequired() and IsListeningOnTcp() plus GoogleTest unit tests so sil-kit-registry fails cleanly without a TCP socket. The methods remain retained in SilKit/source/core/vasio/VAsioRegistry.cpp."
  sources:
    - activity
    - vasio-registry
  reviewedAt: "2027-01-02"
access: "MIT-licensed C++14/C CMake library and CLI utilities (sil-kit-registry, sil-kit-system-controller, sil-kit-monitor) with bundled submodules; bridging physical SocketCAN, TAP, GPIO, QEMU or FMU targets uses separate companion SIL Kit adapters."
addedAt: "2027-01-02"
reviewedAt: "2027-01-02"
sources:
  - id: code
    title: "Canonical SIL Kit repository"
    url: "https://github.com/vectorgrp/sil-kit"
    purpose: code
  - id: official
    title: "Official SIL Kit documentation"
    url: "https://vectorgrp.github.io/sil-kit-docs"
    purpose: official
  - id: activity
    title: "PR #482 adding SetTcpRequired(), IsListeningOnTcp() and registry unit tests"
    url: "https://github.com/vectorgrp/sil-kit/commit/c9afb184568c28f9b33ad411b56f4c0eed3cd6a9"
  - id: release-5-0-9
    title: "SIL Kit v5.0.9 release"
    url: "https://github.com/vectorgrp/sil-kit/releases/tag/v5.0.9"
  - id: mdf-trace-error
    title: "PR #479 MDF trace extension sink and replay error handling"
    url: "https://github.com/vectorgrp/sil-kit/commit/11b672390812757d9d3b1bc8d98dadcb20640275"
  - id: timesync-log-fix
    title: "PR #416 timesync logging argument fix"
    url: "https://github.com/vectorgrp/sil-kit/commit/d45e8cc0f3d5cd23756937e3ae03ccbdeb3a0d61"
  - id: readme
    title: "SIL Kit README and architecture overview"
    url: "https://github.com/vectorgrp/sil-kit/blob/c9afb184568c28f9b33ad411b56f4c0eed3cd6a9/README.rst"
  - id: license
    title: "MIT license and copyright notices"
    url: "https://github.com/vectorgrp/sil-kit/blob/c9afb184568c28f9b33ad411b56f4c0eed3cd6a9/LICENSE"
  - id: can-controller
    title: "CAN controller service interface"
    url: "https://github.com/vectorgrp/sil-kit/blob/c9afb184568c28f9b33ad411b56f4c0eed3cd6a9/SilKit/include/silkit/services/can/ICanController.hpp"
  - id: timesync-service
    title: "Deterministic time synchronization service interface"
    url: "https://github.com/vectorgrp/sil-kit/blob/c9afb184568c28f9b33ad411b56f4c0eed3cd6a9/SilKit/include/silkit/services/orchestration/ITimeSyncService.hpp"
  - id: pcap-sink
    title: "PCAP bus-traffic trace sink implementation"
    url: "https://github.com/vectorgrp/sil-kit/blob/c9afb184568c28f9b33ad411b56f4c0eed3cd6a9/SilKit/source/tracing/PcapSink.cpp"
  - id: registry-cli
    title: "SIL Kit registry CLI entry point"
    url: "https://github.com/vectorgrp/sil-kit/blob/c9afb184568c28f9b33ad411b56f4c0eed3cd6a9/Utilities/SilKitRegistry/Registry.cpp"
  - id: vasio-registry
    title: "Retained VAsioRegistry::IsListeningOnTcp() and SetTcpRequired() methods"
    url: "https://github.com/vectorgrp/sil-kit/blob/c9afb184568c28f9b33ad411b56f4c0eed3cd6a9/SilKit/source/core/vasio/VAsioRegistry.cpp#L72-L80"
relations:
  - company: synopsys
    kind: organization-named-in-source
    source: license
---

### Scope and limits

SIL Kit provides conventional Control, Acquisition and Test middleware for distributed software-in-the-loop (SIL) and hardware-in-the-loop (HIL) co-simulation. Control covers driving and stimulating CAN, Ethernet, LIN, FlexRay, Data and RPC endpoints and managing participant lifecycle states; Acquisition covers live bus-traffic recording into PCAP or MDF4 trace sinks alongside runtime monitor telemetry; Test covers deterministic time-synchronized multi-participant test orchestration and trace replay. Core middleware connects distributed participants over TCP or local domain sockets, while physical SocketCAN, TAP, GPIO, QEMU or FMU bridging relies on separate companion SIL Kit adapters, and software co-simulation does not by itself establish physical bus timing or hardware qualification. [README](#source-readme) · [Official documentation](#source-official) · [License](#source-license).

### Implementation

The MIT-licensed C++14 and C codebase builds with CMake into the SIL Kit library and standalone utilities (`sil-kit-registry`, `sil-kit-system-controller`, `sil-kit-monitor`) using bundled submodules. Key interfaces and runtime components include `ICanController.hpp` for bus stimulus and reception, `ITimeSyncService.hpp` for virtual-time stepping and orchestration, `PcapSink.cpp` for packet trace capture, and `Utilities/SilKitRegistry/Registry.cpp` plus `VAsioRegistry.cpp` for participant discovery and socket lifecycle management. The repository `LICENSE` names both Vector Informatik GmbH (`2022`) and Synopsys, Inc. (`2026`) in its copyright header. [CAN controller](#source-can-controller) · [Time-sync service](#source-timesync-service) · [PCAP sink](#source-pcap-sink) · [Registry utility](#source-registry-cli) · [License](#source-license).

### Maintenance evidence

First-parent history on `main` shows ongoing release and runtime maintenance through December 2026: August 28, 2026 fixes missing timesync logging arguments (`PR #416`), December 18, 2026 adds clean failure handling when an MDF tracing extension returns no sink or replay file (`PR #479`), December 22, 2026 publishes release `v5.0.9`, and later on December 22, 2026 integrates `PR #482` adding `SetTcpRequired()`/`IsListeningOnTcp()` and GoogleTest unit tests so `sil-kit-registry` exits cleanly when TCP binding fails. All dates are UTC committer or release publication dates. [PR #482 checkpoint](#source-activity) · [Release v5.0.9](#source-release-5-0-9) · [MDF trace error fix](#source-mdf-trace-error) · [Timesync log fix](#source-timesync-log-fix).

### Development provenance

Commit `c9afb184568c28f9b33ad411b56f4c0eed3cd6a9` on December 22, 2026 (`PR #482`) carries `Co-authored-by` trailers crediting Claude Sonnet 5.5 and Claude Opus 5.5 alongside Vector maintainers for adding `VAsioRegistry::IsListeningOnTcp()`, `VAsioRegistry::SetTcpRequired(bool)`, TCP-required error handling in `sil-kit-registry` and GoogleTest regression coverage. Those methods remain retained at lines 72–80 of `SilKit/source/core/vasio/VAsioRegistry.cpp`. This establishes AI-ASSISTED development for that credited retained implementation without attributing unrelated middleware code to AI; all functional runtime AI flags remain false. [PR #482 commit](#source-activity) · [Retained VAsioRegistry methods](#source-vasio-registry).

### Selection boundary

SIL Kit fills a distributed bus co-simulation and HIL/SIL orchestration niche in Lab distinct from single-host instrument drivers or standalone logic analyzers. The Golden Company link to Synopsys records only the copyright notice present in `LICENSE` and does not imply product adoption or internal capability. Review covered public source code, license headers and commit history only; no distributed bus co-simulation or hardware adapter bridge was independently executed. [Canonical repository](#source-code) · [License](#source-license).
