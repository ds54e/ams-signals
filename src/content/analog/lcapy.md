---
name: Lcapy
aliases: []
description: Python package for symbolic linear circuit analysis with SymPy. It derives transfer functions, poles, zeros and state-space equations from netlists, and also supports synthesis of networks from impedance or admittance expressions. Symbolic analysis does not directly solve nonlinear transistor or diode models.
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude/AI-credited commit 409373151a3093fed84fe2ce668302ea1ecf673a repairs DeltaWye/WyeDelta conversion in lcapy/twoport.py. The executable correction is integrated through PR 187 and retained at the reviewed head.
  sources:
    - development-credit
    - symbolic-repair
    - development-retained
  reviewedAt: '2026-12-20'
access: Public Python source; symbolic and numerical capabilities have different model limits.
addedAt: '2026-11-24'
reviewedAt: '2026-12-20'
sources:
  - id: code
    title: Canonical public implementation
    url: https://github.com/mph-/lcapy
    purpose: code
  - id: activity
    title: Reviewed substantive implementation checkpoint
    url: https://github.com/mph-/lcapy/commit/ef59ffd8f1882bc1ccad046c37b39e6a756d2fd9
  - id: website
    title: Official circuit-analysis overview
    url: https://lcapy.readthedocs.io/en/stable/overview.html
    purpose: official
  - id: roots
    title: Option to compute numerical poles, zeros and roots
    url: https://github.com/mph-/lcapy/commit/7ff03fef30c8ea656b264a835abb246756b52b7d
  - id: loops
    title: Earlier circuit loop basis work
    url: https://github.com/mph-/lcapy/commit/e8de02e514849b0713558baf65e5cafceeb8c331
  - id: release
    title: PyPI Lcapy 1.26
    url: https://pypi.org/project/lcapy/1.26/
  - id: symbolic-repair
    title: December 18 symbolic correctness integration through PR 187
    url: https://github.com/mph-/lcapy/commit/da31b14ffb999452a3c4a26a88d946dbd655ce0f
  - id: development-credit
    title: Claude-credited delta-wye conversion corrections
    url: https://github.com/mph-/lcapy/commit/409373151a3093fed84fe2ce668302ea1ecf673a
  - id: development-retained
    title: Retained two-port conversion implementation
    url: https://github.com/mph-/lcapy/blob/da31b14ffb999452a3c4a26a88d946dbd655ce0f/lcapy/twoport.py
---

### Scope and limits

Symbolic circuit evaluation and equations are Simulation. Design covers the separate network synthesis operation that constructs an equivalent network from a supplied immittance expression, not schematic drawing alone. This does not replace physical-device transient simulation in ngspice. [Operations](#source-website).

The reviewed default branch includes an initial-value handling correction after the published package; May loop-basis development and July root/pole options show separate implementation periods. The published 1.26 package and reviewed branch are not interchangeable. [Earlier loop work](#source-loops) · [Numerical roots](#source-roots) · [Initial-value correction](#source-activity) · [Distribution](#source-release).

### Maintenance evidence

The December 18, 2026 at 23:22:26 UTC first-parent integration of PR 187 is the latest reviewed checkpoint. December 18 changes repair T/π conversion, reverse two-port gains, modal-matrix ordering and inverse Laplace transforms with repeated complex poles. These improve symbolic correctness within the linear model boundary; source review does not independently reproduce every symbolic result. [Integration](#source-symbolic-repair).

### Development provenance

The December 18, 2026 UTC contribution explicitly credits Claude/AI for executable `DeltaWye`/`WyeDelta` repairs and rejection of unsupported independent-source conversions. It is integrated through the separate first-parent PR 187 merge and retained in `lcapy/twoport.py`. This establishes AI-assisted development while Design and Simulation remain conventional. [Credited code](#source-development-credit) · [Canonical integration](#source-symbolic-repair) · [Retained implementation](#source-development-retained).
