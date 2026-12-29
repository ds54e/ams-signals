---
name: "ScopeFoundry"
aliases: []
description: "Qt-based Python framework for laboratory benchtop instrument control through HardwareComponent and LoggedQuantity abstractions, live measurement acquisition to HDF5, repeatable N-dimensional sweeps and sequences, and saved dataset inspection in DataBrowser. Instrument-specific hardware plugins (ScopeFoundryHW.*) and vendor drivers are installed separately."
scope:
  control:
    ai: false
  acquisition:
    ai: false
  analysis:
    ai: false
  test:
    ai: false
access: "BSD-3-Clause Python package requiring Python 3.8+, qtpy with PyQt6/PySide6, NumPy, PyQtGraph and h5py; instrument-specific hardware plugins (ScopeFoundryHW.*) and vendor drivers are separate."
addedAt: "2026-12-29"
reviewedAt: "2026-12-29"
sources:
  - id: website
    title: "Official ScopeFoundry website and documentation"
    url: "https://scopefoundry.org/"
    purpose: official
  - id: code
    title: "Canonical ScopeFoundry repository"
    url: "https://github.com/ScopeFoundry/ScopeFoundry"
    purpose: code
  - id: activity
    title: "Make matplotlib an optional lazy import in sweeping modules"
    url: "https://github.com/ScopeFoundry/ScopeFoundry/commit/d3f5d7cedf260e265879667e84bb0ba6de2e44ce"
  - id: release-2-4-0
    title: "ScopeFoundry v2.4.0 release"
    url: "https://github.com/ScopeFoundry/ScopeFoundry/releases/tag/v2.4.0"
  - id: qt6-compat
    title: "Qt6 QApplication compatibility fix in demo scripts"
    url: "https://github.com/ScopeFoundry/ScopeFoundry/commit/c266424723614c4c759103c3acb341c65e5e07cb"
  - id: sweep-retake
    title: "Add Retake support for individual N-D sweep datapoints"
    url: "https://github.com/ScopeFoundry/ScopeFoundry/commit/10a2c54470a613e98d325094805c8268a533dcac"
  - id: readme
    title: "ScopeFoundry repository README"
    url: "https://github.com/ScopeFoundry/ScopeFoundry/blob/bf01c4c819718eac9d38cf61efd610562d159e50/README.md"
  - id: license
    title: "BSD-3-Clause license text"
    url: "https://github.com/ScopeFoundry/ScopeFoundry/blob/bf01c4c819718eac9d38cf61efd610562d159e50/LICENSE"
  - id: hardware-base
    title: "HardwareComponent device-control abstraction"
    url: "https://github.com/ScopeFoundry/ScopeFoundry/blob/bf01c4c819718eac9d38cf61efd610562d159e50/hardware.py"
  - id: measurement-base
    title: "Measurement acquisition and HDF5 recording base class"
    url: "https://github.com/ScopeFoundry/ScopeFoundry/blob/bf01c4c819718eac9d38cf61efd610562d159e50/measurement.py"
  - id: sweep-nd
    title: "N-dimensional sweep orchestration base module"
    url: "https://github.com/ScopeFoundry/ScopeFoundry/blob/bf01c4c819718eac9d38cf61efd610562d159e50/sweeping/sweep_nd_base.py"
  - id: data-browser
    title: "Saved HDF5 measurement inspection application"
    url: "https://github.com/ScopeFoundry/ScopeFoundry/blob/bf01c4c819718eac9d38cf61efd610562d159e50/data_browser/data_browser.py"
---

### Scope and limits

ScopeFoundry provides conventional Control, Acquisition, Analysis and Test for Python benchtop microscopy, spectroscopy and general laboratory setups. Control covers threaded `HardwareComponent` connections and synchronized `LoggedQuantity` settings; Acquisition covers live `Measurement` loops writing structured HDF5 datasets and live PyQtGraph views; Analysis covers saved HDF5 dataset inspection and `h5_analyze` pluggable viewers in `DataBrowser`; Test covers repeatable N-dimensional parameter sweeps, datapoint retake orchestration and multi-step measurement sequencing. Hardware drivers and instrument calibration are supplied by separate `ScopeFoundryHW.*` plugins and vendor SDKs rather than the core package. [Official website](#source-website) · [README](#source-readme) · [License](#source-license).

### Implementation

The Qt/Python package builds on `qtpy` (PyQt6/PySide6), NumPy, PyQtGraph and `h5py`. Core modules separate device state and hardware hooks (`hardware.py`), threaded measurement execution and HDF5 logging (`measurement.py`), configurable N-dimensional sweep runners (`sweeping/sweep_nd_base.py`), and the standalone `DataBrowser` GUI (`data_browser/data_browser.py`). [Hardware base](#source-hardware-base) · [Measurement base](#source-measurement-base) · [N-D sweep base](#source-sweep-nd) · [DataBrowser](#source-data-browser).

### Maintenance evidence

First-parent history shows substantive releases and feature updates across separate periods in 2026: July 8, 2026 adds individual datapoint `Retake` support in `sweep_nd_base.py` alongside `h5_analyze` tooling, September 10, 2026 addresses Qt6 compatibility for `v2.3.0`, and December 3, 2026 converts `matplotlib` into an optional lazy import in the sweeping modules ahead of the `v2.4.0` release. All dates are UTC committer dates. [Sweep retake](#source-sweep-retake) · [Qt6 compatibility](#source-qt6-compat) · [Lazy matplotlib import](#source-activity) · [Release v2.4.0](#source-release-2-4-0).

### Development provenance

Review of the inspected 2026 commits and repository metadata found no verified credited AI code contribution; no AI-ASSISTED provenance label is applied, and all runtime AI stage flags remain false. [Canonical repository](#source-code) · [Lazy matplotlib import](#source-activity).

### Selection boundary

ScopeFoundry complements low-level VISA/SCPI bindings and notebook-centric experiment frameworks by uniting Qt desktop instrument GUIs, synchronized HDF5 acquisition, repeatable N-dimensional sweep control and saved-file inspection in one package. No listed source names a canonical Golden Company as developer or maintainer. Review covered public source code and release history only; no physical instrument plugin or measurement bench was independently tested. [Canonical repository](#source-code) · [DataBrowser](#source-data-browser).
