---
name: "Open-FIDO"
aliases: []
description: "Analog sizing toolkit that calibrates topology-derived gm/ID models against SPICE, uses learned residual and metric models to constrain inverse sizing, and confirms candidates with ngspice. It requires configured tools and suitable PDK tables; model accuracy is bounded, SG13G2 lookup tables are no longer bundled, and layout is outside its scope."
scope:
  design:
    ai: true
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is co-credited for executable learn_where filtering and prior/ratio handling, integrated by the latest first-parent checkpoint. The reviewed head retains 47 attributed lines in the learned-metric implementation."
  sources: [development-credit, learned-metrics]
  reviewedAt: '2026-12-18'
access: "Apache-2.0 public source. Requires the configured container, ngspice, Xschem and appropriate PDK/tables. The learned model is not a universal accuracy guarantee. Current tree removed SG13G2 lookup tables. Layout is explicitly outside this project; do not inherit it from the linked layout project."
addedAt: '2026-12-18'
reviewedAt: '2026-12-18'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: https://github.com/bricd-org/open-fido-analog-sizing
    purpose: code
  - id: license
    title: "Apache-2.0 license"
    url: https://github.com/bricd-org/open-fido-analog-sizing/blob/6f8e48fca51bfb9ce2dcf1723f1332fd57238bd4/LICENSE
  - id: activity
    title: "December 15 learned-metric and sizing-baseline integration"
    url: https://github.com/bricd-org/open-fido-analog-sizing/commit/6f8e48fca51bfb9ce2dcf1723f1332fd57238bd4
  - id: earlier-maintenance
    title: "December 1 SPICE-in-the-loop baselines and PVT checking"
    url: https://github.com/bricd-org/open-fido-analog-sizing/commit/f468e5b3eef9ed982a765abf0e5b915567d7f19f
  - id: inverse-flow
    title: "Inverse sizing workflow"
    url: https://github.com/bricd-org/open-fido-analog-sizing/blob/6f8e48fca51bfb9ce2dcf1723f1332fd57238bd4/src/analog_sizing/inverse/flow.py
  - id: sizing-search
    title: "Constrained sizing search"
    url: https://github.com/bricd-org/open-fido-analog-sizing/blob/6f8e48fca51bfb9ce2dcf1723f1332fd57238bd4/src/analog_sizing/inverse/search.py
  - id: learned-metrics
    title: "Learned residual metrics and retained filtering logic"
    url: https://github.com/bricd-org/open-fido-analog-sizing/blob/6f8e48fca51bfb9ce2dcf1723f1332fd57238bd4/src/analog_sizing/inverse/learned.py
  - id: ngspice-runner
    title: "Batch ngspice execution"
    url: https://github.com/bricd-org/open-fido-analog-sizing/blob/6f8e48fca51bfb9ce2dcf1723f1332fd57238bd4/src/analog_sizing/ngspice.py
  - id: spice-evaluation
    title: "Forward SPICE evaluation and result handling"
    url: https://github.com/bricd-org/open-fido-analog-sizing/blob/6f8e48fca51bfb9ce2dcf1723f1332fd57238bd4/src/analog_sizing/forward/spice.py
  - id: development-credit
    title: "Claude-credited training eligibility and prior handling"
    url: https://github.com/bricd-org/open-fido-analog-sizing/commit/48551bdeeaf07da45efc9ad319a0d9a5431c2af9
---

### Scope and limits

Open-FIDO uses learned metrics to guide Design and conventional ngspice execution for Simulation. It requires the configured container, ngspice, Xschem and appropriate PDK tables. The current tree has removed SG13G2 lookup tables, and learned models do not guarantee accuracy across arbitrary circuits or processes. Layout remains outside this project, including the capabilities of its linked layout project. No EDA or model run was independently reproduced. [Sizing flow](#source-inverse-flow) · [SPICE execution](#source-ngspice-runner) · [Current checkpoint](#source-activity) · [Apache-2.0 license](#source-license).

### Implementation

Topology-derived gm/ID analytical models are calibrated against SPICE before inverse sizing and SPICE confirmation. A ridge trend with a Matern Gaussian-process residual learns SPICE-only metrics and constrains the sizing search. This is runtime machine learning without an LLM. [Inverse workflow](#source-inverse-flow) · [Search implementation](#source-sizing-search) · [Learned metrics](#source-learned-metrics).

The simulation path runs ngspice batch decks and reads their results. Learned metrics serve the sizing loop rather than a separate model-driven electrical-evaluation operation, so Simulation remains conventional. [ngspice runner](#source-ngspice-runner) · [Forward evaluation](#source-spice-evaluation).

### Maintenance evidence

On December 1, 2026, the project added executable SPICE-in-the-loop BO/DE baselines and PVT checking of sized designs. The December 15, 2026 first-parent checkpoint adds bounded training eligibility, prior-based learned metrics, tied resistor ratios and SCBO/LDO baseline implementations, and removes bundled IHP tables. [Earlier maintenance](#source-earlier-maintenance) · [Latest integration](#source-activity).

No published GitHub release was established at review; these checkpoints are implementation commits. [Public repository](#source-code).

### Development provenance

Claude Opus 5.5 is co-credited for executable `learn_where` filtering and prior/ratio handling. The attributed diff is integrated by the latest first-parent checkpoint, and 47 attributed lines remain in the learned-metric code at the reviewed head. [Credited change](#source-development-credit) · [Integration](#source-activity) · [Retained implementation](#source-learned-metrics).

### Selection boundary

The reusable contribution connects analytical gm/ID models, SPICE calibration, learned search constraints and electrical confirmation in an inverse-sizing workflow. Its model and process-table requirements bound that workflow; it does not supply physical layout. [Sizing flow](#source-inverse-flow) · [Learned metrics](#source-learned-metrics) · [SPICE confirmation](#source-spice-evaluation).
