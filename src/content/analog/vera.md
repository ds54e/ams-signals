---
name: VerA
description: C++23 and LLVM compiler for Verilog (IEEE 1364-2005), Verilog-A and Verilog-AMS (LRM 2023) that runs testbenches directly or emits native executables, OSDI 0.3–0.5 and C simulator libraries, LLVM IR device kernels and Yosys RTLIL. Version 0.30.0 replaces the earlier Zig codebase with a unified front end; official releases target Linux x86-64/arm64 only.
scope:
  simulation:
    ai: false
access: Public Apache-2.0 C++23 source (requires GCC 13/Clang 19, CMake and libLLVM 18–23, or Nix) with prebuilt Linux x86-64 and arm64 packages (.deb, .rpm, Arch, installer script; glibc >=2.35). Version 0.30.x has no official macOS, Windows or WebAssembly binaries, and OSDI hosts remain external.
addedAt: '2026-10-31'
reviewedAt: "2027-01-02"
sources:
- id: "official"
  title: "Official project website"
  url: "https://scouren.github.io/VerA/"
  purpose: "official"
- id: code
  title: Canonical public implementation
  url: https://github.com/Scouren/VerA
  purpose: code
- id: readme
  title: Reviewed project workflow and boundaries
  url: https://github.com/Scouren/VerA/blob/c3df3498ec42a761f5c70332507fcbee05ad796a/README.md
- id: activity
  title: Reviewed substantive first-parent implementation
  url: https://github.com/Scouren/VerA/commit/14541a6f966b2e96eca145546b36e4550078dc0f
- id: contract
  title: Native device/host contract
  url: https://github.com/Scouren/VerA/blob/c3df3498ec42a761f5c70332507fcbee05ad796a/lib/contract.zig
- id: osdi
  title: OSDI boundary checks
  url: https://github.com/Scouren/VerA/blob/c3df3498ec42a761f5c70332507fcbee05ad796a/src/codegen/osdi.zig
- id: changelog
  title: Version-specific implementation and test account
  url: https://github.com/Scouren/VerA/blob/c3df3498ec42a761f5c70332507fcbee05ad796a/CHANGELOG.md
- id: review-20261103-implementation
  title: "Elaboration, folding and preprocessing implementation/tests"
  url: https://github.com/Scouren/VerA/commit/ed5d6ff4b0962254099be8e4d0f9d63b82d86cdf
- id: review-20261103-release
  title: "VerA v0.23.0 release"
  url: https://github.com/Scouren/VerA/releases/tag/v0.23.0
- id: review-20261103-changelog
  title: "Version-specific conformance and performance account"
  url: https://github.com/Scouren/VerA/blob/d26fe7f1144d2e0fbcff4a3618adadc2f794454b/CHANGELOG.md
- id: related-conformance
  title: "Separate tool-neutral harness and imported VerA fixtures"
  url: "https://github.com/Scouren/Conformance-Suite/blob/06226fa7632f12d05c0d055ac4fcf0179b3e9381/README.md"
- id: related-espice
  title: "Distinct host circuit simulator using VerA device kernels"
  url: "https://github.com/Scouren/ESpice/blob/9578555f68b1af9cdc252113beffdc5f3ae55d4e/README.md"
- id: release-0-30-1
  title: "VerA v0.30.1 C++/LLVM release following the v0.30.0 rewrite"
  url: "https://github.com/Scouren/VerA/releases/tag/v0.30.1"
- id: maintenance-20270101
  title: "Immediate initial-condition handling for idt with reset in device code (#146)"
  url: "https://github.com/Scouren/VerA/commit/ad8133c3dcff210045426dc731083cef5c1cd072"
- id: readme-v030
  title: "C++23/LLVM unified Verilog, Verilog-A and Verilog-AMS compiler README"
  url: "https://github.com/Scouren/VerA/blob/ad8133c3dcff210045426dc731083cef5c1cd072/README.md"
---

### Implementation

Version 0.30.0 (published January 1, 2027, followed by `v0.30.1`) replaces the earlier Zig VerA codebase (`v0.23.0` and prior, sharing no code) with a single C++23 driver, unified front end and LLVM 18–23 back end for Verilog (IEEE 1364-2005), Verilog-A and Verilog-AMS (LRM 2023). `vera --run` executes four-state event-driven Verilog and Newton/transient/AC/noise analog or mixed testbenches directly, `--emit=exe` compiles native programs compared byte-for-byte against `--run`, `--emit=osdi` exports OSDI 0.3, 0.4 and 0.5 device libraries for ngspice, VACASK and other hosts, `--emit=shared`/`--emit=lib` emit C-interface simulator libraries, `--emit=core` emits LLVM IR device kernels (including SIMD and GPU targets), and `--emit=rtlil` exports netlists for Yosys. The earlier Zig output (`--emit-zig`, `lib/contract.zig`) is retired in `v0.30.x`. This compiled model and testbench execution serves conventional Simulation, distinct from Gnucap's C++ plugin compiler and from ESPice. [Current C++/LLVM README](#source-readme-v030) · [v0.30.1 release](#source-release-0-30-1) · [Historical Zig README](#source-readme) · [Historical Zig contract](#source-contract) · [Historical Zig OSDI backend](#source-osdi).

Official `v0.30.x` releases provide Linux x86-64 and arm64 packages (`.deb`, `.rpm`, Arch, installer script; glibc >=2.35) and Nix builds, with no official macOS, Windows or WebAssembly release binaries. Building from source requires GCC 13 or Clang 19, CMake and `libLLVM` 18–23 (with LLVM 23 recommended), and external host simulators remain separate requirements for OSDI or C device libraries. [Current C++/LLVM README](#source-readme-v030).

### Maintenance evidence

On January 1, 2027, VerA shipped the C++23/LLVM rewrite in `v0.30.0` (15:29:40 UTC) and bug-fix/performance release `v0.30.1` (16:51:44 UTC, fixing compiled wide-memory word access and multi-instance compilation speed). The latest reviewed meaningful first-parent checkpoint on `main` is `ad8133c3dcff210045426dc731083cef5c1cd072` (2027-01-01T23:24:34Z, PR #146), ensuring `idt` with a reset applies its initial condition immediately in device code as well, with updates across `src/ir/osdi_nets.cpp`, `tools/osdi_ac.py`, `unittests/test_core.cpp` and `unittests/test_osdi.cpp`. Upstream reports 6,700/6,733 tests passing on the VAMS Conformance Suite plus Icarus Verilog and five companion suites under `v0.30.x`; these remain project-reported results, not independently reproduced or proof of complete language conformance. Historical Zig-era checkpoints (`14541a6f966b` and `v0.23.0` `ed5d6ff4b096`) are retained for provenance. [Latest main checkpoint](#source-maintenance-20270101) · [v0.30.1 release](#source-release-0-30-1) · [Current C++/LLVM README](#source-readme-v030) · [Historical v0.23.0 release](#source-review-20261103-release) · [Historical v0.23.0 commit](#source-review-20261103-implementation) · [Historical October commit](#source-activity) · [Historical changelog](#source-changelog) · [Historical v0.23.0 changelog](#source-review-20261103-changelog).

### Selection boundary

Retain VerA as an independently usable unified Verilog/Verilog-A/Verilog-AMS compiler and device-model emitter (OSDI 0.3–0.5, C ABI, LLVM IR and Yosys RTLIL). ESPice consumes VerA-compiled device kernels in its circuit-solve workflow, while the separate VAMS Conformance Suite runs tool adapters against shared and imported fixtures that trace their HDL fixture lineage to VerA. Consequently these are distinct engineering operations but not independent numerical or language-validation corpora; do not combine the repositories' activity, fixture totals or development provenance. Static source review only; no compiler build or conformance campaign was executed. [v0.30.1 release](#source-release-0-30-1) · [Latest main checkpoint](#source-maintenance-20270101) · [Suite lineage](#source-related-conformance) · [Host workflow](#source-related-espice).
