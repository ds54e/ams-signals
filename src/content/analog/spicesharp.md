---
name: SpiceSharp
aliases:
- Spice#
description: C# SPICE library for embedding DC, AC, transient and noise analyses in .NET applications with extensible device models. The reviewed master includes a KLU-style sparse solver and subsequent ordering, pivot-count and transient-test corrections; integration into this source tree does not establish published-release availability.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
access: MIT-licensed C# source and NuGet packages; requires a compatible .NET environment and appropriate device models.
addedAt: '2026-12-05'
reviewedAt: '2026-12-22'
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
  title: Published releases remain separate from solver development
  url: https://github.com/SpiceSharp/SpiceSharp/releases
- id: master-integration
  title: Reviewed master integration retaining KLU solver
  url: https://github.com/SpiceSharp/SpiceSharp/commit/bfce5c61b250793d8d1a76f3d57216c4ce0721e6
- id: transient-correction
  title: First-parent transient test correction
  url: https://github.com/SpiceSharp/SpiceSharp/commit/17ba09b5c25eca17461ed01be7eec6d1fdf7d41b
developmentEvidence:
  summary: Claude Opus 5 is credited on the executable KLU-style sparse solver contribution. The reconciled master tree retains the solver and its first-parent history includes the credited implementation.
  sources:
  - development-solver
  - master-integration
  reviewedAt: '2026-12-22'
---

### Scope and limits

Simulation covers in-process electrical analysis through C# circuits and extensible model behaviors. Circuit construction supplies simulation inputs, rather than an independent schematic editor, sizing or layout operation. Conventional numerical solving does not establish runtime AI. [Library interface](#source-readme) · [Transient implementation](#source-transient).

### Implementation

The reconciled master tree includes KluRealSolver, KluComplexSolver, KluSymbolic and ordering implementations alongside the established sparse LU path. The KLU implementation is on the reviewed first-parent chain, followed by AMD postordering, Markowitz/KLU count, tied-pivot and transient-test corrections. Source integration does not establish inclusion in a published package release. [KLU implementation](#source-development-solver) · [Master integration](#source-master-integration) · [Transient correction](#source-transient-correction) · [Release history](#source-releases).

### Maintenance evidence

The chosen meaningful first-parent checkpoint is master merge `bfce5c61b250793d8d1a76f3d57216c4ce0721e6`, committed 2026-08-09T11:45:08Z. Its first-parent chain includes KLU implementation `dc4d5e64bcf971829afc5d88ec740c057f9d2e91` at 2026-08-06T06:35:23Z and transient correction `17ba09b5c25eca17461ed01be7eec6d1fdf7d41b` at 2026-08-06T12:33:02Z. The former saved checkpoint `fcdb7294a20317518c8e9294901417859054fe2c` is the current merge's second parent, so ordinary ancestor reachability does not establish the required first-parent membership. [Reconciled integration](#source-master-integration) · [KLU change](#source-development-solver) · [Transient correction](#source-transient-correction) · [Historical checkpoint](#source-activity).

These are newly reviewed default-tree differences with August committer dates, not December development or evidence of when a branch moved. Earlier source-generator maintenance repaired binding-context discovery in referenced assemblies. [Earlier maintenance](#source-maintenance-generator).

### Development provenance

The KLU implementation explicitly credits Claude Opus 5 and is retained in the reconciled canonical master tree. Its executable solver contribution supports AI-ASSISTED; the earlier claim that it remained outside master is superseded by the first-parent audit. This attribution does not extend to all SpiceSharp code or imply runtime AI. [Credited implementation](#source-development-solver) · [Retained canonical integration](#source-master-integration).

### Selection boundary

SpiceSharp supplies an embeddable managed electrical solver with custom model behaviors and substantive solver maintenance. SpiceSharpParser provides a separate netlist frontend; those companion operations are not attributed to the core library. Source review does not independently reproduce convergence, numerical accuracy or performance. [Core interface](#source-readme) · [Solver maintenance](#source-master-integration).
