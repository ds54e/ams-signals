---
name: "SLIC"
aliases: ["slic-agent", "CircuitOp"]
description: "Reinforcement fine-tuning framework and CircuitOp multi-turn environment for training small language models to iteratively optimize analog circuit parameters against gain, power, bandwidth and phase-margin specifications. Depends on GPU training infrastructure, external SPICE simulation and released benchmark task sets."
scope:
  design:
    ai: true
  simulation:
    ai: false
access: "Apache-2.0 Python implementation; training requires GPU resources, open model weights and local SPICE simulation dependencies."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
relations:
  - { company: "analog-devices", kind: "organization-named-in-source", source: "paper" }
  - { company: "ibm", kind: "organization-named-in-source", source: "paper" }
sources:
  - id: code
    title: "Canonical SLIC repository"
    url: "https://github.com/slic-agent/slic-agent"
    purpose: code
  - id: paper
    title: "SLIC preprint on arXiv"
    url: "https://arxiv.org/abs/2611.13452"
    purpose: paper
  - id: activity
    title: "Add diverse-goal evaluation task sets"
    url: "https://github.com/slic-agent/slic-agent/commit/8589d3758639e788c360eb2c2a236b9cf174e2d9"
  - id: env
    title: "CircuitOp multi-turn analog optimization environment"
    url: "https://github.com/slic-agent/slic-agent/blob/8589d3758639e788c360eb2c2a236b9cf174e2d9/agent_system/environments/env_package/circuitop/circuitop/env.py"
---

### Scope and limits

Design carries runtime AI because fine-tuned small language models select parameter adjustments across multi-turn simulate-and-adjust episodes inside CircuitOp. Electrical evaluation relies on conventional SPICE simulation and fixed specification checks, recorded under Simulation without runtime AI. [Preprint](#source-paper) · [CircuitOp environment](#source-env).

### Maintenance evidence

Following the initial November 9, 2026 release, commits across seven distinct days through December 1, 2026 added packed multi-sequence Qwen3.5 training support and diverse-goal evaluation task sets on `main`. [Evaluation task sets](#source-activity).

### Selection boundary

SLIC complements prompt-only sizing agents and fixed circuit benchmarks by providing an end-to-end reinforcement fine-tuning stack paired with the multi-turn CircuitOp analog sizing environment. Source inspection only; no model training or SPICE rollouts were independently rerun.
