---
name: Vspice
aliases:
  - spicy
description: Native Odin and raylib schematic/symbol editor, datasheet-to-SPICE model fitter (~1,900 parts) and multi-backend simulation frontend unifying ngspice, Xyce and VACASK with unified .step, .meas, .four and .fra workflows, sandboxed Lua behavioral blocks and an MCP server. Simulation requires an external engine binary, and Lua and Verilog-A support varies by backend.
scope:
  design:
    ai: false
  simulation:
    ai: false
access: AGPL-3.0 Odin/raylib desktop application and CLI with prebuilt Linux, macOS and Windows binaries or source builds via Odin; requires an external ngspice, Xyce or VACASK simulator binary.
addedAt: '2027-01-02'
reviewedAt: '2027-01-02'
relations: []
sources:
  - id: code
    title: Canonical Vspice Odin repository
    url: https://github.com/MohamoudAli12/Vspice
    purpose: code
  - id: activity
    title: Docked results tabs in waveform viewer and GUI smoke test updates
    url: https://github.com/MohamoudAli12/Vspice/commit/9137619942b0256abb413c8d515087f8e51b94eb
  - id: release-2027-01-v01
    title: Vspice 2027-01.v01 release with hierarchical blocks, ~1,900 part models and MCP server
    url: https://github.com/MohamoudAli12/Vspice/releases/tag/2027-01.v01
  - id: hierarchical-blocks
    title: Hierarchical schematic-as-block authoring and netlist generation commit
    url: https://github.com/MohamoudAli12/Vspice/commit/a0bceb63291bcdee415fc5ed2ade20176ab7743e
  - id: fra-loop-gain
    title: Unified .fra loop-gain analysis and Bode plotting across backends
    url: https://github.com/MohamoudAli12/Vspice/commit/5b83067b1e30f064344eb4f9664ff04c6821ca8c
  - id: readme
    title: Project overview, installation, supported backends and workflow at 2027-01.v01
    url: https://github.com/MohamoudAli12/Vspice/blob/ce0e22d064023063cbe56d84d89f5d1f8dd9d54f/README.md
  - id: license
    title: AGPL-3.0 license text
    url: https://github.com/MohamoudAli12/Vspice/blob/ce0e22d064023063cbe56d84d89f5d1f8dd9d54f/LICENSE
  - id: app-impl
    title: Core Odin desktop application, schematic editor and waveform frontend
    url: https://github.com/MohamoudAli12/Vspice/blob/ce0e22d064023063cbe56d84d89f5d1f8dd9d54f/src/app.odin
  - id: netlist-vacask
    title: VACASK backend netlist translation implementation
    url: https://github.com/MohamoudAli12/Vspice/blob/ce0e22d064023063cbe56d84d89f5d1f8dd9d54f/src/netlist_vacask.odin
  - id: netlist-xyce
    title: Xyce backend netlist translation implementation
    url: https://github.com/MohamoudAli12/Vspice/blob/ce0e22d064023063cbe56d84d89f5d1f8dd9d54f/src/netlist_xyce.odin
  - id: lua-block
    title: Sandboxed Lua behavioral block integration
    url: https://github.com/MohamoudAli12/Vspice/blob/ce0e22d064023063cbe56d84d89f5d1f8dd9d54f/src/lua_block.odin
  - id: datasheet-fit
    title: Datasheet-to-SPICE device parameter fitting implementation
    url: https://github.com/MohamoudAli12/Vspice/blob/ce0e22d064023063cbe56d84d89f5d1f8dd9d54f/src/datasheet_fit.odin
  - id: mcp-server
    title: Generic MCP server exposing Vspice operations to external clients
    url: https://github.com/MohamoudAli12/Vspice/blob/ce0e22d064023063cbe56d84d89f5d1f8dd9d54f/src/mcp.odin
---

### Scope and limits

Design covers interactive schematic capture, hierarchical schematics-as-blocks, symbol creation and editing, and deterministic datasheet-to-SPICE parameter fitting across roughly 1,900 part models (`src/datasheet_fit.odin`). Simulation covers multi-backend netlist translation and execution orchestration for ngspice, Xyce and VACASK (`src/netlist_xyce.odin`, `src/netlist_vacask.odin`), unified `.step`, `.meas`, `.four` and `.fra` loop-gain/Bode evaluation, waveform inspection with docked results tabs, and sandboxed Lua behavioral blocks (`src/lua_block.odin`). The built-in MCP server (`src/mcp.odin`) is a generic tool-transport interface exposing existing deterministic operations rather than a bundled model-driven circuit-design workflow, so both Design and Simulation remain conventional (`ai: false`) and Layout is not assigned. [Overview](#source-readme) · [Datasheet fitter](#source-datasheet-fit) · [Lua blocks](#source-lua-block) · [MCP server](#source-mcp-server).

Vspice does not ship an embedded numerical SPICE engine; users must install ngspice, Xyce or VACASK separately and configure its path if it is not on `PATH`. Backend feature parity is constrained by the underlying simulator—for example, Lua behavioral execution and Verilog-A model workflows depend on the selected engine's capabilities—and source builds on BSD platforms require specific Odin and X11 toolchain versions. Static source review did not compile the Odin binary or execute simulations against external engines. [Overview](#source-readme) · [License](#source-license).

### Implementation

Written in Odin with statically linked raylib (`src/app.odin`), Vspice compiles into a single native desktop GUI and CLI application packaged for Linux (x86-64, arm64), macOS (universal) and Windows under AGPL-3.0. Dedicated modules handle hierarchical schematic editing, LTspice `.asc` import, backend-specific netlist lowering (`src/netlist_xyce.odin`, `src/netlist_vacask.odin`), `.fra` injection and Bode plotting, datasheet curve fitting (`src/datasheet_fit.odin`), sandboxed Lua behavioral blocks (`src/lua_block.odin`), docked waveform/results tabs and MCP transport (`src/mcp.odin`). [Application core](#source-app-impl) · [Xyce netlister](#source-netlist-xyce) · [VACASK netlister](#source-netlist-vacask) · [Release 2027-01.v01](#source-release-2027-01-v01).

### Maintenance evidence

First-parent `main` history shows sustained executable development from November 2026 into January 2027: `5b83067b1e30f064344eb4f9664ff04c6821ca8c` (2026-11-29T19:59:50Z) adds `.fra` loop-gain injection and Bode plotting across backends; `a0bceb63291bcdee415fc5ed2ade20176ab7743e` (2026-12-27T01:41:25Z) implements hierarchical schematics-as-blocks across 40 files; and the latest reviewed meaningful first-parent checkpoint `9137619942b0256abb413c8d515087f8e51b94eb` (2027-01-01T09:15:00Z) docks results files alongside waveform tabs and extends `tests/gui_smoke.sh`. The subsequent HEAD commit `ce0e22d064023063cbe56d84d89f5d1f8dd9d54f` (2027-01-01T10:15:08Z) updates only `CHANGELOG.md` ahead of the `2027-01.v01` release tag (published 2027-01-01T10:28:20Z) and is excluded as the meaningful checkpoint. [FRA loop-gain commit](#source-fra-loop-gain) · [Hierarchical blocks commit](#source-hierarchical-blocks) · [Latest meaningful checkpoint](#source-activity) · [Release 2027-01.v01](#source-release-2027-01-v01).

### Development provenance

No qualifying credited AI code contribution was verified in the reviewed public commits or documentation, so `aiDevelopment` is omitted. The presence of an MCP server (`src/mcp.odin`) is a runtime client interface and does not establish AI-assisted software development. This reflects an absence of verified attribution evidence rather than an assertion of exclusively human authorship. [Canonical repository](#source-code) · [MCP server](#source-mcp-server).

### Selection boundary

Vspice provides a native cross-platform schematic/symbol workbench, datasheet parameter fitter and unified multi-engine frontend spanning ngspice, Xyce and VACASK with `.fra` loop-gain analysis and sandboxed Lua blocks, distinct from single-engine SPICE frontends and headless netlist runners. Static source review only; no GUI workflows, datasheet fits or backend simulations were executed. [Canonical repository](#source-code) · [Release 2027-01.v01](#source-release-2027-01-v01).
