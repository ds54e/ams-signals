---
name: "fpgacapZero"
aliases:
  - "fcapz"
description: "Vendor-agnostic open-source FPGA embedded logic analyzer, virtual I/O and AXI bus-monitor suite with Verilog/VHDL capture cores and Python host tooling. It configures triggers and virtual I/O over JTAG, FTDI, OpenOCD, USB-Blaster or AXI bridges, captures traces and decodes saved AXI monitor logs offline; live capture requires FPGA synthesis."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
access: "Apache-2.0 public RTL, Python and web frontend source; live FPGA capture requires synthesizing the debug cores into a target FPGA bitstream and connecting a supported transport."
addedAt: '2026-12-28'
reviewedAt: '2027-01-02'
sources:
  - id: code
    title: "Canonical fpgacapZero repository"
    url: "https://github.com/lcapossio/fpgacapZero"
    purpose: code
  - id: activity
    title: "Add AXI-attached ELA and EIO integration with hardware smoke tests"
    url: "https://github.com/lcapossio/fpgacapZero/commit/0449a5a1511c16f096c941171d486ab1fda01671"
  - id: usb-blaster-backend
    title: "Add Intel USB-Blaster transport backend and Intel ELA/AXI RTL"
    url: "https://github.com/lcapossio/fpgacapZero/commit/c7e1d9b691a46ab51dc301fec09a926aa5a2e094"
  - id: readme
    title: "Project overview, supported FPGAs and transport architecture"
    url: "https://github.com/lcapossio/fpgacapZero/blob/cc3b9d79dc183eee16d1cdd853f137653039e2c4/README.md"
  - id: cli-entrypoint
    title: "Host CLI for trigger configuration, capture, streaming and AXI decode"
    url: "https://github.com/lcapossio/fpgacapZero/blob/cc3b9d79dc183eee16d1cdd853f137653039e2c4/host/fcapz/cli.py"
  - id: analyzer-driver
    title: "Host embedded logic analyzer capture and streaming driver"
    url: "https://github.com/lcapossio/fpgacapZero/blob/cc3b9d79dc183eee16d1cdd853f137653039e2c4/host/fcapz/analyzer.py"
  - id: virtual-io-driver
    title: "Host virtual I/O stimulus and probe interface"
    url: "https://github.com/lcapossio/fpgacapZero/blob/cc3b9d79dc183eee16d1cdd853f137653039e2c4/host/fcapz/eio.py"
  - id: axi-decoder
    title: "Offline AXI4-Lite monitor capture decoder and anomaly inspector"
    url: "https://github.com/lcapossio/fpgacapZero/blob/cc3b9d79dc183eee16d1cdd853f137653039e2c4/host/fcapz/axi_decode.py"
  - id: ela-rtl
    title: "Vendor-agnostic embedded logic analyzer Verilog core"
    url: "https://github.com/lcapossio/fpgacapZero/blob/cc3b9d79dc183eee16d1cdd853f137653039e2c4/rtl/fcapz_ela.v"
  - id: axi-mon-rtl
    title: "AXI bus-monitor capture Verilog core"
    url: "https://github.com/lcapossio/fpgacapZero/blob/cc3b9d79dc183eee16d1cdd853f137653039e2c4/rtl/fcapz_axi_mon.v"
  - id: license
    title: "Repository Apache-2.0 license"
    url: "https://github.com/lcapossio/fpgacapZero/blob/cc3b9d79dc183eee16d1cdd853f137653039e2c4/LICENSE"
  - id: release-0-6-0
    title: "fpgacapZero v0.6.0 release (protocol 0.6 and wide-trigger VHDL ELA)"
    url: "https://github.com/lcapossio/fpgacapZero/releases/tag/v0.6.0"
  - id: maintenance-20270101
    title: "Merge PR #154 releasing v0.6.0 with protocol 0.6 and wide-trigger VHDL ELA"
    url: "https://github.com/lcapossio/fpgacapZero/commit/6152664db407329ac636e34ed3b82f4db0b6b181"
---

### Scope and limits

fpgacapZero provides conventional Control, Acquisition and Analysis for on-chip FPGA debug. Control covers core discovery, trigger configuration, arming and virtual I/O (`EIO`) stimulus writing over JTAG, FTDI, OpenOCD, USB-Blaster, UART or AXI transports; Acquisition covers triggered segmented capture, continuous streaming and AXI monitor trace readout; Analysis covers offline decoding of saved AXI monitor JSON captures into AXI4-Lite transactions and anomaly checks alongside desktop and web trace viewers. An optional MCP server (`host/fcapz/mcp_server.py`) is a generic tool interface and does not set any runtime AI stage flag. Synthesized RTL cores do not establish board Design, and hardware timing closure or capture throughput depend on the target FPGA synthesis flow. [Overview](#source-readme) · [License](#source-license).

### Implementation

Native Verilog and VHDL cores implement the embedded logic analyzer (`fcapz_ela.v`), virtual I/O (`fcapz_eio.v`) and AXI monitor (`fcapz_axi_mon.v`). The `fcapz` Python host CLI coordinates trigger setup, arming, capture, streaming and offline `axi-decode` transaction reassembly over pluggable hardware transports. [CLI](#source-cli-entrypoint) · [Analyzer driver](#source-analyzer-driver) · [Virtual I/O](#source-virtual-io-driver) · [AXI decoder](#source-axi-decoder) · [ELA RTL](#source-ela-rtl) · [AXI monitor RTL](#source-axi-mon-rtl).

### Maintenance evidence

First-parent history on `main` spans nine consecutive months in 2026 into January 2027 with substantive technical checkpoints across separate periods: August 13, 2026 merges the Intel USB-Blaster transport backend, Intel ELA/AXI RTL cores and transport tests, December 25, 2026 merges AXI-attached ELA/EIO debug core integration, Arty A7 integration examples, firmware and hardware smoke tests, and January 1, 2027 merges PR #154 (`6152664d`) and publishes release `v0.6.0` introducing protocol 0.6, strict `Analyzer.configure` feature validation and wide-trigger VHDL ELA updates. All dates are UTC committer or release publication dates. [USB-Blaster integration](#source-usb-blaster-backend) · [AXI ELA/EIO integration](#source-activity) · [PR #154 merge](#source-maintenance-20270101) · [Release v0.6.0](#source-release-0-6-0).

### Development provenance

No AI-ASSISTED label is assigned. Although PR #106 merged from a branch named `claude/peaceful-leavitt-c2c8d3` and an earlier commit ignored `.codex_tmp/`, all inspected commits credit only the human maintainer with no explicit AI author or co-author attribution trailer; ambiguous branch names without verifiable actor attribution do not establish AI-ASSISTED under the shared policy. [Canonical repository](#source-code).

### Selection boundary

fpgacapZero complements LiteX-specific LiteScope and AMD-specific ChipScoPy by supplying a vendor-agnostic native Verilog/VHDL embedded logic analyzer, virtual I/O and offline AXI monitor decoder targeting multiple FPGA families. Supported FPGA vendor families mentioned in documentation do not establish a Golden Company relation. Review covered source code and history only; no physical FPGA board capture was independently executed. [Canonical repository](#source-code) · [Overview](#source-readme).
