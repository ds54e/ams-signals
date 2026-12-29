---
name: FireSim
description: FPGA-accelerated cycle-accurate RTL simulation platform built around the Golden Gate compiler, decoupled DRAM, NIC and UART host-target bridges, and multi-FPGA run-farm orchestration. FPGA-hosted runs require supported cloud or local FPGAs and vendor synthesis tools, while software metasimulation uses Verilator or VCS.
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.5 is co-credited on first-parent commit a2a759bb399a for adding the Corigine MimicTurbo GT host driver and Golden Gate Scala target configurations; the driver remains retained at reviewed HEAD.
  sources:
    - corigine-driver-commit
    - corigine-driver-retained
  reviewedAt: '2026-12-29'
access: BSD-3-Clause source (bundled submodules/platforms carry separate terms); FPGA-hosted runs require supported cloud or local FPGAs (AWS F2/F1, Alveo, VCU118) and vendor Vivado tools, while MIDAS metasimulation runs with Verilator or VCS.
addedAt: '2026-12-29'
reviewedAt: '2026-12-29'
sources:
  - id: official
    title: Official FireSim project website
    url: https://fires.im
    purpose: official
  - id: code
    title: Canonical FireSim repository
    url: https://github.com/firesim/firesim
    purpose: code
  - id: activity
    title: December 11 FireAxe multi-FPGA partitioning and QSFP metasimulation merge
    url: https://github.com/firesim/firesim/commit/9111252f9f7201813c7a9da538e966a896d20aac
  - id: release-1-22-0
    title: FireSim 1.22.0 release
    url: https://github.com/firesim/firesim/releases/tag/1.22.0
  - id: alveo-xdma-fix
    title: December 10 Alveo XDMA and fpgas_to_use support merge
    url: https://github.com/firesim/firesim/commit/f99b3b82b364affc2eab55396f9fa14bf8dcccac
  - id: readme
    title: Project overview at reviewed HEAD
    url: https://github.com/firesim/firesim/blob/880f875a6328e64e9f39af9ffdf34409ae79ec30/README.md
  - id: license
    title: BSD-3-Clause license text
    url: https://github.com/firesim/firesim/blob/880f875a6328e64e9f39af9ffdf34409ae79ec30/LICENSE
  - id: golden-gate
    title: Golden Gate FIRRTL-to-FPGA simulator compiler stage
    url: https://github.com/firesim/firesim/blob/880f875a6328e64e9f39af9ffdf34409ae79ec30/sim/midas/src/main/scala/midas/stage/GoldenGateStage.scala
  - id: simif
    title: MIDAS host-target simulation interface header
    url: https://github.com/firesim/firesim/blob/880f875a6328e64e9f39af9ffdf34409ae79ec30/sim/midas/src/main/cc/core/simif.h
  - id: run-farm
    title: FireSim run-farm deployment manager
    url: https://github.com/firesim/firesim/blob/880f875a6328e64e9f39af9ffdf34409ae79ec30/deploy/runtools/run_farm_deploy_managers.py
  - id: corigine-driver-commit
    title: Credited Corigine MimicTurbo GT host driver and Golden Gate config commit
    url: https://github.com/firesim/firesim/commit/a2a759bb399a62b44d332ecfbb98f268cd3e02b8
  - id: corigine-driver-retained
    title: Retained Corigine MimicTurbo GT host driver at reviewed HEAD
    url: https://github.com/firesim/firesim/blob/880f875a6328e64e9f39af9ffdf34409ae79ec30/sim/midas/src/main/cc/simif_corigine_mimicturbo_gt.cc
---

### Scope and limits

Verification covers conventional FPGA-accelerated cycle-accurate RTL simulation, timing-accurate decoupled bridge modeling (DRAM, NIC, UART and multi-FPGA QSFP links) and software MIDAS metasimulation. No runtime AI capability is present. Golden Gate transforms target RTL internally to produce FPGA-hosted simulation harnesses rather than providing an independent ASIC/FPGA design authoring or signoff layout tool; executing FPGA-hosted runs requires supported cloud or local FPGA platforms (such as AWS F2/F1, Alveo or VCU118) and vendor Vivado toolchains, while metasimulation relies on Verilator or VCS. [Canonical repository](#source-code) · [Project website](#source-official) · [README](#source-readme).

### Implementation

The Scala Golden Gate compiler stage (`GoldenGateStage.scala`) transforms target RTL into decoupled host-FPGA simulators paired with the C++ `simif.h` host-target runtime interface and platform drivers. Python deployment tooling (`run_farm_deploy_managers.py`) orchestrates build farms, FPGA image deployment and multi-node simulation runs under BSD-3-Clause terms (with bundled submodules and platforms carrying separate licenses). [Golden Gate compiler](#source-golden-gate) · [Host simulation interface](#source-simif) · [Run-farm orchestration](#source-run-farm) · [License](#source-license).

### Maintenance evidence

Canonical default-branch history records active technical maintenance across late 2026. Release `1.22.0` was published on October 15, 2026. On December 10, 2026, PR #1913 (`f99b3b82b364affc2eab55396f9fa14bf8dcccac`) updated Alveo XDMA handling and `fpgas_to_use` selection. On December 11, 2026 UTC, first-parent merge PR #1924 (`9111252f9f7201813c7a9da538e966a896d20aac`) landed FireAxe multi-FPGA partitioning and QSFP metasimulation fixes, establishing the reviewed meaningful checkpoint. [Release 1.22.0](#source-release-1-22-0) · [Alveo XDMA fix](#source-alveo-xdma-fix) · [FireAxe partitioning merge](#source-activity).

### Development provenance

First-parent commit `a2a759bb399a62b44d332ecfbb98f268cd3e02b8` (October 4, 2026) carries a `Co-Authored-By: Claude Opus 5.5` trailer and adds the executable Corigine MimicTurbo GT host driver (`sim/midas/src/main/cc/simif_corigine_mimicturbo_gt.cc`) together with its Golden Gate Scala configurations. The host driver remains retained at reviewed HEAD `880f875a6328e64e9f39af9ffdf34409ae79ec30`, supporting AI-ASSISTED provenance without setting a runtime AI stage flag. [Credited commit](#source-corigine-driver-commit) · [Retained host driver](#source-corigine-driver-retained).

### Selection boundary

FireSim fills a distinct FPGA-accelerated cycle-accurate RTL simulation niche alongside pure software RTL simulators (`verilator`, `iverilog`, `xezim`) and Python/SystemVerilog testbench frameworks (`cocotb`, `svunit`). Static source inspection verified the Golden Gate stage, host runtime interface, deployment managers and maintenance commits without executing FPGA builds or metasimulation runs locally. [Canonical repository](#source-code) · [FireAxe merge](#source-activity).
