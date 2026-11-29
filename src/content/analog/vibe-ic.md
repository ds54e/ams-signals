---
name: Vibe-IC
description: Combines Claude Code skills with EDA tools for analog topology selection, transistor sizing, testbench generation, PVT simulation and physical implementation. Model-guided layout and verification workflows use Magic, Netgen and ngspice; the broader digital/AMS framework requires a configured EDA container and PDK, and its published gates do not establish general autonomous design success.
scope:
  design:
    ai: true
  simulation:
    ai: true
  layout:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: "Codex is co-credited for implementing an ensure-only container setup mode in the deployment helper. The canonical helper retains validation that requires a distinct source and target and rejects image pulls in this mode."
  sources: ["development-codex", "development-retained"]
  reviewedAt: "2026-11-12"
access: Public Apache-2.0 source. Requires Claude Code, the configured EDA container and appropriate PDK/model installation; available operations and reproducibility depend on that toolchain.
addedAt: '2026-10-01'
reviewedAt: '2026-11-24'
sources:
- id: code
  title: Canonical Vibe-IC repository
  url: https://github.com/vibeic/vibe-ic
  purpose: code
- id: readme
  title: Project structure and EDA installation requirements
  url: https://github.com/vibeic/vibe-ic/blob/972a77b8d8fe70231d2938a4a23a1ce6fefc3c55/README.md
- id: sizing
  title: Model-guided analog sizing
  url: https://github.com/vibeic/vibe-ic/blob/972a77b8d8fe70231d2938a4a23a1ce6fefc3c55/vibe-ic-marketplace/plugins/vibe-ic/skills/analog-sizing/SKILL.md
- id: netlist
  title: Agent-selected stimulus and testbench generation
  url: https://github.com/vibeic/vibe-ic/blob/972a77b8d8fe70231d2938a4a23a1ce6fefc3c55/vibe-ic-marketplace/plugins/vibe-ic/skills/analog-netlist-gen/SKILL.md
- id: layout
  title: Model-authored layout and matching workflow
  url: https://github.com/vibeic/vibe-ic/blob/972a77b8d8fe70231d2938a4a23a1ce6fefc3c55/vibe-ic-marketplace/plugins/vibe-ic/skills/analog-layout/SKILL.md
- id: layout-implementation
  title: Implemented PDK-aware analog layout emitter
  url: https://github.com/vibeic/vibe-ic/blob/972a77b8d8fe70231d2938a4a23a1ce6fefc3c55/vibe-ic-marketplace/plugins/vibe-ic/programs/analog_a5_layout_emit.py
- id: extraction
  title: Post-layout extraction and resimulation workflow
  url: https://github.com/vibeic/vibe-ic/blob/972a77b8d8fe70231d2938a4a23a1ce6fefc3c55/vibe-ic-marketplace/plugins/vibe-ic/skills/analog-extraction-resim/SKILL.md
- id: activity
  title: September 29 analog provenance and stale-layout refusal integration
  url: https://github.com/vibeic/vibe-ic/commit/2251fa186b8d35e2576b48ecd5468a0924f01a71
- id: guard-ring
  title: Implemented guard-ring and bulk-tap correctness
  url: https://github.com/vibeic/vibe-ic/commit/951fdf0e2d58ad520b87d346fa01ff0fe7e9e138
- id: "activity-current"
  title: "Analog macro-pin and extraction-wrapper correctness"
  url: "https://github.com/vibeic/vibe-ic/commit/fc17c778d9beaf720baf854ec29dbcb83ac61c88"
- id: "review-20261011-1"
  title: "Reviewed implementation integration"
  url: "https://github.com/vibeic/vibe-ic/commit/a1157e9aee3fd3c959f9f15767aedb437b7b30d9"
- id: development-codex
  title: "Codex-credited ensure-only container setup mode"
  url: https://github.com/vibeic/vibe-ic/commit/daea1d23772c807783ca0457d6ccaf5d87ebd790
- id: development-retained
  title: "Retained ensure-only validation and image-pull guards"
  url: https://github.com/vibeic/vibe-ic/blob/c22e34b991b6380c438f88a3ee9f054f97c3a90e/tools/vibeic-eda/restart-eda.sh
- id: website
  title: Official project website and documentation
  url: https://vibeic.ai
  purpose: official
- id: maintenance-cdc
  title: November 24 incomplete timing-class rejection and CDC regressions
  url: https://github.com/vibeic/vibe-ic/commit/6c1bc41e2dbd07110a6ad169fa7c1e4abfc6668e
- id: related-analog-ic-auto-designer
  title: "Related early Claude Code/ngspice/Magic analog workflow scaffold"
  url: https://github.com/SunCherry/agentic-AI_analog_IC_auto-designer
---

### Scope and limits

This entry covers the analog path in a larger digital/AMS plugin, not an independent claim that its complete IC flow has been reproduced. The sizing skill assigns topology-dependent current budgets and device choices to the model, establishing AI Design. The netlist skill separately makes the agent choose stimulus class and load network for the circuit function, while measurement generation and SPICE execution are deterministic; that evaluation-planning operation establishes AI Simulation. [Sizing](#source-sizing) · [Testbench generation](#source-netlist)

The layout skill makes the agent choose matching structures, placement and routing and connect those decisions to implemented Magic layout operations and DRC/LVS workflows, establishing AI Layout. It explicitly distinguishes a scaffold-only MCP layout operation from real authored geometry. The reviewed emitter implements PDK-derived guard-ring layers and bulk-tap search, not merely a layout plan. [Layout workflow](#source-layout) · [Emitter](#source-layout-implementation) · [Guard-ring implementation change](#source-guard-ring)

A green topology-only LVS gate does not prove matched physical placement. The layout workflow requires explicit matching disclosure and distinguishes unmatched-device recipes from common-centroid or interdigitated placement. Extraction may yield capacitance-only output even when an RC recipe is requested; the workflow requires that limitation to be disclosed. Docker, EDA binaries and PDK setup remain substantial prerequisites. No circuit or benchmark run was reproduced for this review. [Layout limits](#source-layout) · [Extraction limits](#source-extraction) · [Setup](#source-readme)

The September 29 first-parent integration adds layout-netlist identity checks, atomic refusal of stale layouts before LVS, and post-layout resimulation provenance. This establishes recent analog implementation activity; the repository-wide latest date also includes digital and infrastructure work. [Meaningful activity](#source-activity)

The default physical flow retains completed rows and their inputs through final layout evidence, and its signoff/fill/stream ordering has targeted fixes. Failure handling, retained evidence and process-specific physical acceptance remain separate. The Analog and Digital entries keep their own domain coverage while sharing one canonical repository history. The reviewed implementation is commit a1157e9aee3fd3c959f9f15767aedb437b7b30d9, which retains completed Default rows through final layout evidence; the latest raw history remains separate from this meaningful implementation evidence. [Reviewed implementation integration](#source-review-20261011-1)

Source and regression evidence was inspected; external EDA/model/conformance experiments were not rerun.

### Maintenance evidence

Maintenance extends beyond the initial release: September's layout-netlist identity repair is followed by October's physical-flow evidence fixes. November 24 adds rejection of incomplete timing-class records and CDC regression cases in the same canonical repository. That later Digital/AMS work supports repository continuity without adding Analog capability or counting as a second project history. [September correction](#source-activity); [October integration](#source-review-20261011-1); [November correction and tests](#source-maintenance-cdc).

### Development provenance

Claude Code runtime skills and an AI-native product description do not establish who implemented the software. [Project description](#source-readme)

Codex is co-credited for implementing an ensure-only container setup mode in the deployment helper. The canonical helper retains validation that requires a distinct source and target and rejects image pulls in this mode. [Credited helper implementation](#source-development-codex) · [Retained guards](#source-development-retained).

### Selection boundary

[Agentic AI Analog IC Auto-Designer](#source-related-analog-ic-auto-designer) explores a similar Claude Code, ngspice, Magic and Netgen SKY130 workflow but remains an incomplete scaffold without demonstrated convergence or continued follow-through, so it is referenced here rather than kept as a separate listing; its code, provenance and activity are separate from Vibe-IC.
