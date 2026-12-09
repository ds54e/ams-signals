---
name: "NVIDIA Quantum Calibration Agent Blueprint"
aliases: ["Quantum Calibration Agent Blueprint", "QCA"]
description: "Reference agent implementation for executing quantum-calibration workflows and interpreting experiment plots with vision-language models. It provides workflow validation and result storage; physical instrument control and acquisition require separately supplied experiment scripts, compatible hardware and configured model-provider access."
scope:
  analysis: { ai: true }
  test: { ai: true }
access: "Apache-2.0; requires Python 3.11 or later and supported model-provider access, including credentials where required. The web UI also requires Node.js and npm; physical calibration requires user-supplied experiment scripts, their drivers and compatible quantum hardware."
addedAt: '2026-12-09'
reviewedAt: '2026-12-09'
relations:
  - company: nvidia
    kind: organization-named-in-source
    source: code
sources:
  - id: code
    title: "Official NVIDIA Quantum Calibration Agent Blueprint repository"
    url: "https://github.com/NVIDIA/Quantum-Calibration-Agent-Blueprint"
    purpose: code
  - id: experiment-scripts
    title: "Experiment-script integration and result interface"
    url: "https://github.com/NVIDIA/Quantum-Calibration-Agent-Blueprint/blob/main/docs/latest/user-guide/experiments/writing-scripts.mdx"
  - id: activity
    title: "Validate workflows before persistence with backend and regression-test changes"
    url: "https://github.com/NVIDIA/Quantum-Calibration-Agent-Blueprint/commit/f40ceaf4a3c5aea8dcb336941c7ba2276675159f"
  - id: maintenance-earlier
    title: "Fix non-interactive NVIDIA-model execution"
    url: "https://github.com/NVIDIA/Quantum-Calibration-Agent-Blueprint/commit/d5b4e092467cba82c1a9554e37a19874709c6a0b"
---

### Scope and limits

Test covers agent-directed calibration workflows; Analysis covers sending experiment plots to vision-language models for interpretation. Hardware-specific Control and Acquisition depend on separately supplied experiment scripts. The integration guide includes simulated examples, which demonstrate the script interface without establishing physical quantum-device operation. [Canonical implementation](#source-code) · [Experiment-script contract](#source-experiment-scripts).

### Implementation

Experiment scripts expose callable procedures and return structured results, including scalar or array data and plots. The agent coordinates these procedures, stores their results and supports visual interpretation of the returned plots. Workflow validation runs before persistence. Model-provider access and script-specific dependencies are required for the chosen execution path. [Script inputs and outputs](#source-experiment-scripts) · [Validation implementation](#source-activity) · [Setup and model providers](#source-code).

### Maintenance evidence

April 20, 2026 maintenance fixes non-interactive execution with NVIDIA models. The July 30 first-parent change on `main` implements workflow validation before persistence, including backend changes and regression tests. These separate changes maintain executable agent workflows and their stored definitions; dates are UTC committer dates. [Model-execution repair](#source-maintenance-earlier) · [Validation and tests](#source-activity).

### Development provenance

Review did not establish credited AI contributions to retained executable project code. Runtime agent and vision-language-model behavior does not establish AI-development provenance, and no development label is assigned. [Canonical implementation](#source-code) · [Reviewed change](#source-activity).

### Selection boundary

The reusable contribution joins executable calibration orchestration, result storage and visual interpretation. The Company relation records NVIDIA's name on its official repository and makes no stronger development or maintenance-role claim. Review covered public source and maintenance evidence, without physical calibration or independent evaluation of model interpretations. [Official repository and attribution](#source-code) · [Experiment integration](#source-experiment-scripts).
