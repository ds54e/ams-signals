---
name: "Masala-CHAI"
description: "Reconstructs SPICE netlists from schematic images using component detection and multimodal connectivity reasoning. Its V2 agent loop revises candidates from judge feedback and can author analysis directives and use ngspice results to diagnose them, with model endpoints and simulator setup supplied separately."
scope:
  design:
    ai: true
  simulation:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Cursor-credited implementation introduced the agents_v2 refinement pipeline, including component/connectivity/netlist agents and judge-driven conflict resolution. The current code retains the judge and pipeline modules."
  sources: ["development-audit-implementation", "development-audit-retained"]
  reviewedAt: "2026-10-12"
access: "Python, object-detection weights and multimodal LLM access; install ngspice for actual simulation feedback."
addedAt: "2026-09-05"
reviewedAt: "2026-11-24"
sources:
  - id: "paper"
    title: "Masala-CHAI: A Large-Scale SPICE Netlist Dataset for Analog Circuits by Harnessing AI"
    url: "https://arxiv.org/abs/2411.14299"
    purpose: "paper"
  - id: "code"
    title: "Public project implementation"
    url: "https://github.com/jitendra-bhandari/Masala-CHAI"
    purpose: "code"
  - id: "agents-v2-workflow-py"
    title: "V2 feedback and revision loop"
    url: "https://github.com/jitendra-bhandari/Masala-CHAI/blob/fc61c0404f45e5385bc0159d834544bb148643de/agents_v2/workflow.py"
  - id: "agents-v2-agents-netlist-agent-py"
    title: "SPICE generation and optional ngspice execution"
    url: "https://github.com/jitendra-bhandari/Masala-CHAI/blob/fc61c0404f45e5385bc0159d834544bb148643de/agents_v2/agents/netlist_agent.py"
  - id: "readme-md"
    title: "V2 release and dataset availability"
    url: "https://github.com/jitendra-bhandari/Masala-CHAI/blob/fc61c0404f45e5385bc0159d834544bb148643de/README.md"
  - id: "development-audit-implementation"
    title: "Reviewed AI-attributed implementation"
    url: "https://github.com/jitendra-bhandari/Masala-CHAI/commit/39c153aefe6780db6291bd72a3ed73fc088f1183"
  - id: "development-audit-retained"
    title: "Retained implementation at the reviewed repository head"
    url: "https://github.com/jitendra-bhandari/Masala-CHAI/blob/fc61c0404f45e5385bc0159d834544bb148643de/agents_v2/agents/judge_agent.py"
  - id: "meaningful-implementation"
    title: "Reviewed substantive implementation or technical maintenance"
    url: "https://github.com/jitendra-bhandari/Masala-CHAI/commit/c112eda98baa5c5fdfa6dbbed0c3f27a48765c1b"
---

### Scope

The current V2 code corrects component detections, infers connectivity, generates netlists and revises them using judge feedback, including simulation logs when ngspice is installed. It emits netlists and structured processing records suitable for dataset construction. This is schematic reconstruction, distinct from EEschematic's reverse netlist-to-diagram direction. [Workflow](#source-agents-v2-workflow-py) · [Netlist agent](#source-agents-v2-agents-netlist-agent-py)

### Version and simulation boundaries

The paper's 7,500-schematic corpus and downstream model results predate V2; the current README still says the updated dataset will be available later. Do not claim that the complete refreshed corpus is downloadable. The V2 netlist runner marks a missing-ngspice path successful while logging that simulation was skipped. Simulation is retained for the implemented V2 log/diagnosis loop when ngspice runs; a skipped run is not electrical verification. [Paper](#source-paper) · [Release state](#source-readme-md) · [Runner](#source-agents-v2-agents-netlist-agent-py)

### Scope classification

Schematic-image interpretation and SPICE reconstruction are central. Optional ngspice logs provide feedback to the V2 revision loop; a skipped simulator path is not a successful electrical check. [Reviewed source](#source-readme-md).

Multimodal agents reconstruct connectivity and netlists, giving AI Design. The V2 LLM judge explicitly consumes optional simulation logs and returns diagnosis/revision feedback, giving AI Simulation; missing-ngspice runs still do not establish electrical validation. [V2 judge and simulation feedback](#source-agents-v2-workflow-py).

### Development provenance

The attributed diff implements executable agent orchestration, stage-specific refinement, judging and conflict handling across the v2 package. It establishes executable software implementation independently of using LLMs to generate or inspect circuit netlists at runtime. The reviewed implementation checkpoint is c112eda, the merge of pull request #11 from the jitendra-bhandari/subhash branch; cosmetic and automated commits do not establish freshness. [Reviewed checkpoint](#source-meaningful-implementation) [Implementation](#source-development-audit-implementation) · [Retained code](#source-development-audit-retained)
