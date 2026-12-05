---
name: "WAL"
aliases: ["Waveform Analysis Language"]
description: "Programmable Lisp-like Python language and command-line toolkit for automated analysis of VCD, FST and CSV hardware simulation waveforms. Supports protocol decoding, latency and bandwidth profiling and batch debugging across long RTL traces without opening an interactive GUI viewer."
scope:
  verification:
    ai: false
access: "BSD-3-Clause Python package; reads exported VCD, FST or CSV traces from external HDL simulators."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: code
    title: "Canonical WAL repository"
    url: "https://github.com/ics-jku/wal"
    purpose: code
  - id: website
    title: "Official WAL project site"
    url: "https://wal-lang.org"
    purpose: official
  - id: activity
    title: "Fix macro expansion in eval_file and rename run_file"
    url: "https://github.com/ics-jku/wal/commit/a2d7753eb67f347ffe6666517a160b588780880f"
  - id: eval
    title: "WAL waveform expression evaluator"
    url: "https://github.com/ics-jku/wal/blob/a2d7753eb67f347ffe6666517a160b588780880f/wal/eval.py"
---

### Scope and limits

WAL operates on saved simulation traces for assertion-like debugging, bus protocol decoding and cycle-level performance analysis, establishing conventional Verification. It does not simulate RTL, generate hardware descriptions or perform synthesis. [Project site](#source-website) · [Evaluator](#source-eval).

### Maintenance evidence

Maintained continuously since 2021 by JKU ICS, the September 22, 2026 v0.9.0 update on `main` fixed macro expansion in `eval_file` following earlier case-expression evaluation fixes in August 2026. [Evaluator fix](#source-activity).

### Selection boundary

Alongside interactive viewers such as Surfer and GTKWave, WAL provides a dedicated programmable waveform query language and Awk-like CLI (`wawk`) for scripted RTL verification analytics. Source inspection only; no waveform traces were executed.
