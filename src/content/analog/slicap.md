---
name: SLiCAP
aliases:
  - Symbolic Linear Circuit Analysis Program
description: Python symbolic linear circuit analysis and Structured Electronic Design environment deriving MNA transfer, asymptotic-gain, loop-gain, pole-zero and noise equations with an integrated schematic editor. It imports KiCad, LTspice and gschem schematics and drives external ngspice runs; symbolic solving targets linear small-signal models.
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: A July 2026 first-parent commit co-authored with Claude Opus 4.8 refactored NGspice parameter and temperature sweeps into a single simulator process and fixed Windows ASCII Nutmeg complex raw parsing. The refactored runner remains retained in SLiCAPngspice.py at the reviewed main revision.
  sources:
    - development-ngspice-refactor
    - ngspice-runner
  reviewedAt: '2026-12-25'
access: Public MIT-licensed Python package using SymPy and optional C++ GiNaC backends. Nonlinear verification requires an external ngspice installation, and typeset schematic labels or PDF report generation require a TeX toolchain.
addedAt: '2026-12-25'
reviewedAt: '2026-12-25'
sources:
  - id: site
    title: Official SLiCAP documentation and project portal
    url: https://slicap.org
    purpose: official
  - id: code
    title: Canonical SLiCAP Python implementation
    url: https://github.com/SLiCAP/SLiCAP_python
    purpose: code
  - id: activity
    title: December 2026 circuit and report export module integration
    url: https://github.com/SLiCAP/SLiCAP_python/commit/24e2cea58c84229e2532c996244bd1e11217cbdd
  - id: earlier-maintenance
    title: March 2026 KiCad netlist extraction, lexer and plotting fixes
    url: https://github.com/SLiCAP/SLiCAP_python/commit/2abecefed7b0bc72e186f39f505315ccb0222e93
  - id: matrices-module
    title: Symbolic and numeric modified nodal analysis matrix builder
    url: https://github.com/SLiCAP/SLiCAP_python/blob/24e2cea58c84229e2532c996244bd1e11217cbdd/SLiCAP/SLiCAPmatrices.py
  - id: instruction-module
    title: Structured Electronic Design analysis instruction definitions
    url: https://github.com/SLiCAP/SLiCAP_python/blob/24e2cea58c84229e2532c996244bd1e11217cbdd/SLiCAP/SLiCAPinstruction.py
  - id: execute-module
    title: Symbolic and numeric circuit execution engine
    url: https://github.com/SLiCAP/SLiCAP_python/blob/24e2cea58c84229e2532c996244bd1e11217cbdd/SLiCAP/SLiCAPexecute.py
  - id: ngspice-runner
    title: Retained single-process NGspice stepping and Nutmeg waveform parser
    url: https://github.com/SLiCAP/SLiCAP_python/blob/24e2cea58c84229e2532c996244bd1e11217cbdd/SLiCAP/SLiCAPngspice.py
  - id: schematic-editor
    title: Integrated desktop schematic capture window
    url: https://github.com/SLiCAP/SLiCAP_python/blob/24e2cea58c84229e2532c996244bd1e11217cbdd/SLiCAP/schematic/window.py
  - id: export-module
    title: Circuit and report export implementation
    url: https://github.com/SLiCAP/SLiCAP_python/blob/24e2cea58c84229e2532c996244bd1e11217cbdd/SLiCAP/SLiCAPexport.py
  - id: development-ngspice-refactor
    title: Claude-credited single-process NGspice sweep and raw-file parser refactor
    url: https://github.com/SLiCAP/SLiCAP_python/commit/3fa493aca263cee4b9a086beaa2cbd2a127e5334
  - id: system-design-update
    title: December 2026 system design and schematic block-code expansion
    url: https://github.com/SLiCAP/SLiCAP_python/commit/5fbb6874dd9324b784abe9cec473b5ed6a8b7db0
  - id: parallel-execution
    title: December 2026 parallel execution pool and worker modules
    url: https://github.com/SLiCAP/SLiCAP_python/commit/c39f52ac41962cdbfab09678b69a2e9454888ab4
---

### Scope and limits

Design covers symbolic linear circuit analysis for Structured Electronic Design, deriving asymptotic-gain, loop-gain, servo, direct, common/differential-mode, stability, noise and DC-variance design equations alongside an integrated schematic editor and KiCad, LTspice and gschem schematic import. Simulation covers symbolic and numeric electrical evaluation (MNA transfer, AC, DC, noise, inverse Laplace transient and state-space) plus integrated external `ngspice` execution and raw-waveform parsing. Layout is absent because SLiCAP does not implement IC mask geometry, DRC, LVS or PEX. [Official portal](#source-site) · [Instruction definitions](#source-instruction-module) · [Schematic editor](#source-schematic-editor).

Symbolic solving models linear, continuous-time small-signal circuits; nonlinear transistor verification depends on an external `ngspice` installation, and typeset schematic labels or PDF reports require external TeX tools (`pdflatex` and `dvisvgm`). All analysis, algebraic solving and NGspice orchestration are conventional deterministic code, leaving both runtime AI booleans false. [Execution engine](#source-execute-module) · [NGspice runner](#source-ngspice-runner).

### Implementation

The Python package builds symbolic and numeric modified nodal analysis matrices with SymPy and an optional C++ GiNaC determinant backend, dispatches Structured Electronic Design instruction types, parses external and built-in schematic capture files into netlists, runs external `ngspice` sweeps with Nutmeg raw parsing and exports structured design reports. [Matrix builder](#source-matrices-module) · [Execution engine](#source-execute-module) · [NGspice runner](#source-ngspice-runner) · [Export module](#source-export-module).

### Maintenance evidence

First-parent `main` history spans 11 active months across the reviewed 12-month window. On March 21, 2026 (`2abecefed7b0bc72e186f39f505315ccb0222e93`, 10:29:15 UTC), executable fixes updated KiCad netlist extraction, lexing, instruction handling and plotting. In December 2026, commits added parallel worker pools (`c39f52ac41962cdbfab09678b69a2e9454888ab4`), expanded system design and schematic dialogs (`5fbb6874dd9324b784abe9cec473b5ed6a8b7db0`), and landed the reviewed meaningful checkpoint `24e2cea58c84229e2532c996244bd1e11217cbdd` on December 21, 2026 at 08:09:45 UTC (tag `6.5.4`), adding `SLiCAPexport.py`. Static source inspection only; SLiCAP was not installed or executed during review. [Latest checkpoint](#source-activity) · [Earlier fixes](#source-earlier-maintenance) · [System design expansion](#source-system-design-update) · [Parallel workers](#source-parallel-execution).

### Development provenance

First-parent commit `3fa493aca263cee4b9a086beaa2cbd2a127e5334` (July 26, 2026, 13:06:12 UTC) carries an explicit `Co-Authored-By: Claude Opus 4.8` trailer from maintainer Anton Montagne and modifies nine executable Python modules, notably refactoring `SLiCAP/SLiCAPngspice.py` to execute parameter and temperature sweeps inside a single NGspice process and repairing Windows ASCII Nutmeg complex raw parsing. That executable implementation remains retained at the reviewed `main` head, supporting `AI-ASSISTED` independently of runtime Design and Simulation stages. [Credited refactor](#source-development-ngspice-refactor) · [Retained runner](#source-ngspice-runner).

### Selection boundary

SLiCAP complements general symbolic libraries such as Lcapy through its Structured Electronic Design asymptotic-gain feedback workflow, noise/DC-variance budgeting equations, integrated schematic GUI and coupled NGspice verification environment. No Golden Company relation applies. [Canonical repository](#source-code) · [Latest checkpoint](#source-activity).
