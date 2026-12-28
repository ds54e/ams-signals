---
name: "SurPyval"
aliases:
  - "Python reliability and survival analysis"
description: "Python reliability-analysis library for censored and truncated lifetime data, parametric distributions, Bayesian and accelerated-life models, competing risks and degradation modeling. It provides stress-life extrapolation, time-varying covariate paths, exact likelihood-ratio confidence bounds and statistical diagnostics for recorded reliability studies."
scope:
  analysis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.6 is credited on the executable Python fix for GeneralizedF likelihood-ratio confidence bounds at P=0 and its regression tests, integrated into main in v0.36 and retained in _gamma_edge.py."
  sources:
    - ai-generalized-f-fix
    - v0-36-integration
    - gamma-edge-retained
  reviewedAt: '2026-12-28'
access: "MIT; requires appropriate test or simulated data, justified stress-life assumptions and failure mechanisms. Statistical fits do not qualify a physical device."
addedAt: '2026-11-25'
reviewedAt: '2026-12-28'
sources:
  - id: code
    title: "Canonical public implementation"
    url: "https://github.com/derrynknife/SurPyval"
    purpose: code
  - id: activity
    title: "Reviewed implementation or canonical integration"
    url: "https://github.com/derrynknife/SurPyval/commit/6fbca35252d6ec7c1b72f7e557c118dc5a7c6d48"
  - id: earlier
    title: "July accelerated-life exponential parameter correction and tests"
    url: "https://github.com/derrynknife/SurPyval/commit/307900fa6e0af12b7384746887b09790f9b28129"
  - id: alt-model
    title: "Retained stress-life parameter substitution implementation"
    url: "https://github.com/derrynknife/SurPyval/blob/6fbca35252d6ec7c1b72f7e557c118dc5a7c6d48/surpyval/univariate/regression/accelerated_life/accelerated_life.py"
  - id: degradation
    title: "Retained destructive degradation and failure threshold model"
    url: "https://github.com/derrynknife/SurPyval/blob/6fbca35252d6ec7c1b72f7e557c118dc5a7c6d48/surpyval/degradation/destructive.py"
  - id: likelihood
    title: "Retained censored and truncated likelihood implementation"
    url: "https://github.com/derrynknife/SurPyval/blob/6fbca35252d6ec7c1b72f7e557c118dc5a7c6d48/surpyval/bayes/likelihood.py"
  - id: docs-only-integration
    title: "November 27 documentation publishing integration"
    url: "https://github.com/derrynknife/SurPyval/commit/9e38633ff27dfcc379062d9adfb5d246b257fe60"
  - id: reviewed-head-delta
    title: "Changes since the captured implementation checkpoint"
    url: "https://github.com/derrynknife/SurPyval/compare/6fbca35252d6ec7c1b72f7e557c118dc5a7c6d48...9e38633ff27dfcc379062d9adfb5d246b257fe60"
  - id: release-v0-34
    title: "Release v0.34 expanding Bayesian, competing-risks and time-varying models"
    url: "https://github.com/derrynknife/SurPyval/releases/tag/v0.34"
  - id: release-v0-36
    title: "Release v0.36 adding exact likelihood-ratio bounds and boundary diagnostics"
    url: "https://github.com/derrynknife/SurPyval/releases/tag/v0.36"
  - id: v0-36-integration
    title: "Merge PR #2342 integrating v0.36 reliability models into main"
    url: "https://github.com/derrynknife/SurPyval/commit/7ee310619ac85cfc9b88fec292ed62b25eb55057"
  - id: ai-generalized-f-fix
    title: "Claude Opus 5.6 GeneralizedF likelihood-ratio boundary fix and tests"
    url: "https://github.com/derrynknife/SurPyval/commit/477bdf640cd49eb2aa5439e66a1bc2ed7f5e1649"
  - id: gamma-edge-retained
    title: "Retained GeneralizedF boundary-limit implementation in v0.36"
    url: "https://github.com/derrynknife/SurPyval/blob/7ee310619ac85cfc9b88fec292ed62b25eb55057/surpyval/univariate/parametric/distributions/_gamma_edge.py"
---

### Scope and limits

SurPyval provides conventional Analysis over recorded reliability and survival observations. The library fits life distributions from failure and censoring observations and provides accelerated-life parameter substitution, destructive degradation-to-failure models, Bayesian fits, competing-risks and additive-hazards regressions, time-varying covariate paths (`sf_tvc`, `Hf_tvc`, `qf_tvc`) and exact likelihood-ratio confidence bounds with boundary-support and non-identifiability diagnostics. The stress model, failure mechanism, extrapolation range, censoring assumptions and data quality must be justified independently; synthetic data can exercise an analysis pipeline but cannot establish real semiconductor lifetime, FIT or qualification results. [Accelerated-life model](#source-alt-model) · [Degradation model](#source-degradation) · [Release v0.36](#source-release-v0-36).

### Implementation

The Python library implements censored and truncated likelihood evaluation, destructive single-measurement threshold degradation models, stress-life parameter substitution and specialized boundary-limit numerics such as `_gamma_edge.py` for exact likelihood-ratio confidence bounds across Uniform, ExponentialAH, Beta4 and GeneralizedF distributions. [Accelerated-life model](#source-alt-model) · [Degradation model](#source-degradation) · [Retained likelihood](#source-likelihood) · [Retained boundary numerics](#source-gamma-edge-retained).

### Maintenance evidence

First-parent history on `main` documents sustained numerical-method development across separate periods in 2026: July corrects the exponential accelerated-life parameter mapping with regression tests, November's `v0.29` integration refactors censored and truncated likelihoods with sampler gradients (followed by a November 27 documentation-only integration that was not promoted), and December's `v0.34` through `v0.36` releases culminate in the December 27, 2026 PR #2342 merge modifying 157 Python files for Bayesian fits, competing risks, additive hazards, time-varying covariate paths, exact likelihood-ratio bounds and non-identifiability checks. All dates are UTC committer dates. [Accelerated-life correction](#source-earlier) · [November integration](#source-activity) · [Head comparison](#source-reviewed-head-delta) · [Release v0.34](#source-release-v0-34) · [v0.36 integration](#source-v0-36-integration) · [Release v0.36](#source-release-v0-36).

### Development provenance

Commit `477bdf640cd49eb2aa5439e66a1bc2ed7f5e1649` (author `Claude`, `Co-Authored-By: Claude Opus 5.6`, with a Claude session reference) implements the executable Python fix for GeneralizedF likelihood-ratio confidence bounds at `P=0` across `_gamma_edge.py`, `_likelihood_ratio.py` and `_laplace_limit.py` together with `test_generalized_f_laplace_limit.py`. The change was integrated into canonical `main` in the `v0.36` merge (`7ee310619ac85cfc9b88fec292ed62b25eb55057`), where `_gamma_edge.py` remains retained. This establishes AI-ASSISTED for that retained contribution without attributing unrelated library code to AI; runtime `analysis.ai` remains false. [Credited commit](#source-ai-generalized-f-fix) · [v0.36 integration](#source-v0-36-integration) · [Retained boundary numerics](#source-gamma-edge-retained).

### Selection boundary

SurPyval fills a distinct reliability- and survival-analysis role over censored, truncated, accelerated-life and degradation test records, separate from process-capability indices or measurement-uncertainty propagation. Source inspection only; no physical reliability qualification or upstream test suite was independently executed. [Canonical repository](#source-code) · [Release v0.36](#source-release-v0-36).
