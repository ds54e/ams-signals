---
name: gds2openEMS
aliases: []
description: Python electromagnetic modeling workflow translating RFIC GDSII layouts and XML Stackup 4.0 process files into 3D CSXCAD models and adaptive meshes for openEMS FDTD runs, with Debye dielectric loss-tangent modeling, multi-port Touchstone S-parameters, MoM solver declarations and a stackup editor. Execution requires an external openEMS installation, scipy, and thickness scaling for thin dielectrics.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: A December 2026 commit co-authored with Claude Opus 5.5 and merged into main implemented port_waves and full multi-port wave S-parameter matrix assembly with unit tests. The S-parameter extraction logic remains retained in workflow/modules/util_utilities.py at the reviewed main head.
  sources:
    - development-sparam-commit
    - activity
    - utilities-module
  reviewedAt: '2026-12-25'
access: "Public GPL-3.0 Python workflow (requiring scipy as of v0.13.0) and PySide6 stackup editor. Execution requires a separate local installation of openEMS and CSXCAD with Python bindings (not distributed on PyPI); lossy-dielectric runs should use the openEMS 'gpu' or 'cpu' engine because the standard engine is very slow."
addedAt: '2026-12-25'
reviewedAt: '2027-01-02'
sources:
  - id: code
    title: Canonical gds2openEMS implementation
    url: https://github.com/VolkerMuehlhaus/gds2openEMS
    purpose: code
  - id: activity
    title: December 2026 multi-port S-parameter extraction and resonance monitoring merge
    url: https://github.com/VolkerMuehlhaus/gds2openEMS/commit/34a99567a78801e9a3f516c2fefc3e70f9d1ce73
  - id: earlier-maintenance
    title: September 2026 derived-layer crash fix and parameterized MIM stackup examples
    url: https://github.com/VolkerMuehlhaus/gds2openEMS/commit/5744828eeed38e51bda263d97bb7867d2b4713c4
  - id: simulation-setup
    title: FDTD geometry construction and openEMS execution wrapper
    url: https://github.com/VolkerMuehlhaus/gds2openEMS/blob/84edadd9732444257beea01f743eb38ad2ffe637/workflow/modules/util_simulation_setup.py
  - id: gds-reader
    title: GDSII polygon, cutout, derived-layer and via-array reader
    url: https://github.com/VolkerMuehlhaus/gds2openEMS/blob/84edadd9732444257beea01f743eb38ad2ffe637/workflow/modules/util_gds_reader.py
  - id: stackup-reader
    title: XML process technology stackup parser
    url: https://github.com/VolkerMuehlhaus/gds2openEMS/blob/84edadd9732444257beea01f743eb38ad2ffe637/workflow/modules/util_stackup_reader.py
  - id: meshlines
    title: Automatic geometry-based FDTD meshline generator
    url: https://github.com/VolkerMuehlhaus/gds2openEMS/blob/84edadd9732444257beea01f743eb38ad2ffe637/workflow/modules/util_meshlines.py
  - id: resonance-estimation
    title: Resonance-based FDTD convergence monitor
    url: https://github.com/VolkerMuehlhaus/gds2openEMS/blob/84edadd9732444257beea01f743eb38ad2ffe637/workflow/modules/util_resonance_estimation.py
  - id: utilities-module
    title: Retained multi-port wave S-parameter calculation and Touchstone export
    url: https://github.com/VolkerMuehlhaus/gds2openEMS/blob/84edadd9732444257beea01f743eb38ad2ffe637/workflow/modules/util_utilities.py
  - id: stackup-editor
    title: Standalone PySide6 XML technology stackup editor
    url: https://github.com/VolkerMuehlhaus/gds2openEMS/blob/84edadd9732444257beea01f743eb38ad2ffe637/stackup_editor/stackupEditor.py
  - id: development-sparam-commit
    title: Claude-credited multi-port wave S-parameter extraction and test commit
    url: https://github.com/VolkerMuehlhaus/gds2openEMS/commit/f0291be538c59c58384cdd62d4f8f447666f727a
  - id: release-0-13-0
    title: gds2openEMS v0.13.0 release adding Debye dielectric loss tangent and scipy dependency
    url: https://github.com/VolkerMuehlhaus/gds2openEMS/releases/tag/v0.13.0
  - id: debye-loss-commit
    title: Debye dielectric loss-tangent modeling merge (PR 99)
    url: https://github.com/VolkerMuehlhaus/gds2openEMS/commit/e2574e016d4e6907f884f7e6a449794c2cbb59ab
  - id: maintenance-20270101
    title: XML Stackup 4.0 and MoM solver declarations merge (PR 102)
    url: https://github.com/VolkerMuehlhaus/gds2openEMS/commit/baa5cecc0271b1dcaac701379df4fb076c346872
---

### Scope and limits

Simulation covers deterministic RFIC electromagnetic modeling setup, execution orchestration and post-processing for openEMS FDTD runs across inductors, baluns, MIM capacitors, GSG lines, multi-die assemblies and on-chip antennas. Layout is absent because consuming GDSII geometry for general electromagnetic field simulation is not IC layout implementation, DRC, LVS or dedicated parasitic extraction. Runtime AI is false; repository instruction files do not establish model-driven simulation. [Simulation setup](#source-simulation-setup) · [GDS reader](#source-gds-reader) · [Utilities](#source-utilities-module).

gds2openEMS prepares and post-processes FDTD simulations rather than acting as a standalone field solver, requiring a separate local installation of `openEMS` and `CSXCAD` with Python bindings (neither is distributed on PyPI), plus `scipy` as a required Python dependency starting in v0.13.0. For stackups with nonzero `DielectricLossTangent`, upstream recommends `settings['engine'] = 'gpu'` or `'cpu'` because openEMS's standard engine is very slow with dispersive lossy dielectrics. Thin-dielectric structures such as MIM capacitors require equivalent-permittivity thickness scaling to keep FDTD time steps tractable. [v0.13.0 release](#source-release-0-13-0) · [Stackup reader](#source-stackup-reader) · [Meshlines](#source-meshlines).

### Implementation

Python workflow modules read GDSII polygons, cutouts, derived layers and via arrays via `gdstk`, parse XML technology stackups (updated to XML Stackup 4.0 with MoM solver declarations in v0.13.0), extrude 3D CSXCAD geometry including Debye dielectric loss-tangent models, generate adaptive geometry-aligned FDTD meshlines, configure lumped, composite and via ports, monitor resonance convergence and extract multi-port Touchstone S-parameters. The repository also ships a standalone PySide6 `stackupEditor` supporting ADS Momentum `.subst`/`.ltd` file import and a settings migrator. [Simulation setup](#source-simulation-setup) · [Resonance estimation](#source-resonance-estimation) · [Stackup editor](#source-stackup-editor) · [v0.13.0 release](#source-release-0-13-0).

### Maintenance evidence

First-parent `main` history spans sustained monthly updates through 2026 into January 2027. Earlier reviewed checkpoints include `5744828eeed38e51bda263d97bb7867d2b4713c4` (2026-09-01T14:23:11Z, derived-layer crash fix and parameterized MIM stackup examples) and `34a99567a78801e9a3f516c2fefc3e70f9d1ce73` (2026-12-20T16:08:52Z, PR 88 multi-port wave S-parameter extraction and resonance file filtering). Subsequent integration merges Debye dielectric loss-tangent modeling in `e2574e016d4e6907f884f7e6a449794c2cbb59ab` (2026-12-29T10:53:19Z, PR 99) and reaches the latest reviewed meaningful first-parent checkpoint `baa5cecc0271b1dcaac701379df4fb076c346872` (2027-01-01T14:25:52Z, PR 102 adding XML Stackup 4.0 and MoM solver declarations) ahead of `v0.13.0` (published 2027-01-01T21:06:52Z, adding `scipy` as a required dependency and documenting `'gpu'`/`'cpu'` engine selection for lossy dielectrics). Static source inspection only; no openEMS FDTD simulations or S-parameter comparisons were executed. [Latest meaningful checkpoint](#source-maintenance-20270101) · [v0.13.0 release](#source-release-0-13-0) · [Debye loss-tangent merge](#source-debye-loss-commit) · [December 20 checkpoint](#source-activity) · [Earlier fix](#source-earlier-maintenance).

### Development provenance

Commit `f0291be538c59c58384cdd62d4f8f447666f727a` (December 20, 2026, 12:40:03 UTC), authored with an explicit `Co-Authored-By: Claude Opus 5.5` trailer and integrated onto `main` by maintainer Volker Mühlhaus in first-parent merge `34a99567a78801e9a3f516c2fefc3e70f9d1ce73`, implements `port_waves()` and all-port wave S-parameter matrix assembly in `workflow/modules/util_utilities.py` along with unit tests. The code remains retained at the reviewed `main` head, supporting `AI-ASSISTED` independently of runtime Simulation. [Credited commit](#source-development-sparam-commit) · [Merged integration](#source-activity) · [Retained module](#source-utilities-module).

### Selection boundary

gds2openEMS is a distinct repository and FDTD workflow separate from Volker Mühlhaus's FEM-based `gds2palace` listing, providing RFIC GDSII-to-CSXCAD meshing, resonance monitoring and multi-port Touchstone extraction specifically for openEMS. ADS Momentum format import reflects file-format compatibility rather than a Golden Company relation. [Canonical repository](#source-code) · [Latest checkpoint](#source-activity).
