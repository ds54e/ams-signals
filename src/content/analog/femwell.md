---
name: "Femwell"
aliases: ["femwell"]
description: "Finite-element field solver for photonic and electronic structures, including optical waveguide-mode analysis. Implements numerical field-solving machinery with anisotropic dielectric support; geometry consumption serves simulation rather than physical layout generation."
scope:
  simulation:
    ai: false
access: "GNU GPL version 3 source; no separate explicit 'or later' grant was established. Python workflows require scientific-computing and meshing dependencies; the optional SLEPc eigensolver needs a complex-number build of slepc4py. Users supply geometry, material properties and boundary conditions."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
relations:
  - { company: google, kind: organization-named-in-source, source: contributors }
sources:
  - id: code
    title: "Canonical Femwell repository"
    url: "https://github.com/HelgeGehring/femwell"
    purpose: code
  - id: official
    title: "Femwell field-solver documentation and examples"
    url: "https://helgegehring.github.io/femwell/"
    purpose: official
  - id: contributors
    title: "Project contributor affiliations naming Google"
    url: "https://github.com/HelgeGehring/femwell/blob/be2c54763f6215757fd2dac543c9385a82ca5b26/README.md#contributors"
  - id: license
    title: "GNU General Public License version 3"
    url: "https://github.com/HelgeGehring/femwell/blob/be2c54763f6215757fd2dac543c9385a82ca5b26/LICENSE"
  - id: activity
    title: "Anisotropic dielectric support and electromagnetic formulation updates"
    url: "https://github.com/HelgeGehring/femwell/commit/47b265eec3f08839ba353899df0fc12662930d86"
  - id: maintenance-earlier
    title: "Adaptive error-estimator correction"
    url: "https://github.com/HelgeGehring/femwell/commit/5a4bec30ff3f70a96788f21bc997d9cb4eea23fd"
---

### Scope and limits

Simulation covers finite-element electromagnetic field calculations and optical waveguide-mode analysis. The reviewed numerical operations are conventional. Consuming geometry and constructing a mesh for field solving do not by themselves establish Layout coverage; results depend on materials, boundary conditions and numerical resolution. [Solver documentation](#source-official).

### Implementation

Femwell implements numerical field-solving machinery rather than only dispatching another project's simulator. Its examples connect geometry and material definitions to finite-element formulations and mode calculations. The repository supplies GNU GPL version 3; the review did not establish a separate explicit grant permitting later license versions. [Canonical implementation](#source-code) · [Examples and setup](#source-official) · [License](#source-license).

### Maintenance evidence

The July 18, 2025 checkpoint corrects the adaptive error estimator. The February 4, 2026 checkpoint adds anisotropic dielectric support with electromagnetic formulation and example changes. Both are verified first-parent checkpoints on `main`, dated by UTC committer timestamps rather than confirmed landing times. The February checkpoint remains within twelve months of this review but supplies less recent substantive evidence than the other newly selected projects; the older repair establishes earlier technical follow-through. [Earlier correction](#source-maintenance-earlier) · [Activity checkpoint](#source-activity).

### Development provenance

The contributor list identifies multiple Google affiliations. This supports an organization-named-in-source relation and does not establish Google ownership or maintenance. The reviewed sources do not verify a credited AI contribution retained in executable code, so development provenance remains unclassified. [Contributor affiliations](#source-contributors) · [Implementation](#source-code).

### Selection boundary

The independently usable field solver merits its own entry even when other photonic tools use Femwell as an optional dependency. Selection rests on numerical implementation and documented technical maintenance, with the older activity checkpoint kept explicit. Field solutions, mesh convergence and benchmark accuracy were not independently reproduced for this article. [Solver boundary](#source-official) · [Maintenance checkpoint](#source-activity).
