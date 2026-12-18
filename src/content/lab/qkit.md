---
name: "qkit"
aliases: []
description: "Python instrument-control and characterization suite that reads live VNA traces, persists spectroscopy sweeps and fits measured resonator data. Hardware operation requires compatible instruments and VISA configuration; numerical fits do not establish measurement accuracy."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: false }
  test: { ai: false }
access: "GPL-2.0 license text; individual file notices may permit later versions. Requires compatible instruments and VISA configuration."
addedAt: "2026-12-18"
reviewedAt: "2026-12-18"
sources:
  - id: code
    title: "Canonical implementation"
    url: "https://github.com/qkitgroup/qkit"
    purpose: code
  - id: activity
    title: "October 2 QDevil current-control utilities"
    url: "https://github.com/qkitgroup/qkit/commit/f7b4db025380e6558a527bf5671d3a972fa9a570"
  - id: license
    title: "GPL-2.0 license text"
    url: "https://github.com/qkitgroup/qkit/blob/f7b4db025380e6558a527bf5671d3a972fa9a570/LICENSE"
  - id: vna-driver
    title: "VNA configuration and live complex-trace acquisition"
    url: "https://github.com/qkitgroup/qkit/blob/f7b4db025380e6558a527bf5671d3a972fa9a570/src/qkit/drivers/RS_VNA_ZNAXX.py"
  - id: resonator-fitting
    title: "Measured resonator fitting methods"
    url: "https://github.com/qkitgroup/qkit/blob/f7b4db025380e6558a527bf5671d3a972fa9a570/src/qkit/analysis/resonator.py"
  - id: spectroscopy-sweeps
    title: "Spectroscopy sweeps and persistent measurement files"
    url: "https://github.com/qkitgroup/qkit/blob/f7b4db025380e6558a527bf5671d3a972fa9a570/src/qkit/measure/spectroscopy/spectroscopy.py"
  - id: earlier-maintenance
    title: "September 23 reference-versus-copy correctness repair"
    url: "https://github.com/qkitgroup/qkit/commit/1718a405621404453a0d29bab6e9bdd1612a57b4"
---

### Scope and limits

qkit combines instrument control, live acquisition, measured-data analysis and repeatable characterization procedures for VNA, resonator and quantum-device work. It requires compatible instruments and VISA configuration. Resonator fits use conventional numerical methods, with no runtime AI established. The license file contains GPL-2.0 text; individual file notices may permit later versions. [VNA driver](#source-vna-driver) · [Fitting methods](#source-resonator-fitting) · [License](#source-license).

### Implementation

The VNA driver sets power, frequency, sweep and trigger configuration. Its `get_tracedata` method reads live complex binary traces through `CALC:DATA? SDAT`. Spectroscopy procedures coordinate instrument preparation, parameter sweeps, trace acquisition and persistent measurement files. [VNA control and readback](#source-vna-driver) · [Spectroscopy procedures](#source-spectroscopy-sweeps).

Measured resonator records can be fitted using circle, Lorentzian and Fano methods. This is a distinct analysis operation alongside the acquisition and sweep workflow. [Resonator analysis](#source-resonator-fitting).

### Maintenance evidence

October 2, 2026 adds current-control utilities for QDevil. September 23, 2026 repairs a reference-versus-copy correctness bug. A newer repository push does not replace these reviewed default-branch implementation checkpoints. [Current-control change](#source-activity) · [Earlier correction](#source-earlier-maintenance).

### Selection boundary

qkit provides a reusable path from instrument settings and live traces to persisted characterization sweeps and measured resonator fits. No hardware workflow or upstream test was executed for this review, and source inspection does not establish hardware accuracy. [Sweep implementation](#source-spectroscopy-sweeps) · [Analysis implementation](#source-resonator-fitting).
