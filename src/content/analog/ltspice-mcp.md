---
name: "ltspice-mcp"
aliases: ["circuit-mcp", "ngspice-mcp"]
description: "MCP server that exposes LTspice and ngspice circuit simulation, sweeps, corner runs, Monte Carlo analyses, standard electrical measurements and LTspice schematic editing to external assistants. Simulation jobs execute locally through user-installed SPICE engines rather than an embedded solver or built-in model."
scope:
  design:
    ai: false
  simulation:
    ai: false
access: "GPL-3.0 Python server; requires a local LTspice or ngspice installation and an external MCP client."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: code
    title: "Canonical ltspice-mcp repository"
    url: "https://github.com/Cognitohazard/ltspice-mcp"
    purpose: code
  - id: activity
    title: "Portable test suite and Windows/macOS type-check rollup"
    url: "https://github.com/Cognitohazard/ltspice-mcp/commit/cdcb71d775a52941ddfecd19d28e3eabd90e2714"
  - id: server
    title: "MCP server entrypoint and tool registration"
    url: "https://github.com/Cognitohazard/ltspice-mcp/blob/cdcb71d775a52941ddfecd19d28e3eabd90e2714/src/ltspice_mcp/server.py"
  - id: engine
    title: "SPICE job execution and measurement engine"
    url: "https://github.com/Cognitohazard/ltspice-mcp/blob/cdcb71d775a52941ddfecd19d28e3eabd90e2714/src/ltspice_mcp/engine.py"
---

### Scope and limits

Schematic editing tools cover Design and batch simulation, corner, sweep, Monte Carlo and waveform measurement tools cover Simulation. Both stages are conventional because the server exposes deterministic tool endpoints to external MCP clients without embedding its own decision-making model. [Server](#source-server) · [Simulation engine](#source-engine).

### Maintenance evidence

The December 1, 2026 first-parent rollup on `master` integrates cross-platform type checks and six simulator-independent tests following nine months of continuous development since March 2026. [Meaningful rollup](#source-activity).

### Selection boundary

Unlike single-simulator wrappers or built-in sizing agents, ltspice-mcp provides a dedicated cross-engine MCP tool server spanning both LTspice and ngspice with persistent background job tracking and schematic manipulation. Source inspection only; no live LTspice or ngspice runs were executed.
