---
name: CircuitGenome
aliases: []
description: Python toolkit for modular circuit topology enumeration, structural recognition and analytical/gm/Id sizing with external ngspice verification. Version 0.5.0 supports op-amps, LDOs, comparators, VCOs, filters, bandgaps, charge pumps and sample-and-holds. Templates and technology models bound the search; numerical optimization remains conventional.
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: A Claude-coauthored fix gives OpAmpBlocks field defaults so GmIdCircuitView can construct its empty block decomposition, with an executable regression test. The correction is merged through PR 230 and retained in main.
  sources:
    - claude-implementation
    - provenance-pr
    - block-implementation
  reviewedAt: '2026-11-15'
access: MIT toolkit; requires Python >=3.9, PyYAML>=6.0, OR-Tools>=9.8 and NumPy>=1.21. Electrical verification requires an external ngspice executable and compatible technology/model data. Bundled GF180/SKY130 material retains upstream notices; optional visualization requires Streamlit and PyVis.
addedAt: '2026-11-15'
reviewedAt: '2026-12-20'
sources:
  - id: official
    title: CircuitGenome documentation
    url: https://circuitgenome.readthedocs.io/en/latest/index.html
    purpose: official
  - id: code
    title: Canonical CircuitGenome repository
    url: https://github.com/analog-ml/CircuitGenome
    purpose: code
  - id: overview
    title: Implemented op-amp workflows and research references
    url: https://github.com/analog-ml/CircuitGenome/blob/8571bf9689a837a9519e89a3c2ded821af5bc667/README.md
  - id: synthesizer
    title: Executable module enumeration and compatibility checks
    url: https://github.com/analog-ml/CircuitGenome/blob/8571bf9689a837a9519e89a3c2ded821af5bc667/circuitgenome/synthesizer/synthesizer.py
  - id: recognizer
    title: Pattern-based structural recognition implementation
    url: https://github.com/analog-ml/CircuitGenome/blob/8571bf9689a837a9519e89a3c2ded821af5bc667/circuitgenome/recognizer/subcircuit_recognizer.py
  - id: designer
    title: Enumeration, sizing, measured-specification acceptance and netlist export
    url: https://github.com/analog-ml/CircuitGenome/blob/8571bf9689a837a9519e89a3c2ded821af5bc667/circuitgenome/designer/designer.py
  - id: simulator
    title: External ngspice execution and model/deck setup
    url: https://github.com/analog-ml/CircuitGenome/blob/8571bf9689a837a9519e89a3c2ded821af5bc667/circuitgenome/sizer/verify/deck.py
  - id: activity
    title: October 31 nodal-CMRR sizing correction and regression integration
    url: https://github.com/analog-ml/CircuitGenome/commit/cb8ccdd341802a933a9c9c17d9f2d6dc18b79122
  - id: cmrr-implementation
    title: Retained bounded CMRR re-sizing and acceptance constraints
    url: https://github.com/analog-ml/CircuitGenome/blob/8571bf9689a837a9519e89a3c2ded821af5bc667/circuitgenome/sizer/physics/preprocess.py
  - id: slew-integration
    title: October 31 fast-edge measurement and oscillation-rejection repair with tests
    url: https://github.com/analog-ml/CircuitGenome/commit/3bc1953ed7adf2f2ca1bf2b78e108332e2eeb0fb
  - id: claude-implementation
    title: Claude-credited executable OpAmpBlocks default-construction repair
    url: https://github.com/analog-ml/CircuitGenome/commit/c47bb8af5421d13518da29b8d73b733d9955059d
  - id: provenance-pr
    title: Merged PR 230, including the default-construction fix
    url: https://github.com/analog-ml/CircuitGenome/pull/230
  - id: block-implementation
    title: Retained OpAmpBlocks defaults and GmIdCircuitView
    url: https://github.com/analog-ml/CircuitGenome/blob/8571bf9689a837a9519e89a3c2ded821af5bc667/circuitgenome/sizer/gmid/analyze.py
  - id: block-test
    title: Retained empty-decomposition regression test
    url: https://github.com/analog-ml/CircuitGenome/blob/8571bf9689a837a9519e89a3c2ded821af5bc667/tests/test_gmid_blocks.py
  - id: dependencies
    title: Python package, runtime dependencies and optional visualization
    url: https://github.com/analog-ml/CircuitGenome/blob/8571bf9689a837a9519e89a3c2ded821af5bc667/pyproject.toml
  - id: license
    title: CircuitGenome MIT license
    url: https://github.com/analog-ml/CircuitGenome/blob/8571bf9689a837a9519e89a3c2ded821af5bc667/LICENSE
  - id: gf180-notice
    title: Vendored GF180 global-parameter file with Apache-2.0 notice
    url: https://github.com/analog-ml/CircuitGenome/blob/8571bf9689a837a9519e89a3c2ded821af5bc667/circuitgenome/sizer/pdk/gf180/ngspice/design.ngspice
  - id: sky130-notice
    title: Trimmed SKY130 model scope and Apache-2.0 upstream attribution
    url: https://github.com/analog-ml/CircuitGenome/blob/8571bf9689a837a9519e89a3c2ded821af5bc667/circuitgenome/sizer/pdk/sky130/README.rst
  - id: release
    title: CircuitGenome v0.3.0, August 24, 2026
    url: https://github.com/analog-ml/CircuitGenome/releases/tag/v0.3.0
  - id: review-20261128-activity
    title: November 26 compensation-rule regression integration
    url: https://github.com/analog-ml/CircuitGenome/commit/8011e46ad3dd7f9c872ac92a36b07abe65d08314
  - id: review-20261128-open-loop
    title: Retained nodal open-loop response implementation
    url: https://github.com/analog-ml/CircuitGenome/blob/001ed4c4a897cd6f6a7fdf263a305e346699f3ab/circuitgenome/sizer/physics/open_loop_response.py
  - id: review-20261128-rnmc
    title: Retained bounded RNMC sizing search
    url: https://github.com/analog-ml/CircuitGenome/blob/001ed4c4a897cd6f6a7fdf263a305e346699f3ab/circuitgenome/sizer/physics/rnmc.py
  - id: review-20261128-tests
    title: Retained numerical compensation-design regressions
    url: https://github.com/analog-ml/CircuitGenome/blob/001ed4c4a897cd6f6a7fdf263a305e346699f3ab/tests/test_rnmc.py
  - id: review-20261128-refactor
    title: November 26 RnmcLoop input restructuring
    url: https://github.com/analog-ml/CircuitGenome/commit/001ed4c4a897cd6f6a7fdf263a305e346699f3ab
  - id: related-grpo
    title: Separate fixed-topology learned GRPO sizing workflow
    url: https://github.com/Computing-Intelligent-Decision-Team/AnalogGym-Opt/blob/10093e3496ef2c7d06494d91d131b0cc5de6c25b/main_AMP_grpo.py
  - id: retargeting-release
    title: Version 0.4.0 simulator-guided retargeting release
    url: https://github.com/analog-ml/CircuitGenome/releases/tag/v0.4.0
  - id: circuit-family-release
    title: Version 0.5.0 eight-family circuit design release
    url: https://github.com/analog-ml/CircuitGenome/releases/tag/v0.5.0
  - id: acceptance-repair
    title: December 19 post-release acceptance and measurement corrections
    url: https://github.com/analog-ml/CircuitGenome/commit/74feba74be4da4eea0f961ae6e4fc7188781cdfc
  - id: current-designer
    title: Current circuit designer and output handling
    url: https://github.com/analog-ml/CircuitGenome/blob/74feba74be4da4eea0f961ae6e4fc7188781cdfc/circuitgenome/designer/designer.py
---

### Scope and limits

Pattern matching, module enumeration, CP-SAT constraints, analytical equations and gm/Id lookup tables establish conventional Design. The analog-ml owner name, dataset-generation use and data-driven research references do not establish runtime AI; neither does using ngspice to grade a candidate. No implemented AI benchmark task or Layout workflow is claimed. [Implemented operations](#source-overview) · [Pattern logic](#source-recognizer) · [Acceptance loop](#source-designer)

Templates and supplied technology models bound the design space. The designer rejects failed sizing, infeasible bias, missed measured constraints and constrained metrics that cannot be measured; it does not treat an analytical prediction alone as electrical acceptance. Device/model limitations and failed or unavailable simulator results remain relevant. The reported electrical results and regression suites were inspected as source evidence, not independently rerun. [Acceptance rules](#source-designer) · [Simulator invocation](#source-simulator) · [Technology scope](#source-sky130-notice)

### Implementation

The public code assembles compatible module variants into op-amp netlists, recognizes structures through explicit patterns, sizes devices and runs an end-to-end measured-specification acceptance loop. This is executable implementation rather than the papers listed as references. Design covers topology, recognition and sizing; Simulation covers external ngspice benches and measurement. The project is independently implemented in its own canonical repository, not an activity alias for the cited papers or another catalog tool. [Enumerator](#source-synthesizer) · [Recognizer](#source-recognizer) · [Designer](#source-designer) · [Reference context](#source-overview)

Selection rests on continued technical iteration, including two distinct October 31 integrations. The CMRR repair sizes against the same nodal CMRR reported by the circuit model, with bounded re-sizing and tests guarding other specifications. The separate slew-rate repair remeasures fast edges at finer resolution and rejects sustained oscillation, with regression coverage. The selected CMRR integration, not the later documentation-only head, was the meaningful checkpoint in the earlier capture. [CMRR integration and tests](#source-activity) · [Retained algorithm](#source-cmrr-implementation) · [Slew-measurement integration](#source-slew-integration)

Version 0.4.0, published December 7, 2026, adds simulator-in-the-loop retargeting and optional CMA-ES knob optimization. Version 0.5.0, published December 17, expands from op-amps to LDOs, comparators, VCOs, filters, bandgaps, charge pumps and sample-and-holds, with changed output-directory conventions and family-specific sizing APIs. Current call sites use the designer and the filter, bandgap and LDO sizing modules rather than assuming one op-amp-only interface. These numerical operations preserve conventional Design and Simulation. [Retargeting release](#source-retargeting-release) · [Circuit-family release](#source-circuit-family-release) · [Current designer](#source-current-designer).

### Maintenance evidence

The earlier v0.3.0 release was published August 24, 2026; the September/October integrations followed it. Those historical package declarations are not the current release boundary. [Historical release](#source-release) · [Earlier declaration](#source-dependencies) · [Later implementation](#source-activity)

The toolkit license is MIT. Runtime metadata declares Python >=3.9, PyYAML >=6.0, OR-Tools >=9.8 and NumPy >=1.21; visualization optionally adds Streamlit and PyVis. Electrical verification invokes a separately available ngspice executable. Bundled technology/model material is not all covered by the toolkit's MIT statement: the reviewed GF180 global-parameter file carries an Apache-2.0 notice, and the SKY130 note attributes the trimmed 1.8 V core models to the Apache-2.0 SkyWater PDK. These subsets are not a complete foundry implementation or fabrication qualification. [Toolkit license](#source-license) · [Dependencies](#source-dependencies) · [External engine](#source-simulator) · [GF180 notice](#source-gf180-notice) · [SKY130 scope and notice](#source-sky130-notice)

The earlier activity capture counted UTC committer dates along the then-reviewed main first-parent history; those historical counts are not a new December capture. [Canonical repository](#source-code) · [Meaningful integration](#source-activity)

Reviewed November 28. November 25 separates the existing nodal open-loop model from the closed-form equations. November 26 adds executable tests for the RNMC damping-floor calculation, including the second-stage parasitic capacitance, and the effect of nulling resistors in two-stage and RNMC responses. The retained regression checks distinct values of damping and phase margin; a resistor that cancels an output pole in a simplified two-stage model need not improve RNMC stability. The later RnmcLoop refactor groups model inputs and retains the bounded search. These are maintenance and reference-test additions, not a newly implemented RNMC solver or new measured sizing performance. [Regression integration](#source-review-20261128-activity) · [Nodal model](#source-review-20261128-open-loop) · [Search](#source-review-20261128-rnmc) · [Tests](#source-review-20261128-tests) · [API refactor](#source-review-20261128-refactor).

Retain this listing separately from learned fixed-topology optimizers: modular topology enumeration, pattern recognition and analytical/gm/Id sizing provide a distinct conventional workflow. The related GRPO policy does not supply CircuitGenome's implementation or establish AI within it. The new tests use the reduced small-signal model; they do not establish transistor-level signoff or demonstrate new ngspice accuracy. No upstream tests or simulations were independently run. [Related sizing approach](#source-related-grpo).

The December 19, 2026 at 09:11:11 UTC first-parent integration of PR 564 follows v0.5.0. Corrections enforce power bounds, reject PNP lookup-table domain violations, mark failed startup runs unverified and repair small-capacitor load-step measurement. Changes in the designer, filter sizer, bandgap sizing and LDO verifier affect acceptance and results interpretation; they must not be attributed to the December 17 release. [Post-release correctness fixes](#source-acceptance-repair).

### Development provenance

Commit c47bb8a explicitly coauthors Claude and changes executable field defaults plus an executable regression, independently of the preceding code-movement refactor. PR 230 is merged through 62c9778 on main's first-parent chain. At the provenance source revision, OpAmpBlocks still defaults to an empty dictionary and false differential flag, and the GmIdCircuitView construction regression remains. This supports AI-assisted development for that retained fix; it does not attribute unrelated sizing logic or upstream dependencies to AI. [Attributed diff](#source-claude-implementation) · [Integration](#source-provenance-pr) · [Retained defaults](#source-block-implementation) · [Retained test](#source-block-test)
