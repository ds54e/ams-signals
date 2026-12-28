---
name: SpiceSharp
aliases:
  - Spice#
description: C# SPICE library for embedding DC, AC, transient, small-signal noise and transient-noise analyses in .NET applications with extensible device models. Version 3.3.0 formally ships transient noise simulation and automatic KLU sparse-solver selection for circuits exceeding 100 unknowns alongside solver and component refinements.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
access: MIT-licensed C# source and NuGet packages; requires a compatible .NET environment and appropriate device models.
addedAt: '2026-12-05'
reviewedAt: '2026-12-28'
sources:
  - id: code
    title: Canonical SpiceSharp repository
    url: https://github.com/SpiceSharp/SpiceSharp
    purpose: code
  - id: readme
    title: Reviewed library API, installation and extension model
    url: https://github.com/SpiceSharp/SpiceSharp/blob/fcdb7294a20317518c8e9294901417859054fe2c/README.md
  - id: activity
    title: June 16 first-parent master merge reuses the sparse diagonal pivot
    url: https://github.com/SpiceSharp/SpiceSharp/commit/fcdb7294a20317518c8e9294901417859054fe2c
  - id: sparse-solver
    title: Retained sparse factorization on master
    url: https://github.com/SpiceSharp/SpiceSharp/blob/fcdb7294a20317518c8e9294901417859054fe2c/SpiceSharp/Algebra/Solve/LU/SparseSolver/SparseLUSolver.cs
  - id: transient
    title: Transient stepping, convergence and electrical solution
    url: https://github.com/SpiceSharp/SpiceSharp/blob/fcdb7294a20317518c8e9294901417859054fe2c/SpiceSharp/Simulations/Implementations/Time/Transient.cs
  - id: maintenance-generator
    title: Earlier external-assembly binding-context discovery correction
    url: https://github.com/SpiceSharp/SpiceSharp/commit/24c903c44bff0d83279f678f5f2628cfa19dfba1
  - id: development-solver
    title: Claude-credited KLU-style sparse solver implementation
    url: https://github.com/SpiceSharp/SpiceSharp/commit/dc4d5e64bcf971829afc5d88ec740c057f9d2e91
  - id: branches
    title: Canonical master and development branch references
    url: https://api.github.com/repos/SpiceSharp/SpiceSharp/branches
  - id: releases
    title: SpiceSharp GitHub release history
    url: https://github.com/SpiceSharp/SpiceSharp/releases
  - id: master-integration
    title: Reviewed master integration retaining KLU solver
    url: https://github.com/SpiceSharp/SpiceSharp/commit/bfce5c61b250793d8d1a76f3d57216c4ce0721e6
  - id: transient-correction
    title: First-parent transient test correction
    url: https://github.com/SpiceSharp/SpiceSharp/commit/17ba09b5c25eca17461ed01be7eec6d1fdf7d41b
  - id: maintenance-20261227
    title: Version 3.3.0 master integration with KLU auto-selection and transient noise
    url: https://github.com/SpiceSharp/SpiceSharp/commit/444cbfeb4263cb081d898e4bb0e4e97cb9b798d7
  - id: release-v330
    title: SpiceSharp version 3.3.0 release with transient noise and KLU solver
    url: https://github.com/SpiceSharp/SpiceSharp/releases/tag/v3.3.0
  - id: release-generator-v110
    title: SpiceSharp source generator version 1.1.0 release
    url: https://github.com/SpiceSharp/SpiceSharp/releases/tag/generator-v1.1.0
developmentEvidence:
  summary: Claude Opus 5 is credited on the executable KLU-style sparse solver contribution. The reconciled master tree retains the solver and its first-parent history includes the credited implementation.
  sources:
    - development-solver
    - master-integration
  reviewedAt: '2026-12-22'
---

### Scope and limits

Simulation covers in-process electrical analysis through C# circuits and extensible model behaviors, spanning operating-point, DC, AC, transient, small-signal noise and transient-noise simulations. Circuit construction supplies simulation inputs rather than an independent schematic editor, sizing or layout operation. Conventional numerical solving does not establish runtime AI. [Library interface](#source-readme) · [Transient implementation](#source-transient) · [Version 3.3.0 release](#source-release-v330).

### Implementation

Version 3.3.0 formally ships transient noise simulation and integrates the KLU sparse solver (`KluRealSolver`, `KluComplexSolver`, `KluSymbolic` and ordering routines) alongside the established sparse and dense LU paths, with `AutomaticSolver` automatically selecting KLU for circuits exceeding 100 unknowns. Accompanying `generator-v1.1.0` updates the source-generator package. Earlier master work delivered AMD postordering, Markowitz/KLU pivot-count, tied-pivot and transient-test fixes. [Version 3.3.0 release](#source-release-v330) · [Generator 1.1.0 release](#source-release-generator-v110) · [Version 3.3.0 integration](#source-maintenance-20261227) · [KLU implementation](#source-development-solver) · [Transient correction](#source-transient-correction) · [Release history](#source-releases).

### Maintenance evidence

The latest reviewed meaningful `master` first-parent checkpoint is `444cbfeb4263cb081d898e4bb0e4e97cb9b798d7` (2026-12-27T07:32:47Z, PR 262), which merges `SpiceSharp/development` into `master` across `AutomaticSolver.cs`, `KluSolver`, `Element.cs` and distributed simulation components and carries the `v3.3.0` release tag (published 2026-12-27T07:39:59Z, followed by `generator-v1.1.0` at 07:48:40Z). Subsequent generated-documentation and logo-packaging merges through `master` head `a1ff47d7fdc85a746b5cc529a333c7ff3470ea3a` are excluded from the meaningful checkpoint. [Version 3.3.0 integration](#source-maintenance-20261227) · [Version 3.3.0 release](#source-release-v330) · [Generator 1.1.0 release](#source-release-generator-v110).

This builds directly on the earlier August 9, 2026 `master` merge `bfce5c61b250793d8d1a76f3d57216c4ce0721e6` (incorporating August 6 KLU work `dc4d5e64bcf971829afc5d88ec740c057f9d2e91` and transient test fix `17ba09b5c25eca17461ed01be7eec6d1fdf7d41b`), the June 16 sparse-pivot merge `fcdb7294a20317518c8e9294901417859054fe2c`, and earlier source-generator binding-context repairs. [Reconciled integration](#source-master-integration) · [KLU change](#source-development-solver) · [Transient correction](#source-transient-correction) · [Historical checkpoint](#source-activity) · [Earlier maintenance](#source-maintenance-generator).

### Development provenance

The KLU implementation explicitly credits Claude Opus 5 and remains retained in the canonical `master` tree and shipped `v3.3.0` release. Its executable solver contribution supports `AI-ASSISTED` without extending attribution to all SpiceSharp code or implying runtime AI. [Credited implementation](#source-development-solver) · [Retained canonical integration](#source-master-integration).

### Selection boundary

SpiceSharp supplies an embeddable managed electrical solver with custom model behaviors, transient noise and published KLU sparse solving. SpiceSharpParser provides a separate netlist frontend; those companion operations are not attributed to the core library. Source review does not independently reproduce convergence, numerical accuracy or performance. [Core interface](#source-readme) · [Version 3.3.0 release](#source-release-v330).
