---
name: "OpenROAD-flow-scripts"
aliases: ["ORFS"]
description: "RTL-to-GDS implementation flow combining Yosys synthesis, formal-check orchestration and OpenROAD physical design with platform setup and reporting. Ordinary execution is conventional; optional AutoTuner uses Bayesian/TPE search over synthesis and layout parameters with measured PPA feedback and requires an additional Python/Ray stack."
scope:
  synthesis:
    ai: true
  verification:
    ai: false
  layout:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude-credited commit adds change tracking to global_route.tcl so parasitics are re-estimated only after relevant design changes. PR #4936 integrates it into master, and the reviewed head retains the logic."
  sources: ["dev-parasitics","activity","routing-script"]
  reviewedAt: "2026-12-06"
access: "BSD-3-Clause flow scripts; tools, designs and PDKs retain separate terms. Requires compatible Yosys, OpenROAD, KLayout and platform data; optional equivalence checks require Kepler Formal, and AutoTuner has additional Python/Ray dependencies."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
relations:
  - company: qualcomm
    kind: organization-named-in-source
    source: company-paper
sources:
  - id: "code"
    title: "Canonical OpenROAD-flow-scripts repository"
    url: "https://github.com/The-OpenROAD-Project/OpenROAD-flow-scripts"
    purpose: code
  - id: "official"
    title: "Official OpenROAD flow documentation"
    url: "https://openroad-flow-scripts.readthedocs.io/en/latest/"
    purpose: official
  - id: "overview"
    title: "RTL-to-GDS stages, setup and licensing"
    url: "https://github.com/The-OpenROAD-Project/OpenROAD-flow-scripts/blob/e11f4f16fdaebaffdf01d8214e57a2c7043f4f8b/README.md"
  - id: "autotuner"
    title: "Implemented Bayesian/TPE search and measured flow feedback"
    url: "https://github.com/The-OpenROAD-Project/OpenROAD-flow-scripts/blob/e11f4f16fdaebaffdf01d8214e57a2c7043f4f8b/tools/AutoTuner/src/autotuner/distributed.py"
  - id: "flow"
    title: "Flow orchestration and optional formal-check dependencies"
    url: "https://github.com/The-OpenROAD-Project/OpenROAD-flow-scripts/blob/e11f4f16fdaebaffdf01d8214e57a2c7043f4f8b/flow/Makefile"
  - id: "routing-script"
    title: "Retained conditional parasitic estimation"
    url: "https://github.com/The-OpenROAD-Project/OpenROAD-flow-scripts/blob/e11f4f16fdaebaffdf01d8214e57a2c7043f4f8b/flow/scripts/global_route.tcl"
  - id: "dev-parasitics"
    title: "Claude-credited routing-script implementation"
    url: "https://github.com/The-OpenROAD-Project/OpenROAD-flow-scripts/commit/fde4b09d7521655ba702ace88e69682001179457"
  - id: "activity"
    title: "First-parent merge of conditional global-route parasitic estimation"
    url: "https://github.com/The-OpenROAD-Project/OpenROAD-flow-scripts/commit/e11f4f16fdaebaffdf01d8214e57a2c7043f4f8b"
  - id: "maintenance-earlier"
    title: "Reject missing SYNTH_KEEP_MODULES selections"
    url: "https://github.com/The-OpenROAD-Project/OpenROAD-flow-scripts/commit/5123e4d427027b268638c6c036a45d9ce17f4b3d"
  - id: "company-paper"
    title: "Toward an Open-Source Digital Flow: First Learnings from the OpenROAD Project"
    url: "https://vlsicad.ucsd.edu/Publications/Conferences/371/c371.pdf#page=4"
    purpose: "paper"
---

### Scope and limits

Synthesis and Layout cover the executable RTL-to-GDS flow, including technology mapping, placement, CTS, routing and backend reports. Verification covers optional equivalence-check orchestration and requires its external formal tool. Tool and PDK compatibility remain prerequisites. [Flow overview](#source-overview) · [Formal-check wiring](#source-flow).

### Implementation

AutoTuner executes flow trials, reads timing/area/DRC metrics and returns their score to Ray Tune. Its HyperOpt, Ax and Optuna paths implement model-guided parameter search, supporting the Synthesis and Layout AI flags; ordinary Make/Tcl flow execution and fixed formal checks remain conventional. Random search is also available and is not the basis of those flags. [Tuner implementation](#source-autotuner) · [Flow implementation](#source-flow).

### Maintenance evidence

October 29, 2026 maintenance rejects synthesis keep-module names absent from the design. The December 5, 2026 first-parent merge on master avoids redundant global-route parasitic estimation when later repairs have not changed the design. These separate correctness and execution-efficiency changes establish follow-through. [Synthesis repair](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The attributed commit carries a Claude co-author trailer using Anthropic's address and adds executable design-change tracking around parasitic estimation. It is an ancestor of the reviewed master head and is integrated by PR #4936; the pinned routing script retains the conditional logic. This supports AI-assisted development for that change independently of AutoTuner's runtime classification. [Credited diff](#source-dev-parasitics) · [Integration](#source-activity) · [Retained script](#source-routing-script).

### Selection boundary

The [ORFS README](#source-overview) cites a [project paper](#source-company-paper) whose acknowledgments name project participants at Qualcomm.

The reusable contribution is the maintained flow, platform integration, formal-check orchestration and optional PPA search surrounding the separately cataloged OpenROAD engine. Source and history inspection support this entry; flow execution and physical signoff were not reproduced. [Flow contract](#source-overview) · [Search implementation](#source-autotuner).
