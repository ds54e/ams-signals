---
name: "Verilog-A Distiller"
aliases: ["VADistiller"]
description: "Python translator that converts SPICE3 C device models from ngspice into Verilog-A modules using pycparser and gcc preprocessing, covering passives, diodes, BJT, JFET, MESFET, MOSFET, VDMOS, BSIM3 and BSIM4. Output compatibility depends on simulator support for Verilog-A $limit and the targeted ngspice pre-master-48 source tree."
scope:
  simulation:
    ai: false
access: "AGPL-3.0-or-later Python tool; requires pycparser, gcc preprocessor (cpp) in PATH and an ngspice pre-master-48 source tree (or the maintainer's vadng-pre-48 branch) to regenerate models."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: code
    title: "Canonical Verilog-A Distiller repository on Codeberg"
    url: "https://codeberg.org/arpadbuermen/VADistiller"
    purpose: code
  - id: readme
    title: "Supported SPICE3 devices, prerequisites and simulator compatibility limits"
    url: "https://codeberg.org/arpadbuermen/VADistiller/src/commit/1158733f40de20a67f178d89d7c34664b7925017/README.md"
  - id: activity
    title: "November 26 parallel device-conversion implementation in xlat.py"
    url: "https://codeberg.org/arpadbuermen/VADistiller/commit/4153df5906dca54e7b92a75eab8d657d009504dd"
  - id: ngspice-sync
    title: "November 26 regeneration against latest ngspice pre-48 device sources"
    url: "https://codeberg.org/arpadbuermen/VADistiller/commit/75f02895365054dd4640acbf7896cf20ffb85bb8"
  - id: vdmos-fix
    title: "November 26 VDMOS type-parameter handling correction"
    url: "https://codeberg.org/arpadbuermen/VADistiller/commit/6f134aa9e4e3dc107804fc566087e6a99cd2b742"
  - id: august-soft-recovery
    title: "August 18 VDMOS soft-recovery translation update"
    url: "https://codeberg.org/arpadbuermen/VADistiller/commit/99dd8e4ddf757f407dcb5c30ffef7b3b1f06293b"
  - id: feb-bsim4-noise
    title: "February 2 BSIM4 transient flicker-noise translation fix"
    url: "https://codeberg.org/arpadbuermen/VADistiller/commit/aa1f8a04316aa57076a208eae39ffd6bedb9e609"
  - id: claude-guide
    title: "Repository CLAUDE.md contributor instructions"
    url: "https://codeberg.org/arpadbuermen/VADistiller/src/commit/1158733f40de20a67f178d89d7c34664b7925017/CLAUDE.md"
---

### Scope and limits

Simulation covers translating SPICE3 C compact-model sources into executable Verilog-A device modules and validating the generated models for simulators such as VACASK and ngspice. The repository covers sixteen device families from linear passives through VDMOS, BSIM3v3 and BSIM4v8. Downstream convergence and numerical behavior depend on each target simulator's Verilog-A `$limit` handling and compiler stack. [Supported devices and limits](#source-readme).

### Implementation

The entry point `xlat.py` preprocesses ngspice C model files with `gcc` (`cpp`), builds a C abstract syntax tree via `pycparser`, applies device-specific translation configurations (`xlat_*.py`), and emits Verilog-A modules alongside conversion/validation logs under `models/` and `log/`. Regenerating models from source targets the ngspice `pre-master-48` tree or the maintainer's `vadng-pre-48` SourceForge branch. [Project overview](#source-readme) · [Parallel conversion](#source-activity).

### Maintenance evidence

Separate-period technical maintenance spans February 2, 2026 (BSIM4 transient flicker-noise fix), August 18, 2026 (VDMOS soft-recovery support), and November 26, 2026 (VDMOS type-parameter fix, parallelized conversion in `xlat.py`, and regeneration against latest ngspice pre-48). The later documentation commit on November 26 (`1158733f40`) does not replace the parallel-conversion meaningful checkpoint. [February BSIM4 fix](#source-feb-bsim4-noise) · [August VDMOS update](#source-august-soft-recovery) · [VDMOS parameter fix](#source-vdmos-fix) · [Parallel conversion](#source-activity) · [ngspice pre-48 sync](#source-ngspice-sync).

### Development provenance

Although the repository includes a `CLAUDE.md` guide, inspection of the canonical `main` commit history found no commits, pull requests or trailers crediting an AI tool with retained executable code. Contributor instructions alone do not establish AI-assisted development, so the provenance label is omitted. [Contributor guide](#source-claude-guide).

### Selection boundary

Alongside VACASK (circuit simulator), OpenVAF-Reloaded (Verilog-A-to-OSDI compiler) and VA-Models (hand-maintained Verilog-A compact models), Verilog-A Distiller adds automated SPICE3-C-to-Verilog-A model translation. Source and commit-diff inspection only; no model translation or simulator validation run was independently executed. [Project overview](#source-readme).
