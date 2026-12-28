---
name: SVUnit
description: SystemVerilog and UVM unit-testing framework for ASIC and FPGA design and verification engineers. It generates unit-test suites and runners, provides assertion macros, UVM report mocking and JUnit XML reporting, and invokes external Verilog/SystemVerilog simulators such as Verilator, Icarus Verilog, Xezim, Vivado XSim and commercial tools.
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: GitHub Copilot is credited for updating SystemVerilog assertion failure location formatting to file:line in svunit_testcase.svh and its simulator regression expectations; both changes remain retained on main.
  sources:
    - copilot-location-format
    - copilot-location-merge
    - testcase-retained
  reviewedAt: '2026-12-28'
access: Apache-2.0 public source; running unit tests requires a supported external Verilog/SystemVerilog simulator (such as Verilator, Icarus Verilog, Xezim, Vivado XSim, VCS, Questa, Xcelium or Riviera-PRO) and Perl/Python runtime dependencies.
addedAt: '2026-12-28'
reviewedAt: '2026-12-28'
sources:
  - id: official
    title: Official SVUnit documentation
    url: https://docs.svunit.org/en/latest/
    purpose: official
  - id: code
    title: Canonical SVUnit repository
    url: https://github.com/svunit/svunit
    purpose: code
  - id: activity
    title: December 22 Verilator foreach scoping compatibility fix
    url: https://github.com/svunit/svunit/commit/cc9501e08f3c2b0bcc7c2a668bcd2ad2441bfc07
  - id: xezim-support
    title: December 22 Xezim simulator backend integration and regression tests
    url: https://github.com/svunit/svunit/commit/6cedd939ce4aae0a0cc88e920331f208eafb4032
  - id: header-extension-fix
    title: August 16 SystemVerilog header extension standardization merge
    url: https://github.com/svunit/svunit/commit/f99c8251cb4bb857185159d7f704053e4956c6d9
  - id: run-orchestrator
    title: SVUnit command-line test runner orchestrator
    url: https://github.com/svunit/svunit/blob/8098b909e7c7c0a0a836ac1c57cc2078466bd523/bin/runSVUnit
  - id: testcase-retained
    title: Retained SystemVerilog test-case base class and failure location formatting
    url: https://github.com/svunit/svunit/blob/8098b909e7c7c0a0a836ac1c57cc2078466bd523/svunit_base/svunit_testcase.svh
  - id: uvm-report-mock
    title: UVM report-mocking verification helper
    url: https://github.com/svunit/svunit/blob/8098b909e7c7c0a0a836ac1c57cc2078466bd523/svunit_base/uvm-mock/svunit_uvm_report_mock.svh
  - id: junit-xml-output
    title: SystemVerilog JUnit XML verification result writer
    url: https://github.com/svunit/svunit/blob/8098b909e7c7c0a0a836ac1c57cc2078466bd523/svunit_base/junit-xml/junit_xml.sv
  - id: copilot-location-format
    title: Copilot-credited assertion failure location formatting commit
    url: https://github.com/svunit/svunit/commit/ee32d602305daea7dcf1205fd7f250fee8c9114c
  - id: copilot-location-merge
    title: First-parent merge integrating assertion failure location formatting
    url: https://github.com/svunit/svunit/commit/06514fcc146bfb18d1b2aa5952f284ebd907b3ee
  - id: sim-regressions
    title: Retained simulator regression expectations for assertion failure locations
    url: https://github.com/svunit/svunit/blob/8098b909e7c7c0a0a836ac1c57cc2078466bd523/test/test_sim.py
---

### Scope and limits

Verification covers conventional SystemVerilog and UVM unit-test generation, test-runner orchestration, assertion macros, UVM report mocking and JUnit XML result emission. No runtime AI capability is present. SVUnit does not include its own RTL simulator or waveform viewer; compilation and execution depend entirely on an external supported simulator, and UVM mocking features require a UVM-capable backend. [Canonical repository](#source-code) · [Documentation](#source-official).

### Implementation

The `runSVUnit` CLI orchestrates unit-test discovery, scaffolding generation (`create_unit_test.pl`, `create_testsuite.pl`, `create_testrunner.pl`) and invocation of configured open-source and commercial Verilog/SystemVerilog simulators. Core SystemVerilog base classes supply test-case lifecycle hooks, assertion failure reporting, UVM report-mocking helpers and JUnit XML output. [CLI orchestrator](#source-run-orchestrator) · [Test-case base class](#source-testcase-retained) · [UVM report mock](#source-uvm-report-mock) · [JUnit XML writer](#source-junit-xml-output).

### Maintenance evidence

Default-branch `main` history shows sustained technical maintenance across separate periods in 2026. On August 16, 2026, PR #385 standardized included SystemVerilog headers to `.svh` extensions and updated package includes. On December 22, 2026, two substantive first-parent merges added Xezim simulator backend support with Python regression tests and fixed Verilator `foreach` scoping compatibility in `svunit_testsuite.svh`; a later same-day documentation and instruction commit at HEAD is excluded from the meaningful-activity checkpoint. [Header standardization](#source-header-extension-fix) · [Xezim support](#source-xezim-support) · [Verilator scoping fix](#source-activity).

### Development provenance

Commit `ee32d602305daea7dcf1205fd7f250fee8c9114c` credits GitHub Copilot as author and co-author and was integrated onto `main` via first-parent merge PR #398 on December 22, 2026. Its executable diff updates SystemVerilog assertion failure location formatting to `file:line` in `svunit_base/svunit_testcase.svh` and adjusts simulator regression expectations in `test/test_sim.py`; both changes remain retained at reviewed HEAD, supporting AI-ASSISTED provenance without setting a runtime AI stage flag. [Credited commit](#source-copilot-location-format) · [Canonical merge](#source-copilot-location-merge) · [Retained SystemVerilog code](#source-testcase-retained) · [Retained simulator tests](#source-sim-regressions).

### Selection boundary

SVUnit fills a dedicated native SystemVerilog and UVM unit-testing niche alongside Python-driven frameworks (`cocotb`, `pyuvm`) and mixed-language test runners (`vunit`). Static inspection verified the CLI, SystemVerilog base classes and regression updates; upstream simulator runs were not executed locally for this review. [Canonical repository](#source-code) · [Verilator compatibility fix](#source-activity).
