---
name: pycell4klayout-api
aliases: []
description: Python library implementing the Ciranova PyCell (cni) API natively on KLayout for deterministic custom-IC parametric device layout generation, geometric primitives, pin connectivity and technology rules. Executes PDK PyCell definitions and Python-to-Tcl callbacks without proprietary OpenAccess tooling, requiring KLayout and a separate PDK supplying device definitions.
scope:
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5 is co-credited on the parameter-mapping delimiter fix in PCellWrapper within source/python/cni/dlo.py, integrated onto main in September 2026. The ASCII arrow-splitting logic remains retained at the reviewed main head.
  sources:
    - development-mapping-fix
    - development-merge
    - development-retained
  reviewedAt: '2026-12-26'
access: GPL-3.0 Python source library with no tagged PyPI or GitHub releases yet. Requires KLayout (pya or the klayout Python package) on the module search path plus a separate PDK supplying PyCell definitions and Tcl callbacks.
addedAt: '2026-12-26'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: Canonical pycell4klayout-api implementation
    url: https://github.com/IHP-GmbH/pycell4klayout-api
    purpose: code
  - id: activity
    title: Preload PDK technology parameters into Tcl callback interpreter
    url: https://github.com/IHP-GmbH/pycell4klayout-api/commit/0ea9cecfa34fda5322b11bef2e1423574382d547
  - id: earlier-tcl-fix
    title: Merge Tcl callback evaluation fixes from JKU IIC
    url: https://github.com/IHP-GmbH/pycell4klayout-api/commit/1808ad1557d0084bd171673643e155a51b47923d
  - id: pin-geometry-merge
    title: PyCell pin geometry correction and regression test suite
    url: https://github.com/IHP-GmbH/pycell4klayout-api/commit/522841eb6a13db3a79c9f307f6de9c8db030190a
  - id: geometry-primitives
    title: KLayout-backed Ciranova geometric primitive wrappers
    url: https://github.com/IHP-GmbH/pycell4klayout-api/blob/0ea9cecfa34fda5322b11bef2e1423574382d547/source/python/cni/geo.py
  - id: pin-connectivity
    title: Physical pin and bounding-box connectivity implementation
    url: https://github.com/IHP-GmbH/pycell4klayout-api/blob/0ea9cecfa34fda5322b11bef2e1423574382d547/source/python/cni/pin.py
  - id: tech-binding
    title: Process technology and design-rule lookup module
    url: https://github.com/IHP-GmbH/pycell4klayout-api/blob/0ea9cecfa34fda5322b11bef2e1423574382d547/source/python/cni/tech.py
  - id: pin-tests
    title: Executable pin-geometry unit tests
    url: https://github.com/IHP-GmbH/pycell4klayout-api/blob/0ea9cecfa34fda5322b11bef2e1423574382d547/tests/test_pin_geometry.py
  - id: development-mapping-fix
    title: Claude-credited parameter-mapping delimiter fix in PCellWrapper
    url: https://github.com/IHP-GmbH/pycell4klayout-api/commit/ee9cfe72af57967c29530483742186cee7a6a22d
  - id: development-merge
    title: First-parent integration of parameter-mapping delimiter fix on main
    url: https://github.com/IHP-GmbH/pycell4klayout-api/commit/01cc312fb3bf1680d907c32219745ad5a2bdef03
  - id: development-retained
    title: Retained PCellWrapper and Tcl callback implementation at reviewed head
    url: https://github.com/IHP-GmbH/pycell4klayout-api/blob/0ea9cecfa34fda5322b11bef2e1423574382d547/source/python/cni/dlo.py
relations: []
---

### Scope and limits

Layout covers deterministic custom-IC parametric cell generation via the Ciranova `cni` Python API on KLayout, including `PCellWrapper`, geometric primitives, physical pins/terminals/nets, process technology rules and Python-to-Tcl PDK callbacks. The library performs physical layout generation without circuit sizing or electrical simulation, leaving Design and Simulation omitted and Layout conventional. [PCell wrapper](#source-development-retained) · [Geometry primitives](#source-geometry-primitives) · [Pin connectivity](#source-pin-connectivity).

Execution requires KLayout (`pya` or the `klayout` Python package) and a separate PDK supplying device PyCell definitions and Tcl callbacks. The repository has no tagged releases yet, and automated unit tests currently concentrate on pin geometry (`tests/test_pin_geometry.py`). [Canonical repository](#source-code) · [Pin tests](#source-pin-tests).

### Implementation

The `source/python/cni/` package translates Ciranova PyCell constructs onto KLayout's `pya` database API, spanning parametric cell registration and Tcl callback execution (`dlo.py`), shapes and instances (`geo.py`), pin/terminal/net attachment (`pin.py`) and technology-rule access (`tech.py`). [PCell wrapper](#source-development-retained) · [Technology binding](#source-tech-binding) · [Geometry primitives](#source-geometry-primitives).

### Maintenance evidence

First-parent `main` history spans ten active months in 2026 with contributions from IHP, JKU IIC and AESC Silicon. The July 24, 2026 merge repairs Tcl callback evaluation in `dlo.py`, and the November 19, 2026 merge fixes PyCell pin geometry while adding `tests/test_pin_geometry.py`. The December 23, 2026 checkpoint (`0ea9cecfa34fda5322b11bef2e1423574382d547`) ensures PDK technology parameters and `setCniPythonPath` load into the Tcl callback interpreter before first callback access. [Earlier Tcl merge](#source-earlier-tcl-fix) · [Pin geometry merge](#source-pin-geometry-merge) · [Latest checkpoint](#source-activity).

### Development provenance

Commit `ee9cfe72af57967c29530483742186cee7a6a22d` explicitly credits Claude Opus 5 via a `Co-Authored-By` trailer for updating `PCellWrapper` in `source/python/cni/dlo.py` to accept both ASCII `"->"` and Unicode arrow separators in `parameterMappings`. It integrated onto `main` in first-parent merge `01cc312fb3bf1680d907c32219745ad5a2bdef03`, and the regex split remains retained at the reviewed head. [Credited commit](#source-development-mapping-fix) · [Main integration](#source-development-merge) · [Retained implementation](#source-development-retained).

### Selection boundary

Distinct from `klayout` (base layout editor), `ihp-open-pdk` (foundry PDK data), `klayout-magic-pcells` (Magic translation) and `openpcells`, `pycell4klayout-api` provides a reusable implementation of the Ciranova `cni` PyCell interface under KLayout so PDK PyCells run without proprietary OpenAccess/PyCell Studio. Static source inspection only; no PDK cells were instantiated. [Canonical repository](#source-code) · [PCell wrapper](#source-development-retained).
