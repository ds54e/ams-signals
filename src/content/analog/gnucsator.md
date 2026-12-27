---
name: Gnucsator
aliases:
  - gnucap-qucs
description: Command-line analog and RF circuit simulator implementing Qucs netlist parsing, S-parameter, DC, AC, transient and sweep analyses, microstrip devices and Verilog-AMS models on top of Gnucap. Emulates Qucsator and converts Qucs netlists to Verilog, while requiring matching Gnucap builds and maintaining partial Qucs feature parity.
scope:
  simulation:
    ai: false
access: GPL-3.0-or-later C++ source and shell wrappers. Building from source requires matching development versions of Gnucap and gnucap-modelgen-verilog alongside Boost, GSL and BLAS.
addedAt: '2026-12-26'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: Canonical Gnucsator repository on GitHub
    url: https://github.com/Qucs/gnucsator
    purpose: code
  - id: codeberg-twin
    title: Companion Gnucsator repository on Codeberg at identical head
    url: https://codeberg.org/gnucap/gnucsator
  - id: activity
    title: Alignment with upstream Gnucap, Verilog-AMS compiler and device plugins
    url: https://github.com/Qucs/gnucsator/commit/9b2e03b52de531bf1c8fccb568eb572b26614bba
  - id: earlier-command-sync
    title: Synchronization of Qucs language and analysis wrappers with Gnucap
    url: https://github.com/Qucs/gnucsator/commit/95e5fc7d2f63d74db5555db8fbcc55ee407769a4
  - id: driver
    title: Standalone Gnucsator simulator executable entrypoint
    url: https://github.com/Qucs/gnucsator/blob/9b2e03b52de531bf1c8fccb568eb572b26614bba/gnucsator.cc
  - id: qucs-parser
    title: Qucs netlist language plugin
    url: https://github.com/Qucs/gnucsator/blob/9b2e03b52de531bf1c8fccb568eb572b26614bba/lang_qucs.cc
  - id: sparam-analysis
    title: S-parameter simulation analysis plugin
    url: https://github.com/Qucs/gnucsator/blob/9b2e03b52de531bf1c8fccb568eb572b26614bba/s_sparam.cc
  - id: verilog-ams-device
    title: Verilog-AMS DC-block device implementation
    url: https://github.com/Qucs/gnucsator/blob/9b2e03b52de531bf1c8fccb568eb572b26614bba/d_dcblock.vams
  - id: microstrip-model
    title: RF microstrip mitered-bend component implementation
    url: https://github.com/Qucs/gnucsator/blob/9b2e03b52de531bf1c8fccb568eb572b26614bba/qucsator/microstrip/msmbend.cpp
relations: []
---

### Scope and limits

Simulation covers standalone command-line execution of Qucs analog and RF netlists, including DC, AC, transient, parameter-sweep and S-parameter analyses, transmission-line and microstrip components, S-parameter embedding and Verilog-AMS device models on top of Gnucap. The package includes `net2verilog.sh` for Qucs-to-Verilog netlist conversion but does not provide a schematic editor or physical IC layout, leaving Design and Layout omitted. All simulation paths are conventional numerical execution. [Simulator driver](#source-driver) · [Qucs parser](#source-qucs-parser) · [S-parameter analysis](#source-sparam-analysis).

Building from source requires matching `develop` versions of `gnucap` and `gnucap-modelgen-verilog` plus Boost, GSL and BLAS. Upstream documents partial Qucs feature parity in `STATUS`, and no circuit benchmarks were executed for this review. [Canonical repository](#source-code) · [Verilog-AMS device](#source-verilog-ams-device).

### Implementation

Gnucsator provides both a `gnucsator` executable linked to its own runtime configuration and a `gnucsator.sh` compatibility wrapper emulating Qucsator. Modular C++ plugins implement Qucs netlist parsing (`lang_qucs.cc`), SPICE/Verilog adapters, S-parameter and sweep analyses (`s_sparam.cc`), RF microstrip elements (`qucsator/microstrip/msmbend.cpp`) and Verilog-AMS device libraries (`d_dcblock.vams`). [Simulator driver](#source-driver) · [Microstrip model](#source-microstrip-model) · [Qucs parser](#source-qucs-parser).

### Maintenance evidence

Default branch `develop` records six substantive first-parent commits across five separate months in 2026, mirrored at identical head on both GitHub (`Qucs/gnucsator`) and Codeberg (`gnucap/gnucsator`). The March 11, 2026 checkpoint updates command, language and analysis wrappers (`lang_qucs.cc`, `s_dc.cc`, `s_sparam.cc`, `s_sweep.cc`) for upstream Gnucap changes. The December 11, 2026 checkpoint (`9b2e03b52de531bf1c8fccb568eb572b26614bba`) aligns `gnucsator.cc`, language/analysis plugins, transmission-line and S-parameter-embedding devices, Verilog device libraries and regression fixtures with current Gnucap and `gnucap-modelgen-verilog`. Note that maintainer commit timestamps are normalized to `00:00:00Z` UTC dates. [Earlier alignment](#source-earlier-command-sync) · [Latest checkpoint](#source-activity) · [Codeberg twin](#source-codeberg-twin).

### Development provenance

No AI-credited commits, co-author trailers or maintainer AI-development disclosures were observed in the reviewed repository history, so no AI-ASSISTED label is applied. This absence does not assert exclusively human authoring. [Canonical repository](#source-code).

### Selection boundary

Distinct from `gnucap` (general simulator core), `gnucap-modelgen-verilog` (Verilog-AMS compiler), `qucs-s` (GUI frontend) and `qucsator-rf` (legacy Qucsator fork), Gnucsator re-implements Qucs RF and analog simulation semantics and netlist grammar on Gnucap's modular plugin architecture. [Canonical repository](#source-code) · [S-parameter analysis](#source-sparam-analysis).
