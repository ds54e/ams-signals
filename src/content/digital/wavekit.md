---
name: "wavekit"
aliases: []
description: "High-level Python library for digital waveform analysis supporting VCD, FST and commercial trace readers, clock-domain and reset sampling, signal expressions, signed or fixed-point decoding and aggregations. Targets scripted RTL verification and performance post-processing rather than interactive GUI browsing."
scope:
  verification:
    ai: false
access: "MIT-licensed Python library with compiled extensions; operates on simulation traces produced by external RTL simulators."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
relations:
  - company: microsoft
    kind: organization-named-in-source
    source: company-license
sources:
  - id: code
    title: "Canonical wavekit repository"
    url: "https://github.com/cxzzzz/wavekit"
    purpose: code
  - id: website
    title: "Official wavekit documentation"
    url: "https://cxzzzz.github.io/wavekit"
    purpose: official
  - id: activity
    title: "Correct signed, reflected and unwrapped integer waveform results (#31)"
    url: "https://github.com/cxzzzz/wavekit/commit/7ed9d8116278b06e012e916a6a12179a53fa062d"
  - id: waveform
    title: "Core waveform abstraction and integer decoding"
    url: "https://github.com/cxzzzz/wavekit/blob/7ed9d8116278b06e012e916a6a12179a53fa062d/src/wavekit/waveform.py"
  - id: "company-license"
    title: "wavekit project copyright and license"
    url: "https://github.com/cxzzzz/wavekit/blob/main/LICENSE"
---

### Scope and limits

Waveform loading, clock-domain sampling, expression evaluation, pattern matching and aggregation operations serve conventional Verification post-processing. wavekit does not generate RTL, run simulations or execute physical backend flows. [Documentation](#source-website) · [Waveform core](#source-waveform).

### Maintenance evidence

Maintained since July 2024 on `main`, recent releases in October and November 2026 added clock-domain reset handling, aggregation methods, unified `wavekit.open` readers and signed/reflected integer decoding fixes on November 29, 2026. [Integer decoding fix](#source-activity).

### Selection boundary

The [project license](#source-company-license) carries a Microsoft Corporation copyright notice, supporting license attribution without establishing development or maintenance.

Unlike domain-specific languages such as WAL or interactive GUI viewers, wavekit exposes idiomatic Python waveform objects, clock-domain sampling and vectorized post-processing for latency, FIFO occupancy and regression diff scripts. Source inspection only; no traces or tests were executed.
