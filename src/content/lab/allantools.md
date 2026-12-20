---
name: "AllanTools"
aliases: ["ADEV Allan deviation"]
description: "Python library for time and frequency stability analysis, including Allan deviation and related estimators. It also implements approximate piecewise power-law fractional-frequency PSD reconstruction and conversion between PSD and deviation; input normalization, sampling and model assumptions must match the measurement."
scope:
  analysis: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for the automatic averaging-factor correction integrated through PR #175. The retained real-time estimators include the sample that first makes a new factor computable."
  sources: [development-credit, averaging-factor-integration, development-retained]
  reviewedAt: '2026-12-20'
access: "LGPL-3.0-or-later."
addedAt: "2026-11-24"
reviewedAt: '2026-12-20'
sources:
  - id: code
    title: "Canonical project source"
    url: "https://github.com/aewallin/allantools"
    purpose: code
  - id: activity
    title: "Reviewed implementation or test change"
    url: "https://github.com/aewallin/allantools/commit/5cc6d4dbae3985d6cb452583ad25be9c434180b1"
  - id: maintenance-earlier
    title: "April 2026 piecewise PSD and Allan-deviation implementation"
    url: "https://github.com/aewallin/allantools/commit/07227fd02637db17fa02fa17b8e8abfb606cdd7a"
  - id: retained-estimators
    title: "Retained stability estimators and piecewise PSD conversions"
    url: "https://github.com/aewallin/allantools/blob/32ad8fce6be9f51dda4ab407931f71503c50d101/allantools/allantools.py"
  - id: related-speckit
    title: "SpecKit one-sided spectrum estimation conventions"
    url: "https://github.com/mdovale/SpecKit/blob/8c1d1070d6a6c752482f4a0bfdaa87e30878c6df/docs/reference/spectral-contract.md"
  - id: frequency-period-scaling
    title: "December real-time frequency sampling-period correction"
    url: "https://github.com/aewallin/allantools/commit/7ab918240d733716776c759076106edb0e156dbf"
  - id: frequency-scaling-review
    title: "Integrated real-time frequency-input scaling review"
    url: "https://github.com/aewallin/allantools/pull/176"
  - id: development-credit
    title: "Claude-credited automatic averaging-factor correction"
    url: "https://github.com/aewallin/allantools/commit/07b80db0fbd1dc5298c0c62c1e59219025a1a51f"
  - id: averaging-factor-integration
    title: "Canonical integration of automatic averaging-factor repair"
    url: "https://github.com/aewallin/allantools/commit/76094e8f887cdc229337fc472704f61336f95b7b"
  - id: averaging-factor-review
    title: "Integrated automatic averaging-factor review"
    url: "https://github.com/aewallin/allantools/pull/175"
  - id: development-retained
    title: "Retained real-time stability estimators"
    url: "https://github.com/aewallin/allantools/blob/7ab918240d733716776c759076106edb0e156dbf/allantools/realtime.py"
  - id: averaging-factor-regressions
    title: "Retained automatic averaging-factor regressions"
    url: "https://github.com/aewallin/allantools/blob/7ab918240d733716776c759076106edb0e156dbf/tests/realtime/test_rt_auto_AF.py"
---

### Scope and limits

Use phase/time-error in seconds or normalized fractional frequency as documented. Allan deviation alone does not uniquely determine a phase-noise spectrum.

### Maintenance evidence

April 2026 work added approximate piecewise PSD reconstruction and conversion back to Allan deviation. The October correction restores the squared `(N - 2)` term in the equivalent-degrees-of-freedom calculation for `alpha == -1, m == 1`. These separate implementation changes support continued maintenance of the numerical library. [April implementation](#source-maintenance-earlier) · [October correction](#source-activity).

Reviewed November 28, 2026. The retained `adev2psd_piecewise_approx` reconstructs a one-sided fractional-frequency PSD using piecewise local power laws, continuity and the Allan/Hadamard variance integral. The reverse path evaluates deviation from such a PSD. This constrained approximation does not uniquely recover the measured oscillator spectrum from arbitrary deviation points. SpecKit instead estimates spectra directly from sampled records; it is not a duplicate time-domain stability estimator. November's reviewed merges document existing parameters and confidence-interval/noise-identification functions rather than adding new executable algorithms. The October correction was the meaningful implementation checkpoint at that November review. [Estimators](#source-retained-estimators) · [Spectrum convention](#source-related-speckit).

December 16, 2026 integrates PR #176, correcting sampling-period scaling for real-time frequency input. December 14, 2026 integrates PR #175, fixing automatic averaging-factor updates so a newly introduced factor includes the sample that first makes it computable. Dates follow UTC integration history. Input units, sampling period and normalization must still match the measurements, and deviation measurements do not uniquely reconstruct an oscillator spectrum. [Frequency scaling](#source-frequency-period-scaling) · [PR #176](#source-frequency-scaling-review) · [Averaging-factor integration](#source-averaging-factor-integration) · [PR #175](#source-averaging-factor-review) · [Regression cases](#source-averaging-factor-regressions).

### Development provenance

Claude is credited on the December 5, 2026 executable averaging-factor correction, canonically integrated on December 14 through PR #175. The corrected update logic remains in the real-time estimators with retained regression coverage. This is development provenance; Allan deviation and the other numerical estimators do not gain a runtime-AI classification. [Credited diff](#source-development-credit) · [Canonical integration](#source-averaging-factor-integration) · [Retained implementation](#source-development-retained).
