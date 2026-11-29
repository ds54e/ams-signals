---
name: "PandA Bambu"
aliases: ["Bambu"]
description: "High-level synthesis framework that compiles C, C++ and compiler IR into synthesizable Verilog RTL with memory-architecture synthesis, AXI/interface generation, parallel OpenMP accelerator support and automated RTL co-simulation. Downstream logic synthesis and physical implementation invoke external FPGA or ASIC toolchains."
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
access: "Open-source C++ HLS framework (source and AppImage releases); co-simulation and backend synthesis require external RTL simulators and target EDA tools."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
sources:
  - id: code
    title: "Canonical PandA Bambu repository"
    url: "https://github.com/ferrandi/PandA-bambu"
    purpose: code
  - id: paper
    title: "Bambu high-level synthesis DAC paper"
    url: "https://doi.org/10.1109/DAC18074.2021.9586110"
    purpose: paper
  - id: activity
    title: "Release 2026.11 integration on main"
    url: "https://github.com/ferrandi/PandA-bambu/commit/cda4db2e724df357f749c0c41b12bdc065462ced"
  - id: release
    title: "PandA Bambu 2026.11 release notes"
    url: "https://github.com/ferrandi/PandA-bambu/releases/tag/2026.11"
  - id: earlier
    title: "Fix build issue ahead of 2026.11 release (#433)"
    url: "https://github.com/ferrandi/PandA-bambu/commit/9c636c1bf57e0b30de5aec4f5c549436719e3020"
---

### Scope and limits

PandA Bambu covers conventional Design (C/C++/IR-to-Verilog architectural generation), Synthesis (HLS scheduling, resource binding, memory banking and FSM/interface synthesis) and Verification (automated testbench generation and RTL co-simulation). Verilog is an implemented primary output flow. [Paper](#source-paper) · [Release 2026.11](#source-release).

### Maintenance evidence

November 3, 2026 resolved build and logging-helper regressions, and November 4, 2026 landed Release 2026.11 on `main` with AXI, banked-memory and pipelined-FSM improvements. Later commits on `dev/panda` are not counted as default-branch `main` activity. [Earlier fix](#source-earlier) · [Release 2026.11](#source-activity).

### Selection boundary

Alongside dataflow and DSL-based HLS systems such as Dynamatic and XLS, PandA Bambu adds standard C/C++ and OpenMP frontend synthesis with banked memory and AXI interface generation plus integrated co-simulation. Source inspection only; no HLS synthesis or co-simulation was independently run, and development provenance was not assigned without credited retained-code evidence.
