---
name: 'Quantum Metal'
aliases: ['Qiskit Metal', 'qiskit-metal']
description: "Python framework for superconducting circuit components, chip layout, routing, GDS export and electromagnetic analysis. Optional model-hosted skills guide frequency planning, physical layout and simulation setup; external solver and model access depend on the selected workflow."
scope:
  design:
    ai: true
  simulation:
    ai: true
  layout:
    ai: true
access: "Apache-2.0 Python implementation; the core supports headless use, with optional GUI and solver dependencies. Ansys workflows require PyAEDT and a licensed AEDT installation; open solver paths require their own meshing and solver packages. Runtime AI requires a compatible model host and access to the model."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
relations:
  - { company: ibm, kind: developed-by, source: ibm-origin }
sources:
  - id: code
    title: "Canonical Quantum Metal repository"
    url: "https://github.com/qiskit-community/qiskit-metal"
    purpose: code
  - id: official
    title: "Quantum Metal project documentation"
    url: "https://qiskit-community.github.io/qiskit-metal/"
    purpose: official
  - id: chip-design
    title: "Released v0.10.2 model-hosted chip-design skill"
    url: "https://github.com/qiskit-community/qiskit-metal/blob/v0.10.2/.claude/skills/chip-design/SKILL.md"
  - id: chip-simulation
    title: "Released v0.10.2 model-hosted chip-simulation skill"
    url: "https://github.com/qiskit-community/qiskit-metal/blob/v0.10.2/.claude/skills/chip-simulation/SKILL.md"
  - id: ibm-origin
    title: "Project statement of IBM origins and community maintenance"
    url: "https://github.com/qiskit-community/qiskit-metal/blob/aff87e59e2b2fbf015e6a7e43fa4409ce5e6563d/README.md"
  - id: license
    title: "Apache-2.0 license"
    url: "https://github.com/qiskit-community/qiskit-metal/blob/aff87e59e2b2fbf015e6a7e43fa4409ce5e6563d/LICENSE.txt"
  - id: activity
    title: "PyAEDT 1.x renderer argument and lumped-port compatibility repairs"
    url: "https://github.com/qiskit-community/qiskit-metal/commit/e91a36b998853a1be35d1ed4cca69bde5cfdc219"
  - id: maintenance-earlier
    title: "KLayout handoff and three electrical-analysis repairs"
    url: "https://github.com/qiskit-community/qiskit-metal/commit/e6d98b15020432bdc2d3bb1daa76bc156b448ef1"
---

### Scope and limits

Design, Simulation and Layout include optional runtime AI through the released v0.10.2 skills. The chip-design skill guides frequency plans, component choices, floorplans and routing. The chip-simulation skill guides solver choice, boundary conditions, meshing, convergence and interpretation. These stage-specific decisions connect to implemented operations; conventional component generation and numerical solvers remain part of the workflow. [Chip-design skill](#source-chip-design) · [Chip-simulation skill](#source-chip-simulation).

### Implementation

Parameterized superconducting components and routing connect circuit construction to chip geometry, GDS export and electromagnetic analysis. Headless operation is supported, while GUI and solver paths have optional dependencies. Ansys integrations require separately licensed solver access; the project's Apache-2.0 license covers its own implementation. [Repository](#source-code) · [Documentation](#source-official) · [License](#source-license).

### Maintenance evidence

The November 15, 2026 checkpoint adds KLayout handoff and repairs three electrical-analysis paths. The November 25, 2026 checkpoint fixes renderer calls for PyAEDT 1.x, including accepted argument names and lumped-port handling. Both are verified first-parent checkpoints on `main`; the dates are UTC committer dates rather than confirmed landing timestamps. [Earlier integration](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The IBM relation records the project's stated historical development origin; current maintenance is community-led. Runtime model-hosted skills do not establish AI authorship of the software. The reviewed evidence does not verify a credited executable AI contribution retained in the project, so development provenance remains unclassified. [IBM-origin statement](#source-ibm-origin) · [Runtime skill boundary](#source-chip-design).

### Selection boundary

The reusable contribution is a component-to-chip superconducting circuit workflow with layout and analysis integrations. Optional AI coverage depends on the released skills and a configured model host, not merely the presence of an agent interface. Design, solver and model-hosted workloads were not independently executed for this article. [Project workflow](#source-official) · [Simulation decisions](#source-chip-simulation).
