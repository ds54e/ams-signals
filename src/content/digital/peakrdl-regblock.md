---
name: "PeakRDL-regblock"
aliases: []
description: "SystemVerilog register-block RTL exporter for compiled SystemRDL specifications, supporting standard bus CPU interfaces, counter fields, interrupts and external sub-blocks. It consumes an elaborated register model rather than performing logic synthesis or generating Python software access layers."
scope:
  design:
    ai: false
access: "LGPL-3.0 Python package built on systemrdl-compiler; downstream RTL simulation or synthesis requires external EDA tools."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
sources:
  - id: code
    title: "Canonical PeakRDL-regblock repository"
    url: "https://github.com/SystemRDL/PeakRDL-regblock"
    purpose: code
  - id: website
    title: "Official PeakRDL-regblock documentation"
    url: "https://peakrdl-regblock.readthedocs.io/en/latest/"
    purpose: official
  - id: activity
    title: "Fix width mismatch in counter overflow calculation"
    url: "https://github.com/SystemRDL/PeakRDL-regblock/commit/2109d02ea650bf3c73ef13f75f98746a7b4f24f4"
  - id: wishbone
    title: "Add Wishbone bus CPU interface exporter (#196)"
    url: "https://github.com/SystemRDL/PeakRDL-regblock/commit/deadbf73861d671c04b34561441267c442f44a51"
  - id: earlier
    title: "Improve readback mux generation and fix streaming operation"
    url: "https://github.com/SystemRDL/PeakRDL-regblock/commit/9fc95b8769215ef8cfd4151549f08805771ebfb1"
---

### Scope and limits

PeakRDL-regblock generates conventional synthesizable SystemVerilog CSR RTL from elaborated SystemRDL input and is classified under Design. Generating synthesizable RTL does not establish logic Synthesis; VHDL export lives in a separate repository. [Documentation](#source-website).

### Maintenance evidence

December 12, 2025 refined readback-mux generation, March 17, 2026 added a Wishbone bus CPU interface exporter for v1.3.0, and March 20, 2026 fixed a width mismatch in counter overflow calculations on `main` ahead of v1.3.1. [Readback mux fix](#source-earlier) · [Wishbone exporter](#source-wishbone) · [Counter overflow fix](#source-activity).

### Selection boundary

Alongside SystemRDL Compiler (elaboration) and PeakRDL-python (Python register access and test layers), PeakRDL-regblock provides the distinct SystemVerilog hardware RTL generation stage. Source inspection only; no RTL simulation or synthesis was independently run, and development provenance was not assigned without credited retained-code evidence.
