---
name: "AInalog"
description: "Agent-connected analog workbench for circuit editing and model-authored electrical experiments through separately pinned RNL and SpiceOwl runtimes. The integrated workflow covers stimulus, analysis and acceptance-criteria setup; remote Spectre requires licensed access, and the static demo does not run remote simulations."
scope:
  design:
    ai: true
  simulation:
    ai: true
access: "Public MIT workbench source with separately pinned RNL and SpiceOwl components. Agent workflows require their configured runtime and model access; remote Spectre execution requires licensed infrastructure. The static demonstration does not execute remote simulations."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: https://github.com/AInalog-dev/AInalog
    purpose: code
  - id: activity
    title: "Latest reviewed meaningful first-parent checkpoint"
    url: https://github.com/AInalog-dev/AInalog/commit/561b2c9663d6ec45dc8b9cfb81eb72246910f30b
  - id: readme
    title: "Workbench runtime and access boundaries"
    url: https://github.com/AInalog-dev/AInalog/blob/561b2c9663d6ec45dc8b9cfb81eb72246910f30b/README.md
  - id: license
    title: "MIT software license"
    url: https://github.com/AInalog-dev/AInalog/blob/561b2c9663d6ec45dc8b9cfb81eb72246910f30b/LICENSE
  - id: editing
    title: "Executable schematic source patching"
    url: https://github.com/AInalog-dev/AInalog/blob/561b2c9663d6ec45dc8b9cfb81eb72246910f30b/apps/web/studio/schematic-editor/source-patch.js
  - id: agent
    title: "Circuit-context requests and runtime changes"
    url: https://github.com/AInalog-dev/AInalog/blob/561b2c9663d6ec45dc8b9cfb81eb72246910f30b/apps/web/remote/spiceowl-ai.js
  - id: maintenance-earlier
    title: "December 5 local-library CRUD and workbench integration"
    url: https://github.com/AInalog-dev/AInalog/commit/4f174c795bdfa0b8c116d863c63eabd17d9ff479
  - id: runtime
    title: "Pinned SpiceOwl agent-authored experiment validation"
    url: https://github.com/spiceowl-dev/spiceowl/blob/b8c5fb2404c06902e9b2a047aa0bb37694e95a4d/src/spiceowl/onboarding/agent_tb.py
  - id: runtime-integration
    title: "Pinned SpiceOwl ZCode ACP implementation"
    url: https://github.com/spiceowl-dev/spiceowl/commit/b8c5fb2404c06902e9b2a047aa0bb37694e95a4d
---

### Implementation

The workbench implements schematic source patching and sends circuit-context requests to its agent runtime, then handles resulting changes. Its paired SpiceOwl runtime validates agent-authored experiments, including stimuli, analyses and acceptance criteria. This supported runtime integration is substantive workflow coverage rather than generic transport alone. [Circuit editing](#source-editing) · [Agent bridge](#source-agent) · [Pinned experiment validator](#source-runtime).

### Scope and limits

Model-guided circuit editing supports AI Design; model-authored electrical experiment setup supports AI Simulation. Substantial functionality resides in separately pinned RNL and SpiceOwl components and must not be described as self-contained browser execution. Remote Spectre requires licensed access, and the static demo does not execute remote simulations. Schematic arrangement is Design rather than IC Layout. The README disclaims Cadence/OpenAI affiliation. [Runtime boundary](#source-readme) · [License](#source-license).

### Maintenance evidence

The December 5 first-parent checkpoint implements local-library CRUD and workbench integration. The December 10 checkpoint advances the runtime pin to the inspected SpiceOwl ZCode ACP implementation. Its meaningful contribution is the integrated runtime workflow, not an inference from a dependency version alone. The December 4 GitHub release supplies demonstration videos rather than a software release. [Earlier integration](#source-maintenance-earlier) · [Latest meaningful checkpoint](#source-activity) · [Pinned runtime implementation](#source-runtime-integration) · [Project overview](#source-readme).

### Development provenance

No qualifying credited AI contribution to retained executable code was established in the reviewed evidence. Model-connected runtime features do not establish software-development attribution. No remote solver run or engineering result was independently reproduced. [Canonical implementation](#source-code).
