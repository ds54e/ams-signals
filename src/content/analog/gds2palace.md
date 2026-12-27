---
name: gds2palace
description: Builds electromagnetic and thermal simulation geometry, multi-core Gmsh meshes, excitation ports and solver models from GDS layout and XML process stacks. Releases through v0.18.0 generate inputs for external Palace and Elmer FEM solvers, supporting IHP SG13G2 passives, Stackup 4.0 and multi-die assembly heat sources.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude Fable is co-credited for implementing tube-shaped via ports. The reviewed mesh setup retains generation of the port walls.
  sources:
    - development-code
    - development-retained
  reviewedAt: '2026-11-23'
access: GPL-3.0-or-later Python workflow; the applicable XML process stack, Gmsh meshing dependencies and an external Palace or Elmer FEM installation are needed for solver runs.
addedAt: '2026-11-23'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: Canonical public implementation
    url: https://github.com/VolkerMuehlhaus/gds2palace_ihp_sg13g2
    purpose: code
  - id: website
    title: Official project documentation
    url: https://muehlhaus.com/archives/4733
    purpose: official
  - id: activity
    title: Reviewed substantive implementation on the default branch
    url: https://github.com/VolkerMuehlhaus/gds2palace_ihp_sg13g2/commit/2e26c45d928d506667393ae6b84faa53fff63891
  - id: evidence
    title: Reviewed reference or implementation example
    url: https://github.com/VolkerMuehlhaus/gds2palace_ihp_sg13g2/blob/e841e0b2caadb6cd6e7034f4cc3ee235437e3070/more_examples/chiplet_split_at_pillars/README.md
  - id: development-code
    title: Attributed executable implementation
    url: https://github.com/VolkerMuehlhaus/gds2palace_ihp_sg13g2/commit/c588e2111a2efb4db5013e4d9dfec9eaa85913a4
  - id: development-retained
    title: Retained implementation at the reviewed revision
    url: https://github.com/VolkerMuehlhaus/gds2palace_ihp_sg13g2/blob/e841e0b2caadb6cd6e7034f4cc3ee235437e3070/workflow/gds2palace/util_simulation_setup.py
  - id: inductor-v5
    title: IHP SG13G2 measured-versus-simulated inductor study
    url: https://github.com/VolkerMuehlhaus/gds2palace_ihp_sg13g2/blob/e841e0b2caadb6cd6e7034f4cc3ee235437e3070/more_examples/measured_vs_simulated/more_accurate_models_L6n2_v5/README.md
  - id: boundary-study
    title: Absorbing-boundary sensitivity
    url: https://github.com/VolkerMuehlhaus/gds2palace_ihp_sg13g2/blob/e841e0b2caadb6cd6e7034f4cc3ee235437e3070/more_examples/simulation_boundary/README.md
  - id: conductor-study
    title: Conductor loss model sensitivity
    url: https://github.com/VolkerMuehlhaus/gds2palace_ihp_sg13g2/blob/e841e0b2caadb6cd6e7034f4cc3ee235437e3070/more_examples/conductor_models/README.md
  - id: release-v0-18
    title: Published gds2palace v0.18.0 release
    url: https://github.com/VolkerMuehlhaus/gds2palace_ihp_sg13g2/releases/tag/v0.18.0
  - id: maintenance-v0-18
    title: Elmer dielectric loss-tangent and sheet-resistor integration
    url: https://github.com/VolkerMuehlhaus/gds2palace_ihp_sg13g2/commit/3b8afce149154e0a41993b8d3a0f3fb20ff5f85a
  - id: elmer-export
    title: Elmer electromagnetic and thermal model writer at reviewed head
    url: https://github.com/VolkerMuehlhaus/gds2palace_ihp_sg13g2/blob/3b8afce149154e0a41993b8d3a0f3fb20ff5f85a/workflow/gds2palace/util_elmer.py
---

### Scope and limits

Simulation covers GDSII-to-FEM electromagnetic and thermal model preparation, meshing, port definition and solver input export for external Palace and Elmer solvers. Consuming GDSII geometry for field and thermal simulation does not establish custom-IC Layout, and all setup paths are conventional deterministic geometry and mesh generation. External Palace or Elmer installations and process stack files are required to execute simulations. [Canonical implementation](#source-code) · [Elmer writer](#source-elmer-export) · [Official documentation](#source-website).

### Implementation

The Python workflow reads GDSII polygons and XML stackup definitions, generates conformal and multi-core Gmsh 5 meshes, defines excitation ports and exports solver setups for Palace and Elmer. Releases `v0.15.0` through `v0.18.0` expand beyond Palace-only export to add Elmer EM model generation with sheet resistors, unequal-port S-parameters and dielectric loss tangent (`util_elmer.py`), multi-die assembly heat sources, XML Stackup 4.0 (thermal-only layers, temperature coefficients and degree-Celsius tables), an experimental hybrid conductor model and conformal passivation/port-wall via-bar repairs. [Elmer writer](#source-elmer-export) · [Version 0.18.0 release](#source-release-v0-18) · [Reviewed implementation](#source-development-retained).

The earlier chiplet example compares split and joined simulations with a monolithic simulation, not measured silicon; the committed two-port files agree within 0.0293 in complex S over the 52 published points through 100 GHz, and a cut plane suppresses field coupling across it. The upstream L6n2 v5 study compares 12 variants with a measured IHP SG13G2 inductor, reporting its conformal volume model within 0.3% in differential inductance at 1 GHz, 0.7% in peak differential Q and 1.6% in differential self-resonant frequency for that structure. Those comparisons remain setup-specific and were not independently rerun. [Reviewed evidence](#source-evidence) · [Inductor study](#source-inductor-v5) · [Boundary study](#source-boundary-study) · [Conductor study](#source-conductor-study).

### Maintenance evidence

Continuing releases `v0.15.0` (December 12), `v0.16.0` (December 13), `v0.17.0` (December 16), `v0.17.1` (December 19) and `v0.18.0` (December 26, 2026) extend the September dielectric-loss, October multi-element port and November tube-port milestones. The latest reviewed meaningful `main` first-parent checkpoint is `3b8afce149154e0a41993b8d3a0f3fb20ff5f85a` (2026-12-26T09:50:01Z, PR #165), integrating Elmer dielectric loss-tangent and sheet-resistor code and regression tests ahead of subsequent docs and release commits. [Latest meaningful checkpoint](#source-maintenance-v0-18) · [Version 0.18.0 release](#source-release-v0-18) · [Earlier November checkpoint](#source-activity).

### Development provenance

Claude Fable is co-credited on commit `c588e2111a2efb4db5013e4d9dfec9eaa85913a4` implementing tube-shaped via ports, retained in `workflow/gds2palace/util_simulation_setup.py`, and subsequent December PRs continue to document Claude-assisted development. Software-development attribution remains independent of runtime Simulation classification. [Attributed implementation](#source-development-code) · [Retained implementation](#source-development-retained).

### Selection boundary

Distinct from standalone field solvers such as Palace, Elmer and OpenEMS and interactive desktop workbenches such as EMStudio, `gds2palace` provides a scriptable Python GDSII-to-FEM preparation and meshing workflow tailored to RFIC passives and multi-die assemblies. Static source and release review only; no FEM solver run was executed. [Canonical implementation](#source-code) · [Version 0.18.0 release](#source-release-v0-18).
