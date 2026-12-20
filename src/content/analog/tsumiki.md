---
name: TSUMIKI
aliases: []
description: Local-model analog layout generation and evaluation with a placement/routing API, GDS verification and SKY130 benchmark tasks. Models generate layout programs and receive verification feedback; fixed post-layout ngspice testbenches provide conventional electrical evaluation. Hierarchical assembly is experimental.
scope:
  simulation:
    ai: false
  layout:
    ai: true
access: Apache-2.0 repository code; requires model access or weights, KLayout, relevant PDK data and external verification tools under their own terms.
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
sources:
  - id: code
    title: Canonical TSUMIKI implementation
    url: https://github.com/Keio-CSG/tsumiki
    purpose: code
  - id: activity
    title: Latest meaningful first-parent implementation checkpoint
    url: https://github.com/Keio-CSG/tsumiki/commit/208901a21cfc5fe50357c3208e33139b24e0b39c
  - id: earlier-maintenance
    title: Earlier substantive implementation and maintenance
    url: https://github.com/Keio-CSG/tsumiki/commit/59cdc9c4b74040a30babd28b6469fe6be88d9d8f
  - id: overview
    title: TSUMIKI workflows and operating requirements
    url: https://github.com/Keio-CSG/tsumiki/blob/208901a21cfc5fe50357c3208e33139b24e0b39c/README.md
  - id: license
    title: TSUMIKI source license
    url: https://github.com/Keio-CSG/tsumiki/blob/208901a21cfc5fe50357c3208e33139b24e0b39c/LICENSE
  - id: layout-evaluator
    title: Model-generated layout execution and feedback
    url: https://github.com/Keio-CSG/tsumiki/blob/208901a21cfc5fe50357c3208e33139b24e0b39c/eval/eval_vllm.py
  - id: layout-api
    title: Placement and routing geometry API
    url: https://github.com/Keio-CSG/tsumiki/blob/208901a21cfc5fe50357c3208e33139b24e0b39c/tsumiki/api/layout_api_v2.py
  - id: electrical-evaluator
    title: Fixed post-layout ngspice evaluation
    url: https://github.com/Keio-CSG/tsumiki/blob/208901a21cfc5fe50357c3208e33139b24e0b39c/verifier/electrical.py
relations: []
---

### Scope and limits

Layout is model-driven; Simulation runs fixed post-layout electrical tests. No independent topology-design operation is assigned. Public SKY130 code does not independently establish advertised commercial-node transfer results, and hierarchical assembly remains experimental. Repository licensing does not extend to external weights or commercial PDKs. [Overview](#source-overview) · [License](#source-license).

### Implementation

The evaluator calls an OpenAI-compatible vLLM endpoint, extracts a generated build(c) Python program and executes it through the layout API with grading feedback. Placement/routing geometry and hierarchical assembly are implemented; electrical evaluation invokes ngspice on fixed PEX manifests. [Model evaluator](#source-layout-evaluator) · [Layout API](#source-layout-api) · [Electrical evaluator](#source-electrical-evaluator).

### Maintenance evidence

The December 14, 2026 UTC checkpoint adds executable stimuli and blind electrical tasks to the 253-task SKY130 benchmark, rather than replacing the core engine. The earlier December 6, 2026 UTC integration adds hierarchical assembly/evaluation and a frozen harder split after the December 1 initial implementation. These are implementation and benchmark checkpoints, not published GitHub releases. [Benchmark integration](#source-activity) · [Hierarchical follow-through](#source-earlier-maintenance).

### Selection boundary

Executable model-to-layout programs and a hierarchical benchmark distinguish this project from a generic model-tool bridge. Review on December 20, 2026 used source evidence; upstream numerical, model and EDA experiments were not independently rerun. [Implementation](#source-code).
