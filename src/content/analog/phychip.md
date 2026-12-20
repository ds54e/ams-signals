---
name: PhyChip
aliases: []
description: Language-model post-training and closed-loop analog circuit design research with SPICE feedback. Bundled family harnesses support model-generated circuit revision and conventional electrical evaluation. Code is Apache-2.0, weights are restricted to CC-BY-NC-SA-4.0, and the newer RL/verifier workflow requires the unbundled phy_chip_env scorer.
scope:
  design:
    ai: true
  simulation:
    ai: false
access: Apache-2.0 code; model weights use CC-BY-NC-SA-4.0. Requires ngspice and hosted model/CLI access or GPU resources; newer RL paths additionally require external scorer setup.
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
sources:
  - id: code
    title: Canonical PhyChip implementation
    url: https://github.com/nithingovindugari/phychip
    purpose: code
  - id: activity
    title: Latest meaningful first-parent implementation checkpoint
    url: https://github.com/nithingovindugari/phychip/commit/4b8c3d9d069f38a8eeac8439822080fc365ae292
  - id: earlier-maintenance
    title: Earlier substantive implementation and maintenance
    url: https://github.com/nithingovindugari/phychip/commit/585d16bdcdf7c5b4a666bb4f9da4cf1738219b43
  - id: overview
    title: PhyChip workflows and operating requirements
    url: https://github.com/nithingovindugari/phychip/blob/4b8c3d9d069f38a8eeac8439822080fc365ae292/README.md
  - id: license
    title: PhyChip source license
    url: https://github.com/nithingovindugari/phychip/blob/4b8c3d9d069f38a8eeac8439822080fc365ae292/LICENSE
  - id: design-loop
    title: Bundled model generation and circuit feedback loop
    url: https://github.com/nithingovindugari/phychip/blob/4b8c3d9d069f38a8eeac8439822080fc365ae292/athma-train/scripts/closed_loop_probe.py
  - id: spice-execution
    title: Conventional ngspice circuit execution
    url: https://github.com/nithingovindugari/phychip/blob/4b8c3d9d069f38a8eeac8439822080fc365ae292/athma-train/athma_train/spice_gate.py
  - id: scoring
    title: Historical score CLI and external scorer dependency
    url: https://github.com/nithingovindugari/phychip/blob/4b8c3d9d069f38a8eeac8439822080fc365ae292/rl/score.py
relations: []
---

### Scope and limits

AI Design covers generated circuit revisions; fixed ngspice harnesses support conventional Simulation. Unseen-family generalization is not established. The open code license differs from the noncommercial share-alike weights license. Newer scoring imports the unbundled phy_chip_env, while GRPO also refers to external PHYCHIP_REPO/poc_experiments assets. [Overview and access boundaries](#source-overview) · [Code license](#source-license).

### Implementation

The bundled closed_loop_probe invokes Codex/Claude CLI generators, loads local family harnesses and returns electrical feedback for revision. The newer vLLM evaluation and GRPO training paths are not self-contained. The historical score CLI must not be equated with the operating-condition verifier used for current reported replay results. [Bundled design loop](#source-design-loop) · [SPICE execution](#source-spice-execution) · [Historical scoring](#source-scoring).

### Maintenance evidence

The December 16, 2026 UTC first-parent change repairs first-answer scoring and adds CLI regressions alongside audited experiment results. November 18, 2026 UTC integrates the RL/verifier implementation after earlier training and reproduction work. This is executable follow-through, not freshness inferred from result tables; no published GitHub release was established. [Scoring repair](#source-activity) · [Earlier implementation](#source-earlier-maintenance).

### Selection boundary

Generation, feedback, scoring and training form an inspectable engineering workflow beyond a dataset or paper, subject to the explicit external setup limits. Review on December 20, 2026 used source evidence; upstream numerical, model and EDA experiments were not independently rerun. [Implementation](#source-code).
