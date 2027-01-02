---
name: "LibrePCB"
aliases: []
description: "Self-contained open-source schematic capture, PCB layout, library management, ERC and DRC checking and headless CLI Gerber, Excellon, BOM and pick-and-place fabrication export for fixture and evaluation boards. It also bundles an optional RPC-bridging MCP server, without built-in circuit simulation or model-driven routing."
scope:
  design:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is co-authored on commit cebe35f6 (PR #1916), updating AttributeType::tryExtractUnitFromValue() with unit tests so the longest unit suffix matches first (such as MHz before Hz). The routine remains retained in libs/librepcb/core/attribute/attributetype.cpp."
  sources:
    - ai-unit-suffix
    - attribute-type
  reviewedAt: "2027-01-02"
access: "GPL-3.0 C++/Qt/Slint/Rust desktop suite and headless CLI (librepcb-cli) with official Linux, macOS and Windows binaries or CMake/Cargo source builds; the optional librepcb-mcp RPC bridge requires an external MCP client."
addedAt: "2027-01-02"
reviewedAt: "2027-01-02"
sources:
  - id: code
    title: "Canonical LibrePCB repository"
    url: "https://github.com/LibrePCB/LibrePCB"
    purpose: code
  - id: official
    title: "Official LibrePCB website"
    url: "https://librepcb.org"
    purpose: official
  - id: activity
    title: "PR #1960 package editor drawing URL support and UI test"
    url: "https://github.com/LibrePCB/LibrePCB/commit/eb4d5b664a59543afd8f3ac6f36bf26c393a50f0"
  - id: pr-1959-via-net
    title: "PR #1959 board editor via and pad net reassignment"
    url: "https://github.com/LibrePCB/LibrePCB/commit/9b1ed8331cbd81bed0429d69d65e5c33d53b9145"
  - id: release-2-1-1
    title: "LibrePCB 2.1.1 release"
    url: "https://github.com/LibrePCB/LibrePCB/releases/tag/2.1.1"
  - id: rpc-mcp-server
    title: "PR #1952 optional RPC-bridging MCP server"
    url: "https://github.com/LibrePCB/LibrePCB/commit/f283a68a972fa9e5f9133d5ac40ddfa3a7f32e7a"
  - id: ai-unit-suffix
    title: "PR #1916 Claude-co-authored longest-suffix unit extraction fix and unit tests"
    url: "https://github.com/LibrePCB/LibrePCB/commit/cebe35f6c92ec7a9e27007d4c12224367107e69a"
  - id: readme
    title: "LibrePCB README and build overview"
    url: "https://github.com/LibrePCB/LibrePCB/blob/eb4d5b664a59543afd8f3ac6f36bf26c393a50f0/README.md"
  - id: license
    title: "GPL-3.0 license text"
    url: "https://github.com/LibrePCB/LibrePCB/blob/eb4d5b664a59543afd8f3ac6f36bf26c393a50f0/LICENSE.txt"
  - id: desktop-app
    title: "Desktop GUI entry point"
    url: "https://github.com/LibrePCB/LibrePCB/blob/eb4d5b664a59543afd8f3ac6f36bf26c393a50f0/apps/librepcb/main.cpp"
  - id: cli-app
    title: "Headless librepcb-cli fabrication and check runner"
    url: "https://github.com/LibrePCB/LibrePCB/blob/eb4d5b664a59543afd8f3ac6f36bf26c393a50f0/apps/librepcb-cli/commandlineinterface.cpp"
  - id: erc
    title: "Electrical Rule Check (ERC) engine"
    url: "https://github.com/LibrePCB/LibrePCB/blob/eb4d5b664a59543afd8f3ac6f36bf26c393a50f0/libs/librepcb/core/project/erc/electricalrulecheck.cpp"
  - id: drc
    title: "Board Design Rule Check (DRC) engine"
    url: "https://github.com/LibrePCB/LibrePCB/blob/eb4d5b664a59543afd8f3ac6f36bf26c393a50f0/libs/librepcb/core/project/board/drc/boarddesignrulecheck.cpp"
  - id: gerber-export
    title: "Gerber and fabrication output exporter"
    url: "https://github.com/LibrePCB/LibrePCB/blob/eb4d5b664a59543afd8f3ac6f36bf26c393a50f0/libs/librepcb/core/project/board/boardgerberexport.cpp"
  - id: mcp-server
    title: "Optional Rust RPC-bridging MCP server"
    url: "https://github.com/LibrePCB/LibrePCB/blob/eb4d5b664a59543afd8f3ac6f36bf26c393a50f0/apps/librepcb-mcp/src/main.rs"
  - id: attribute-type
    title: "Retained longest-suffix unit extraction in AttributeType::tryExtractUnitFromValue()"
    url: "https://github.com/LibrePCB/LibrePCB/blob/eb4d5b664a59543afd8f3ac6f36bf26c393a50f0/libs/librepcb/core/attribute/attributetype.cpp#L88-L106"
---

### Scope and limits

LibrePCB provides conventional hardware Design for schematic capture, library management, PCB layout, Electrical Rule Check (ERC), Design Rule Check (DRC) and fabrication/assembly output generation for evaluation and fixture boards. The optional `librepcb-mcp` binary exposes an RPC bridge to an external MCP client rather than embedding model-driven layout, placement or routing, so runtime `design.ai` remains false. It does not perform circuit simulation, instrument control, measurement acquisition or test execution. [README](#source-readme) · [Official website](#source-official) · [License](#source-license).

### Implementation

The GPL-3.0 suite combines C++, Qt, Slint and Rust components built via CMake and Cargo into a desktop GUI (`apps/librepcb/main.cpp`), a headless fabrication and rule-check CLI (`apps/librepcb-cli/commandlineinterface.cpp`) and an optional Rust MCP RPC bridge (`apps/librepcb-mcp/src/main.rs`). Core design verification and output modules include `electricalrulecheck.cpp` for schematic ERC, `boarddesignrulecheck.cpp` for layout DRC, and `boardgerberexport.cpp` for Gerber, Excellon, BOM and pick-and-place outputs. [Desktop GUI](#source-desktop-app) · [Headless CLI](#source-cli-app) · [ERC engine](#source-erc) · [DRC engine](#source-drc) · [Gerber export](#source-gerber-export) · [MCP RPC bridge](#source-mcp-server).

### Maintenance evidence

First-parent history on `master` carries steady editor, CLI and protocol development after release `2.1.1` (June 12, 2026): October 29, 2026 merges `PR #1916` fixing longest-suffix unit extraction, December 29, 2026 merges `PR #1952` introducing the optional RPC-bridging MCP server, and January 1, 2027 merges `PR #1959` adding board via/pad net reassignment immediately followed by `PR #1960` adding package drawing URL support with UI tests. All dates are UTC committer or release publication dates. [PR #1960 checkpoint](#source-activity) · [PR #1959 via/pad net change](#source-pr-1959-via-net) · [PR #1952 RPC MCP server](#source-rpc-mcp-server) · [Release 2.1.1](#source-release-2-1-1).

### Development provenance

Commit `cebe35f6c92ec7a9e27007d4c12224367107e69a` on October 29, 2026 (`PR #1916`) carries a `Co-authored-by: Claude Opus 5.5` trailer alongside a maintainer for updating `AttributeType::tryExtractUnitFromValue()` and unit tests so the longest matching unit suffix is selected first (preventing `12MHz` from matching `Hz`). That implementation remains retained at lines 88–106 of `libs/librepcb/core/attribute/attributetype.cpp`. This establishes AI-ASSISTED development for that credited retained fix without attributing unrelated code to AI; the optional MCP RPC bridge does not establish runtime AI for Design. [PR #1916 commit](#source-ai-unit-suffix) · [Retained unit extraction](#source-attribute-type).

### Selection boundary

LibrePCB provides a self-contained open-source schematic, library and PCB layout environment with deterministic headless CLI fabrication export, complementing KiCad and script-driven board generators in the Lab Design stage. Review covered public source code and commit history only; no fabrication package, ERC/DRC run or MCP client session was independently executed. [Canonical repository](#source-code) · [Release 2.1.1](#source-release-2-1-1).
