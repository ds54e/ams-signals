---
name: "eda-agent"
aliases: []
description: "RTL verification and physical-flow assistant combining mutation testing, source and waveform diagnosis, and model-driven LibreLane tuning. Models propose permitted synthesis and physical settings and compare measured results against evidence gates; operation requires configured projects, external EDA tools and model access."
scope:
  synthesis:
    ai: true
  verification:
    ai: true
  layout:
    ai: true
access: "Apache-2.0; requires configured projects, external EDA environments and model access."
addedAt: "2026-12-18"
reviewedAt: "2026-12-18"
relations: []
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/panlong-1/eda-agent"
    purpose: code
  - id: "activity"
    title: "November 1 container-timeout and regression-handling repairs"
    url: "https://github.com/panlong-1/eda-agent/commit/54c5f3337ff49c88fb3cafc5e3131249a80e30f4"
  - id: "earlier-maintenance"
    title: "October 31 configuration-path and LibreLane result repairs"
    url: "https://github.com/panlong-1/eda-agent/commit/372b1d34730c2f760af56c27cd40f46fd3531f42"
  - id: "license"
    title: "Apache-2.0 license"
    url: "https://github.com/panlong-1/eda-agent/blob/54c5f3337ff49c88fb3cafc5e3131249a80e30f4/LICENSE"
  - id: "diagnostic-loop"
    title: "Model-selected diagnostics and evidence gates"
    url: "https://github.com/panlong-1/eda-agent/blob/54c5f3337ff49c88fb3cafc5e3131249a80e30f4/src/eda_agent/agent/loop.py"
  - id: "regression-runner"
    title: "Regression execution and result handling"
    url: "https://github.com/panlong-1/eda-agent/blob/54c5f3337ff49c88fb3cafc5e3131249a80e30f4/src/eda_agent/tools/regress.py"
  - id: "mutation-testing"
    title: "Mutation testing tools"
    url: "https://github.com/panlong-1/eda-agent/blob/54c5f3337ff49c88fb3cafc5e3131249a80e30f4/src/eda_agent/tools/mutate.py"
  - id: "waveform-diagnostics"
    title: "Waveform inspection and diagnosis tools"
    url: "https://github.com/panlong-1/eda-agent/blob/54c5f3337ff49c88fb3cafc5e3131249a80e30f4/src/eda_agent/tools/waves.py"
  - id: "tuning-loop"
    title: "Model-driven synthesis and physical-flow tuning"
    url: "https://github.com/panlong-1/eda-agent/blob/54c5f3337ff49c88fb3cafc5e3131249a80e30f4/src/eda_agent/agent/tuning.py"
  - id: "allowed-settings"
    title: "Permitted synthesis and physical settings"
    url: "https://github.com/panlong-1/eda-agent/blob/54c5f3337ff49c88fb3cafc5e3131249a80e30f4/src/eda_agent/core/knobs.py"
  - id: "synthesis-runner"
    title: "Synthesis execution tool"
    url: "https://github.com/panlong-1/eda-agent/blob/54c5f3337ff49c88fb3cafc5e3131249a80e30f4/src/eda_agent/tools/synth.py"
  - id: "physical-flow"
    title: "Copied physical-flow execution"
    url: "https://github.com/panlong-1/eda-agent/blob/54c5f3337ff49c88fb3cafc5e3131249a80e30f4/src/eda_agent/tools/flow.py"
  - id: "librelane-backend"
    title: "LibreLane execution and result interpretation"
    url: "https://github.com/panlong-1/eda-agent/blob/54c5f3337ff49c88fb3cafc5e3131249a80e30f4/src/eda_agent/tools/backends/librelane.py"
---

### Scope and limits

eda-agent requires configured projects, external EDA environments and model access. RTL and source inspection are read-only and do not establish an independent Design stage. The public implementation is Apache-2.0-licensed. [Diagnostic loop](#source-diagnostic-loop) · [License](#source-license).

### Implementation

The model selects diagnostic and test operations, interprets failures and must satisfy evidence gates. Regression execution, mutation testing and source/waveform investigation support AI Verification. [Diagnostic loop](#source-diagnostic-loop) · [Regression runner](#source-regression-runner) · [Mutation testing](#source-mutation-testing) · [Waveform diagnostics](#source-waveform-diagnostics).

The tuning loop proposes permitted synthesis-strategy, ABC and resource-sharing settings, as well as placement, buffering, routing and CTS settings. It executes copied LibreLane flows and compares measured results, providing model-driven Synthesis and Layout operations within the allowed configuration space. [Tuning loop](#source-tuning-loop) · [Allowed settings](#source-allowed-settings) · [Synthesis runner](#source-synthesis-runner) · [Physical flow](#source-physical-flow) · [LibreLane backend](#source-librelane-backend).

### Maintenance evidence

The November 1, 2026 first-parent checkpoint repairs process timeouts so they kill named Docker containers and corrects regression handling. Work on October 31, 2026 canonicalized symlink paths in configuration comparisons and improved LibreLane result interpretation and tests. These fixes show follow-through within a history concentrated in late October and early November, rather than a long maintenance record. No November–December 2026 tagged release was verified. [November repairs](#source-activity) · [October follow-up](#source-earlier-maintenance).

### Development provenance

The reviewed credits and disclosures did not establish a credited, retained executable AI contribution. Runtime model decisions do not themselves establish AI-assisted development. [Canonical implementation](#source-code).

### Selection boundary

Selection rests on implemented evidence-gated verification and bounded tuning of real synthesis and physical flows, followed by execution and result-handling repairs. No upstream EDA, model or end-to-end experiment was reproduced. No source-grounded relation to an existing Golden Company was established. [Canonical project](#source-code).
