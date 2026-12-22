---
name: VUnit
aliases: []
description: >-
  HDL verification framework combining Python-managed compilation and test discovery with native SystemVerilog test suites, assertions and result reporting.
  Its supported Verilog/SystemVerilog workflow runs on external HDL simulators; simulator installation and licensing remain separate, and the framework does not itself execute HDL or generate DUT logic.
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: >-
    Claude is credited for deferring simulator and builtin-library selection while consistently loading package content.
    The canonical project retains the implementation.
  sources:
    - activity
    - retained-lazy-builtins
    - retained-package-loading
  reviewedAt: '2026-12-22'
access: MPL-2.0 Python and HDL source; requires Python and a supported external HDL simulator, with separate simulator licensing and installation requirements.
addedAt: '2026-12-22'
reviewedAt: '2026-12-22'
sources:
  - id: code
    title: Canonical VUnit implementation
    url: https://github.com/VUnit/vunit
    purpose: code
  - id: activity
    title: Defer simulator selection while loading every package
    url: https://github.com/VUnit/vunit/commit/a8675dc620e39b54e5373d66fcff0d066a2b8a32
  - id: modelsim-configuration-discovery
    title: Repair ModelSim and Questa configuration discovery
    url: https://github.com/VUnit/vunit/commit/09beb4ab4b521ad89240bb9b9ee7763a8df5d84b
  - id: systemverilog-runner-entry
    title: Python entry point for supported SystemVerilog tests
    url: https://github.com/VUnit/vunit/blob/5d6ff35471fcd9e1441aadbc4717358c6b558984/examples/verilog/user_guide/run.py
  - id: systemverilog-test-runner
    title: SystemVerilog test discovery, phases and watchdog
    url: https://github.com/VUnit/vunit/blob/5d6ff35471fcd9e1441aadbc4717358c6b558984/vunit/verilog/vunit_pkg.sv
  - id: systemverilog-test-example
    title: Native SystemVerilog test-suite and assertion example
    url: https://github.com/VUnit/vunit/blob/5d6ff35471fcd9e1441aadbc4717358c6b558984/examples/verilog/user_guide/tb_example.sv
  - id: retained-lazy-builtins
    title: Retained lazy builtin library and simulator selection
    url: https://github.com/VUnit/vunit/blob/5d6ff35471fcd9e1441aadbc4717358c6b558984/vunit/builtins.py
  - id: retained-package-loading
    title: Retained unconditional package content loading
    url: https://github.com/VUnit/vunit/blob/5d6ff35471fcd9e1441aadbc4717358c6b558984/vunit/packages.py
  - id: project-guide
    title: VUnit project overview and supported workflow
    url: https://github.com/VUnit/vunit/blob/5d6ff35471fcd9e1441aadbc4717358c6b558984/README.md
  - id: source-license
    title: VUnit Mozilla Public License declaration
    url: https://github.com/VUnit/vunit/blob/5d6ff35471fcd9e1441aadbc4717358c6b558984/LICENSE.rst
---

### Scope and limits

VUnit provides conventional Verification through native HDL test suites and Python-managed simulator orchestration. Its implemented SystemVerilog workflow qualifies independently of the repository's VHDL functionality; source parsing for test discovery does not establish a separate Design stage. An external supported simulator is required, and no HDL regression was executed for this review. [SystemVerilog entry point](#source-systemverilog-runner-entry) · [Project overview](#source-project-guide).

### Implementation

The Python entry point adds Verilog builtins and SystemVerilog source files before invoking the runner. The SystemVerilog package implements test discovery, execution phases, results and a timeout watchdog; the example exercises native test-suite, test-case and equality-check macros. These operations orchestrate and check HDL execution without a runtime model-driven decision path. [Python runner](#source-systemverilog-runner-entry) · [Test-runner implementation](#source-systemverilog-test-runner) · [Executable example](#source-systemverilog-test-example).

### Maintenance evidence

The April 22, 2026 repair handles nonstandard ModelSim/Questa INI names and adds unit regressions. The latest reviewed meaningful commit, October 29 at 10:38:50 UTC, defers simulator and builtin-library selection while consistently adding package content. Both are integrated on the captured master first-parent chain and demonstrate technical follow-through in separate periods. [Configuration repair](#source-modelsim-configuration-discovery) · [Lazy selection and package loading](#source-activity).

### Development provenance

The October implementation explicitly credits Claude Sonnet 5.5 with an Anthropic coauthor address. Its diff adds executable lazy library/simulator selection and unconditional package loading; the captured canonical head retains both changes. This supports AI-ASSISTED for the attributable contribution, without attributing all VUnit code to AI or changing the conventional Verification flag. [Credited implementation](#source-activity) · [Retained builtins](#source-retained-lazy-builtins) · [Retained package loading](#source-retained-package-loading).

### Selection boundary

Native SystemVerilog tests with Python-managed compilation and execution provide a distinct choice alongside Python coroutine testbenches such as cocotb. The reviewed source is MPL-2.0; external simulator compatibility, availability and licensing remain separate. No vendor relationship is inferred from simulator support. [Native test example](#source-systemverilog-test-example) · [Project guide](#source-project-guide) · [License](#source-source-license).
