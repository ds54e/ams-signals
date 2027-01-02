---
name: gerber2ems
aliases: []
description: "Gerber-to-3D-FDTD electromagnetic preprocessing and openEMS simulation workflow with automatic adaptive meshing, multi-port S-parameter, Touchstone, impedance and Smith-chart extraction, and high-speed channel-response post-processing. Execution requires a separate local openEMS and CSXCAD installation with Python bindings, targeting PCB stackups rather than RFIC GDSII flows."
scope:
  simulation:
    ai: false
access: "Apache-2.0 Python package and CLI (gerber2ems, ems2paraview, ems2png); requires a separate local installation of openEMS and CSXCAD with Python bindings plus scikit-rf."
addedAt: '2027-01-02'
reviewedAt: '2027-01-02'
relations: []
sources:
  - id: code
    title: Canonical gerber2ems repository
    url: https://github.com/antmicro/gerber2ems
    purpose: code
  - id: activity
    title: Interface-driven frequency limits and simulation guidelines
    url: https://github.com/antmicro/gerber2ems/commit/487f5478ff29cb54a08aacdbd948753000ba0773
  - id: channel-response-commit
    title: High-speed channel-response calculation and plotting implementation
    url: https://github.com/antmicro/gerber2ems/commit/7e1a27217b17dfc0f37d83ec2889ac1da4ddca5f
  - id: touchstone-commit
    title: Touchstone S-parameter export implementation
    url: https://github.com/antmicro/gerber2ems/commit/05fd8c173360b083249ec0b2d204ab24426e8d5c
  - id: triangle-merge-commit
    title: Gerber importer triangle-merging geometry refinement
    url: https://github.com/antmicro/gerber2ems/commit/23097d255316115c52ae84b52502be4d64be23c2
  - id: license
    title: Apache-2.0 license text at reviewed head
    url: https://github.com/antmicro/gerber2ems/blob/487f5478ff29cb54a08aacdbd948753000ba0773/LICENSE
  - id: simulation-impl
    title: 3D CSXCAD model assembly and openEMS FDTD simulation runner
    url: https://github.com/antmicro/gerber2ems/blob/487f5478ff29cb54a08aacdbd948753000ba0773/src/gerber2ems/simulation.py
  - id: grid-gen
    title: Automatic adaptive FDTD mesh generator
    url: https://github.com/antmicro/gerber2ems/blob/487f5478ff29cb54a08aacdbd948753000ba0773/src/gerber2ems/grid_gen.py
  - id: postprocess
    title: Multi-port S-parameter, Touchstone, impedance and Smith-chart post-processing
    url: https://github.com/antmicro/gerber2ems/blob/487f5478ff29cb54a08aacdbd948753000ba0773/src/gerber2ems/postprocess.py
  - id: channel-response
    title: High-speed channel-response computation and plotting module
    url: https://github.com/antmicro/gerber2ems/blob/487f5478ff29cb54a08aacdbd948753000ba0773/src/gerber2ems/channel_response.py
---

### Scope and limits

Simulation covers deterministic PCB-level 3D FDTD electromagnetic preprocessing, openEMS execution orchestration and network/signal-integrity post-processing, including adaptive mesh generation, multi-port S-parameter and Touchstone export, characteristic impedance and Smith-chart plots, and high-speed channel-response evaluation. Layout is absent because consuming exported Gerber/drill geometry to drive a field solver is electromagnetic simulation setup rather than IC layout authoring, DRC, LVS or parasitic extraction. Runtime AI is false. [Simulation runner](#source-simulation-impl) · [Grid generator](#source-grid-gen) · [Post-processing](#source-postprocess) · [Channel response](#source-channel-response).

`gerber2ems` depends on an external local installation of `openEMS` and `CSXCAD` with Python bindings alongside `scikit-rf`; it does not bundle a standalone FDTD solver engine. Its input model targets PCB Gerber/Excellon stackups rather than RFIC GDSII process flows. Static source review did not run openEMS simulations or verify extracted S-parameter or channel-response plots. [Apache-2.0 license](#source-license) · [Simulation runner](#source-simulation-impl).

### Implementation

The Apache-2.0 Python package exposes CLI utilities (`gerber2ems`, `ems2paraview`, `ems2png`) backed by modules under `src/gerber2ems/`: `simulation.py` converts Gerber geometry, via drills and stackup configuration into 3D CSXCAD primitives and runs openEMS, `grid_gen.py` constructs adaptive FDTD meshlines, `postprocess.py` extracts multi-port S-parameters, Touchstone files, impedance and Smith charts via `scikit-rf`, and `channel_response.py` computes and plots high-speed channel responses. [Simulation runner](#source-simulation-impl) · [Grid generator](#source-grid-gen) · [Post-processing](#source-postprocess) · [Channel response](#source-channel-response).

### Maintenance evidence

First-parent `main` history demonstrates active late-2026 feature and geometry maintenance across the Gerber pipeline and signal-integrity post-processing. Reviewed checkpoints include `23097d255316115c52ae84b52502be4d64be23c2` (2026-10-14T13:29:22Z, Gerber triangle merging), `05fd8c173360b083249ec0b2d204ab24426e8d5c` (2026-11-27T14:37:54Z, Touchstone S-parameter export), `7e1a27217b17dfc0f37d83ec2889ac1da4ddca5f` (2026-12-04T12:21:48Z, high-speed channel-response calculation and plotting), and the latest reviewed meaningful first-parent checkpoint `487f5478ff29cb54a08aacdbd948753000ba0773` (2026-12-28T14:56:49Z, adding interface-driven maximum-frequency limits and guidelines in `config.py` and `constants.py`). [Latest meaningful checkpoint](#source-activity) · [Channel-response commit](#source-channel-response-commit) · [Touchstone commit](#source-touchstone-commit) · [Triangle-merging commit](#source-triangle-merge-commit).

### Development provenance

No qualifying credited AI code contribution was verified in the reviewed repository history, so no AI-development provenance label is assigned. This absence does not assert exclusively human authoring. [Canonical repository](#source-code) · [Latest meaningful checkpoint](#source-activity).

### Selection boundary

`gerber2ems` complements RFIC-focused `gds2openEMS` by providing an actively maintained Apache-2.0 Gerber-to-openEMS FDTD workflow with Touchstone S-parameter and high-speed channel-response extraction specifically for PCB interconnects and differential structures. External openEMS/CSXCAD prerequisites and PCB-stackup focus are recorded explicitly. Static source review only; no FDTD runs or channel plots were independently reproduced. [Canonical repository](#source-code) · [Latest meaningful checkpoint](#source-activity).
