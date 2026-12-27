---
name: "ChipWhisperer"
aliases: []
description: "Hardware security and side-channel bench toolchain for controlling capture scopes and targets, acquiring synchronized integer power traces into Zarr projects, running side-channel analysis and sweeping repeatable voltage or clock glitch parameters. Live capture and fault injection require compatible ChipWhisperer hardware and target wiring."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  test:
    ai: false
access: "Open-source Python and firmware toolchain (v7.0.0 requires NumPy >= 2.0.0); live trace capture and fault injection require compatible ChipWhisperer capture and target hardware."
addedAt: "2026-11-29"
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: "Canonical ChipWhisperer repository"
    url: "https://github.com/newaetech/chipwhisperer"
    purpose: code
  - id: website
    title: "Official ChipWhisperer documentation"
    url: "https://chipwhisperer.readthedocs.io/en/latest/"
    purpose: official
  - id: activity
    title: "Fix glitch sweep bugs in glitch.py"
    url: "https://github.com/newaetech/chipwhisperer/commit/780b6533ef0538328d6b535c3316c51625445fcf"
  - id: earlier
    title: "Fix NumPy 2 compatibility in Husky trace handling"
    url: "https://github.com/newaetech/chipwhisperer/commit/f1e8a5ae937dd524b06a4c8083824976043cf7cc"
  - id: release-v7-0-0
    title: "Version 7.0.0 major capture, analyzer and Zarr project release"
    url: "https://github.com/newaetech/chipwhisperer/releases/tag/v7.0.0"
  - id: husky-clocking-fix
    title: "December 2026 Husky USERIO and trace clocking fix"
    url: "https://github.com/newaetech/chipwhisperer/commit/94ce5abf010ba276d879042601c2e3ca133a5be0"
  - id: husky-fifo-tests
    title: "December 2026 Husky FIFO regression test coverage"
    url: "https://github.com/newaetech/chipwhisperer/commit/c53b787b7f611d49679085e7def64acebbc54f0e"
---

### Scope and limits

ChipWhisperer covers conventional Control (capture-board, clock, serial and target configuration), Acquisition (synchronized power-trace capture), Analysis (side-channel trace processing and correlation) and Test (repeatable voltage/clock glitch parameter sweeps and outcome classification). Major release v7.0.0 promotes the reworked Husky capture, Analyzer and Zarr project storage stack onto a packaged release while ongoing fixes continue on the default `develop` branch. [Documentation](#source-website) · [Version 7.0.0 release](#source-release-v7-0-0).

### Implementation

The Python host library and embedded firmware coordinate scope triggering, clock generation and target programming for Control, capture synchronized traces (returning integer traces by default in v7.0.0 with expanded Husky and Husky Plus 8-bit and 12-bit ADC storage) for Acquisition, and persist traces in Zarr-backed projects alongside an overhauled Analyzer that runs CPA without external libraries, supports `MixColumnsAttack` and reworked SAD resync for Analysis. Glitch-controller sweeps and result grouping provide repeatable bench Test procedures with no runtime AI. [Version 7.0.0 release](#source-release-v7-0-0) · [Glitch sweep fixes](#source-activity).

### Maintenance evidence

Version 7.0.0 (December 1, 2026) ships the Husky ADC storage overhaul, external-dependency-free Analyzer rewrite, Zarr project format with legacy conversion, NumPy >= 2.0.0 requirement, pure-Python TPIU parser and K82F hardware ECC support. Post-release commits on `develop` add a December 9 Husky clocking fix for USERIO and trace paths and December 11 Husky FIFO regression test coverage (`test_husky_dev.py`), building on earlier August NumPy 2 and November glitch-sweep fixes. Dates follow UTC commit history. [Husky FIFO tests](#source-husky-fifo-tests) · [Husky clocking fix](#source-husky-clocking-fix) · [Version 7.0.0 release](#source-release-v7-0-0) · [Glitch sweep fixes](#source-activity) · [NumPy 2 fix](#source-earlier).

### Development provenance

No AI-ASSISTED label is assigned; review of recent `develop` history through December 2026 found no AI-credited retained code contributions. [Canonical repository](#source-code).

### Selection boundary

Alongside general power analyzers such as Joulescope and oscilloscope frontends, ChipWhisperer adds synchronized fault-injection sweeps and side-channel power-trace analysis workflows. Source inspection only; no physical capture or glitch bench run was independently executed. [Canonical repository](#source-code).
