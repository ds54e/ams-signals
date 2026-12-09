---
name: "Verilog-to-Routing"
aliases: ["VTR"]
description: "Open-source FPGA architecture exploration and CAD flow that synthesizes Verilog designs and executes packing, placement, routing and timing/area evaluation on user-defined FPGA architectures. Its VPR placer includes reinforcement-learning move selection; architecture exploration does not automatically produce commercial device bitstreams."
scope:
  synthesis:
    ai: false
  layout:
    ai: true
access: "Open-source C++/Python CAD flow with bundled academic architectures; commercial bitstream generation is out of scope."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
relations:
  - company: intel
    kind: organization-named-in-source
    source: code
  - company: texas-instruments
    kind: organization-named-in-source
    source: code
  - company: google
    kind: organization-named-in-source
    source: code
sources:
  - id: code
    title: "Canonical Verilog-to-Routing repository"
    url: "https://github.com/verilog-to-routing/vtr-verilog-to-routing"
    purpose: code
  - id: website
    title: "Official VTR documentation"
    url: "https://docs.verilogtorouting.org/"
    purpose: official
  - id: rl-placement
    title: "VPR reinforcement-learning placement agent documentation"
    url: "https://docs.verilogtorouting.org/en/latest/vpr/command_line_usage/#cmdoption-RL_agent_placement"
  - id: activity
    title: "Merge per-connection RCV routing updates (PR #3990)"
    url: "https://github.com/verilog-to-routing/vtr-verilog-to-routing/commit/de0920ee199d5b0035efa8d6a7680c1be908558a"
  - id: earlier
    title: "Cache pre-clustering delay computation"
    url: "https://github.com/verilog-to-routing/vtr-verilog-to-routing/commit/c45e5af9dc6dd20baa514ac6d1009b5ae5984da5"
---

### Scope and limits

VTR covers conventional Synthesis (Verilog elaboration and logic mapping via Odin/Parmys and ABC) and AI-backed Layout because VPR implements a reinforcement-learning agent (`--RL_agent_placement`) that selects placement moves during physical optimization alongside packing, routing and static timing analysis. [Documentation](#source-website) · [RL placement](#source-rl-placement).

### Maintenance evidence

June 30, 2026 cached pre-clustering delay computation, and November 28, 2026 merged per-connection routing updates on `master` alongside routing-netlist and timing-analysis memory reductions. [Delay caching](#source-earlier) · [PR #3990 merge](#source-activity).

### Selection boundary

The [repository README](#source-code) lists Intel, Texas Instruments and Google among contributing companies.

Alongside Yosys, ABC and nextpnr targeting fixed commercial or open FPGAs, VTR adds parameterized FPGA fabric exploration from architecture XML through placement, routing and area/timing evaluation. Source inspection only; no VTR benchmark was independently run, and development provenance was not assigned without credited retained-code evidence.
