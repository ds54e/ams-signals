---
name: "Red Pitaya Notes"
aliases:
  - "pavel-demin red-pitaya-notes"
description: "Independent FPGA cores, Linux daemons and PyQt6 desktop clients turning Red Pitaya Zynq boards into a calibrated vector network analyzer, multi-channel pulse-height analyzer and triggered oscilloscope. Clients apply one- and two-port SOLT calibration, Smith-chart plotting and Touchstone export; operation requires compatible hardware, external RF standards and Vivado for bitstream builds."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
access: "MIT; requires compatible Red Pitaya Zynq hardware, external bridge and calibration standards for VNA use, and Xilinx Vivado for building FPGA bitstreams from source."
addedAt: '2026-12-25'
reviewedAt: '2026-12-25'
sources:
  - id: website
    title: "Project notes and instrument guides"
    url: "https://pavel-demin.github.io/red-pitaya-notes/"
    purpose: official
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/pavel-demin/red-pitaya-notes"
    purpose: code
  - id: activity
    title: "December triggered oscilloscope AXI-Stream core and server interface update"
    url: "https://github.com/pavel-demin/red-pitaya-notes/commit/16037a931ecf434900f0479c424ac6b81a892f2a"
  - id: earlier-maintenance
    title: "June multi-channel analyzer client PyQt6 compatibility fix"
    url: "https://github.com/pavel-demin/red-pitaya-notes/commit/c223f4f9b03e20adfeaf3d3de83aec0a7f5e0b7e"
  - id: license
    title: "Project license terms"
    url: "https://github.com/pavel-demin/red-pitaya-notes/blob/16037a931ecf434900f0479c424ac6b81a892f2a/LICENSE"
  - id: vna-server
    title: "FPGA vector network analyzer sweep and register daemon"
    url: "https://github.com/pavel-demin/red-pitaya-notes/blob/16037a931ecf434900f0479c424ac6b81a892f2a/projects/vna/server/vna.c"
  - id: vna-client
    title: "Vector network analyzer SOLT calibration, Smith-chart and Touchstone client"
    url: "https://github.com/pavel-demin/red-pitaya-notes/blob/16037a931ecf434900f0479c424ac6b81a892f2a/projects/vna/client/vna.py"
  - id: oscilloscope-core
    title: "Triggered oscilloscope Verilog AXI-Stream FPGA core"
    url: "https://github.com/pavel-demin/red-pitaya-notes/blob/16037a931ecf434900f0479c424ac6b81a892f2a/cores/axis_oscilloscope.v"
  - id: mcpha-server
    title: "Pulse-height analyzer, oscilloscope and pulse-generator server"
    url: "https://github.com/pavel-demin/red-pitaya-notes/blob/16037a931ecf434900f0479c424ac6b81a892f2a/projects/mcpha/server/mcpha-server.c"
  - id: mcpha-client
    title: "Desktop pulse-height analyzer and oscilloscope client"
    url: "https://github.com/pavel-demin/red-pitaya-notes/blob/16037a931ecf434900f0479c424ac6b81a892f2a/projects/mcpha/client/mcpha.py"
  - id: red-pitaya-official
    title: "Separate official Red Pitaya platform software"
    url: "https://github.com/RedPitaya/RedPitaya"
---

### Scope and limits

Operation requires supported Red Pitaya Zynq-7000 boards such as STEMlab 125-14 or SDRlab 122-16, and VNA measurements require an external directional bridge or coupler plus Open, Short and Load standards. Rebuilding FPGA bitstreams from source requires Xilinx Vivado, while Alpine Linux SD-card builds assemble the board runtime. Static source review does not verify physical RF dynamic range, bridge directivity or calibration accuracy. [Project guide](#source-website) · [License](#source-license).

### Implementation

Board-side C daemons and desktop GUIs configure VNA frequency sweeps, RF DDS excitation, trigger thresholds, decimation and pulse-generator outputs over TCP and memory-mapped registers for Control. Custom Verilog AXI-Stream FPGA cores and DMA readers stream live VNA I/Q sweeps, triggered ADC traces and pulse-height counts for Acquisition. The VNA client performs one- and two-port SOLT calibration, reflection-coefficient and SWR calculation, Smith-chart visualization and Touchstone export alongside pulse-height histogram analysis for Analysis. All reviewed paths are deterministic. [VNA daemon](#source-vna-server) · [VNA client](#source-vna-client) · [Oscilloscope core](#source-oscilloscope-core) · [MCPHA server](#source-mcpha-server) · [MCPHA client](#source-mcpha-client).

### Maintenance evidence

December 24, 2026 simplifies the triggered oscilloscope AXI-Stream FPGA core and updates matching server register interfaces across the triggered ADC recorder and multi-channel pulse-height analyzer daemons. June 12, 2026 separately fixes PyQt6 compatibility in the desktop pulse-height analyzer and oscilloscope client, following an April kernel CMA driver error-handling repair. Dates use UTC commit history. [December core and server update](#source-activity) · [June PyQt6 fix](#source-earlier-maintenance).

### Development provenance

First-parent commit history reviewed for this listing contained no qualifying credited AI code contributions. Absence of an AI-ASSISTED badge does not assert exclusively human development, and all instrument stages remain conventional. [Canonical implementation](#source-code) · [December update](#source-activity).

### Selection boundary

Red Pitaya Notes is an independent open-source instrument stack with its own Verilog AXI-Stream cores, Alpine Linux runtime, C daemons and PyQt6 clients, distinct from the vendor-maintained [Red Pitaya platform software](#source-red-pitaya-official). Its standalone calibrated VNA and multi-channel pulse-height analyzer workflows add distinct RF and bench measurement capability on the same Zynq board family. No physical boards, bitstreams or VNA calibrations were independently run for this review. [Canonical implementation](#source-code) · [Documentation](#source-website).
