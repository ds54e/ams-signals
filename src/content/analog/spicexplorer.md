---
name: "SpiceXplorer"
aliases: ["Analog-DB", "analog-db"]
description: "Analog circuit database and Python platform for gm/ID sizing, numerical and Bayesian optimization, SPICE evaluation and parameterized layout, with agent-guided schematic/layout co-design. The published source uses PolyForm Noncommercial terms; live SPICE is opt-in, and physical or EM workflows require their separate tools and PDK setup."
scope:
  design:
    ai: true
  simulation:
    ai: false
  layout:
    ai: true
  aiDevelopment: "assisted"
developmentEvidence:
  summary: "The September 1 EM-verification contribution credits Claude Opus and adds net extraction, openEMS S-parameter orchestration and SPICE-model export with tests. The reviewed diff establishes AI-assisted implementation of this analysis subsystem."
  sources: ["activity", "em-implementation"]
  reviewedAt: "2026-10-01"
access: "Source-available under PolyForm Noncommercial 1.0.0; the maintainer directs commercial users to separate licensing. Python tools, Studio, the circuit database and agent definitions are public. Live SPICE is opt-in; physical, EM and licensed Spectre paths require their own tools and PDK setup."
addedAt: "2026-10-01"
reviewedAt: "2026-11-24"
sources:
  - id: "code"
    title: "Canonical SpiceXplorer public release repository"
    url: "https://github.com/MacAnalog/spicexplorer-release"
    purpose: "code"
  - id: "paper"
    title: "Analog-DB: An Agent-First Analog Integrated Circuit Database, From Blocks to Systems"
    url: "https://arxiv.org/abs/2609.01286"
    purpose: "paper"
  - id: "readme"
    title: "Released components, execution setup and noncommercial-use boundary"
    url: "https://github.com/MacAnalog/spicexplorer-release/blob/7932a92ff0b8ebe8b341271cdd7549fb378efeb3/README.md"
  - id: "database"
    title: "Versioned circuit registry and tiered verification harness"
    url: "https://github.com/MacAnalog/spicexplorer-release/blob/263d0322f8900dc331536fbbe6c0e804514fc454/analog-db/README.md"
  - id: "bayesian"
    title: "Ax Gaussian-process candidate proposal implementation"
    url: "https://github.com/MacAnalog/spicexplorer-release/blob/263d0322f8900dc331536fbbe6c0e804514fc454/platform/packages/spicexplorer/src/spicexplorer/optimization/stochastic/bayesian_ax.py"
  - id: "platform"
    title: "Optimization, simulation backends and layout-in-the-loop contract"
    url: "https://github.com/MacAnalog/spicexplorer-release/blob/263d0322f8900dc331536fbbe6c0e804514fc454/platform/packages/spicexplorer/README.md"
  - id: "agent-kit"
    title: "Released layout agents and gm/ID sizing skills"
    url: "https://github.com/MacAnalog/spicexplorer-release/blob/263d0322f8900dc331536fbbe6c0e804514fc454/.claude/README.md"
  - id: "codesign-agent"
    title: "Generator repair and schematic/layout co-design agent workflow"
    url: "https://github.com/MacAnalog/spicexplorer-release/blob/263d0322f8900dc331536fbbe6c0e804514fc454/.claude/agents/layout-schematic-codesign.md"
  - id: "physical"
    title: "DRC, LVS, PEX and post-layout simulation runners and limits"
    url: "https://github.com/MacAnalog/spicexplorer-release/blob/263d0322f8900dc331536fbbe6c0e804514fc454/platform/packages/spicexplorer-signoff/README.md"
  - id: "em-implementation"
    title: "OpenEMS verification and SPICE-model export implementation"
    url: "https://github.com/MacAnalog/spicexplorer-release/blob/06cd92dc1d56715cc064b2a39affa309311ccd5f/platform/packages/spicexplorer-layout/src/spicexplorer_layout/em.py"
  - id: "activity"
    title: "Attributed EM-verification implementation and tests, September 1, 2026"
    url: "https://github.com/MacAnalog/spicexplorer-release/commit/06cd92dc1d56715cc064b2a39affa309311ccd5f"
  - id: "review-20261011-1"
    title: "Platform/database refresh"
    url: "https://github.com/MacAnalog/spicexplorer-release/commit/da9cdabc82c9cb82691774a9ccb526ce999c3b8e"
  - id: "review-20261011-2"
    title: "Second worked design"
    url: "https://github.com/MacAnalog/spicexplorer-release/commit/f6f3f92246cc4dbe2763155b375c34aeec7dd39d"
  - id: "review-20261011-3"
    title: "Capless LDO collateral"
    url: "https://github.com/MacAnalog/spicexplorer-release/blob/f6f3f92246cc4dbe2763155b375c34aeec7dd39d/analog-db/circuits/ldo_010_capless_lowiq/README.md"
  - id: "license"
    title: "PolyForm Noncommercial 1.0.0 terms at the reviewed release head"
    url: "https://github.com/MacAnalog/spicexplorer-release/blob/7932a92ff0b8ebe8b341271cdd7549fb378efeb3/LICENSE"
  - id: "license-integration"
    title: "Root license and explicit commercial-use guidance"
    url: "https://github.com/MacAnalog/spicexplorer-release/commit/7932a92ff0b8ebe8b341271cdd7549fb378efeb3"
---

### Inclusion and project boundary

The public release repository packages the circuit database, Python tools, Studio front end and agent kit together, so one catalog entry covers SpiceXplorer and its Analog-DB component. Analog-DB's September 1, 2026 paper establishes concrete methods and schematic-level evaluation; it is not a publication validating every platform or physical-flow capability. Public source independently supports those additional operations. [Project](#source-readme) · [Database](#source-database) · [Paper](#source-paper)

The database distinguishes verifiable circuits from upstream-pointer reference records whose deeper electrical tiers are skipped. Its current README and paper give different corpus counts, so no single count is presented as the current total. Imported AnalogGym references do not make the entire project a duplicate of AnalogGym: the platform adds process-neutral representations, parameter binding, reusable measurement infrastructure and optimization/co-design workflows. [Database contract](#source-database) · [Platform](#source-platform)

### Scope classification

Design includes deterministic gm/ID lookup sizing and numerical optimizers, which do not alone justify an AI prefix. The optional Ax backend explicitly proposes candidates using a Gaussian-process surrogate; released sizing and co-design agent workflows also make model-driven design decisions. Those implemented paths support AI Design. The surrogate changes candidate proposal while sharing the conventional SPICE evaluation/scoring loop, so Simulation remains unprefixed. Dormant reinforcement-learning code is not counted as an active capability. [Bayesian implementation](#source-bayesian) · [Supported optimizers](#source-platform) · [Agent kit](#source-agent-kit)

AI Layout follows the released agent workflow that writes or repairs a parameterized generator, selects its search bounds and responds to measured results. The platform runs the underlying build, DRC, LVS, PEX and post-layout benches. These operations cover physical implementation without implying complete foundry sign-off; density/antenna checks and some second-opinion runners are outside the documented package coverage. [Co-design workflow](#source-codesign-agent) · [Physical runners](#source-physical)

### Activity and development provenance

The September 1 EM-verification contribution extracts named nets from GDS, orchestrates the PDK's openEMS workflow and exports a fitted SPICE subcircuit. It is an optional verification lane outside the optimizer loop. Its handling of near-passive fits requires explicit warnings and checking the spliced deck's operating point, so the catalog does not imply guaranteed passivity or independently reproduced results. The activity snapshot's later meaningful checkpoint is the October 10 worked-design and execution update. [EM contribution](#source-activity) · [Implementation](#source-em-implementation) · [Recorded meaningful update](#source-review-20261011-2)

The September 1 EM-verification commit credits Claude Opus and introduces the actual analysis pipeline with configuration and tests. The diff supports AI-ASSISTED for this subsystem, without attributing upstream simulator code to the contribution. [Attributed implementation](#source-activity) · [Retained subsystem](#source-em-implementation)

### Current implementation and operating boundaries

The October 9 integration refreshes the database, packages and Studio and adds capless-LDO collateral. October 10 adds a pinned 250 Hz fourth-order fully differential IHP SG13G2 filter/AFE design example alongside the PAM-4 driver, and changes notebook/report storage into executable Python plus plain data. The reviewed implementation checkpoint f6f3f92 also adds a Docker Hub pull retry and stores notebooks and recorded outputs as Python, not HTML or ipynb. [Platform/database refresh](#source-review-20261011-1) · [Second worked design](#source-review-20261011-2) · [Capless LDO collateral](#source-review-20261011-3)

The filter is a separately pinned submodule. Its parent-repository README establishes the link and release integration, not a new independently reproduced success rate. Existing AI Design / Simulation / AI Layout already covers this flow; no automatic stage expansion is warranted.

The October 26 root license and current README identify the published project as source-available under PolyForm Noncommercial 1.0.0. The maintainer's guidance excludes commercial use, including business R&D and evaluation, and points to separate commercial licensing. Third-party circuits, corpora and PDK material retain their own terms. The catalog includes public implementations with differing access conditions; this entry must not present SpiceXplorer as an unrestricted open-source tool. [License](#source-license) · [Maintainer guidance](#source-readme) · [License integration](#source-license-integration)

The default application starts with replay/cached data. Live ngspice is explicitly enabled through the documented container or native setup; the EM image is a separate optional build. Public examples and agent definitions provide inspectable workflows, while model access, external tools and project-specific verification remain necessary for a new design. [Execution setup](#source-readme)
