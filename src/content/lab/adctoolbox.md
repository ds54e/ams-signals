---
name: "ADCToolbox"
aliases: []
description: "Python and MATLAB tools for ADC waveform evaluation, spectral figures of merit with passband noise estimation, sine fitting, linearity analysis, oversampled weight calibration and time-interleaved background INL/LUT/DWA/split-ADC calibration. The Python package also fits optional supervised VarPro/MLP foreground corrections on user-supplied training and validation data without online adaptation."
scope:
  analysis: { ai: true }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Fable is credited on the Python sampling-jitter injection repair."
  sources: [implementation, development-retained]
  reviewedAt: "2026-11-24"
access: "MIT with an academic citation notice; synthetic checks do not require an ADC."
addedAt: "2026-11-24"
reviewedAt: "2027-01-02"
sources:
  - id: website
    title: "Official project website or documentation"
    url: "https://adctoolbox.tokenzhang.com/"
    purpose: official
  - id: code
    title: "Canonical implementation"
    url: "https://github.com/Arcadia-1/ADCToolbox"
    purpose: code
  - id: activity
    title: "Reviewed implementation or canonical integration"
    url: "https://github.com/Arcadia-1/ADCToolbox/commit/cb3636cd3b68ba3a6ec321a6b5c71e244d9a85d3"
  - id: implementation
    title: "Specific implementation reviewed"
    url: "https://github.com/Arcadia-1/ADCToolbox/commit/6e920bdf7cb0dd92d6ad25af754c44f77fdc4ff5"
  - id: release
    title: "Public v0.9.3 predates the reviewed change"
    url: "https://github.com/Arcadia-1/ADCToolbox/releases/tag/v0.9.3"
  - id: foreground-calibration
    title: "Implemented MLP fitting and frozen-model application"
    url: "https://github.com/Arcadia-1/ADCToolbox/blob/b96e033af30a49d87a29e3c8900cd19c61e6a8a3/python/src/adctoolbox/calibration/foreground.py"
  - id: development-retained
    title: "Retained sampling-jitter correction"
    url: "https://github.com/Arcadia-1/ADCToolbox/blob/b96e033af30a49d87a29e3c8900cd19c61e6a8a3/python/src/adctoolbox/siggen/nonidealities.py"
  - id: review-20261128-activity
    title: "Python and MATLAB algorithm audit fixes and regression integration"
    url: "https://github.com/Arcadia-1/ADCToolbox/commit/9340460d483b76f420338a9fc1bad72f60329437"
  - id: review-20261128-solver
    title: "Retained least-squares calibration implementation"
    url: "https://github.com/Arcadia-1/ADCToolbox/blob/9340460d483b76f420338a9fc1bad72f60329437/python/src/adctoolbox/calibration/_lstsq_solver.py"
  - id: review-20261128-tests
    title: "Executable calibration regression tests"
    url: "https://github.com/Arcadia-1/ADCToolbox/blob/9340460d483b76f420338a9fc1bad72f60329437/python/tests/unit/calibration/test_verify_lstsq_solver.py"
  - id: release-0-9-4
    title: "Release v0.9.4 audited Python/MATLAB fixes, passband noise and calibration upgrades"
    url: "https://github.com/Arcadia-1/ADCToolbox/releases/tag/v0.9.4"
  - id: maintenance-20270101
    title: "PR #165 foreground MLP calibration upgrade to Variable Projection (VarPro)"
    url: "https://github.com/Arcadia-1/ADCToolbox/commit/e852c72092ee0494472cdafecd37c2d1cf0ef10e"
---

### Scope and limits

The reviewed Python chained-jitter repair followed `v0.9.3`; subsequent work is captured in `v0.9.4` and the January 2027 foreground-calibration refactor. The chained-jitter method uses the generator's known carrier and is not arbitrary-waveform resampling or automatic separation of measured jitter sources. [Reviewed upstream implementation](#source-implementation) · [Historical v0.9.3 release](#source-release) · [Release v0.9.4](#source-release-0-9-4).

Analysis includes the optional learned foreground correction implemented by `fit_calibration_mlp` and `apply_calibration`, upgraded on January 1, 2027 to Variable Projection (VarPro) optimization. The fitted model learns a residual correction and selects an iterate on separate validation records. Its coefficients are digital correction parameters, not identified physical ADC parameters; correction quality depends on reference quality and training coverage, with no online adaptation or physical acquisition. [Foreground calibration](#source-foreground-calibration) · [VarPro upgrade](#source-maintenance-20270101).

### Maintenance evidence

Release `v0.9.4` (published December 31, 2026) consolidates the November 24 Python/MATLAB algorithm audit fixes (including zero-harmonic-column handling and MATLAB zero-cutoff validation), passband noise estimation above the cutoff, upgraded oversampled weight calibration, and time-interleaved background INL/LUT/DWA/split-ADC calibration routines. On January 1, 2027, `PR #165` (`e852c72092ee0494472cdafecd37c2d1cf0ef10e`) upgrades the Python foreground MLP calibration path to Variable Projection (VarPro). All updates deepen existing recorded-waveform Analysis without adding live hardware acquisition or online adaptation; source and tests were inspected without independent execution. Dates use UTC commit and release history. [January 1 VarPro checkpoint](#source-maintenance-20270101) · [Release v0.9.4](#source-release-0-9-4) · [November audit integration](#source-review-20261128-activity) · [Solver](#source-review-20261128-solver) · [Tests](#source-review-20261128-tests).
