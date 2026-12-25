---
name: gds2openEMS
aliases: []
description: Python electromagnetic modeling workflow translating RFIC GDSII layouts and XML process stackups into 3D CSXCAD models and adaptive meshes for openEMS FDTD runs. It extracts multi-port Touchstone S-parameters and ships a stackup editor, while requiring an external openEMS installation and thickness scaling for thin dielectrics.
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
access: Public GPL-3.0 Python workflow and PySide6 stackup editor. Execution requires a separate local installation of openEMS and CSXCAD with Python bindings, which are not distributed on PyPI.
addedAt: '2026-12-25'
reviewedAt: '2026-12-25'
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
---

### Scope and limits

Simulation covers deterministic RFIC electromagnetic modeling setup, execution orchestration and post-processing for openEMS FDTD runs across inductors, baluns, MIM capacitors, GSG lines, multi-die assemblies and on-chip antennas. Layout is absent because consuming GDSII geometry for general electromagnetic field simulation is not IC layout implementation, DRC, LVS or dedicated parasitic extraction. Runtime AI is false; repository instruction files do not establish model-driven simulation. [Simulation setup](#source-simulation-setup) · [GDS reader](#source-gds-reader) · [Utilities](#source-utilities-module).

gds2openEMS prepares and post-processes FDTD simulations rather than acting as a standalone field solver, requiring a separate local installation of `openEMS` and `CSXCAD` with Python bindings (neither is distributed on PyPI). Thin-dielectric structures such as MIM capacitors require equivalent-permittivity thickness scaling to keep FDTD time steps tractable. [Stackup reader](#source-stackup-reader) · [Meshlines](#source-meshlines).

### Implementation

Python workflow modules read GDSII polygons, cutouts, derived layers and via arrays via `gdstk`, parse XML technology stackups, extrude 3D CSXCAD geometry, generate adaptive geometry-aligned FDTD meshlines, configure lumped, composite and via ports, monitor resonance convergence and extract multi-port Touchstone S-parameters. The repository also ships a standalone PySide6 `stackupEditor` supporting ADS Momentum `.subst`/`.ltd` file import and a settings migrator. [Simulation setup](#source-simulation-setup) · [Resonance estimation](#source-resonance-estimation) · [Stackup editor](#source-stackup-editor).

### Maintenance evidence

First-parent `main` history spans 11 active months across 2026. On September 1, 2026 (`5744828eeed38e51bda263d97bb7867d2b4713c4`, 14:23:11 UTC), a maintenance update repaired derived-layer crashes on empty operands in `util_gds_reader.py` and added parameterized XML stackup MIM examples. The latest reviewed meaningful first-parent checkpoint is `34a99567a78801e9a3f516c2fefc3e70f9d1ce73` (December 20, 2026 at 16:08:52 UTC, merging PR 88), integrating multi-port wave S-parameter extraction, active-run resonance file filtering and unit tests. Static source inspection only; no openEMS FDTD simulations or S-parameter comparisons were executed. [Latest checkpoint](#source-activity) · [Earlier fix](#source-earlier-maintenance).

### Development provenance

Commit `f0291be538c59c58384cdd62d4f8f447666f727a` (December 20, 2026, 12:40:03 UTC), authored with an explicit `Co-Authored-By: Claude Opus 5.5` trailer and integrated onto `main` by maintainer Volker Mühlhaus in first-parent merge `34a99567a78801e9a3f516c2fefc3e70f9d1ce73`, implements `port_waves()` and all-port wave S-parameter matrix assembly in `workflow/modules/util_utilities.py` along with unit tests. The code remains retained at the reviewed `main` head, supporting `AI-ASSISTED` independently of runtime Simulation. [Credited commit](#source-development-sparam-commit) · [Merged integration](#source-activity) · [Retained module](#source-utilities-module).

### Selection boundary

gds2openEMS is a distinct repository and FDTD workflow separate from Volker Mühlhaus's FEM-based `gds2palace` listing, providing RFIC GDSII-to-CSXCAD meshing, resonance monitoring and multi-port Touchstone extraction specifically for openEMS. ADS Momentum format import reflects file-format compatibility rather than a Golden Company relation. [Canonical repository](#source-code) · [Latest checkpoint](#source-activity).
