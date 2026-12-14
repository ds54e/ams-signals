---
name: "RFlect"
aliases: []
description: "Antenna-measurement application for radiation patterns, total radiated power, active-measurement comparisons and reports, with optional SCPI VNA control and live S-parameter acquisition. Positioner scans are mocked, and the VNA tool can fall back to mock data when PyVISA is unavailable."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
access: "AGPL-3.0-or-later; branding is separately excluded. Real VNA acquisition requires PyVISA and compatible hardware."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: code
    title: "Canonical project source"
    url: "https://github.com/RFingAdam/RFlect"
    purpose: code
  - id: activity
    title: "Reviewed meaningful first-parent implementation checkpoint"
    url: "https://github.com/RFingAdam/RFlect/commit/3bec899751b0ec01f1af61fe96e03ffecadd069e"
  - id: maintenance-earlier
    title: "Earlier technical maintenance checkpoint"
    url: "https://github.com/RFingAdam/RFlect/commit/ee888244302e923a3d8ae45004aed8d00dcc7f0f"
  - id: file-1
    title: "Pinned LICENSE"
    url: "https://github.com/RFingAdam/RFlect/blob/cc8c6705fefdd9f1638ab09a3c40a5f5d888c8c8/LICENSE"
  - id: file-2
    title: "Pinned pyproject.toml"
    url: "https://github.com/RFingAdam/RFlect/blob/cc8c6705fefdd9f1638ab09a3c40a5f5d888c8c8/pyproject.toml"
  - id: file-3
    title: "Pinned plot_antenna/instruments.py"
    url: "https://github.com/RFingAdam/RFlect/blob/cc8c6705fefdd9f1638ab09a3c40a5f5d888c8c8/plot_antenna/instruments.py"
  - id: file-4
    title: "Pinned rflect-mcp/tools/instrument_tools.py"
    url: "https://github.com/RFingAdam/RFlect/blob/cc8c6705fefdd9f1638ab09a3c40a5f5d888c8c8/rflect-mcp/tools/instrument_tools.py"
  - id: file-5
    title: "Pinned plot_antenna/calculations.py"
    url: "https://github.com/RFingAdam/RFlect/blob/cc8c6705fefdd9f1638ab09a3c40a5f5d888c8c8/plot_antenna/calculations.py"
  - id: file-6
    title: "Pinned rflect-mcp/tools/active_comparison_tools.py"
    url: "https://github.com/RFingAdam/RFlect/blob/cc8c6705fefdd9f1638ab09a3c40a5f5d888c8c8/rflect-mcp/tools/active_comparison_tools.py"
  - id: file-7
    title: "Pinned README.md"
    url: "https://github.com/RFingAdam/RFlect/blob/cc8c6705fefdd9f1638ab09a3c40a5f5d888c8c8/README.md"
---

### Selection boundary

RFlect operates on measured antenna and VNA data rather than general RF circuit models. Its VNA controller configures sweep limits and points, triggers acquisition and reads frequency and complex S-parameter payloads. Numerical analysis calculates radiated power and measured patterns; comparison tools produce shared-scale overlays and grouped results. [instruments.py](#source-file-3) · [instrument_tools.py](#source-file-4) · [calculations.py](#source-file-5) · [active_comparison_tools.py](#source-file-6).

### Scope and limits

positioner_scan_grid always uses MockPositioner, including when a serial port is supplied; this does not establish real chamber automation. vna_read_trace can warn and fall back to a mock when PyVISA is unavailable. MCP routing is not a measurement-reasoning workflow, and the historical in-app AI stack has been removed. Numerical results do not establish EMC certification. [instrument_tools.py](#source-file-4) · [LICENSE](#source-file-1) · [pyproject.toml](#source-file-2).

### Maintenance evidence

November 3, 2026 integrates active-power comparison and grouped radiated-power reports with regressions. May 28 introduced the SCPI VNA path and positioner abstraction. The November 21 agent-policy documentation head is excluded from meaningful activity. [Current checkpoint](#source-activity) · [Earlier maintenance](#source-maintenance-earlier).

Reviewed December 14, 2026 from source and the supplied repository-history review. No hardware measurements or upstream regression runs were independently reproduced.
