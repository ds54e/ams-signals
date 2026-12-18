---
name: "AgentPIC"
aliases: []
description: "Typed photonic design compiler that flattens circuit representations, tunes parameters, runs SAX scattering-matrix simulation and generates GDSFactory routes with independent pin/geometry LVS. Explicit pass/fail/not_run results and model-source tracking expose verification boundaries; compact-model validity limits accuracy, and some measured-data comparisons remain inconclusive."
scope:
  design:
    ai: false
  simulation:
    ai: false
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is co-credited, with a Claude session link, for replacing fixed layer assumptions with PDK-derived executable checks. HEAD blame retains seven attributed lines."
  sources: [development-credit, physical-lvs]
  reviewedAt: '2026-12-18'
access: "MIT public source. Agent-native interfaces are not proof of runtime AI. Stated compact models and validity ranges limit physical accuracy; no foundry signoff or fabrication result is inferred. Some measured-data comparisons explicitly remain inconclusive. Primary workflow is circuit EDA, not bench acquisition."
addedAt: '2026-12-18'
reviewedAt: '2026-12-18'
relations: []
sources:
  - id: code
    title: "Canonical public implementation"
    url: https://github.com/xiaoyuy2906/AgentPIC
    purpose: code
  - id: license
    title: "MIT license"
    url: https://github.com/xiaoyuy2906/AgentPIC/blob/dfdf3a42bcc811ed6fd6da7751e246b38b3ceadb/LICENSE
  - id: activity
    title: "December 17 package-manager and runtime compatibility migration"
    url: https://github.com/xiaoyuy2906/AgentPIC/commit/dfdf3a42bcc811ed6fd6da7751e246b38b3ceadb
  - id: earlier-maintenance
    title: "October 20 automatic routing and independent LVS checks"
    url: https://github.com/xiaoyuy2906/AgentPIC/commit/a74e9a75e1ba9f2a9048c0505bb58ffc2cfefd38
  - id: circuit-compiler
    title: "Typed photonic circuit compiler"
    url: https://github.com/xiaoyuy2906/AgentPIC/blob/dfdf3a42bcc811ed6fd6da7751e246b38b3ceadb/core/src/compiler.ts
  - id: hierarchy
    title: "Circuit hierarchy flattening"
    url: https://github.com/xiaoyuy2906/AgentPIC/blob/dfdf3a42bcc811ed6fd6da7751e246b38b3ceadb/core/src/hierarchy.ts
  - id: numerical-tuning
    title: "Bounded numerical tuning"
    url: https://github.com/xiaoyuy2906/AgentPIC/blob/dfdf3a42bcc811ed6fd6da7751e246b38b3ceadb/core/src/tuning.ts
  - id: backend-dispatch
    title: "Python backend worker dispatch"
    url: https://github.com/xiaoyuy2906/AgentPIC/blob/dfdf3a42bcc811ed6fd6da7751e246b38b3ceadb/core/src/backends.ts
  - id: sax-simulation
    title: "SAX wavelength-dependent circuit simulation"
    url: https://github.com/xiaoyuy2906/AgentPIC/blob/dfdf3a42bcc811ed6fd6da7751e246b38b3ceadb/src/agentpic/backends/circuit.py
  - id: layout-routing
    title: "GDSFactory single and bundled routing"
    url: https://github.com/xiaoyuy2906/AgentPIC/blob/dfdf3a42bcc811ed6fd6da7751e246b38b3ceadb/src/agentpic/backends/layout.py
  - id: physical-lvs
    title: "Independent physical connectivity and PDK-derived LVS checks"
    url: https://github.com/xiaoyuy2906/AgentPIC/blob/dfdf3a42bcc811ed6fd6da7751e246b38b3ceadb/src/agentpic/lvs.py
  - id: development-credit
    title: "Claude-credited PDK-derived layer checks"
    url: https://github.com/xiaoyuy2906/AgentPIC/commit/216e561219f044a64faa5e01d0b534b28a61ccc9
---

### Scope and limits

AgentPIC implements conventional Design, Simulation and Layout operations; agent-oriented interfaces alone do not establish runtime AI. Compact-model assumptions and validity ranges constrain physical accuracy, and some measured-data comparisons remain explicitly inconclusive. No foundry signoff or fabrication result is established. Its primary workflow is circuit EDA rather than bench acquisition, and no EDA or model run was independently reproduced. [Implementation](#source-code) · [Circuit simulation](#source-sax-simulation) · [Physical checks](#source-physical-lvs) · [MIT license](#source-license).

### Implementation

The typed compiler processes user-authored circuit representations, flattens hierarchy and orchestrates bounded numerical tuning. No model agent was established in this path. Backend dispatch starts a Python worker, which calls `sax.circuit` to produce a wavelength-dependent scattering matrix. [Compiler](#source-circuit-compiler) · [Hierarchy](#source-hierarchy) · [Tuning](#source-numerical-tuning) · [Worker dispatch](#source-backend-dispatch) · [SAX backend](#source-sax-simulation).

The layout backend invokes GDSFactory `route_single` and `route_bundle`. A separate LVS implementation re-extracts physical connectivity for pin and geometry checks. Explicit `pass`, `fail` and `not_run` results and model-source tracking distinguish completed checks from unexecuted work. [Routing backend](#source-layout-routing) · [Independent LVS](#source-physical-lvs) · [Public implementation](#source-code).

### Maintenance evidence

The October 20, 2026 checkpoint adds automatic single and bundled routing with independent physical-pin and LVS checks. On December 17, 2026, a merge integrates recovered December 15, 2026 work, followed by the reviewed first-parent package-manager migration. That migration updates executable runtime and capability paths as well as CI; it is tooling compatibility work, not a new physics feature. [Earlier routing work](#source-earlier-maintenance) · [Latest compatibility checkpoint](#source-activity).

No published GitHub release was established at review; the activity checkpoint is a commit. [Public repository](#source-code).

### Development provenance

Claude Opus 5.5 is co-credited, with a Claude session link, for replacing fixed layer assumptions with PDK-derived executable checks. Seven attributed lines remain in the LVS implementation at the reviewed head, supporting AI-ASSISTED development without changing the conventional runtime classifications. [Credited contribution](#source-development-credit) · [Retained checks](#source-physical-lvs).

### Selection boundary

The project joins typed photonic design compilation with a SAX/GDSFactory pipeline and independent physical checks. Model-source tracking and explicit check outcomes make the verification boundary inspectable, while compact-model limits and inconclusive comparisons remain visible. [Compiler](#source-circuit-compiler) · [Simulation](#source-sax-simulation) · [Physical checks](#source-physical-lvs).
