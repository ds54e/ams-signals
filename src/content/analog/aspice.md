---
name: "Aspice"
aliases: []
description: "Agentic CMOS analog design skill and Python toolkit connecting schematic authoring, operating-point diagnostics, grid-based PCell layout generation, layout auditing and pre/post-PEX comparison. Local ngspice and PTM checks run standalone, while full Cadence ADE, Spectre and Quantus verification flows require licensed Cadence tools and a target PDK."
scope:
  design:
    ai: true
  simulation:
    ai: true
  layout:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Code is credited on executable layout-audit fixes and regression tests in lib/layaudit.py, scripts/layout_audit.py, scripts/layout_search.py and scripts/test_layaudit.py, retained on main."
  sources: [activity, development-retained]
  reviewedAt: "2026-11-29"
access: "MIT-licensed skill and Python scripts; local simulation uses PySpice and ngspice, while full ADE, Spectre and Quantus flows require licensed Cadence tools and a PDK."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
sources:
  - id: code
    title: "Canonical Aspice repository"
    url: "https://github.com/JonathanLiu1401/Aspice"
    purpose: code
  - id: skill
    title: "Released analog CMOS design agent skill specification"
    url: "https://github.com/JonathanLiu1401/Aspice/blob/a0b314bdfdd85e5b2216a4870b827ab080bf83fa/SKILL.md"
  - id: activity
    title: "Fix layout-audit misses and add regression tests"
    url: "https://github.com/JonathanLiu1401/Aspice/commit/2a8417546d8582ef8712d995464168800865415d"
  - id: development-retained
    title: "Retained layout-audit library implementation at reviewed head"
    url: "https://github.com/JonathanLiu1401/Aspice/blob/a0b314bdfdd85e5b2216a4870b827ab080bf83fa/lib/layaudit.py"
  - id: earlier
    title: "Fix PDK corner attribution and Spectre device classification"
    url: "https://github.com/JonathanLiu1401/Aspice/commit/c69597599b8a173ce7d1862ec6c7a8e301cb1a83"
---

### Scope and limits

The released `SKILL.md` workflow directs an agent through transistor-level CMOS sizing, operating-point diagnosis, simulation verification, LAYGO-style grid layout generation and PEX comparison, supporting AI-backed Design, Simulation and Layout. Local PTM/ngspice runs are distinct from licensed Cadence ADE, Spectre and Quantus sign-off flows. [Agent skill](#source-skill).

### Maintenance evidence

September 3, 2026 fixed PDK corner attribution and Spectre device classification, and October 22, 2026 repaired layout-audit detection gaps (including unwired pins) with regression tests on `main`. [Corner and Spectre fix](#source-earlier) · [Layout-audit fix](#source-activity).

### Development provenance

Commit `2a841754` credits Claude Code (`Co-Authored-By: Claude Code`) for executable updates in `lib/layaudit.py`, `scripts/layout_audit.py`, `scripts/layout_search.py` and `scripts/test_layaudit.py`, retained at head `a0b314bd`. [Attributed commit](#source-activity) · [Retained library](#source-development-retained).

### Selection boundary

While Aspice can call `virtuoso-bridge-lite` for Cadence transport, it implements its own operating-point diagnostics, layout generator, layout auditor and pre/post-PEX comparison scripts rather than acting solely as a tool bridge. Source inspection only; no simulator or Cadence flow was independently executed.
