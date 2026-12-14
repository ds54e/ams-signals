---
name: "ScopeBench MCP"
aliases: []
description: "Oscilloscope MCP server for supported RIGOL DHO instruments, with bounded waveform capture and saved measurement reports. An optional external model uses the bundled skill to choose instrument settings and interpret capture validity; waveform transfer and scaling remain deterministic."
scope:
  control: { ai: true }
  acquisition: { ai: false }
  analysis: { ai: true }
access: "Apache-2.0; requires supported DHO hardware and an external model-hosting MCP client for the optional AI workflow."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: code
    title: "Canonical project source"
    url: "https://github.com/davehe929/scopebench-mcp"
    purpose: code
  - id: activity
    title: "Reviewed meaningful first-parent implementation checkpoint"
    url: "https://github.com/davehe929/scopebench-mcp/commit/cc92937cab31aedaaa41295704a70ff1c9443e78"
  - id: maintenance-earlier
    title: "Earlier technical maintenance checkpoint"
    url: "https://github.com/davehe929/scopebench-mcp/commit/1930f7186e3800cb27aac931fc6ad61ba860cce7"
  - id: file-1
    title: "Pinned LICENSE"
    url: "https://github.com/davehe929/scopebench-mcp/blob/3f0abc87a2839e816744a7d867c1ef06ed721f7a/LICENSE"
  - id: file-2
    title: "Pinned skill/scopebench-mcp/SKILL.md"
    url: "https://github.com/davehe929/scopebench-mcp/blob/3f0abc87a2839e816744a7d867c1ef06ed721f7a/skill/scopebench-mcp/SKILL.md"
  - id: file-3
    title: "Pinned src/scopebench_mcp/tool_handlers.py"
    url: "https://github.com/davehe929/scopebench-mcp/blob/3f0abc87a2839e816744a7d867c1ef06ed721f7a/src/scopebench_mcp/tool_handlers.py"
  - id: file-4
    title: "Pinned src/scopebench_mcp/drivers/rigol_dho.py"
    url: "https://github.com/davehe929/scopebench-mcp/blob/3f0abc87a2839e816744a7d867c1ef06ed721f7a/src/scopebench_mcp/drivers/rigol_dho.py"
  - id: file-5
    title: "Pinned src/scopebench_mcp/capture.py"
    url: "https://github.com/davehe929/scopebench-mcp/blob/3f0abc87a2839e816744a7d867c1ef06ed721f7a/src/scopebench_mcp/capture.py"
  - id: file-6
    title: "Pinned src/scopebench_mcp/skill_bundle.py"
    url: "https://github.com/davehe929/scopebench-mcp/blob/3f0abc87a2839e816744a7d867c1ef06ed721f7a/src/scopebench_mcp/skill_bundle.py"
  - id: file-7
    title: "Pinned README.md"
    url: "https://github.com/davehe929/scopebench-mcp/blob/3f0abc87a2839e816744a7d867c1ef06ed721f7a/README.md"
---

### Selection boundary

The DHO-specific workflow combines channel configuration and readback with bounded screen, memory and single-event captures. The packaged skill directs a hosted model to choose scales, offsets, timebase and trigger, assess clipping and sentinel measurements, and decide whether to repeat a capture. This supports Control and Analysis AI only when that workflow is invoked. [SKILL.md](#source-file-2) · [tool_handlers.py](#source-file-3) · [rigol_dho.py](#source-file-4).

Capture summaries and saved waveform reports provide measured inputs; the skill exporter distributes the versioned workflow with the package. This instrument-specific path adds identity and readback handling beyond a generic SCPI transport. [capture.py](#source-file-5) · [skill_bundle.py](#source-file-6).

### Scope and limits

The Python driver does not contain embedded inference. Acquisition remains deterministic even when an agent initiates it. Reported bench behavior concerns supported DHO configurations, particularly DHO804D; it does not establish universal oscilloscope support, electrical safety or physical timing accuracy. Capture operations and package tests do not add a Test stage. [SKILL.md](#source-file-2) · [LICENSE](#source-file-1).

### Maintenance evidence

The July 3, 2026 meaningful checkpoint includes executable skill export, wheel inclusion and exporter tests, beyond the project rename. June 30 maintenance bounds DHO NORMAL screen reads and restores temporarily enabled channels. Later documentation changes are excluded from the meaningful checkpoint. [Current checkpoint](#source-activity) · [Earlier maintenance](#source-maintenance-earlier).

Reviewed December 14, 2026 from source and the supplied repository-history review. No hardware measurements or upstream regression runs were independently reproduced.
