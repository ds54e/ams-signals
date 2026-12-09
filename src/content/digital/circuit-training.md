---
name: "Circuit Training"
aliases: ["AlphaChip"]
description: "Reinforcement-learning framework that generates chip floorplans by choosing macro locations and orientations from a netlist. A learned policy guides placement with physical-cost feedback; execution requires the documented placement-cost and DREAMPlace dependencies, and placement output still needs downstream implementation and signoff."
scope:
  layout:
    ai: true
access: "Apache-2.0 source requiring Linux, compatible Python, TensorFlow/TF-Agents, the documented placement-cost component and DREAMPlace dependencies. Training and placement require suitable compute and design inputs; external tools and technology data retain separate requirements."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
relations:
  - company: google
    kind: developed-by
    source: code
sources:
  - id: "code"
    title: "Canonical Circuit Training and AlphaChip repository"
    url: "https://github.com/google-research/circuit_training"
    purpose: code
  - id: "official"
    title: "Circuit Training pretraining documentation"
    url: "https://github.com/google-research/circuit_training/blob/main/docs/PRETRAINING.md"
    purpose: official
  - id: "activity"
    title: "Repair policy projection dimensions and update the execution environment"
    url: "https://github.com/google-research/circuit_training/commit/f2faf17b88b086de80360970ec55c87e9b5f581d"
  - id: "maintenance-earlier"
    title: "Earlier Circuit Training compatibility repairs"
    url: "https://github.com/google-research/circuit_training/commit/d870eacdbd2542ad5bbd6f69aaf68b905719cc7e"
---

### Scope and limits

Layout covers macro-placement decisions and floorplan generation. The reviewed implementation uses physical-cost feedback and a standard-cell placement dependency; its output is not a completed routing or signoff flow. Design inputs, technology parameters and the documented placement environment remain prerequisites. [Project workflow](#source-code) · [Training setup](#source-official).

### Implementation

A reinforcement-learning policy chooses macro locations and orientations, using placement costs to guide training and decisions. These learned decisions establish the Layout AI flag. TensorFlow/TF-Agents provide the learning infrastructure, while DREAMPlace supports standard-cell placement; the classification concerns the policy's engineering decisions. [Implementation and dependencies](#source-code) · [Pretraining](#source-official).

### Maintenance evidence

July 9, 2025 compatibility repairs precede the February 2, 2026 default-branch change fixing projection-layer dimension handling in the policy network and updating the execution environment. These separate compatibility and model-execution repairs establish maintenance beyond the initial implementation. Dates follow the reviewed first-parent UTC committer history. [Earlier repairs](#source-maintenance-earlier) · [Projection repair](#source-activity).

### Development provenance

The project explicitly credits Google teams with developing and releasing the implementation, supporting the Google development relation. The reviewed sources do not establish a credited retained AI code contribution, so no development badge is assigned. Learned placement is runtime behavior and does not establish code authorship. [Project attribution](#source-code) · [Reviewed technical change](#source-activity).

### Selection boundary

The reusable contribution is a learned macro-placement framework with training and placement entry points, complementing conventional placement engines. The entry is based on source review; training cost, placement quality and reported physical results were not independently reproduced. [Project implementation](#source-code) · [Pretraining workflow](#source-official).
