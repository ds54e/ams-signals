---
name: "qcal"
aliases: []
description: "Quantum-device calibration and benchmarking framework with a QubiC backend for hardware sequences and IQ or shot acquisition. Gaussian-mixture models classify measured readout data, while fixed calibration and benchmarking procedures provide repeatable tests; physical execution requires a configured compatible quantum-control system."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: true }
  test: { ai: false }
access: "BSD-3-Clause-LBNL; requires the Python package and analysis dependencies. Physical execution through the QubiC backend requires its separately configured software, compatible control/readout hardware and access to the quantum device."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
sources:
  - id: code
    title: "Canonical qcal implementation"
    url: "https://github.com/akelhashim/qcal"
    purpose: code
  - id: license
    title: "qcal BSD-3-Clause-LBNL license text"
    url: "https://github.com/akelhashim/qcal/blob/main/LICENSE"
  - id: readout
    title: "Readout-calibration implementation and API documentation"
    url: "https://github.com/akelhashim/qcal/blob/main/qcal/calibration/readout.py"
  - id: activity
    title: "Integrate readout mitigation, classification-manager merging and regression coverage"
    url: "https://github.com/akelhashim/qcal/commit/908da4aad47234bcf8f3ee1a7c1583f82828910c"
  - id: maintenance-earlier
    title: "Correct randomized readout affecting unmeasured qubits"
    url: "https://github.com/akelhashim/qcal/commit/b9a4cb89ff6e0d2626c4a9da23dd2be1e49f872f"
---

### Scope and limits

Control and Acquisition cover hardware-sequence execution and retrieval of IQ data or shots through the QubiC backend. Analysis includes Gaussian-mixture classification of measured readout data. Fixed calibration and benchmarking procedures establish Test without making their sequencing AI-driven; the model-based readout classifier does not change the other stages' AI flags. [Framework implementation](#source-code) · [Readout calibration](#source-readout).

### Implementation

Calibration procedures collect state-dependent readout observations and use classification results to evaluate readout behavior. The reviewed integration extends readout mitigation, merges classification-manager state and adds regression coverage. Physical runs depend on the configured QubiC stack and control/readout hardware; the repository's BSD-3-Clause-LBNL terms are recorded separately from those dependencies. [Readout routines](#source-readout) · [Classification and mitigation integration](#source-activity) · [License](#source-license).

### Maintenance evidence

November 23, 2026 maintenance corrects randomized readout that affected unmeasured qubits. The December 2 first-parent integration on `main` adds readout-mitigation improvements, classification-manager merging and regression coverage. These separate changes maintain readout correctness and analysis behavior; dates are UTC committer dates. [Randomized-readout correction](#source-maintenance-earlier) · [Mitigation integration](#source-activity).

### Development provenance

Review did not establish credited AI contributions to retained executable project code. Gaussian-mixture readout classification is runtime ML and does not establish AI-development provenance; no development label is assigned. [Canonical implementation](#source-code) · [Reviewed integration](#source-activity).

### Selection boundary

The reusable contribution combines physical quantum-device calibration with runtime ML for readout discrimination. It complements calibration frameworks whose analysis does not expose this classifier workflow. Review covered public implementation and maintenance evidence, without quantum-hardware execution or independent fidelity and classification-accuracy measurements. [Readout implementation](#source-readout) · [Regression-backed maintenance](#source-activity).
