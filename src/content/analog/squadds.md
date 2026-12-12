---
name: "SQuADDS"
aliases: ["Superconducting Qubit And Device Design and Simulation"]
description: "Superconducting circuit design and simulation software combining a simulation-backed design database with local inverse neural models and QCap capacitance extraction from GDS. Learned geometry and capacitance predictions require validation within the documented geometry and material regimes."
scope:
  design:
    ai: true
  simulation:
    ai: false
  layout:
    ai: true
access: "MIT Python implementation; local learned inference requires downloaded model artifacts and ML dependencies, including PyTorch and GDS processing for QCap. Circuit construction uses Qiskit Metal integration; conventional simulation requires the selected external solver, with licenses required for proprietary Ansys workflows."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
relations:
  - { company: nvidia, kind: organization-named-in-source, source: inverse-paper }
sources:
  - id: code
    title: "Canonical SQuADDS repository"
    url: "https://github.com/LFL-Lab/SQuADDS"
    purpose: code
  - id: models
    title: "Local inverse models and QCap capacitance extraction documentation"
    url: "https://lfl-lab.github.io/SQuADDS/source/ml_models.html"
    purpose: official
  - id: inverse-paper
    title: "Implemented inverse-model paper naming NVIDIA-affiliated coauthors"
    url: "https://arxiv.org/html/2607.20795v2"
    purpose: paper
  - id: license
    title: "MIT license"
    url: "https://github.com/LFL-Lab/SQuADDS/blob/d2171c6c17bb6c660538a8794c595ceb386272ef/LICENSE"
  - id: activity
    title: "Local TransmonCross inverse-model inference and verified downloads"
    url: "https://github.com/LFL-Lab/SQuADDS/commit/e293b1f1784e073e30448411a5012f2f1f68414f"
  - id: maintenance-earlier
    title: "SQUID-loop geometry, rebuild and list-valued parameter repairs"
    url: "https://github.com/LFL-Lab/SQuADDS/commit/2a0bcc47bb02a2304409669e7ebedd59eccf6f0a"
---

### Scope and limits

Design includes learned inverse prediction of circuit geometry from target properties. Layout includes QCap's learned capacitance extraction from GDS, a dedicated extraction operation. Conventional simulation workflows remain Simulation without runtime AI. Predictions are starting points requiring validation within the documented geometry and material regimes; neither learned design nor extraction makes every solver path AI-backed. [Model operations and limits](#source-models).

### Implementation

The project combines a simulation-backed circuit database and design workflows with executable local TransmonCross inverse inference. QCap predicts capacitance matrices from layout using learned models. Local inference needs model artifacts and ML dependencies; external simulation and Qiskit Metal integrations have their own setup requirements. The source is MIT-licensed. [Repository and dependencies](#source-code) · [Model implementation guidance](#source-models) · [License](#source-license).

### Maintenance evidence

The November 17, 2026 checkpoint repairs SQUID-loop geometry, rebuild behavior and list-valued design parameters. The November 19, 2026 checkpoint adds executable local TransmonCross inference, verified model downloads, geometry prediction and tests. Both are verified first-parent checkpoints on `master`; the dates describe UTC committer timestamps, not independently confirmed landing times. [Earlier correctness repairs](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The implemented inverse-model paper names NVIDIA-affiliated coauthors. The relation records that research-source affiliation and does not attribute SQuADDS ownership or maintenance to NVIDIA. Runtime neural models do not establish software authorship, and the reviewed evidence does not verify a credited AI-code contribution retained in the implementation. [Inverse-model paper](#source-inverse-paper) · [Project implementation](#source-code).

### Selection boundary

The reusable contribution combines circuit selection and inverse design with dedicated learned capacitance extraction, beyond a database-only resource. Conventional simulation and learned predictions have distinct validation needs. Model inference, solver workloads and reported prediction accuracy were not independently reproduced for this article. [Model boundaries](#source-models) · [Implemented research method](#source-inverse-paper).
