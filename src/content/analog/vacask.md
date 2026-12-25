---
name: VACASK
aliases:
  - Verilog-A Circuit Analysis Kernel
description: Analog simulator loading OSDI device models for DC, AC, transient, noise and periodic analyses, with Python bindings and on-demand Verilog-A compilation. Release 0.4 ships OSDI 0.5, the RF analysis suite, OpenMP parallel device loading and expanded Verilog-A primitives; device-specific fitting and compiler compatibility remain necessary, and periodic noise excludes oscillator phase noise.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Code is credited with co-developing the ng2vc parameter-parser correction. The canonical converter retains comparison-aware assignment splitting after the code moved into the Python package.
  sources:
    - development-code-20261022
    - development-retained-20261022
  reviewedAt: '2026-10-22'
access: AGPL-3.0 C++ source, Python bindings and prebuilt packages. Binary distributions bundle OpenVAF-Reloaded; source builds require a compatible compiler and numerical/build dependencies. Process-specific models remain separate.
addedAt: '2026-10-05'
reviewedAt: '2026-12-25'
sources:
  - id: site
    title: Official VACASK overview and distributions
    url: https://fides.fe.uni-lj.si/vacask/
    purpose: official
  - id: code
    title: Canonical Codeberg implementation
    url: https://codeberg.org/arpadbuermen/VACASK
    purpose: code
  - id: readme
    title: Reviewed analyses, model interface, build requirements and AI-use statement
    url: https://codeberg.org/arpadbuermen/VACASK/src/commit/7eeb9d2ec0234139b96a53ab194f772c0b902dc9/README.md
  - id: implementation
    title: Simulator entry point and analysis execution
    url: https://codeberg.org/arpadbuermen/VACASK/src/commit/7eeb9d2ec0234139b96a53ab194f772c0b902dc9/simulator/main.cpp
  - id: activity
    title: OSDI device bypass checks use cached node mappings
    url: https://codeberg.org/arpadbuermen/VACASK/commit/29d99ad2df4d8262e64ba883849c2974b3f01cce
  - id: development-code-20261022
    title: Credited executable development contribution
    url: https://codeberg.org/arpadbuermen/VACASK/commit/25d93818cdc1a98048e9809ce432ae4aba2fdf47
  - id: development-retained-20261022
    title: Retained executable contribution at the reviewed head
    url: https://codeberg.org/arpadbuermen/VACASK/src/commit/9ca4982a3d199005fbb40179d75a40de6ea00db0/python/src/vacask/ng2vclib/m_params.py
  - id: activity-reviewed-20261022
    title: Skip unused Newton-Raphson point maxima
    url: https://codeberg.org/arpadbuermen/VACASK/commit/9ca4982a3d199005fbb40179d75a40de6ea00db0
  - id: review-20261031-pwl
    title: File-driven PWL stimulus implementation
    url: https://codeberg.org/arpadbuermen/VACASK/commit/d07c1f6f41e3072557e0ecd784451568ffe57c79
  - id: review-20261031-readfile
    title: Numeric-file loading through the RPN readfile function
    url: https://codeberg.org/arpadbuermen/VACASK/commit/d7b4db43b4534cbe92de4c12e25d33019acd5b01
  - id: review-20261107-pnoise
    title: Explicit oscillator phase-noise limitation in PNOISE documentation and code
    url: https://codeberg.org/arpadbuermen/VACASK/commit/0727a6061c719387f0e95e91fae27f8f2d375580
  - id: review-20261107-pss
    title: PSS accepted-point timestep bounds passed to transient stepping
    url: https://codeberg.org/arpadbuermen/VACASK/commit/7c38094790eb41852b6e52f9771237f194611717
  - id: package-capabilities
    title: VACASK package documentation, compiler compatibility and installation requirements
    url: https://pypi.org/project/vacask/
  - id: maintenance-current
    title: Generator restart and move regression tests
    url: https://codeberg.org/arpadbuermen/VACASK/commit/8282746376ff7a9d99619015d77d121f1933c1b4
  - id: bypass-correction
    title: Linearized contributions in device bypass checks
    url: https://codeberg.org/arpadbuermen/VACASK/commit/31c533a51554c8b28b47291b42b0f7a3251c9586
  - id: cryogenic-hemt
    title: Cryogenic HEMT implementation and model documentation
    url: https://codeberg.org/arpadbuermen/VACASK/commit/8ce8c97335912da4ad614b227fc52c5933eb84f1
  - id: release-04
    title: VACASK version 0.4 release with OSDI 0.5, RF suite and OpenMP loading
    url: https://codeberg.org/arpadbuermen/VACASK/releases/tag/_0.4
  - id: maintenance-20261224
    title: BSIM3v3 geometry, impact ionization and overlap charge fixes
    url: https://codeberg.org/arpadbuermen/VACASK/commit/17e173876f9f5e0faf98072ccf88220ceaaa003f
---

### Implementation

A `load` directive naming a `.va` file invokes OpenVAF-Reloaded on demand and loads the resulting model library. Binary packages bundle the compiler; source builds need a suitable compiler plus the documented numerical and build libraries. Release `_0.4` formally ships OSDI 0.5 support, OpenMP parallel device evaluation and loading, the RF analyses suite (transient noise, PSS, HB, PAC, PNOISE, HBAC and HBNOISE) and expanded Verilog-A runtime primitives (`hidden state`, global events, `last_crossing()`, `slew()`, `transition()`, random generators, vector ports, hierarchy, `absdelay()`, `laplace_*()` and `$discontinuity`). Its compiler reference remains the distinct `OpenVAF-Reloaded/OpenVAF` lineage (`master` for 0.4, `mb-experimental` for 0.5), so compatibility must still be checked against the actual host/compiler pair. [Version 0.4 release](#source-release-04) · [Package and build contract](#source-package-capabilities).

Python bindings expose simulator operations, and Latin-hypercube Monte Carlo supports repeated parameterized analyses. Optional foreign parsers cover subsets of ngspice, HSPICE, PSPICE, Xyce and Spectre syntax; parser availability does not guarantee netlist equivalence. [Supported workflows](#source-package-capabilities).

The public C++ simulator loads OpenVAF-Reloaded device libraries through OSDI. Implemented analyses include DC, AC, transient, noise, periodic steady state, harmonic balance and their small-signal/noise variants. Control scripting, parameter changes and optional parallel device evaluation support repeated circuit analyses. The native input language is Spectre-like; experimental foreign parsers do not establish complete SPICE or Spectre compatibility. [Reviewed overview](#source-readme); [simulator implementation](#source-implementation).

Author-reported performance comparisons depend on the stated circuits, model libraries, tolerances and hardware. They were not reproduced for this review and are not generalized into a speed or signoff claim. [Reported experiments](#source-readme).

### Maintenance evidence

Canonical Codeberg release `_0.4` was published December 23, 2026 (06:59:59 UTC), formally shipping OSDI 0.5 support, the RF analysis suite, OpenMP parallel device loading, single-CPU speedups and expanded Verilog-A primitives. On December 24, 2026 at 10:28:09 UTC, post-release first-parent commit `17e173876f9f5e0faf98072ccf88220ceaaa003f` repaired BSIM3v3 `xl`/`xw` geometry, impact ionization and overlap charge in `devices/bsim3v3.va` with new regression tests, forming the latest reviewed meaningful checkpoint. [Version 0.4 release](#source-release-04) · [BSIM3v3 fix checkpoint](#source-maintenance-20261224).

Earlier canonical Codeberg work on December 16 replaced frozen bypass residuals with linearized contributions and added `nr_bypassconvcheck`; bypass remains opt-in and early acceptance has explicit exclusions. December 17 added a cryogenic HEMT model, followed by generator restart/move regression tests at 13:30:16 UTC. HEMT defaults are illustrative and need device-specific fitting; the model omits self-heating and dispersion. The existing oscillator phase-noise limitation remains. [Bypass correction](#source-bypass-correction) · [HEMT model](#source-cryogenic-hemt) · [Earlier regression checkpoint](#source-maintenance-current).

Canonical Codeberg identity, main branch and complete first-parent committer history were captured directly. The October 2 UTC implementation replaces repeated node-pointer lookups with cached index mappings in OSDI input/output bypass checks. The later demo reorganization advances the repository tip without replacing this reviewed implementation checkpoint. [Reviewed change](#source-activity).

The October 22 implementation skips residual and solution point-maximum loops when the configured tolerance references do not consume them. The guard retains the point-global and LTE cases. The maintainer reports output comparisons and timing measurements; those experiments were not independently rerun. [Reviewed implementation change](#source-activity-reviewed-20261022).

Independent voltage/current PWL sources can load waveform values from a file, resolving relative paths from the defining input file before the working directory and reloading changed files during setup. The RPN `readfile(name)` function separately returns a real vector of numeric file contents on evaluation. This supports reusable external stimulus and control data without establishing complete foreign-netlist compatibility. Source and examples were inspected; simulator accuracy and author-reported performance were not rerun. [PWL source implementation](#source-review-20261031-pwl) · [RPN file reader](#source-review-20261031-readfile).

The November 6 implementation warns that PNOISE with oscillator=1 uses driven-circuit linearization, not oscillator phase-noise analysis; another nonzero oscillator setting suppresses the warning without changing that algorithm. The November 4 correction separately passes timestep bounds from accepted PSS sampling points into transient stepping. Source review does not reproduce numerical accuracy or author-reported performance. [PNOISE limitation](#source-review-20261107-pnoise) · [PSS correction](#source-review-20261107-pss).

### Development provenance

Simulation covers electrical equation solving and analysis. Netlist/control scripting supports that operation rather than independently establishing circuit synthesis or layout. The numerical solver has no reviewed runtime model decision path. The general GenAI disclosure alone does not attribute implementation. Separately reviewed, integrated converter code explicitly credits Claude Code and supports the development label below. [Capabilities and development statement](#source-readme).

Claude Code is credited with co-developing the ng2vc parameter-parser correction. The canonical converter retains comparison-aware assignment splitting after the code moved into the Python package. This supports AI-ASSISTED. [Credited change](#source-development-code-20261022) · [Retained implementation](#source-development-retained-20261022).
