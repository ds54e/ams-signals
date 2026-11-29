---
name: "Chipify"
aliases: []
description: "Parallel corner, sweep and mismatch characterization runner driven by YAML datasheet specifications with resumable execution, yield matrices, interactive Qt plots and PDF/LaTeX reports. It targets ngspice and VACASK simulations, with full out-of-the-box PDK integration currently centered on IHP."
scope:
  simulation:
    ai: false
access: "Apache-2.0 Python package and Qt GUI; requires ngspice or VACASK and matching circuit models or PDK files."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
sources:
  - id: code
    title: "Canonical Chipify repository"
    url: "https://github.com/iic-jku/chipify"
    purpose: code
  - id: website
    title: "Official Chipify website"
    url: "https://chipify.io/"
    purpose: official
  - id: activity
    title: "Fix LaTeX plot export grouping"
    url: "https://github.com/iic-jku/chipify/commit/f82a77436c0ff4b34f92e4343facc5615226b322"
  - id: earlier
    title: "Support direct existing-netlist input"
    url: "https://github.com/iic-jku/chipify/commit/572c15c64649fcef30b22eb6ba5662a5ee097bb5"
  - id: ci-exit-codes
    title: "Distinguish specification failures from simulation errors in CI exit codes"
    url: "https://github.com/iic-jku/chipify/commit/9a96fef0c452a158d4f1fa80119d519de305b94a"
---

### Scope and limits

Chipify covers conventional electrical Simulation characterization across PVT corners, parameter sweeps and mismatch runs, producing interactive yield matrices, transient spectrum views and PDF/LaTeX summaries. It operates on circuit simulations rather than physical bench instruments, and full PDK automation currently focuses on IHP. [Website](#source-website).

### Maintenance evidence

July 22, 2026 added direct existing-netlist input, November 3, 2026 separated specification failures from simulation errors in CI exit codes with tests, and November 24, 2026 fixed LaTeX plot export grouping on `master`. [Netlist input](#source-earlier) · [CI exit codes](#source-ci-exit-codes) · [LaTeX export fix](#source-activity).

### Selection boundary

Alongside CACE, Chipify adds a Qt yield-exploration dashboard, resumable batch runs and VACASK simulator support alongside ngspice. Source inspection only; no circuit simulation or GUI workflow was independently executed, and development provenance was not assigned without credited retained-code evidence.
