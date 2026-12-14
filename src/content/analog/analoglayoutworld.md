---
name: "AnalogLayoutWorld"
description: "Agentic analog-layout benchmark using fixed transistor netlists, a model harness, physical checks, extraction and conventional post-layout electrical measurements. Original software is Apache-2.0, while 31 adapted benchmark tasks retain CC-BY-NC-4.0 restrictions; the inspected follow-up maintenance history is short."
scope:
  layout:
    ai: true
  simulation:
    ai: false
access: "Original software is Apache-2.0; 31 tasks adapted from Analog Design Bench retain CC-BY-NC-4.0 non-commercial terms. EDA/PDK assets and task images retain their own conditions. Running the agent benchmark requires its model, EDA environment and supported PDK resources."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: [{"company": "nova-silicon", "kind": "developed-by", "source": "code"}]
sources:
  - id: code
    title: "Canonical public implementation"
    url: https://github.com/Nova-Silicon/AnalogLayoutWorld
    purpose: code
  - id: activity
    title: "Latest reviewed meaningful first-parent checkpoint"
    url: https://github.com/Nova-Silicon/AnalogLayoutWorld/commit/312c3a02635de9b8c74eac00f784a164c1ddbe0b
  - id: licensing
    title: "Software, adapted tasks and third-party licensing scope"
    url: https://github.com/Nova-Silicon/AnalogLayoutWorld/blob/312c3a02635de9b8c74eac00f784a164c1ddbe0b/LICENSING.md
  - id: license
    title: "Apache-2.0 original software license"
    url: https://github.com/Nova-Silicon/AnalogLayoutWorld/blob/312c3a02635de9b8c74eac00f784a164c1ddbe0b/LICENSE
  - id: agent
    title: "Executable model-agent layout harness"
    url: https://github.com/Nova-Silicon/AnalogLayoutWorld/blob/312c3a02635de9b8c74eac00f784a164c1ddbe0b/src/analoglayoutworld_agents/deepseek_harness.py
  - id: evaluation
    title: "DRC, LVS, extraction and layout evaluation"
    url: https://github.com/Nova-Silicon/AnalogLayoutWorld/blob/312c3a02635de9b8c74eac00f784a164c1ddbe0b/src/eda/evaluate.py
  - id: simulation
    title: "Fixed post-layout electrical measurements"
    url: https://github.com/Nova-Silicon/AnalogLayoutWorld/blob/312c3a02635de9b8c74eac00f784a164c1ddbe0b/src/eda/postsim.py
  - id: maintenance-earlier
    title: "December 1 integer-grid power-quality correction"
    url: https://github.com/Nova-Silicon/AnalogLayoutWorld/commit/196877d20a1f448fe5d17aa39dc55f96a0946ea4
---

### Implementation

The model-agent harness operates on analog-layout tasks whose inputs are fixed transistor netlists. The evaluator runs DRC/LVS, extraction and layout-quality checks; the post-simulation module performs fixed electrical measurements. The official repository is owned by Nova-Silicon, supporting the developed-by relation to that organization. [Canonical repository](#source-code) · [Agent harness](#source-agent) · [Evaluator](#source-evaluation) · [Electrical evaluation](#source-simulation).

### Scope and limits

Model-guided physical implementation supports AI Layout. Fixed post-layout electrical measurements support conventional Simulation; AI-produced layout inputs do not make the evaluator model-driven. Fixed input netlists do not establish a separate Design operation. Benchmark checks and scores are bounded evaluations rather than foundry-qualified signoff or independently reproduced circuit performance. [Harness](#source-agent) · [Checks](#source-evaluation) · [Post-simulation](#source-simulation).

Original software is Apache-2.0, but 31 tasks adapted from Analog Design Bench retain CC-BY-NC-4.0 restrictions. Mixed task directories and images preserve the relevant software, content and PDK conditions; the project does not grant blanket commercial rights over the complete benchmark. [Licensing scope](#source-licensing) · [Software license](#source-license).

### Maintenance evidence

Following the November implementation, two December 1 first-parent maintenance checkpoints correct integer-grid quantization in power-quality evaluation at 05:53:20 UTC and revert area-credit/scoring changes at 06:26:41 UTC. This is concrete follow-up but a short record whose two cited maintenance changes occur on the same day; it does not establish a long maintenance cadence. [Earlier correction](#source-maintenance-earlier) · [Latest meaningful checkpoint](#source-activity).

### Development provenance

The inspected evidence does not establish a qualifying credited AI implementation contribution. The runtime agent harness alone does not support a development-provenance label. No model benchmark or EDA campaign was independently rerun. [Implementation](#source-code).

### Selection boundary

The reusable contribution is an executable analog-layout task environment with physical and electrical evaluators. Its licensing split and short maintenance history remain material limits when assessing use beyond the published benchmark. [Evaluation implementation](#source-evaluation) · [Licensing boundaries](#source-licensing).
