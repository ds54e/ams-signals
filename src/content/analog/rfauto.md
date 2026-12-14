---
name: "rfauto"
description: "RF design optimization and electrical evaluation with fitted surrogate models for candidate selection and a neural predictor of complex S-parameter frequency responses. Conventional solver adapters complement learned prediction; optional Torch, trained data and adapter-specific capabilities constrain reproducibility."
scope:
  design:
    ai: true
  simulation:
    ai: true
access: "Public GPL-3.0 Python source. Neural prediction requires optional Torch and suitable training data or weights; external EM/circuit solvers and their installation requirements depend on the selected adapter."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: https://github.com/geer1895/rfauto
    purpose: code
  - id: activity
    title: "Latest reviewed meaningful first-parent checkpoint"
    url: https://github.com/geer1895/rfauto/commit/4fe60453511458a684112b6a15935a64366ae7cb
  - id: license
    title: "GPL-3.0 license"
    url: https://github.com/geer1895/rfauto/blob/5b93074f8b3802440cee1714fa7ad39013443132/LICENSE
  - id: optimization
    title: "Surrogate-guided candidate evaluation loop"
    url: https://github.com/geer1895/rfauto/blob/5b93074f8b3802440cee1714fa7ad39013443132/src/rfauto/optimization/surrogate_loop.py
  - id: neural
    title: "Learned complex S-parameter prediction"
    url: https://github.com/geer1895/rfauto/blob/5b93074f8b3802440cee1714fa7ad39013443132/src/rfauto/core/neural_surrogate.py
  - id: solver
    title: "Conventional openEMS adapter"
    url: https://github.com/geer1895/rfauto/blob/5b93074f8b3802440cee1714fa7ad39013443132/src/rfauto/adapters/openems_solver.py
  - id: release
    title: "rfauto v0.14.0 release of November 11"
    url: https://github.com/geer1895/rfauto/releases/tag/v0.14.0
  - id: maintenance-earlier
    title: "November 2 Xyce Windows-path correction"
    url: https://github.com/geer1895/rfauto/commit/5680f332510704586de9517275770a4edbd9fd9b
---

### Implementation

The surrogate loop fits models to predict candidate metrics and guide subsequent RF design evaluations. Separately, `fit_neural_surrogate()` and `predict_mlp()` train or load learned weights to predict complex S-parameter responses across frequency. The openEMS adapter provides conventional EM execution. [Optimization loop](#source-optimization) · [Neural response prediction](#source-neural) · [Solver adapter](#source-solver).

### Scope and limits

Surrogate-guided candidate selection supports AI Design. Learned electrical-response prediction independently supports AI Simulation, beyond using a scalar reward to rank designs. Optional Torch and suitable trained data are required; predictions are bounded by training coverage. Adapter maturity varies, and fake-adapter demonstrations do not establish physical validation. No solver campaign or accuracy result was independently reproduced. [Prediction implementation](#source-neural) · [Adapter boundary](#source-solver) · [License](#source-license).

### Maintenance evidence

The November 2 first-parent change fixes Xyce Windows-path parsing with `PureWindowsPath`. The November 11 checkpoint repairs CLI output paths and Python/pytest compatibility; release v0.14.0 was also published November 11. Later schedule disabling, advisory exemptions and platform-sensitive test exclusions were not used to advance meaningful freshness. These executable compatibility corrections support continued maintenance. [Earlier correction](#source-maintenance-earlier) · [Latest meaningful checkpoint](#source-activity) · [Release](#source-release).

### Development provenance

The reviewed evidence does not establish a qualifying credited AI implementation contribution. Runtime learned models do not establish how the software itself was developed. [Public implementation](#source-code).
