---
name: "AFL-agent"
aliases: ["AFL agent", "Autonomous Formulation Laboratory agent"]
description: "Active-learning pipelines and sample-driver loops for autonomous measurement campaigns in soft-material and scattering characterization. Models interpret measurements and select subsequent experiments while deterministic device operations coordinate preparation and exposure; physical campaigns require compatible laboratory services, hardware and the Python scientific environment."
scope:
  control: { ai: false }
  acquisition: { ai: false }
  analysis: { ai: true }
  test: { ai: true }
access: "NIST License: US public-domain government work with an explicit permissive foreign-copyright grant and notice-retention requirement. Requires the documented Python scientific and machine-learning dependencies; live campaigns additionally require compatible laboratory services, sample-preparation and measurement hardware. The demonstrated application is soft-material/scattering characterization, not a ready-made electronics characterization system."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical AFL-agent learning pipelines and laboratory integration"
    url: "https://github.com/usnistgov/AFL-agent"
    purpose: code
  - id: activity
    title: "Repair pipeline-builder compatibility around optional TensorFlow imports with regression coverage"
    url: "https://github.com/usnistgov/AFL-agent/commit/a1cc6e53438f6b0135c2e73d71fc260b9191029d"
  - id: maintenance-earlier
    title: "Add epsilon-greedy experimental acquisition and decision-grid validation"
    url: "https://github.com/usnistgov/AFL-agent/commit/a3de58a36b0c7341b13c1690624eefccfeaab853"
  - id: license
    title: "NIST License with foreign-copyright grant and notice-retention terms"
    url: "https://github.com/usnistgov/AFL-agent/blob/main/LICENSE"
  - id: documentation
    title: "Official NIST AFL-agent documentation"
    url: "https://pages.nist.gov/AFL-agent/en/latest/index.html"
    purpose: official
  - id: sample-driver
    title: "Sample-driver loop coordinating preparation, scattering measurements and learning"
    url: "https://github.com/usnistgov/AFL-agent/blob/main/AFL/agent/SAS_AL_SampleDriver.py"
---

### Scope and limits

Analysis covers learning from measured data and updating predictions; Test covers adaptive selection and coordination of subsequent experiments. Model-driven interpretation and experimental decisions establish AI in those stages. The implemented sample-driver operations for preparation, exposure and measurement retrieval are deterministic, so Control and Acquisition retain false AI flags. Physical operation depends on compatible laboratory services and hardware. [Learning pipelines](#source-code) · [Sample-driver operations](#source-sample-driver).

### Implementation

Composable learning pipelines process measurement data and propose experimental conditions. The sample-driver loop coordinates preparation and exposure, consumes newly measured results and updates the learning cycle. The documented Python environment and selected machine-learning dependencies are required. The NIST License identifies US public-domain government work and includes a permissive foreign-copyright grant with notice retention; it is not an MIT or BSD license. [Pipeline documentation](#source-documentation) · [Live campaign loop](#source-sample-driver) · [Exact license](#source-license).

### Maintenance evidence

The March 7, 2026 first-parent change on `main` adds epsilon-greedy experimental acquisition and decision-grid validation. Here acquisition describes choosing experiments, not model-driven instrument readout. The May 6, 2026 change repairs pipeline-builder compatibility around optional TensorFlow imports and adds regression coverage. These separate changes maintain experimental selection and usable pipeline construction; dates are UTC committer dates. [Experimental-selection change](#source-maintenance-earlier) · [Compatibility repair](#source-activity).

### Development provenance

The reviewed evidence does not establish a credited AI contribution to retained executable project code. Runtime active learning and autonomous experiment selection do not establish AI-assisted code authorship, so no development label is assigned. [Canonical implementation](#source-code) · [Reviewed pipeline repair](#source-activity).

### Selection boundary

The contribution is a reusable adaptive measurement loop with implemented learning and laboratory integration. Its demonstrated soft-material/scattering workflow broadens Lab's autonomous-experiment coverage without implying ready-made electronics characterization. Review covered public source, documentation and maintenance evidence without running physical campaigns or independently evaluating prediction quality. [Application documentation](#source-documentation) · [Measurement integration](#source-sample-driver).
