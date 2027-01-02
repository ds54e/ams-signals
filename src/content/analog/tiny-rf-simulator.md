---
name: "Tiny RF Simulator"
description: "Interactive RF signal-chain simulator for cascaded amplifiers, filters, mixers, antennas and ADCs with mismatch-aware S-parameters, elliptic/PFB filter synthesis, ADC decimation/aliasing, mixer spurs/LO phase noise, amplifier AM-PM, deterministic Test Flow/planner optimization and a deterministic agent/MCP API. Model-based budgets and measured Requirements readouts remain component-level estimates rather than EM extraction or transistor-level signoff."
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: "assisted"
developmentEvidence:
  summary: "A merged commit credits Claude Code for coherent combination of duplicate-frequency tones. The shared phasor-summing helper and its power-meter use remain in the reviewed master branch."
  sources: ["credited-code", "retained-code", "meter-code"]
  reviewedAt: "2026-11-15"
access: "Apache-2.0 source and desktop releases. Source builds use C++20/CMake, OpenGL, Dear ImGui/ImPlot, GLFW and other separately licensed dependencies. SNR budget verdicts depend on component models, a configured input level and noise bandwidth; they are not measured SNR verification."
addedAt: "2026-11-15"
reviewedAt: "2027-01-02"
sources:
  - id: "code"
    title: "Canonical Tiny RF Simulator repository"
    url: "https://github.com/striderZA/Tiny-RF-Simulator"
    purpose: "code"
  - id: "readme"
    title: "Reviewed RF-chain simulator and agent interface overview"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/blob/eb01d80220ef840a51a6820a842b257db74ca3db/README.md"
  - id: "activity"
    title: "November 12 integrated SNR limits and budget calculation"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/commit/3167a43baa63277d937f67dc4c63842e248980ee"
  - id: "snr-limits"
    title: "Merged SNR PR and budget-only measurement boundary"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/pull/376"
  - id: "budget-code"
    title: "Retained kTB, cumulative noise figure and SNR calculation"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/blob/eb01d80220ef840a51a6820a842b257db74ca3db/app/src/rf_budget_cascade.cpp"
  - id: "oob-change"
    title: "Separate integrated out-of-band suppression feature and tests"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/commit/80959d1a4eb0a7caf24480b877d42da75812df2f"
  - id: "credited-code"
    title: "Claude Code credited duplicate-tone correctness implementation"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/commit/0a3dca3f1323a50a5479292368900d75f33c412b"
  - id: "retained-code"
    title: "Retained coherentToneWatts phasor implementation"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/blob/eb01d80220ef840a51a6820a842b257db74ca3db/common/spectrum.h"
  - id: "meter-code"
    title: "Current power-meter use of coherentToneWatts"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/blob/eb01d80220ef840a51a6820a842b257db74ca3db/power_meter/src/power_meter_engine.cpp"
  - id: "agent-skill"
    title: "MCP operation workflow and conventional model-prediction boundary"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/blob/eb01d80220ef840a51a6820a842b257db74ca3db/.agents/skills/using-rf-sim-mcp/SKILL.md"
  - id: "release"
    title: "Tiny RF Simulator v0.31.1, November 12, 2026"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/releases/tag/v0.31.1"
  - id: "build"
    title: "C++20 build requirements and third-party dependencies"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/blob/eb01d80220ef840a51a6820a842b257db74ca3db/CMakeLists.txt"
  - id: "license"
    title: "Apache License 2.0"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/blob/eb01d80220ef840a51a6820a842b257db74ca3db/LICENSE"
  - id: "release-0-37-0"
    title: "Tiny RF Simulator v0.37.0 release notes"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/releases/tag/v0.37.0"
  - id: "ampm-commit"
    title: "Amplifier AM-PM and temperature/bias selection implementation (PR 678)"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/commit/fc6f7e9937090b4d1cd9ce0d0f63bc705fc7cdc7"
  - id: "maintenance-20270102"
    title: "UI copy-paste, auto-layout and group nesting integration (PR 680)"
    url: "https://github.com/striderZA/Tiny-RF-Simulator/commit/033cdc3bc7033bc313f81812ce16b5902a64cd16"
---

### Implementation

The canonical repository implements modular RF-chain editing and electrical signal/noise evaluation, rather than only illustrative spectra. It is distinct from the catalog's RF libraries and field solvers. Separate integrated changes add out-of-band suppression checks and SNR limits with persistence, validation and executable regression coverage. The October coherent-tone correction is another substantive correctness change. These support ongoing implementation and maintenance rather than a one-off release. [Overview](#source-readme) · [Out-of-band feature](#source-oob-change) · [SNR integration](#source-activity) · [Tone correction](#source-credited-code)

The meaningful first-parent checkpoint is the November 12 SNR merge. The later raw tip is release preparation; reviewed master is identical to v0.31.1. SNR is computed as input level minus thermal noise at the configured bandwidth minus cumulative noise figure. Gain cancels; missing input level produces an incomplete result. The measured Requirements view has no SNR series, so a configured SNR limit leaves that view's overall result incomplete. Upstream test reports were reviewed but not rerun. The history predates GitHub repository creation, so committer dates are not verified public landing times. [Merged PR and boundary](#source-snr-limits) · [Retained calculation](#source-budget-code) · [Release](#source-release)

### Scope and limits

Design covers chain construction, parameter configuration, filter synthesis and deterministic Test Flow/planner optimization; Simulation covers mismatch-aware S-parameter cascades, spectra, ADC decimation/aliasing, mixer spurs and LO phase noise, amplifier AM-PM, antenna TX-RX links, electrical measurements and budget calculations. Model-based here means conventional component equations, not learned inference. The deterministic agent/MCP API and skill describe state-safe tool use and how to verify a budget prediction; they supply an API workflow rather than a substantive model-driven RF-design policy. Neither the bridge nor the word prediction establishes AI Simulation or AI Design. [Calculation](#source-budget-code) · [Agent workflow](#source-agent-skill) · [v0.37.0 release](#source-release-0-37-0)

The project is Apache-2.0; dependencies retain separate terms. Source builds need C++20, CMake, OpenGL and GUI/DSP libraries. RF budgets and Receiver Requirements readouts (including v0.37.0 measured SNR, out-of-band gain and P1dB sweeps) are component-model simulations, not electromagnetic extraction, transistor-level signoff or hardware bench verification. Noise bandwidth is a requirement field rather than analyzer RBW, and SNR requires a specified input level. [License](#source-license) · [Build inputs](#source-build) · [SNR constraints](#source-snr-limits) · [v0.37.0 release](#source-release-0-37-0)

### Maintenance evidence

Active development continued steadily from v0.31.1 (November 12, 2026, checkpoint `3167a43baa63277d937f67dc4c63842e248980ee`) through `v0.37.0` (published 2027-01-02T06:12:45Z), expanding the simulator with mismatch-aware S-parameter cascades, elliptic and quantized PFB filter synthesis, real-ratio ADC decimation and Nyquist-zone aliasing, mixer spurs and LO phase noise, amplifier AM-PM and temperature/bias selection, antenna TX-RX links, deterministic Test Flow and planner optimization, and a deterministic agent/MCP API. Reviewed January 2, 2027 first-parent checkpoints include `fc6f7e9937090b4d1cd9ce0d0f63bc705fc7cdc7` (2027-01-02T00:38:02Z, PR 678 adding amplifier AM-PM and temperature/bias selection) and the latest reviewed meaningful first-parent checkpoint `033cdc3bc7033bc313f81812ce16b5902a64cd16` (2027-01-02T02:56:08Z, PR 680 adding UI copy-paste, auto-layout and group nesting). Upstream tests and releases were inspected without rebuilding or executing simulations locally. [Latest meaningful checkpoint](#source-maintenance-20270102) · [AM-PM commit](#source-ampm-commit) · [v0.37.0 release](#source-release-0-37-0) · [Earlier SNR checkpoint](#source-activity) · [Earlier v0.31.1 release](#source-release)

### Development provenance

The October 22 integrated commit directly credits Claude Code, including the Anthropic noreply identity, for executable duplicate-tone corrections and tests. It adds coherent RMS phasor summation and cancellation handling, shared by the analyzer and meter. The helper and meter call remain in current master. This supports AI-assisted development for that contribution; ambiguous generic agent names are not needed as evidence. [Attributed diff](#source-credited-code) · [Retained helper](#source-retained-code) · [Current caller](#source-meter-code)
