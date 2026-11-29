---
name: "ChipWhisperer"
aliases: []
description: "Hardware security and side-channel bench toolchain for controlling capture scopes and targets, acquiring synchronized power traces, running side-channel analysis and sweeping repeatable voltage or clock glitch parameters. Live measurements require compatible ChipWhisperer capture hardware and target board wiring."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  test:
    ai: false
access: "Open-source Python and firmware toolchain; live trace capture and fault injection require compatible ChipWhisperer capture and target hardware."
addedAt: "2026-11-29"
reviewedAt: "2026-11-29"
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
---

### Scope and limits

ChipWhisperer covers conventional Control (capture-board, clock, serial and target configuration), Acquisition (synchronized power-trace capture), Analysis (side-channel trace processing and correlation) and Test (repeatable voltage/clock glitch parameter sweeps and outcome classification). Recent changes sit on the default `develop` branch ahead of packaged stable releases. [Documentation](#source-website).

### Maintenance evidence

August 27, 2026 resolved NumPy 2 compatibility in Husky capture handling, and November 24, 2026 fixed glitch-sweep shared lists, step validation, repeat counts and result aggregation in `glitch.py` on `develop`. [NumPy 2 fix](#source-earlier) · [Glitch sweep fixes](#source-activity).

### Selection boundary

Alongside general power analyzers such as Joulescope and oscilloscope frontends, ChipWhisperer adds synchronized fault-injection sweeps and side-channel power-trace analysis workflows. Source inspection only; no physical capture or glitch bench run was independently executed, and development provenance was not assigned without credited retained-code evidence.
