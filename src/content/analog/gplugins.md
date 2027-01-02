---
name: gplugins
aliases: []
description: "GDSFactory companion plugin suite connecting IC and photonic layouts to electromagnetic, TCAD, mode and circuit solvers alongside KLayout DRC, layout dataprep, density checks and layout-to-SPICE or VLSIR netlist extraction. External open-source and commercial solver backends (Palace, FEMWELL, Meep, DEVSIM, KLayout, Ansys AEDT, COMSOL, Lumerical, Tidy3D) require separate installation or licensing."
scope:
  simulation:
    ai: false
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Merged PR #787 (commit 858c5a7db72a, 2026-10-12) is co-authored with Claude Opus 5.5 and adds the Ansys PyAEDT HFSS, Q3D and Q2D plugin with tests, retained in gplugins/ansys/hfss.py at the reviewed main head."
  sources:
    - ai-ansys-plugin
    - ansys-hfss
  reviewedAt: '2027-01-02'
access: "MIT-licensed Python plugin package with optional solver extras; external open-source or commercial solvers (Palace, Meep, FEMWELL, Elmer, DEVSIM, MEOW, SAX, KLayout, Ansys AEDT, COMSOL, Lumerical, Tidy3D) are installed or licensed separately."
addedAt: '2027-01-02'
reviewedAt: '2027-01-02'
relations: []
sources:
  - id: code
    title: Canonical gplugins Python repository
    url: https://github.com/gdsfactory/gplugins
    purpose: code
  - id: official
    title: Official gplugins documentation site
    url: https://gdsfactory.github.io/gplugins/
    purpose: official
  - id: activity
    title: Migration to gdsfactory 10 across plugin modules and tests (PR 819)
    url: https://github.com/gdsfactory/gplugins/commit/b447ddac68a314085706e72b96ea0ded026c7665
  - id: tm-modes-fix
    title: Fix TM mode calculation in get_effective_indices
    url: https://github.com/gdsfactory/gplugins/commit/bf708cbf10ce856ff3cd62ee15ada1b6d95e8c18
  - id: comsol-fix
    title: Fill view corners in COMSOL cut-plane triangulation plot
    url: https://github.com/gdsfactory/gplugins/commit/fff5ed118a97ba22ea8059d67ab60195792554b4
  - id: ai-ansys-plugin
    title: Claude Opus 5.5 co-authored Ansys PyAEDT HFSS/Q3D/Q2D plugin (PR 787)
    url: https://github.com/gdsfactory/gplugins/commit/858c5a7db72a59902eb1d4bd5f0e6dd40caf7a92
  - id: license
    title: MIT license text at reviewed head
    url: https://github.com/gdsfactory/gplugins/blob/b447ddac68a314085706e72b96ea0ded026c7665/LICENSE
  - id: palace-scattering
    title: Palace finite-element S-parameter simulation plugin
    url: https://github.com/gdsfactory/gplugins/blob/b447ddac68a314085706e72b96ea0ded026c7665/gplugins/palace/get_scattering.py
  - id: femwell-modes
    title: FEMWELL waveguide mode-solver plugin
    url: https://github.com/gdsfactory/gplugins/blob/b447ddac68a314085706e72b96ea0ded026c7665/gplugins/femwell/mode_solver.py
  - id: ansys-hfss
    title: Retained Ansys PyAEDT HFSS simulation plugin at reviewed head
    url: https://github.com/gdsfactory/gplugins/blob/b447ddac68a314085706e72b96ea0ded026c7665/gplugins/ansys/hfss.py
  - id: klayout-drc
    title: KLayout DRC deck generation and layout verification helper
    url: https://github.com/gdsfactory/gplugins/blob/b447ddac68a314085706e72b96ea0ded026c7665/gplugins/klayout/drc/write_drc.py
  - id: klayout-netlist
    title: KLayout layout-to-netlist extraction module
    url: https://github.com/gdsfactory/gplugins/blob/b447ddac68a314085706e72b96ea0ded026c7665/gplugins/klayout/get_netlist.py
  - id: vlsir-export
    title: VLSIR and SPICE netlist export integration
    url: https://github.com/gdsfactory/gplugins/blob/b447ddac68a314085706e72b96ea0ded026c7665/gplugins/vlsir/export_netlist.py
---

### Scope and limits

Simulation covers deterministic electromagnetic, TCAD, waveguide mode and circuit-level solver interfaces translating GDSFactory layouts and `LayerStack` definitions into Palace, Meep, FEMWELL, Elmer, DEVSIM, MEOW, SAX, Ansys AEDT (HFSS/Q3D/Q2D), COMSOL, Lumerical and Tidy3D runs and extracting S-parameters or capacitance matrices. Layout covers KLayout DRC deck generation, layout dataprep, density checks and layout-to-SPICE/VLSIR netlist extraction (`gplugins/klayout/`, `gplugins/vlsir/`). Both stages use conventional programmatic workflows with runtime AI false; Design is absent because component authoring and layout synthesis live primarily in GDSFactory rather than in `gplugins`. [Documentation](#source-official) · [Palace plugin](#source-palace-scattering) · [FEMWELL plugin](#source-femwell-modes) · [KLayout DRC](#source-klayout-drc) · [KLayout netlist](#source-klayout-netlist) · [VLSIR export](#source-vlsir-export).

`gplugins` is an MIT-licensed integration and orchestration package rather than a standalone field solver or foundry verification suite. Every external open-source or commercial backend—including Palace, FEMWELL, Meep, Elmer, DEVSIM, KLayout, Ansys AEDT, COMSOL, Lumerical and Tidy3D—must be installed and licensed separately by the user. Static source review did not run solver backends or execute the optional-extra test matrix. [MIT license](#source-license) · [Documentation](#source-official).

### Implementation

Modular Python subpackages under `gplugins/` map GDSFactory component geometry and active PDK `LayerStack` metadata into solver-specific meshes, port definitions, boundary conditions and extraction scripts, including finite-element S-parameters (`palace/get_scattering.py`), waveguide eigenmodes (`femwell/mode_solver.py`), PyAEDT HFSS/Q3D/Q2D projects (`ansys/hfss.py`), KLayout DRC rules and netlist extraction (`klayout/drc/write_drc.py`, `klayout/get_netlist.py`) and VLSIR/SPICE export (`vlsir/export_netlist.py`). Optional dependency extras in `pyproject.toml` isolate backend-specific Python packages. [Palace plugin](#source-palace-scattering) · [FEMWELL plugin](#source-femwell-modes) · [Ansys HFSS](#source-ansys-hfss) · [KLayout DRC](#source-klayout-drc) · [VLSIR export](#source-vlsir-export).

### Maintenance evidence

First-parent `main` history shows sustained multi-month maintenance across solver integrations and GDSFactory API migrations. Reviewed checkpoints include `858c5a7db72a59902eb1d4bd5f0e6dd40caf7a92` (2026-10-12T12:03:41Z, PR 787 adding the Ansys PyAEDT HFSS/Q3D/Q2D plugin), `fff5ed118a97ba22ea8059d67ab60195792554b4` (2026-11-25T13:53:00Z, COMSOL cut-plane triangulation fix), `bf708cbf10ce856ff3cd62ee15ada1b6d95e8c18` (2026-12-30T17:19:39Z, TM mode correction in `get_effective_indices`), and the latest reviewed meaningful first-parent checkpoint `b447ddac68a314085706e72b96ea0ded026c7665` (2026-12-31T13:14:44Z, PR 819 migrating plugins and tests to GDSFactory 10). [Latest meaningful checkpoint](#source-activity) · [TM modes fix](#source-tm-modes-fix) · [COMSOL fix](#source-comsol-fix) · [Ansys PyAEDT PR](#source-ai-ansys-plugin).

### Development provenance

Merged PR 787 (`858c5a7db72a59902eb1d4bd5f0e6dd40caf7a92`, 2026-10-12T12:03:41Z) carries explicit `Co-Authored-By: Claude Opus 5.5` trailers alongside maintainer co-authors for the Ansys PyAEDT HFSS, Q3D and Q2D plugin implementation and mocked tests. The retained executable code in `gplugins/ansys/hfss.py` at the reviewed `main` head establishes `AI-ASSISTED` for that contribution without attributing unrelated `gplugins` modules to AI or affecting runtime AI flags. [Ansys PyAEDT PR](#source-ai-ansys-plugin) · [Retained HFSS plugin](#source-ansys-hfss).

### Selection boundary

`gplugins` is distinct from standalone EM/TCAD wrappers because it serves as the maintained multi-solver simulation, DRC and layout-to-netlist companion repository for GDSFactory across both IC and photonic PDK workflows. Commercial solver adapters represent external tool integration rather than a Golden Company endorsement or bundled solver license. Static source review only; no external EM, TCAD or KLayout runs were reproduced. [Canonical repository](#source-code) · [Latest meaningful checkpoint](#source-activity).
