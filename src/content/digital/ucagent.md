---
name: UCAgent
aliases: []
description: AI agent framework for hardware verification, specification extraction (rtl2spec), coverage-driven ToffeeUT/UniUVM testbenches and optional RTL development workflows. Its installable DesignWithPPA plugin generates or repairs Verilog/Chisel modules against reference tests using fixed Yosys/OpenSTA pre-layout measurements, while ToffeeUT and UniUVM support waveform predicate search, WaveDiff comparison and SystemVerilog UVM verification.
scope:
  design:
    ai: true
  synthesis:
    ai: false
  verification:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: Copilot is co-credited for implementing workspace-bound path checks in the MiniWorkflow word-count example. The canonical executable example retains absolute-path rejection and real-path containment checks.
  sources:
  - development-code-20261022
  - development-retained-20261022
  reviewedAt: '2026-10-22'
access: Public distribution under Apache-2.0 AND MPL-2.0, including bundled ToffeeUT/ucv4xs materials. Direct model and external coding-agent backends are supported. The separately installed DesignWithPPA plugin needs picker, Yosys, OpenSTA and a Liberty library; Chisel mode additionally needs JDK/Mill.
addedAt: '2026-09-05'
reviewedAt: '2027-01-02'
sources:
- id: code
  title: Canonical UCAgent repository
  url: https://github.com/XS-MLVP/UCAgent
  purpose: code
- id: readme
  title: README at the reviewed revision
  url: https://github.com/XS-MLVP/UCAgent/blob/7607e05b287c9349c394534f75bdfeddd01ed02a/README.en.md
- id: implementation
  title: Implemented model and tool-calling backend
  url: https://github.com/XS-MLVP/UCAgent/blob/7607e05b287c9349c394534f75bdfeddd01ed02a/ucagent/abackend/langchain/agent.py
- id: blank-backend
  title: Optional backend that disables local model work
  url: https://github.com/XS-MLVP/UCAgent/blob/ac007684b2c6b1b4b7a1ca6e3090fef174d459fa/ucagent/abackend/blank.py
- id: design-plugin
  title: Installable DesignWithPPA plugin and requirements
  url: https://github.com/XS-MLVP/UCAgent/blob/7607e05b287c9349c394534f75bdfeddd01ed02a/plugins/DesignWithPPA/README.md
- id: design-plugin-registration
  title: Registered design workflows, skills, tools and checkers
  url: https://github.com/XS-MLVP/UCAgent/blob/7607e05b287c9349c394534f75bdfeddd01ed02a/plugins/DesignWithPPA/src/design_with_ppa/plugin.py
- id: design-workflow
  title: Unit RTL generation, regression and optimization workflow
  url: https://github.com/XS-MLVP/UCAgent/blob/7607e05b287c9349c394534f75bdfeddd01ed02a/plugins/DesignWithPPA/src/design_with_ppa/workflows/unit-design-tdd.yaml
- id: ppa-decisions
  title: Agent decisions for bounded RTL optimization candidates
  url: https://github.com/XS-MLVP/UCAgent/blob/7607e05b287c9349c394534f75bdfeddd01ed02a/plugins/DesignWithPPA/src/design_with_ppa/skills/ppa-iteration-analysis/SKILL.md
- id: ppa-backend
  title: Fixed Yosys mapping and OpenSTA pre-layout measurements
  url: https://github.com/XS-MLVP/UCAgent/blob/7607e05b287c9349c394534f75bdfeddd01ed02a/plugins/DesignWithPPA/src/design_with_ppa/ppa/backends/yosys_opensta.py
- id: activity
  title: Add blank backend for model-free master mode
  url: https://github.com/XS-MLVP/UCAgent/commit/fd1d77f73e9d7d55d31eacedb75af445a6bb589b
- id: website
  title: Official project documentation
  url: https://ucagent.open-verify.cc/
  purpose: official
- id: activity-refresh
  title: Previously reviewed meaningful implementation update
  url: https://github.com/XS-MLVP/UCAgent/commit/82e7b224e613bca5284719be819619869dbe5fa0
- id: activity-review
  title: Parallel task MCP-port selection and regression tests
  url: https://github.com/XS-MLVP/UCAgent/commit/ac007684b2c6b1b4b7a1ca6e3090fef174d459fa
- id: development-code-20261022
  title: Credited executable development contribution
  url: https://github.com/XS-MLVP/UCAgent/commit/4dc53c15379ab09cad6defca5007bc26f37630ec
- id: development-retained-20261022
  title: Retained executable contribution at the reviewed head
  url: https://github.com/XS-MLVP/UCAgent/blob/1c7473085ad7f4d891604065b868fdcdb05d0cc3/examples/MiniWorkflow/my_tools.py
- id: review-20261112-activity
  title: Signed-metadata UVD waveform and workspace integration
  url: https://github.com/XS-MLVP/UCAgent/commit/c5276ca94c95595c2d646c134acc0b2eb71db1b5
- id: review-20261112-implementation
  title: UVD workspace-contained waveform launcher
  url: https://github.com/XS-MLVP/UCAgent/blob/c5276ca94c95595c2d646c134acc0b2eb71db1b5/ucagent/scripts/uvd/launch_uvd.py
- id: review-20261112-tests
  title: Launcher safety, waveform restoration and shutdown regressions
  url: https://github.com/XS-MLVP/UCAgent/blob/c5276ca94c95595c2d646c134acc0b2eb71db1b5/tests/test_launch_uvd.py
- id: act4-handoff
  title: November 18 ACT4 XiangShan asset handoff integration
  url: https://github.com/XS-MLVP/UCAgent/commit/3c8c536117e024a448a6727ceaf896dde52a4937
- id: act4-preflight
  title: November 18 execution-preparation and optional-tool isolation
  url: https://github.com/XS-MLVP/UCAgent/commit/2309f0dc8ded6073ce880f92886dc37086c69151
- id: act4-checker
  title: Retained review command preflight and optional-tool handling
  url: https://github.com/XS-MLVP/UCAgent/blob/819e430af5887e949c0e194c4ae06843fe365f1a/plugins/ACT4/src/act4_privileged_suite/checkers/act4_review_checker.py
- id: act4-workflow
  title: Retained XiangShan handoff workflow
  url: https://github.com/XS-MLVP/UCAgent/blob/819e430af5887e949c0e194c4ae06843fe365f1a/plugins/ACT4/src/act4_privileged_suite/workflows/xiangshan-v3-handoff.yaml
- id: rtl2spec-nov24
  title: November 24 FM-Agent specification and UnityTest handoff integration beyond the saved capture
  url: https://github.com/XS-MLVP/UCAgent/commit/7607e05b287c9349c394534f75bdfeddd01ed02a
- id: toffee-waveform-views
  title: Focused ToffeeUT waveform views for CASE reports and replays
  url: https://github.com/XS-MLVP/UCAgent/commit/7d60f2113ff16b216d417a26e42e5d53fb7500e8
- id: waveform-view-implementation
  title: ToffeeUT failure-review waveform view implementation
  url: https://github.com/XS-MLVP/UCAgent/blob/7d60f2113ff16b216d417a26e42e5d53fb7500e8/ucagent/applications/ToffeeUT/src/toffee_ut/failure_review/waveform_views.py
- id: distribution-license
  title: Apache and MPL distribution licensing correction
  url: https://github.com/XS-MLVP/UCAgent/commit/754706fbe638cbd1e5690c043114fb2d60be8f0c
- id: release-v250
  title: UCAgent v2.5.0 published release
  url: https://github.com/XS-MLVP/UCAgent/releases/tag/v2.5.0
- id: release-2-11-1
  title: UCAgent v2.11.1 published release
  url: https://github.com/XS-MLVP/UCAgent/releases/tag/v2.11.1
- id: uniuvm-20261231
  title: "December 31 PR #230 adding UniUVM SystemVerilog UVM verification workflow"
  url: https://github.com/XS-MLVP/UCAgent/commit/a0a8f3b940a6cf7b9babb3d44640a9fa771561c5
- id: maintenance-20261231
  title: "December 31 PR #227 adding cycle-accurate waveform predicate search and WaveDiff comparison"
  url: https://github.com/XS-MLVP/UCAgent/commit/511bd9bb11bb78e20f9702ecd882fdf86e6fc98a
---

### Scope and limits

DUT analysis, generated tests, execution checkers and coverage closure establish Verification. The separately installable DesignWithPPA plugin adds registered workflows that generate or repair Verilog/Chisel DUT source, validate it against shared Python reference tests, and iterate over measured PPA candidates; this implemented source-editing loop establishes AI Design. [Reviewed source](#source-readme); [Plugin registration](#source-design-plugin-registration); [Design workflow](#source-design-workflow).

The plugin invokes Yosys synthesis, Liberty mapping and pre-layout OpenSTA timing/power analysis. Its model chooses bounded RTL changes while the synthesis and measurement recipes remain fixed, so Synthesis is conventional. These unplaced-netlist estimates do not establish physical placement/routing or a separate backend Layout workflow. Rejected or functionally failing candidates are kept distinct from accepted improvements. [PPA decisions](#source-ppa-decisions); [PPA backend](#source-ppa-backend); [Plugin setup](#source-design-plugin).

Implemented model backends analyze DUTs, generate tests and choose verification actions with checker/coverage feedback. This justifies AI Verification beyond the optional MCP transport. [AI/stage evidence](#source-readme).

The December 14, 2026 UTC packaging correction declares Apache-2.0 AND MPL-2.0 for the distribution, reflecting bundled ToffeeUT/ucv4xs materials and associated notices and packaging tests. [License correction](#source-distribution-license).

### Implementation

Agent backends and MCP collaboration are implemented runtime paths. The optional blank backend delegates work to external agents rather than making all modes model-free. [Reviewed source](#source-readme).

### Maintenance evidence

Public examples and checkers define specific execution contracts; their existence does not independently demonstrate arbitrary-DUT coverage closure. [Public update](#source-activity).

[Implementation inspected](#source-implementation).

The November 24, 2026 review found that The README and model backend document direct model and external coding-agent modes, plus optional formal and coverage workflows. Default Python stage checking is heuristic; optional LLM and human checking does not establish arbitrary-DUT correctness. The blank backend remains a model-free coordination option rather than evidence that all modes lack inference. [README](#source-readme); [Model backend](#source-implementation); [Blank backend](#source-blank-backend).

An earlier reviewed meaningful first-parent change added parallel task MCP-port selection and regression tests (September 30, 2026 UTC). [Reviewed commit](#source-activity-review).

Reviewed November 12, 2026. The November 11 update implements UVD waveform launching from signed metadata, checks workspace-contained databases and restores selected signals and native-tick cursor/window state. Tests cover missing signals, escaped symlinks, Tcl failures and viewer shutdown. UVD/UVS, UVD_HOME, Xvfb and related runtimes remain separate requirements; real-tool tests skip without them and were not reproduced here. This conventional supporting viewer does not independently establish AI operation or additional Synthesis/Layout stages; existing AI Verification remains unchanged. [Integrated activity](#source-review-20261112-activity). [UVD workspace-contained waveform launcher](#source-review-20261112-implementation) · [Launcher safety, waveform restoration and shutdown regressions](#source-review-20261112-tests).

Reviewed November 25, 2026. November 18 extends ACT4 with a XiangShan Kunminghu V3 asset-handoff workflow, including upstream-first acquisition, testcase and normative-rule traceability, reproducible build preparation and recipient artifacts. The later same-day preflight validates commands against the actual working directory and child PATH; required jobs cannot depend on optional commercial simulator jobs. This is executable verification workflow and checker maintenance, not ISA compliance certification. November 24 separately integrates FM-Agent specification workflows, standalone document export and UnityTest handoff in RTL2Spec. That integration followed the November 18 ACT4 changes. [ACT4 integration](#source-act4-handoff) · [Preflight](#source-act4-preflight) · [Checker](#source-act4-checker) · [Workflow](#source-act4-workflow) · [Later RTL2Spec change](#source-rtl2spec-nov24).

Source inspection only; no EDA or model experiment was independently reproduced.

On December 18, 2026 UTC, ToffeeUT added focused waveform views attached to CASE reports and replays, with simulation and report tests. These views ground failure review in captured simulation evidence while model diagnosis remains a separate operation. Version v2.5.0 was published later that day; its final documentation reorganization does not replace the executable checkpoint. [Waveform integration](#source-toffee-waveform-views) · [View implementation](#source-waveform-view-implementation) · [Release](#source-release-v250).

On December 31, 2026 UTC, `v2.11.0` and `v2.11.1` shipped on `main` following earlier `rtl2spec` integration: PR #230 (`a0a8f3b940a6cf7b9babb3d44640a9fa771561c5`) added the `UniUVM` SystemVerilog UVM verification application, and PR #227 (`511bd9bb11bb78e20f9702ecd882fdf86e6fc98a`) added cycle-accurate waveform predicate search and `WaveDiff` comparison in ToffeeUT, establishing the reviewed meaningful checkpoint. [UniUVM workflow](#source-uniuvm-20261231) · [Waveform search and WaveDiff](#source-maintenance-20261231) · [v2.11.1 release](#source-release-2-11-1).

### Development provenance

Copilot is co-credited for implementing workspace-bound path checks in the MiniWorkflow word-count example. The canonical executable example retains absolute-path rejection and real-path containment checks. This supports AI-ASSISTED. [Credited change](#source-development-code-20261022) · [Retained implementation](#source-development-retained-20261022).
