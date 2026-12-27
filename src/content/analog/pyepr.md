---
name: pyEPR
aliases:
  - pyEPR-quantum
description: Python electromagnetic-to-quantum analysis package computing energy-participation ratios, nonlinear Josephson-junction Hamiltonians, dressed mode frequencies, anharmonicities and dispersive-shift matrices for superconducting microwave circuits. Bridges Ansys HFSS and Q3D via COM or PyAEDT while also running standalone numerical diagonalization; end-to-end 3D extraction requires licensed Ansys tooling.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Opus 5.5 is co-credited on the pandas 3 Q3D matrix-parsing fix in pyEPR/ansys.py and its unit tests in tests/test_q3d_matrix_reader.py. The updated whitespace-regex reader remains retained at the reviewed master head.
  sources:
    - activity
    - development-retained
  reviewedAt: '2026-12-26'
access: BSD-3-Clause Python package published on PyPI as pyEPR-quantum. Standalone numerical Hamiltonian diagonalization runs without commercial solvers, whereas 3D electromagnetic eigenmode and Q3D extraction require a separately licensed Ansys HFSS or Q3D installation via Windows COM or PyAEDT gRPC.
addedAt: '2026-12-26'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: Canonical pyEPR implementation
    url: https://github.com/zlatko-minev/pyEPR
    purpose: code
  - id: docs
    title: Official pyEPR documentation
    url: https://pyepr-docs.readthedocs.io
    purpose: official
  - id: paper
    title: Energy-participation quantization of Josephson circuits paper
    url: https://arxiv.org/abs/2010.00620
    purpose: paper
  - id: activity
    title: Ansys Q3D matrix-reader compatibility fix for pandas 3
    url: https://github.com/zlatko-minev/pyEPR/commit/a0361d298a65dc2a4ea40754c99d3ac9b906b599
  - id: earlier-variation-fix
    title: Variation-index lookup repair and regression tests
    url: https://github.com/zlatko-minev/pyEPR/commit/bcc279008ba6a3c24e2d847f196e281c76ecbe00
  - id: release-1-0-2
    title: Published pyEPR 1.0.2 release
    url: https://github.com/zlatko-minev/pyEPR/releases/tag/1.0.2
  - id: distributed-analysis
    title: Electromagnetic energy-participation ratio extraction module
    url: https://github.com/zlatko-minev/pyEPR/blob/97be9f15212e6ddd427e7ee310dacfa778240fe0/pyEPR/core_distributed_analysis.py
  - id: quantum-analysis
    title: Quantum Hamiltonian analysis and dispersive-shift calculation
    url: https://github.com/zlatko-minev/pyEPR/blob/97be9f15212e6ddd427e7ee310dacfa778240fe0/pyEPR/core_quantum_analysis.py
  - id: hamiltonian-solver
    title: Numerical Josephson-circuit Hamiltonian diagonalization routines
    url: https://github.com/zlatko-minev/pyEPR/blob/97be9f15212e6ddd427e7ee310dacfa778240fe0/pyEPR/calcs/hamiltonian.py
  - id: pyaedt-backend
    title: Cross-platform Ansys PyAEDT gRPC interface
    url: https://github.com/zlatko-minev/pyEPR/blob/97be9f15212e6ddd427e7ee310dacfa778240fe0/pyEPR/ansys_pyaedt.py
  - id: development-retained
    title: Retained Ansys COM and Q3D reader implementation at reviewed head
    url: https://github.com/zlatko-minev/pyEPR/blob/97be9f15212e6ddd427e7ee310dacfa778240fe0/pyEPR/ansys.py
relations: []
---

### Scope and limits

Simulation covers electromagnetic energy-participation-ratio extraction from 3D eigenmode and Q3D capacitance simulations together with numerical quantization of nonlinear superconducting Josephson-junction microwave circuits to obtain dressed frequencies, anharmonicities and dispersive-shift matrices. All field post-processing and Hamiltonian diagonalization paths are conventional numerical methods; schematic/chip layout authoring is handled externally, leaving Design and Layout omitted. [Distributed analysis](#source-distributed-analysis) · [Quantum analysis](#source-quantum-analysis) · [Hamiltonian solver](#source-hamiltonian-solver).

End-to-end 3D field extraction requires a separately licensed Ansys HFSS/Q3D installation via Windows COM or cross-platform PyAEDT gRPC, although standalone numerical diagonalization runs from user-supplied frequencies and inductances without Ansys. No field simulations or quantization notebooks were executed for this review. [Official documentation](#source-docs) · [Methodology paper](#source-paper).

### Implementation

The Python package couples Ansys interfaces (`pyEPR/ansys.py`, `pyEPR/ansys_pyaedt.py`) with `DistributedAnalysis` (`pyEPR/core_distributed_analysis.py`) for modal field energy-participation extraction and `QuantumAnalysis` (`pyEPR/core_quantum_analysis.py`, `pyEPR/calcs/hamiltonian.py`) for perturbative and full numerical diagonalization over QuTiP and SciPy. [PyAEDT backend](#source-pyaedt-backend) · [Distributed analysis](#source-distributed-analysis) · [Hamiltonian solver](#source-hamiltonian-solver).

### Maintenance evidence

First-parent `master` history spans five active months in 2026 across releases `1.0.0`, `1.0.1` and `1.0.2`. The July 11, 2026 checkpoint replaces broken variation lookups in `pyEPR/core_distributed_analysis.py` with `_variation_index()` and regression tests, following May 2026 QuTiP 5 and HFSS compatibility upgrades. The September 28, 2026 meaningful checkpoint (`a0361d298a65dc2a4ea40754c99d3ac9b906b599`) updates Q3D matrix parsing in `pyEPR/ansys.py` for pandas 3 alongside unit tests, immediately preceding the `1.0.2` version bump. No commits occurred between October and December 2026, remaining within the twelve-month freshness window. [Earlier variation fix](#source-earlier-variation-fix) · [Latest meaningful checkpoint](#source-activity) · [Release 1.0.2](#source-release-1-0-2).

### Development provenance

First-parent `master` commit `a0361d298a65dc2a4ea40754c99d3ac9b906b599` carries an explicit `Co-Authored-By` trailer crediting Claude Opus 5.5 on executable parsing logic in `pyEPR/ansys.py` and unit tests in `tests/test_q3d_matrix_reader.py`. Inspection of `AnsysQ3DSetup._readin_Q3D_matrix` in `pyEPR/ansys.py` at the reviewed `master` head confirms the updated `sep=r"\s+"` parsing remains retained. This establishes AI-ASSISTED software development without implying runtime AI. [Credited commit](#source-activity) · [Retained implementation](#source-development-retained).

### Selection boundary

Distinct from `qiskit-metal` (quantum chip layout framework), `squadds` (device sizing database), `josephsoncircuits` (harmonic-balance simulator) and `josim` (superconducting SPICE), pyEPR provides a dedicated reusable EPR electromagnetic-to-Hamiltonian quantization engine. Mentions of external institutional users or Ansys integrations in documentation do not establish a Golden Company relation. [Canonical repository](#source-code) · [Official documentation](#source-docs).
