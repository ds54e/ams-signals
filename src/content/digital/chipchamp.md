---
name: "Chipchamp"
aliases: []
description: "Runtime RTL agent combining design editing, simulation/formal diagnosis, synthesis-strategy exploration and physical timing/PPA analysis. Model-driven decisions use measured tool evidence across these stages; execution depends on installed EDA tools, suitable PDKs and a model backend."
scope:
  design:
    ai: true
  synthesis:
    ai: true
  verification:
    ai: true
  layout:
    ai: true
access: "AGPL-3.0-only Python source requiring Python 3.11+ and a supported hosted or local model backend. Workflows require the corresponding simulator/formal and synthesis tools, such as Icarus Verilog, Verilator and Yosys, with OpenROAD and suitable platform/PDK data for physical design. Optional commercial adapters require their own tool installations and licenses."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: "code"
    title: "Canonical Chipchamp repository"
    url: "https://github.com/riadhbenabdelhamid/chipchamp"
    purpose: code
  - id: "architecture"
    title: "Chipchamp architecture and implementation map"
    url: "https://github.com/riadhbenabdelhamid/chipchamp/blob/main/docs/ARCHITECTURE.md"
    purpose: official
  - id: "metadata"
    title: "Chipchamp Python prerequisites and AGPL-3.0-only metadata"
    url: "https://github.com/riadhbenabdelhamid/chipchamp/blob/main/pyproject.toml"
  - id: "license"
    title: "Chipchamp GNU Affero General Public License text"
    url: "https://github.com/riadhbenabdelhamid/chipchamp/blob/main/LICENSE"
  - id: "ppa-playbook"
    title: "Chipchamp agent playbooks connecting PPA evidence to optimization"
    url: "https://github.com/riadhbenabdelhamid/chipchamp/blob/main/chipchamp/agent/playbooks.py"
  - id: "physical-tools"
    title: "Chipchamp implemented physical-design tools"
    url: "https://github.com/riadhbenabdelhamid/chipchamp/blob/main/chipchamp/tools/pd_tools.py"
  - id: "activity"
    title: "Revise agent execution limits and preserve child-agent reports"
    url: "https://github.com/riadhbenabdelhamid/chipchamp/commit/67ff1f590ca3cbcd622d6fd4fa19c32b36222108"
  - id: "maintenance-earlier"
    title: "Implement bounded mutation testing for changed RTL"
    url: "https://github.com/riadhbenabdelhamid/chipchamp/commit/4e102cb5def6068dae40af831251feda8028cbd2"
---

### Scope and limits

Design covers RTL editing; Verification covers simulation/formal diagnosis and test work. Synthesis covers strategy exploration, while Layout covers physical timing and PPA analysis with subsequent optimization decisions. Available operations depend on installed tools, platform data and model access; an agent report alone does not establish a verified or signed-off design. [Architecture](#source-architecture) · [Project setup](#source-code).

### Implementation

The runtime model loop selects operations and diagnoses evidence across the design workflow. PPA playbooks connect measured outcomes to optimization choices, and physical-tool implementations expose backend operations. This supports AI in all four stages through model-driven decisions and diagnosis; underlying synthesis, simulation and place-and-route engines remain conventional. [PPA playbooks](#source-ppa-playbook) · [Physical tools](#source-physical-tools) · [Agent architecture](#source-architecture).

### Maintenance evidence

The October 9, 2026 change implements bounded mutation testing for changed RTL, including execution and reporting infrastructure. The November 29, 2026 change revises agent execution limits and preserves child-agent reports and transcripts across loop and orchestration code. These separate verification and execution changes show continued development on the reviewed first-parent default-branch history; dates use UTC committer dates. [Mutation testing](#source-maintenance-earlier) · [Agent execution change](#source-activity).

### Development provenance

The reviewed sources do not establish a credited AI code contribution retained in Chipchamp itself, so no development badge is assigned. Its runtime agents and model-directed RTL work do not establish the provenance of the platform's executable code. [Project implementation](#source-code) · [Reviewed agent change](#source-activity).

### Selection boundary

The contribution is an RTL agent integrating verification evidence with synthesis and physical-design optimization. Project metadata specifies AGPL-3.0-only and Python 3.11+, alongside the repository license text. The review did not execute the EDA/model workflows or reproduce verification coverage, PPA improvements or physical results. [Metadata](#source-metadata) · [License](#source-license) · [Workflow implementation](#source-architecture).
