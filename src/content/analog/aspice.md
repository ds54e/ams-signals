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
  summary: "Claude Opus 5.5 is co-credited on the December 14, 2026 general-purpose release commit resetting main, integrating the executable Python layout-audit, diagnostic and skill toolkit retained in lib/layaudit.py and SKILL.md."
  sources: [activity, development-retained]
  reviewedAt: "2027-01-02"
access: "MIT-licensed skill and Python scripts; local simulation uses PySpice and ngspice, while full ADE, Spectre and Quantus flows require licensed Cadence tools and a PDK."
addedAt: "2026-11-29"
reviewedAt: "2027-01-02"
sources:
  - id: code
    title: "Canonical Aspice repository"
    url: "https://github.com/JonathanLiu1401/Aspice"
    purpose: code
  - id: skill
    title: "Released analog CMOS design agent skill specification"
    url: "https://github.com/JonathanLiu1401/Aspice/blob/39cc21b052baabd5df0a9ab8e96e163d92a7221e/SKILL.md"
  - id: activity
    title: "General-purpose release reset retaining skill, diagnostics and layout-audit code"
    url: "https://github.com/JonathanLiu1401/Aspice/commit/39cc21b052baabd5df0a9ab8e96e163d92a7221e"
  - id: development-retained
    title: "Retained layout-audit library implementation on reset main"
    url: "https://github.com/JonathanLiu1401/Aspice/blob/39cc21b052baabd5df0a9ab8e96e163d92a7221e/lib/layaudit.py"
  - id: audit-tests
    title: "Retained layout-audit regression tests on reset main"
    url: "https://github.com/JonathanLiu1401/Aspice/blob/39cc21b052baabd5df0a9ab8e96e163d92a7221e/scripts/test_layaudit.py"
---

### Scope and limits

The released `SKILL.md` workflow directs an agent through transistor-level CMOS sizing, operating-point diagnosis, simulation verification, LAYGO-style grid layout generation and PEX comparison, supporting AI-backed Design, Simulation and Layout. Local PTM/ngspice runs are distinct from licensed Cadence ADE, Spectre and Quantus sign-off flows. [Agent skill](#source-skill).

### Maintenance evidence

On December 14, 2026 (21:49:07 UTC), the repository reset `main` to a single general-purpose release commit (`39cc21b052baabd5df0a9ab8e96e163d92a7221e`, 271 files) superseding the earlier unanchored history while retaining `SKILL.md`, `lib/layaudit.py`, `scripts/layout_audit.py`, `scripts/layout_search.py` and `scripts/test_layaudit.py`, followed the same day by README and `contrib/fasteval` documentation notes. All pinned source links were re-anchored to the current reset `main` tree. [General-purpose release commit](#source-activity) · [Retained audit tests](#source-audit-tests).

### Development provenance

Commit `39cc21b052baabd5df0a9ab8e96e163d92a7221e` explicitly carries `Co-Authored-By: Claude Opus 5.5` on the integrated executable Python toolkit, including `lib/layaudit.py`, `scripts/layout_audit.py`, `scripts/layout_search.py` and `scripts/test_layaudit.py` retained on current `main`. [Attributed release commit](#source-activity) · [Retained library](#source-development-retained) · [Retained tests](#source-audit-tests).

### Selection boundary

While Aspice can call `virtuoso-bridge-lite` for Cadence transport, it implements its own operating-point diagnostics, layout generator, layout auditor and pre/post-PEX comparison scripts rather than acting solely as a tool bridge. Source inspection only; no simulator or Cadence flow was independently executed.
