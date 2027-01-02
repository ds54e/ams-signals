---
name: Switchboard
description: Distributed hardware/software co-simulation framework connecting Verilator, Icarus Verilog, C++/Python models and FPGA-hosted RTL over lock-free SPSC shared-memory queues and UMI or AXI transactors with automatic testbench wrapping. RTL simulation requires external Verilator or Icarus Verilog, and FPGA emulation requires supported boards and vendor toolchains.
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is coauthor-credited in PR #325 for executable GitHub Actions shell scripts installing Python and Icarus VPI build headers in the regression workflow and pinning clang-format in the lint workflow, both retained at the reviewed head."
  sources:
    - ai-ci-scripts
    - ci-regression
    - ci-lint
  reviewedAt: '2027-01-02'
access: Apache-2.0 Python, C++17 and Verilog package (switchboard-hw on PyPI, depending on siliconcompiler and numpy); RTL simulation requires external Verilator or Icarus Verilog, and FPGA emulation requires supported boards and vendor toolchains.
addedAt: '2027-01-02'
reviewedAt: '2027-01-02'
sources:
  - id: official
    title: Official Switchboard documentation
    url: https://zeroasiccorp.github.io/switchboard/
    purpose: official
  - id: code
    title: Canonical Switchboard repository
    url: https://github.com/zeroasiccorp/switchboard
    purpose: code
  - id: activity
    title: "December 22 PR #329 UMI transactor updates"
    url: https://github.com/zeroasiccorp/switchboard/commit/63cd7cb177ea8075e3f1e3479a10f76dd170628e
  - id: release-0-3-6
    title: Switchboard v0.3.6 published release
    url: https://github.com/zeroasiccorp/switchboard/releases/tag/v0.3.6
  - id: reset-hold-fix
    title: September 2 Transactor reset hold and AXI-Lite regression
    url: https://github.com/zeroasiccorp/switchboard/commit/8913105047f19ec8ba3a780bc9421f59aaa4044a
  - id: ai-ci-scripts
    title: "November 30 PR #325 with Claude Opus 5.5 credited CI build-header and lint script fixes"
    url: https://github.com/zeroasiccorp/switchboard/commit/9240e19bf82af0d61ed2c6a0abd9e06baf28b446
  - id: readme
    title: Project README at reviewed HEAD
    url: https://github.com/zeroasiccorp/switchboard/blob/63cd7cb177ea8075e3f1e3479a10f76dd170628e/README.md
  - id: license
    title: Apache-2.0 license text
    url: https://github.com/zeroasiccorp/switchboard/blob/63cd7cb177ea8075e3f1e3479a10f76dd170628e/LICENSE
  - id: sbdut
    title: Switchboard DUT build and simulation orchestration
    url: https://github.com/zeroasiccorp/switchboard/blob/63cd7cb177ea8075e3f1e3479a10f76dd170628e/switchboard/sbdut.py
  - id: autowrap
    title: Automatic Verilog testbench wrapper generator
    url: https://github.com/zeroasiccorp/switchboard/blob/63cd7cb177ea8075e3f1e3479a10f76dd170628e/switchboard/autowrap.py
  - id: spsc-queue
    title: Lock-free C++17 SPSC shared-memory queue implementation
    url: https://github.com/zeroasiccorp/switchboard/blob/63cd7cb177ea8075e3f1e3479a10f76dd170628e/switchboard/cpp/spsc_queue.h
  - id: ci-regression
    title: Retained regression workflow build-header setup script
    url: https://github.com/zeroasiccorp/switchboard/blob/63cd7cb177ea8075e3f1e3479a10f76dd170628e/.github/workflows/regression.yml#L28-L41
  - id: ci-lint
    title: Retained lint workflow clang-format installation script
    url: https://github.com/zeroasiccorp/switchboard/blob/63cd7cb177ea8075e3f1e3479a10f76dd170628e/.github/workflows/lint.yml#L90-L98
---

### Scope and limits

Verification covers conventional distributed hardware/software co-simulation, automatic Verilog testbench wrapping, and UMI/AXI transaction bridging across Verilator, Icarus Verilog, C++/Python models and FPGA-hosted RTL. No runtime AI capability is present. Switchboard orchestrates external RTL simulators and FPGA flows rather than implementing a simulator or vendor bitstream compiler itself; RTL simulation requires external Verilator or Icarus Verilog, and FPGA emulation requires supported boards and vendor toolchains. [Canonical repository](#source-code) · [Documentation](#source-official) · [README](#source-readme).

### Implementation

The Apache-2.0 Python, C++17 and Verilog package (`switchboard-hw` on PyPI, depending on `siliconcompiler` and `numpy`) connects unidirectional single-producer, single-consumer (SPSC) hardware ports across processes via lock-free shared-memory queues (`switchboard/cpp/spsc_queue.h`). Python orchestration (`switchboard/sbdut.py`) and automatic wrapper generation (`switchboard/autowrap.py`) build and launch multi-simulator or FPGA-connected DUTs alongside UMI and AXI transactors. [DUT orchestration](#source-sbdut) · [Auto-wrapper](#source-autowrap) · [SPSC queue](#source-spsc-queue) · [License](#source-license).

### Maintenance evidence

Canonical `main` first-parent history shows active maintenance through late December 2026. On September 2, 2026 UTC, commit `8913105047f19ec8ba3a780bc9421f59aaa4044a` held Switchboard transactors in reset while the design is in reset with AXI-Lite regression coverage. On November 30, 2026 UTC, PR #325 (`9240e19bf82af0d61ed2c6a0abd9e06baf28b446`) updated dependency versions and repaired CI regression build-header and C/C++ lint workflows. On December 22, 2026 UTC, PR #329 (`63cd7cb177ea8075e3f1e3479a10f76dd170628e`) updated UMI transactor integration and response ports without `srcaddr` alongside the `v0.3.6` release, establishing the reviewed meaningful checkpoint. [Reset hold fix](#source-reset-hold-fix) · [PR #325 CI repair](#source-ai-ci-scripts) · [PR #329 UMI transactors](#source-activity) · [v0.3.6 release](#source-release-0-3-6).

### Development provenance

PR #325 (`9240e19bf82af0d61ed2c6a0abd9e06baf28b446`, November 30, 2026 UTC) explicitly includes a `Co-authored-by` trailer crediting Claude Opus 5.5 with an Anthropic coauthor address for executable CI workflow shell logic in `.github/workflows/regression.yml` (installing `python3-dev` and Icarus VPI headers and conditionally symlinking `/sc_tools/include/iverilog`) and `.github/workflows/lint.yml` (pinning `clang-format==14.0.6` via PyPI). Both executable workflow blocks remain retained at the reviewed `main` head, supporting AI-ASSISTED for that bounded CI-script contribution without attributing unrelated Switchboard runtime code to AI. [Attributed commit](#source-ai-ci-scripts) · [Retained regression script](#source-ci-regression) · [Retained lint script](#source-ci-lint).

### Selection boundary

Switchboard provides a lock-free SPSC shared-memory co-simulation fabric and automatic multi-DUT wrapper layer connecting Verilator, Icarus Verilog, Python/C++ models and FPGA targets, distinct from single-simulator testbench libraries and SystemC TLM peripheral suites. Static inspection verified the Python/C++ sources, workflow scripts and 2026 releases without running external Verilator, Icarus or FPGA builds. [Canonical repository](#source-code) · [PR #329 UMI transactors](#source-activity).
