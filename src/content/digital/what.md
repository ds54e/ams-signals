---
name: "WHAT"
aliases: []
description: "Browser HDL debugger combining source navigation, waveform inspection and Icarus-based simulation/debug paths. Generated knowledge databases connect hierarchy and driver/load diagrams to trace values, while the WebAssembly build kit supplies compiler, simulator and debug-VPI components with separate toolchain and licensing requirements."
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "The maintainer credits AI-assisted development of the HDL and waveform application, including its interface and functional logic."
  sources: ["readme"]
  reviewedAt: "2026-11-12"
access: "MIT original project code with separately licensed bundled components, including GPL-2.0 Icarus/debug-VVP files. Rebuilding the WebAssembly kit requires the documented Icarus fork, Emscripten and native build tools; artifact inspection requires matching KDB and waveform data."
addedAt: "2026-09-05"
reviewedAt: '2026-12-21'
sources:
  - id: "code"
    title: "Canonical WHAT repository"
    url: "https://github.com/rain91508-cmd/what"
    purpose: "code"
  - id: "readme"
    title: "README at the reviewed revision"
    url: "https://github.com/rain91508-cmd/what/blob/e176ca3e0b981031ca2e47da368d8c84df21f4ab/README.md"
  - id: "implementation"
    title: "Reviewed implementation: server/src/handlers/wave_handler.rs"
    url: "https://github.com/rain91508-cmd/what/blob/e176ca3e0b981031ca2e47da368d8c84df21f4ab/server/src/handlers/wave_handler.rs"
  - id: "activity"
    title: "Fix waveform ghost, avoid flicker on cursor-only clicks, reset signal panel page on module switch"
    url: "https://github.com/rain91508-cmd/what/commit/6c0348fb8ac87ea384023ef8237fe4b4f0b2a99f"
  - id: driver-extraction
    title: "Surelog/UHDM-based driver-edge extraction"
    url: https://github.com/rain91508-cmd/what/blob/e176ca3e0b981031ca2e47da368d8c84df21f4ab/interpreter/src/driver_analyzer.cpp
  - id: release-entry
    title: "Packaged interpreter/server and source-navigation corrections"
    url: https://github.com/rain91508-cmd/what/releases/tag/v1.1.1
  - id: review-20261129-activity
    title: "Fix Drivers-tab const jump, dead source traces and repeat line jumps"
    url: "https://github.com/rain91508-cmd/what/commit/f0889cd107db6779de0bcaae4cff13f47c1ef04e"
  - id: review-20261129-interpreter
    title: "Align instance signal records with definitions and fix phantom widths"
    url: "https://github.com/rain91508-cmd/what/commit/cf10ec6308edcfa6e5ade4ccf425e5bbd6e4453b"
  - id: wasm-build-license-split
    title: "Publish simulator build sources and separate component licenses"
    url: "https://github.com/rain91508-cmd/what/commit/1bfe08506fa5b5b258a1c69855c9e7e7885e39a0"
  - id: original-code-license
    title: "MIT license for original WHAT code"
    url: "https://github.com/rain91508-cmd/what/blob/1bfe08506fa5b5b258a1c69855c9e7e7885e39a0/LICENSE"
  - id: gpl-debug-notice
    title: "GPL notice for Icarus patches and debug-VPI components"
    url: "https://github.com/rain91508-cmd/what/blob/1bfe08506fa5b5b258a1c69855c9e7e7885e39a0/wasm-build/GPL-2.0-NOTICE.txt"
  - id: wasm-build-guide
    title: "WebAssembly compiler, simulator and debug build requirements"
    url: "https://github.com/rain91508-cmd/what/blob/1bfe08506fa5b5b258a1c69855c9e7e7885e39a0/wasm-build/README.md"
  - id: verilator-phantom-connections
    title: "Correct phantom diagram connections in Verilator-produced databases"
    url: "https://github.com/rain91508-cmd/what/commit/61774ce5f586bfbcffd7ec33fd1b75a46a00e1dc"
  - id: diagram-layout-correction
    title: "Keep diagram pins within blocks and resolve ancestor-container overlaps"
    url: "https://github.com/rain91508-cmd/what/commit/11b2fda699a2bf537ff6e9ab83bd747d4978ead4"
---

### Scope and limits

Source navigation, waveform inspection and simulation/debug paths support conventional Verification. Knowledge-database extraction prepares read-only debug information; the WebAssembly Icarus path supplies separate compiler and simulation operations, without establishing DUT authoring or synthesis. [Source navigation](#source-driver-extraction) · [Simulation build path](#source-wasm-build-guide).

Original WHAT code is MIT-licensed, while the bundled Icarus patches and statically linked debug-VPI components listed in the notice are GPL-2.0; zstd has separate BSD terms. The repository-wide MIT claim explicitly excludes those GPL files. [Original code license](#source-original-code-license) · [Component notice](#source-gpl-debug-notice).

### Implementation

The browser links hierarchy, driver/load navigation and waveform-cursor values using matching KDB and FST artifacts, with saved sessions. Surelog-based extraction and packaged interpreter/server entry points remain separate from the Icarus build workflow. [Driver extraction](#source-driver-extraction) · [Waveform handlers](#source-implementation) · [Packaged entry points](#source-release-entry).

The WebAssembly kit builds Icarus compiler stages, the KDB target and a debug VVP with pause/resume/abort support. Reproduction requires the documented Icarus fork, Emscripten and native prerequisites; executable smoke fixtures exercise generated database and waveform outputs. The debug binary is not claimed byte-identical to the earlier batch-only binary. [Build kit and boundaries](#source-wasm-build-guide) · [Source publication](#source-wasm-build-license-split).

### Maintenance evidence

November 29 corrections aligned interpreter signal records and repaired repeated source jumps. December 10 published build orchestration, debug sources and explicit component-license boundaries. [Interpreter correction](#source-review-20261129-interpreter) · [Navigation correction](#source-review-20261129-activity) · [Build and license publication](#source-wasm-build-license-split).

On December 21, 2026 at 07:31:24 UTC, the Verilator KDB fix checks a counterpart's parent module before merging connections, preventing unrelated instance signals from appearing as phantom links. The later meaningful checkpoint at 09:21:25 UTC keeps default pins on left/right edges, sizes positions to the final block and rechecks ancestor containers to prevent overlaps. Both include executable regression checks; reported upstream results were not independently rerun. [Phantom-connection fix](#source-verilator-phantom-connections) · [Latest diagram correction](#source-diagram-layout-correction).

### Development provenance

The retained maintainer disclosure credits AI-assisted implementation of the interface and functional logic. This existing attribution is independent of the conventional Verification stage and does not establish independently verified correctness. [Maintainer disclosure](#source-readme).

### Selection boundary

Integrated source, hierarchy, waveform and simulation/debug navigation provides a distinct workflow alongside waveform-only viewers. Build prerequisites and license boundaries remain explicit; this review inspected sources without rebuilding the simulator or rerunning the browser. [Project overview](#source-readme) · [Build requirements](#source-wasm-build-guide).
