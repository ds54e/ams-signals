---
name: "FABulous"
aliases: []
description: "Embedded FPGA framework that parses CSV fabric, tile and switch-matrix definitions to generate synthesizable Verilog and VHDL RTL, nextpnr-generic place-and-route models and frame-based bitstreams. It exposes bitstream simulation, SDF/OpenSTA timing models and LibreLane/OpenROAD GDS macro flows; user-design synthesis and physical implementation require external EDA tools and target PDKs."
scope:
  design:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "GitHub Copilot is credited as co-author on merged PR #646, adding nonlinear-placement automation options in the Python API and executable supertile definition tests that remain retained in the reviewed default branch."
  sources:
    - copilot-pr-integration
    - copilot-api-retained
    - copilot-supertile-tests
  reviewedAt: '2026-12-26'
access: "Public Apache-2.0 Python framework. End-to-end user-design synthesis, place-and-route, timing analysis and GDS macro generation require compatible external tools such as Yosys, nextpnr-generic, OpenSTA and LibreLane/OpenROAD plus target PDKs; upstream notes compatibility constraints with Yosys nightlies after June 29 and Yosys 0.67 synth_fabulous changes."
addedAt: '2026-12-26'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: "Canonical FABulous repository"
    url: "https://github.com/FPGA-Research/FABulous"
    purpose: code
  - id: official
    title: "FABulous documentation"
    url: "https://fabulous.readthedocs.io/"
    purpose: official
  - id: activity
    title: "Fix missing option column handling in CSV tile-port parser"
    url: "https://github.com/FPGA-Research/FABulous/commit/245e1cab7aec5387ad876543af8cbd48ab1d1ec9"
  - id: maintenance-tool-wrappers
    title: "Add Yosys, OpenSTA and GHDL subprocess wrappers with template tests"
    url: "https://github.com/FPGA-Research/FABulous/commit/b4e5f28bf2ffb13f5ffa9f0de2eb91d18f9451f0"
  - id: fabric-generator
    title: "CSV-driven eFPGA fabric generator implementation"
    url: "https://github.com/FPGA-Research/FABulous/blob/245e1cab7aec5387ad876543af8cbd48ab1d1ec9/fabulous/fabric_generator/gen_fabric/gen_fabric.py"
  - id: verilog-codegen
    title: "Synthesizable Verilog fabric and tile code generator"
    url: "https://github.com/FPGA-Research/FABulous/blob/245e1cab7aec5387ad876543af8cbd48ab1d1ec9/fabulous/fabric_generator/code_generator/code_generator_verilog.py"
  - id: bitstream-simulation
    title: "Interactive REPL user-design bitstream simulation workflow"
    url: "https://github.com/FPGA-Research/FABulous/blob/245e1cab7aec5387ad876543af8cbd48ab1d1ec9/fabulous/fabulous_repl/cmd_user_design.py"
  - id: nextpnr-model-gen
    title: "Nextpnr-generic place-and-route model generator"
    url: "https://github.com/FPGA-Research/FABulous/blob/245e1cab7aec5387ad876543af8cbd48ab1d1ec9/fabulous/fabric_cad/gen_npnr_model.py"
  - id: gds-macro-flow
    title: "LibreLane and OpenROAD tile and fabric GDS macro flow"
    url: "https://github.com/FPGA-Research/FABulous/blob/245e1cab7aec5387ad876543af8cbd48ab1d1ec9/fabulous/fabric_generator/gds_generator/flows/fabric_macro_flow.py"
  - id: copilot-pr-integration
    title: "Merged PR #646 with Copilot co-authored automation and test additions"
    url: "https://github.com/FPGA-Research/FABulous/commit/78aeb7070416832b1d7e46ac081c51ec706ffdce"
  - id: copilot-api-retained
    title: "Retained nonlinear-placement automation options in the Python API"
    url: "https://github.com/FPGA-Research/FABulous/blob/245e1cab7aec5387ad876543af8cbd48ab1d1ec9/fabulous/fabulous_api.py"
  - id: copilot-supertile-tests
    title: "Retained executable supertile definition regression tests"
    url: "https://github.com/FPGA-Research/FABulous/blob/245e1cab7aec5387ad876543af8cbd48ab1d1ec9/tests/fabric_definition/test_supertile.py"
---

### Scope and limits

Design covers parsing CSV fabric, tile and switch-matrix specifications and emitting synthesizable Verilog and VHDL eFPGA RTL, tile modules and configuration chains. Verification covers the user-facing `do_run_simulation` workflow for simulating compiled user bitstreams against generated eFPGA RTL. Layout covers nextpnr-generic place-and-route fabric model generation, frame-based bitstream specifications, SDF/OpenSTA timing models and LibreLane/OpenROAD tile and fabric GDS macro flows. Synthesis is omitted because user-design RTL synthesis is delegated to external Yosys rather than implemented inside FABulous itself. All three recorded stages are deterministic with no runtime ML or LLM orchestration. External OSS CAD Suite tools and target PDKs remain prerequisites, and upstream documents compatibility constraints with Yosys nightlies after June 29 and Yosys 0.67 `synth_fabulous` changes. [Canonical repository](#source-code) · [Documentation](#source-official) · [GDS macro flow](#source-gds-macro-flow).

### Implementation

The Python framework parses CSV architecture tables into an internal fabric representation and generates synthesizable Verilog or VHDL tiles, switch matrices and top-level fabrics. Its CAD layer produces nextpnr-generic architecture models, frame-based partial-reconfiguration bitstream specifications and timing models, while its interactive REPL orchestrates bitstream simulation and physical macro generation through LibreLane and OpenROAD flows. [Fabric generator](#source-fabric-generator) · [Verilog code generator](#source-verilog-codegen) · [Bitstream simulation](#source-bitstream-simulation) · [Nextpnr model generator](#source-nextpnr-model-gen) · [GDS macro flow](#source-gds-macro-flow).

### Maintenance evidence

First-parent history on `main` demonstrates sustained technical work across all twelve months of 2026. On July 7, 2026 UTC, PR #837 added executable Yosys, OpenSTA and GHDL subprocess wrappers with template regression tests. On December 15, 2026 UTC, PR #1297 fixed CSV tile-port parsing when an option column is omitted and added parser unit regressions. Dates follow the reviewed first-parent UTC committer history. [Tool wrapper integration](#source-maintenance-tool-wrappers) · [Tile-port parser fix](#source-activity).

### Development provenance

Reviewed 2026-12-26: **AI-ASSISTED**. First-parent commit `78aeb7070416832b1d7e46ac081c51ec706ffdce` (June 1, 2026 UTC, squashing PR #646 on `main`) carries a `Co-authored-by: Copilot` trailer, and underlying PR commits confirm Copilot-credited executable Python additions to `full_fabric_automation()` in `fabulous/fabulous_api.py` (`FABULOUS_NLP_ONLY` and `FABULOUS_NLP_AREA_MARGIN`) plus executable pytest tests in `tests/fabric_definition/test_supertile.py`, both retained in the reviewed default branch. Earlier non-retained Claude-credited checks and a docstring-only Copilot Autofix PR were excluded from provenance evidence. [PR #646 integration](#source-copilot-pr-integration) · [Retained API code](#source-copilot-api-retained) · [Retained supertile tests](#source-copilot-supertile-tests).

### Selection boundary

FABulous is distinct from existing `openfpga`, which consumes XML architectures on top of VTR/VPR: FABulous defines eFPGA fabrics through CSV tables and Python APIs, targets nextpnr-generic with frame-based partial-reconfiguration bitstreams and integrates LibreLane/OpenROAD tile and fabric GDS flows. End-to-end synthesis, simulation and GDS tapeout flows were inspected from source and tests rather than executed locally. [Canonical repository](#source-code) · [Documentation](#source-official).
