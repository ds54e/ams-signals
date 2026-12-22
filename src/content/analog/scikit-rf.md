---
name: scikit-rf
aliases:
- skrf
description: Python toolkit for measured or simulated N-port RF networks, including S-parameter operations, calibration and transmission-line models. Vector fitting exports fitted S-parameters to SPICE, v2.3.0 releases circuit noise propagation, and later master adds experimental xarray/Zarr storage with an optional dependency.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude is credited on the MDIF continuation-line repair and on adapting noise-wave correlations between scattering definitions for complex port impedances. These are scoped contributions to the retained implementation.
  sources:
  - assistance-fix
  - noise-wave-conventions
  - circuit-noise
  reviewedAt: '2026-11-24'
access: Public Python package and documentation; network data, measurement hardware and external circuit simulators are separate inputs or tools.
addedAt: '2026-09-07'
reviewedAt: '2026-12-22'
sources:
- id: documentation
  title: Official scikit-rf documentation
  url: https://scikit-rf.readthedocs.io/en/latest/
  purpose: official
- id: code
  title: Canonical scikit-rf repository
  url: https://github.com/scikit-rf/scikit-rf
  purpose: code
- id: readme
  title: README at the reviewed master revision
  url: https://github.com/scikit-rf/scikit-rf/blob/93b1c9dd14e72d45edac4538a0b495338e64d616/README.md
- id: fitting
  title: Vector fitting and equivalent circuit limitations
  url: https://scikit-rf.readthedocs.io/en/latest/tutorials/VectorFitting.html
- id: spice-export
  title: Fitted S-parameter SPICE subcircuit API
  url: https://scikit-rf.readthedocs.io/en/latest/api/generated/skrf.vectorFitting.VectorFitting.write_spice_subcircuit_s.html
- id: implementation
  title: Reviewed vector-fitting and S-parameter export implementation
  url: https://github.com/scikit-rf/scikit-rf/blob/93b1c9dd14e72d45edac4538a0b495338e64d616/skrf/vectorFitting.py
- id: release
  title: scikit-rf v2.1.0, August 13, 2026
  url: https://github.com/scikit-rf/scikit-rf/releases/tag/v2.1.0
- id: activity
  title: Preserve the scattering definition through innerconnect, September 3, 2026
  url: https://github.com/scikit-rf/scikit-rf/commit/93b1c9dd14e72d45edac4538a0b495338e64d616
- id: assistance-fix
  title: Bounded Claude-attributed MDIF parser correction
  url: https://github.com/scikit-rf/scikit-rf/commit/701ea5aa9899a0e9301d5c1a509bb3eafdf3da2c
- id: assistance-plot
  title: Bounded Claude-attributed plotting addition over existing error calculations
  url: https://github.com/scikit-rf/scikit-rf/commit/13bb7b08721c3bc0476e1778ba5edf8e9a0b200b
- id: activity-refresh
  title: Return propagation constants from calibrated TUG multiline-TRL lines, September 19, 2026
  url: https://github.com/scikit-rf/scikit-rf/commit/a7a379452e8710fd508027dc878011cadfcd260f
- id: one-port-passivity
  title: One-port passivity assessment and regression tests, September 17, 2026
  url: https://github.com/scikit-rf/scikit-rf/commit/b9fa9bfe680b969cec7ca666aff6e79c65fe53a8
- id: activity-current
  title: Cobalt VNA SCPI instrument interface
  url: https://github.com/scikit-rf/scikit-rf/commit/7b66a4ae43df31c299e2f9bb047d05228b44a2c8
- id: development-retained
  title: Retained MDIF continuation-line parser
  url: https://github.com/scikit-rf/scikit-rf/blob/05f8486420fe94a91d983c685948e78f95296ffa/skrf/io/mdif.py
- id: activity-20261115
  title: Fix frequency-axis broadcasting in transmission-line propagation
  url: https://github.com/scikit-rf/scikit-rf/commit/d2291518c7b6a1ed82337b2a0247f8366d551a90
- id: tline-20261115
  title: Frequency-axis alignment and analytic regression cases
  url: https://github.com/scikit-rf/scikit-rf/blob/d2291518c7b6a1ed82337b2a0247f8366d551a90/skrf/tests/test_tlineFunctions.py
- id: autofit-20261115
  title: Limit the intermediate adding and skimming loop
  url: https://github.com/scikit-rf/scikit-rf/commit/b62708c858e92118db21de0c351f1d5ffaab76bd
- id: retained-20261115
  title: Current MDIF continuation-line folding implementation
  url: https://github.com/scikit-rf/scikit-rf/blob/d2291518c7b6a1ed82337b2a0247f8366d551a90/skrf/io/mdif.py
- id: dependencies-20261115
  title: Python requirements and optional instrument dependencies
  url: https://github.com/scikit-rf/scikit-rf/blob/d2291518c7b6a1ed82337b2a0247f8366d551a90/pyproject.toml
- id: release-20261115
  title: scikit-rf v2.2.0 stable release
  url: https://github.com/scikit-rf/scikit-rf/releases/tag/v2.2.0
- id: release-fitting-20261115
  title: Parametric vector fitting in the v2.2.0 source tree
  url: https://github.com/scikit-rf/scikit-rf/blob/05f8486420fe94a91d983c685948e78f95296ffa/skrf/vectorFitting.py
- id: release-tests-20261115
  title: v2.2.0 parametric fitting and serialization tests
  url: https://github.com/scikit-rf/scikit-rf/blob/05f8486420fe94a91d983c685948e78f95296ffa/skrf/tests/test_vectorfitting_parametric.py
- id: activity-20261124
  title: Integration of exact calibration-standard name matching
  url: https://github.com/scikit-rf/scikit-rf/commit/df7a414090da14bca7fbf99fc0a5398f9bf9ea69
- id: exact-calibration
  title: Match calibration standards by exact Network.name
  url: https://github.com/scikit-rf/scikit-rf/commit/6ebc79cf3d107df625cbcb9330f5c71cd92a6bce
- id: circuit-noise
  title: Reviewed external-port noise-wave correlation implementation
  url: https://github.com/scikit-rf/scikit-rf/blob/df7a414090da14bca7fbf99fc0a5398f9bf9ea69/skrf/circuit.py
- id: noise-wave-conventions
  title: Credited noise-wave conversion for complex reference impedances
  url: https://github.com/scikit-rf/scikit-rf/commit/ae0ef3ca2c6adf9de904b4cbf2ef463641993d6c
- id: maintenance-december
  title: Experimental xarray and Zarr interchange integration
  url: https://github.com/scikit-rf/scikit-rf/commit/0200e87baabc37491b88e2b3dd106e34b29329d4
- id: december-noise-interpolation
  title: 'Merge pull request #1540 from Boulea7/fix/single-noise-grid-interpolation'
  url: https://github.com/scikit-rf/scikit-rf/commit/2df427bc032aec904bbd5cdb05e5a6431ec0afec
- id: december-json-noise
  title: 'Merge pull request #1539 from loaff123/fix/json-network-noise'
  url: https://github.com/scikit-rf/scikit-rf/commit/f14ec8e7abf3e8d0139d5d5c500faea1b42c1930
- id: december-mdif-noise
  title: 'Merge pull request #1536 from Boulea7/fix/mdif-per-network-noise'
  url: https://github.com/scikit-rf/scikit-rf/commit/19681f9829ba1b5e6c3ec6ff525f6e1904675521
- id: december-touchstone-units
  title: 'Merge pull request #1537 from Boulea7/fix/touchstone-noise-frequency-unit'
  url: https://github.com/scikit-rf/scikit-rf/commit/171095caa6813c7e8596e29ac1a282daec66aefc
- id: december-port-count
  title: 'Merge pull request #1534 from f20221582-camel/nports-argument'
  url: https://github.com/scikit-rf/scikit-rf/commit/1c3ec2910810317583930926c7e7e7300b9c5757
- id: december-line-extraction
  title: 'Merge pull request #1518 from Alisama20/line-z0-gamma-extraction'
  url: https://github.com/scikit-rf/scikit-rf/commit/dcf35ba5296e9af8835509e3368f4629c96e2317
- id: december-noise-frequency
  title: 'Merge pull request #1510 from Boulea7/fix/touchstone-equal-noise-frequency'
  url: https://github.com/scikit-rf/scikit-rf/commit/f64177cede10b2c0bc067ad25942b91c06a37df3
- id: december-lrm-roots
  title: 'Merge pull request #1532 from 3more102/fix/lrm-quadratic-roots'
  url: https://github.com/scikit-rf/scikit-rf/commit/48ab434b3d85b62e8fbf920a275211f45be96072
- id: release-december
  title: scikit-rf v2.3.0 published release
  url: https://github.com/scikit-rf/scikit-rf/releases/tag/v2.3.0
---

### Scope and limits

Simulation covers network and electrical evaluation and RF model preparation. Using measured data for calibration or modeling does not make this a bench acquisition platform. Numerical fitting and analysis do not establish runtime AI or an additional custom-IC Design stage.

### Implementation

RF network objects handle measured/simulated multiport data, parameter conversions, interconnections, calibration and transmission-line models. These operations connect RF characterization and equivalent circuit modeling to electrical evaluation, adding a role beyond general scientific Python or a SPICE engine. [Documentation](#source-documentation); [reviewed implementation](#source-implementation).

Vector fitting accepts sampled S, Y and Z responses, but implemented equivalent-circuit export targets fitted S-parameters. Y/Z equivalent-circuit export is not implemented. Rational frequency-response models do not establish universal conversion or replacement of nonlinear/time-varying circuits. [Fitting scope](#source-fitting); [SPICE export API](#source-spice-export).

The reviewed master adds exact alignment using each Network.name rather than dictionary keys or substring matching. An absent or ambiguous ideal name is rejected. This is not a reason to reorder standards in an ordering-dependent calibration such as TRL. [Exact name matching](#source-exact-calibration); [canonical integration](#source-activity-20261124).

Circuit analysis propagates internal noise correlations to the external ports. Noise data supplied on a two-port can be used directly; a passive network with a supplied temperature can contribute thermal noise, while a network without either input is treated as noiseless. The result is a linear RF network calculation, not oscillator phase noise, jitter or periodic-noise analysis. Circuit noise propagation is now released in v2.3.0; the earlier reviewed implementation followed v2.2.0. [Circuit implementation](#source-circuit-noise); [wave conventions](#source-noise-wave-conventions); [stable release](#source-release-20261115).

### Maintenance evidence

Version 2.3.0, published December 1, releases circuit noise propagation, faster two-port cascading and modal 2x-thru de-embedding for coupled lines. Subsequent master PR #1484 implements experimental xarray/Zarr conversion and storage for Frequency, Network, NetworkSet, Circuit and supported calibration objects. This post-release path requires the optional xarray extra; retain original data because its schema and API may change. December fixes also cover noise interpolation, JSON round-trips, per-network MDIF noise and Touchstone units. [Latest technical checkpoint](#source-maintenance-december) · [Related correction](#source-december-noise-interpolation) · [Related correction](#source-december-json-noise) · [Related correction](#source-december-mdif-noise) · [Related correction](#source-december-touchstone-units) · [Related correction](#source-december-port-count) · [Related correction](#source-december-line-extraction) · [Related correction](#source-december-noise-frequency) · [Related correction](#source-december-lrm-roots) · [Published release](#source-release-december).

The reviewed meaningful first-parent commit is `0200e87baabc37491b88e2b3dd106e34b29329d4`, with UTC committer timestamp 2026-12-20T18:39:08Z.

Stable v2.1.0 was released August 13, 2026, with Touchstone 2.1, port-name and transmission-line improvements. Reviewed master includes the later September 3 `innerconnect` correction: preserving the input scattering definition before conversion, with a regression checking the returned data against an independent network reference. [Release](#source-release); [meaningful activity](#source-activity).

Later master changes add one-port passivity assessment with regression tests and correct TUG multiline-TRL calibration to return propagation constants from calibrated lines. These are source-tree updates beyond v2.1.0 and stay within conventional RF evaluation. [One-port assessment](#source-one-port-passivity); [calibration correction](#source-activity-refresh).

Reviewed in October. Reviewed 2026-10-05. The Cobalt VNA module adds an implemented SCPI instrument interface and tests. This extends RF measurement integration; no new custom-IC Design stage or runtime AI is inferred. [Reviewed change](#source-activity-current).

The November 13 master revision aligns per-frequency voltage, current and impedance arrays with the frequency axis of two-dimensional electrical lengths. Regressions include a closed-form quarter-wavelength reference and preserved scalar/one-dimensional broadcasting. A separate vector-fitting repair limits the intermediate adding/skimming loop and warns when its iteration budget is exhausted; it does not guarantee convergence or bound every fitting step. [Propagation repair](#source-activity-20261115); [regressions](#source-tline-20261115); [fitting repair and test](#source-autofit-20261115).

Version v2.2.0 was released October 18; the November repairs follow its tag. The stable source also implements parametric vector fitting over supplied network responses, with model-error and serialization tests. This numerical macromodeling remains conventional Simulation. Python 3.10 or newer, NumPy, SciPy and pandas are required; instrument access additionally uses optional VISA dependencies and separate hardware. [Stable release](#source-release-20261115); [stable fitting implementation](#source-release-fitting-20261115); [stable tests](#source-release-tests-20261115); [dependencies](#source-dependencies-20261115).

The credited MDIF parser repair remains integrated and retains tab-prefixed continuation-line folding in current master, supporting the existing AI-assisted development label. [Credited repair](#source-assistance-fix); [current retained implementation](#source-retained-20261115).

### Development provenance

The bounded provenance review inspected credited parser/array fixes, plotting, tests and diagnostic edits. The plotting addition wraps existing error calculations; the retained Claude-credited parser correction repairs continuation lines and supports AI-assisted development without a minimum subsystem-size requirement. [Parser change](#source-assistance-fix); [plotting change](#source-assistance-plot).

Claude Opus 4.7 is credited on the MDIF parser repair that folds tab-prefixed continuation lines before parsing. The merged implementation remains in the canonical project. [Bounded Claude-attributed MDIF parser correction](#source-assistance-fix) · [Retained MDIF continuation-line parser](#source-development-retained).

### Selection boundary

The project provides a reusable domain workflow with continued technical maintenance. Reviewed source and regression evidence do not constitute independent electrical or process qualification. [Implementation](#source-code) · [Maintenance](#source-maintenance-december).
