---
name: Workcraft
description: Asynchronous digital circuit modeling, synthesis and formal verification framework built around Signal Transition Graphs and Petri nets, providing DFT scan insertion, Verilog/SystemVerilog netlist export, technology-mapped synthesis, and deadlock-freeness, output-persistency and CSC verification. External synthesis and verification backends are bundled or installed separately, and physical IC or FPGA layout is outside scope.
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
access: MIT-licensed Java (JDK 21+) GUI and CLI console application built with Gradle; external synthesis and verification backends (Petrify, MPSat, Punf, ATACS, ABC and PComp) are distributed in release bundles or installed separately under their own licenses.
addedAt: '2027-01-02'
reviewedAt: '2027-01-02'
sources:
  - id: official
    title: Official Workcraft website
    url: https://workcraft.org
    purpose: official
  - id: code
    title: Canonical Workcraft repository
    url: https://github.com/workcraft/workcraft
    purpose: code
  - id: activity
    title: January 1 Merge PR #1898 skipping empty scan insertion with regression tests
    url: https://github.com/workcraft/workcraft/commit/cb7691c551ed937c6807f0e64711c844a3230d7e
  - id: release-3-5-6
    title: Workcraft 3.5.6 release (v3.5.6-hotfix)
    url: https://github.com/workcraft/workcraft/releases/tag/v3.5.6-hotfix
  - id: petrify-place-loss
    title: December 24 Merge PR #1890 fixing Petrify place loss during STG synthesis
    url: https://github.com/workcraft/workcraft/commit/483ac9e8d4aeae97f0efe1bfd54f2d5b8f1762d9
  - id: output-persistency-exceptions
    title: November 13 Merge PR #1815 adding output persistency verification exceptions
    url: https://github.com/workcraft/workcraft/commit/65f85812e827ec3c87028bc1c7e027f0e01cfff2
  - id: readme
    title: Project README at reviewed HEAD
    url: https://github.com/workcraft/workcraft/blob/cb7691c551ed937c6807f0e64711c844a3230d7e/README.md
  - id: license
    title: MIT license text
    url: https://github.com/workcraft/workcraft/blob/cb7691c551ed937c6807f0e64711c844a3230d7e/LICENSE.txt
  - id: console
    title: Workcraft CLI console entry point
    url: https://github.com/workcraft/workcraft/blob/cb7691c551ed937c6807f0e64711c844a3230d7e/workcraft/WorkcraftCore/src/org/workcraft/Console.java
  - id: verilog-exporter
    title: Digital circuit Verilog and SystemVerilog netlist exporter
    url: https://github.com/workcraft/workcraft/blob/cb7691c551ed937c6807f0e64711c844a3230d7e/workcraft/CircuitPlugin/src/org/workcraft/plugins/circuit/interop/AbstractVerilogExporter.java
  - id: scan-utils
    title: Circuit DFT scan chain insertion utilities
    url: https://github.com/workcraft/workcraft/blob/cb7691c551ed937c6807f0e64711c844a3230d7e/workcraft/CircuitPlugin/src/org/workcraft/plugins/circuit/utils/ScanUtils.java
  - id: mpsat-synthesis
    title: MPSat technology-mapped circuit synthesis plugin
    url: https://github.com/workcraft/workcraft/blob/cb7691c551ed937c6807f0e64711c844a3230d7e/workcraft/MpsatSynthesisPlugin/src/org/workcraft/plugins/mpsat_synthesis/MpsatSynthesisPlugin.java
  - id: mpsat-verification
    title: MPSat formal circuit and STG verification plugin
    url: https://github.com/workcraft/workcraft/blob/cb7691c551ed937c6807f0e64711c844a3230d7e/workcraft/MpsatVerificationPlugin/src/org/workcraft/plugins/mpsat_verification/MpsatVerificationPlugin.java
---

### Scope and limits

Design covers interactive and scriptable asynchronous digital circuit and Signal Transition Graph (STG)/Petri-net modeling, DFT scan insertion and Verilog/SystemVerilog netlist export. Synthesis covers technology-mapped asynchronous circuit synthesis orchestrated through integrated backend plugins (`MPSat`, `Petrify`, `ATACS`, `ABC`). Verification covers formal checking of deadlock freeness, output persistency, Complete State Coding (CSC) and related STG/circuit properties. All three stages are deterministic EDA workflows without runtime AI (`ai: false`). External backend binaries are bundled in official releases or installed separately under their own licenses, and physical IC or FPGA layout is outside Workcraft's scope. [Canonical repository](#source-code) · [Website](#source-official) · [README](#source-readme).

### Implementation

Workcraft is a modular Java (JDK 21+) Gradle application providing both a graphical editor and a headless CLI console (`Console.java`) under the MIT license. `CircuitPlugin` implements digital circuit manipulation, DFT scan-chain insertion (`ScanUtils.java`) and Verilog/SystemVerilog export (`AbstractVerilogExporter.java`), while `MpsatSynthesisPlugin` and `MpsatVerificationPlugin` integrate external unfolding, synthesis and formal verification tools. [Console](#source-console) · [Verilog exporter](#source-verilog-exporter) · [Scan utilities](#source-scan-utils) · [MPSat synthesis](#source-mpsat-synthesis) · [MPSat verification](#source-mpsat-verification) · [License](#source-license).

### Maintenance evidence

Canonical `master` history shows sustained feature and correctness maintenance through late 2026 into January 2027. On November 13, 2026 UTC, PR #1815 (`65f85812e827ec3c87028bc1c7e027f0e01cfff2`) added output-persistency verification exceptions. Release `3.5.6` (`v3.5.6-hotfix`) shipped on December 11, 2026 UTC. On December 24, 2026 UTC, PR #1890 (`483ac9e8d4aeae97f0efe1bfd54f2d5b8f1762d9`) resolved Petrify place loss during synthesis. On January 1, 2027 UTC, first-parent merge PR #1898 (`cb7691c551ed937c6807f0e64711c844a3230d7e`) skipped empty scan insertion and added `ScanCommandTests.java`, establishing the reviewed meaningful checkpoint. [Output persistency exceptions](#source-output-persistency-exceptions) · [Release v3.5.6-hotfix](#source-release-3-5-6) · [Petrify place-loss fix](#source-petrify-place-loss) · [Empty scan insertion fix](#source-activity).

### Development provenance

No AI-credited executable code commits or actor attribution trailers were identified in the reviewed repository history, so no AI-ASSISTED provenance label is applied. [Canonical repository](#source-code).

### Selection boundary

Workcraft fills a distinct asynchronous-circuit and STG/Petri-net modeling, synthesis and formal-verification niche alongside synchronous RTL compilers, logic synthesizers (`yosys`) and SystemVerilog simulators (`verilator`, `iverilog`), exporting Verilog/SystemVerilog netlists for downstream flows. Static inspection verified the core console, circuit plugins, release tag and recent commits without locally running Gradle builds or external backend binaries. [Canonical repository](#source-code) · [Empty scan insertion fix](#source-activity).
