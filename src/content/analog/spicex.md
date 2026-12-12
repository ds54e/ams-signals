---
name: "SpiceX"
aliases: []
description: "JAX circuit simulator with differentiable transient and AC analysis, component optimization and external-model coupling. Its external ports support coupled impedance matrices during stepwise transient execution; they remain open in DC/AC and are unsupported by the convenience solve_transient path."
scope:
  design: { ai: false }
  simulation: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude Opus 5.5-credited contribution implements circuit elements and differentiable crossing-time detection. The crossing-time implementation in spicex/events.py remains unchanged at the reviewed main head."
  sources: ["ai-change", "crossing-time"]
  reviewedAt: '2026-12-12'
access: "Public Python/JAX source under declared GPL-3.0 terms; no more-specific only/or-later designation was verified. External-model coupling requires the supported stepwise transient API."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical SpiceX implementation"
    url: "https://github.com/SpiceXProject/spicex"
    purpose: code
  - id: official
    title: "SpiceX simulation and optimization documentation"
    url: "https://spicex.readthedocs.io/en/latest/"
    purpose: official
  - id: license
    title: "SpiceX GNU GPL v3 license"
    url: "https://github.com/SpiceXProject/spicex/blob/main/LICENSE"
  - id: activity
    title: "December 3 differentiable external ports and coupled impedance matrices"
    url: "https://github.com/SpiceXProject/spicex/commit/4a5be28dbef9b8e14dd59675f2c1e79b90322396"
  - id: maintenance-earlier
    title: "July 9 AC solver and executable circuit example"
    url: "https://github.com/SpiceXProject/spicex/commit/1a989a4b0c6732d4b08ca3708d4510c4ef5ed062"
  - id: ai-change
    title: "Claude Opus 5.5-credited elements and crossing-time implementation"
    url: "https://github.com/SpiceXProject/spicex/commit/4b9610c21b24e27eca97d53a2214b6e673219d81"
  - id: crossing-time
    title: "Retained differentiable crossing-time implementation"
    url: "https://github.com/SpiceXProject/spicex/blob/4a5be28dbef9b8e14dd59675f2c1e79b90322396/spicex/events.py"
relations: []
---

### Scope and limits

Component optimization establishes Design, while transient/AC solving and electrical external-model coupling establish Simulation. Numerical optimization, differentiability and JAX execution alone do not establish runtime AI for either stage. Device coverage is specialized. External ports require stepwise transient execution, remain open in DC/AC, and are unsupported by the convenience solve_transient path. [Documented workflow](#source-official) · [External-port implementation](#source-activity).

### Implementation

SpiceX implements a JAX circuit solver, optimization loop and coupling interface. Differentiable external ports use V = V_th + Z I, including coupled impedance matrices, while executable crossing-time detection supports transient event measurements. The project declares GPL-3.0; the review did not establish a narrower only/or-later designation. [Canonical source](#source-code) · [Coupling](#source-activity) · [Crossing-time code](#source-crossing-time) · [License](#source-license).

### Maintenance evidence

The reviewed main first-parent checkpoints span AC solving with an executable circuit example on July 9, 2026 at 12:51:03 UTC and differentiable external-port implementation on December 3 at 15:30:13 UTC. The latter is the selected meaningful checkpoint. These changes establish separate periods of solver and coupling development, not general device-library coverage. [Earlier AC work](#source-maintenance-earlier) · [Coupling checkpoint](#source-activity).

### Development provenance

Commit 4b9610c21b24e27eca97d53a2214b6e673219d81 credits Claude Opus 5.5 for new circuit elements and differentiable crossing-time detection. The spicex/events.py implementation remains unchanged at the reviewed main head, establishing integration and retention for the attributed executable contribution. This does not assign AI authorship to unrelated solver code or imply runtime AI. [Credited contribution](#source-ai-change) · [Retained implementation](#source-crossing-time).

### Selection boundary

The implemented solver, component-optimization loop and external-model interface supply reusable design and simulation operations beyond a demonstration of JAX differentiation. Selection rests on public implementation and subsequent maintenance. The catalog did not execute optimization examples or independently reproduce numerical results. [Usage documentation](#source-official) · [Implementation](#source-code).
