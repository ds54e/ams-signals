---
name: "Avalon GF180 3.3 V Standard Cells"
aliases: ["gf180mcu_as_sc_mcu7t3v3"]
description: "Seven-track GF180MCU standard-cell library using 3.3 V devices, with Yosys technology mapping, executable Verilog simulation models, characterized timing data and physical layouts. LibreLane integration supports digital implementation, while upstream still describes the library as work in progress and documents flow-specific setup limitations."
scope:
  synthesis: { ai: false }
  verification: { ai: false }
  layout: { ai: false }
access: "Apache-2.0 library source, models and layouts. Use requires a compatible GF180MCU PDK and EDA flow; the documented OpenLane setup does not support Circuit Validity Check, and upstream labels the library work in progress."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
relations: []
sources:
  - id: 'code'
    title: "Canonical Avalon GF180MCU seven-track 3.3 V standard-cell library"
    url: "https://github.com/AvalonSemiconductors/gf180mcu_as_sc_mcu7t3v3"
    purpose: code
  - id: 'activity'
    title: "December 9 correction of LibreLane place-and-route cell exclusions"
    url: "https://github.com/AvalonSemiconductors/gf180mcu_as_sc_mcu7t3v3/commit/4f50a39230d8ccbfa518db092690688b48240a5d"
  - id: 'maintenance-earlier'
    title: "July 14 improvements to cell-layout DRC margins"
    url: "https://github.com/AvalonSemiconductors/gf180mcu_as_sc_mcu7t3v3/commit/765ae875961aa05ac81e26b1e9c747bb583b0db1"
  - id: 'mux-mapping'
    title: "Executable Yosys mux technology mapping in mux2_map.v"
    url: "https://github.com/AvalonSemiconductors/gf180mcu_as_sc_mcu7t3v3/blob/main/pdk/libs.tech/librelane/gf180mcu_as_sc_mcu7t3v3/mux2_map.v"
  - id: 'wafer-space'
    title: "Wafer.space: A Need for Speed, Tholin's Own Standard Cell Library"
    url: "https://www.crowdsupply.com/wafer-space/gf180mcu-run-3/updates/a-need-for-speed-tholins-own-standard-cell-library"
  - id: 'license'
    title: "Avalon standard-cell library Apache-2.0 license"
    url: "https://github.com/AvalonSemiconductors/gf180mcu_as_sc_mcu7t3v3/blob/main/LICENSE"
---

### Scope and limits

Synthesis covers executable technology mapping into the library's cells. Verification covers the supplied Verilog cell models for gate-level simulation, and Layout covers physical cell implementations and place-and-route integration. These are conventional operations with all three AI flags false. Upstream marks the library work in progress; its OpenLane instructions identify unsupported Circuit Validity Check and required GDS linkage for the layout XOR check. [Implementation and setup limits](#source-code) · [Technology-mapping implementation](#source-mux-mapping).

### Implementation

The seven-track library implements cells using GF180MCU 3.3 V devices and supplies characterized timing data, Verilog behavior, physical layouts and LibreLane configuration. The executable mux2_map.v maps Yosys's internal mux primitive to the library's mux2_2 cell, establishing synthesis coverage beyond the presence of Liberty files. Verilog models implement combinational and sequential behavior for simulation. Wafer.space documents the library's development and characterization work; the repository uses Apache-2.0. [Library implementation](#source-code) · [Mux mapping](#source-mux-mapping) · [Development and characterization account](#source-wafer-space) · [Repository license](#source-license).

### Maintenance evidence

The July 14, 2026 change improves DRC margins across cell layouts. The December 9, 2026 change corrects the LibreLane place-and-route exclusion list. These separate checkpoints on the reviewed main first-parent history show physical-correctness and flow-integration maintenance after the initial library implementation. [Layout-margin improvements](#source-maintenance-earlier) · [Cell-exclusion correction](#source-activity).

### Development provenance

The reviewed public implementation and maintenance evidence do not establish a credited, retained AI code contribution. No AI-development label is assigned; this does not assert exclusively human development. [Canonical implementation](#source-code) · [Reviewed integration repair](#source-activity).

### Selection boundary

The independently usable contribution is an original 3.3 V standard-cell library with executable mapping and simulation support plus physical implementations. It adds a digital implementation choice beyond a generic GF180 PDK or PCell generator. Published performance and characterization results were not independently reproduced, and this entry does not establish silicon qualification. No qualifying relation to an existing Golden company was established by the reviewed sources. [Library and integration](#source-code) · [Reported development and limitations](#source-wafer-space).
