---
name: LibreLane
aliases: []
description: ASIC implementation flow infrastructure orchestrating Verilog synthesis, lint and physical implementation with Yosys, Verilator, OpenROAD, KLayout and related tools. Classic and Chip flows retain configuration/state snapshots and PDK-dependent checks; stable releases ship from main while ongoing feature work proceeds on dev.
scope:
  synthesis:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
access: Public Apache-2.0 Python flow implementation with separately licensed Nix files. Requires compatible EDA utilities and a supported PDK; Python-only installation does not supply those tools.
addedAt: '2026-11-03'
reviewedAt: '2026-12-26'
sources:
- id: code
  title: Canonical public implementation
  url: https://github.com/librelane/librelane
  purpose: code
- id: readme
  title: Current implementation overview and boundaries
  url: https://github.com/librelane/librelane/blob/64ef80802d3d189b476636d2a6b17888c03304ee/README.md
- id: activity
  title: Reviewed substantive first-parent implementation
  url: https://github.com/librelane/librelane/commit/64ef80802d3d189b476636d2a6b17888c03304ee
- id: flow
  title: Classic reference flow and checks
  url: https://github.com/librelane/librelane/blob/64ef80802d3d189b476636d2a6b17888c03304ee/librelane/flows/classic.py
- id: synthesis
  title: Yosys synthesis step implementation
  url: https://github.com/librelane/librelane/blob/64ef80802d3d189b476636d2a6b17888c03304ee/librelane/steps/yosys.py
- id: lint
  title: Verilator lint step implementation
  url: https://github.com/librelane/librelane/blob/64ef80802d3d189b476636d2a6b17888c03304ee/librelane/steps/verilator.py
- id: website
  title: Official project website and documentation
  url: https://librelane.org
  purpose: official
- id: zero-metric-preservation
  title: Preserve zero-valued accumulated timing metrics
  url: https://github.com/librelane/librelane/commit/2ff4595bd57f4135ae3065e9e1618f717a1894b5
- id: stable-release
  title: LibreLane stable 3.0.19 release
  url: https://github.com/librelane/librelane/releases/tag/3.0.19
- id: development-release
  title: LibreLane development 3.1.0rc2 release
  url: https://github.com/librelane/librelane/releases/tag/3.1.0rc2
- id: release-3-0-20
  title: LibreLane 3.0.20 release flushing temporary KLayout LVS CDL files
  url: https://github.com/librelane/librelane/releases/tag/3.0.20
- id: release-3-1-0
  title: LibreLane 3.1.0 release promoting 3.1 development features onto main
  url: https://github.com/librelane/librelane/releases/tag/3.1.0
- id: release-3-1-1
  title: LibreLane 3.1.1 release with non-default routing rule fixes
  url: https://github.com/librelane/librelane/releases/tag/3.1.1
- id: ndr-routing-fix
  title: Fix non-default routing rule handling across preprocessor and OpenROAD detailed routing
  url: https://github.com/librelane/librelane/commit/cacba4a2c0b0c5a4319753752f88ea6276c0a79f
---

### Scope and limits

Compatible EDA utilities and a supported PDK remain required; a Python installation alone does not provide a complete implementation environment. Feature development proceeds on `dev` until promoted into stable releases on `main`, as with the December 2026 promotion of `3.1.0` and `3.1.1`. [Project operating contract](#source-readme) · [Stable 3.1.0 release](#source-release-3-1-0).

### Implementation

Classic explicitly orders synthesis, timing/checker, placement/routing and physical-verification steps. The Yosys and Verilator step implementations support conventional Synthesis and Verification; physical implementation and DRC/LVS serve Layout. Internal RTL lowering is not independently exposed circuit Design. Release `3.1.0` integrates SKY130 padring generation, GF180MCU 3v3 PAD support, OpenROAD 26Q4 / Yosys 0.68 / KLayout 0.30.12 Nix toolchain updates, antenna-repair and `DRT_SEED` controls, `Magic.DRC` `maskhints` support, macro array instantiation, `SYNTH_BUFFER_CELL` port buffering and GDS-only `KLayout.Render` on `main`. [Flow](#source-flow) · [Synthesis adapter](#source-synthesis) · [Lint adapter](#source-lint) · [Stable 3.1.0 release](#source-release-3-1-0).

### Maintenance evidence

LibreLane continues the OpenLane 2 infrastructure and has sustained compatibility and correctness work, including the October correction to `SYNTH_DRIVING_CELL`, a later Magic memory-fix backport in stable `3.0.17`, and December 18, 2026 UTC PR #1100 preserving zero-valued timing extrema in stable `3.0.19`. On December 23, 2026 UTC, `3.0.20` flushed temporary CDL files in `KLayout.LVS` for `ihp-sg13g2`, followed the same day by **`3.1.0`** promoting the previously separate `dev` / `3.1.0rc2` release cycle onto stable `main`. On December 24, 2026 UTC, PR #1113 (`cacba4a2c0b0c5a4319753752f88ea6276c0a79f`) and release **`3.1.1`** repaired non-default routing rule handling across the configuration preprocessor, OpenROAD detailed-routing script and Nix toolchain. No end-to-end tapeout or reproducibility result was independently run for this review. [History/operating contract](#source-readme) · [Stable technical maintenance](#source-activity) · [Zero-metric correction](#source-zero-metric-preservation) · [Stable 3.0.19](#source-stable-release) · [Prior 3.1.0rc2 pre-release](#source-development-release) · [Stable 3.0.20](#source-release-3-0-20) · [Stable 3.1.0](#source-release-3-1-0) · [Stable 3.1.1](#source-release-3-1-1) · [NDR routing fix](#source-ndr-routing-fix).

### Development provenance

No credited AI code contribution was established through December 26, 2026; checked co-authored commits in the `3.1.0` integration belong to human maintainers. No AI-development badge is assigned. [Canonical implementation](#source-code) · [NDR routing fix](#source-ndr-routing-fix).

### Selection boundary

LibreLane is retained as the canonical Python ASIC implementation flow continuing OpenLane 2 with reproducible Classic and Chip step orchestration across open-source synthesis, lint and physical-implementation tools. External toolchains and PDKs remain separate prerequisites. [Canonical implementation](#source-code) · [Official website](#source-website).
