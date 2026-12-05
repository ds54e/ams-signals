---
name: "SpiceSharp"
aliases: ["Spice#"]
description: "C# SPICE library for embedding DC, AC, transient and noise analyses in .NET applications with extensible device models. The default master branch includes the June 2026 sparse-diagonal optimization merge; the newer KLU-style solver remains on the separate development branch and is neither integrated into master nor released."
scope:
  simulation:
    ai: false
access: "MIT-licensed C# source and NuGet packages; requires a compatible .NET environment and appropriate device models."
addedAt: "2026-12-05"
reviewedAt: "2026-12-05"
sources:
  - id: "code"
    title: "Canonical SpiceSharp repository"
    url: "https://github.com/SpiceSharp/SpiceSharp"
    purpose: "code"
  - id: "readme"
    title: "Reviewed library API, installation and extension model"
    url: "https://github.com/SpiceSharp/SpiceSharp/blob/fcdb7294a20317518c8e9294901417859054fe2c/README.md"
  - id: "activity"
    title: "June 16 first-parent master merge reuses the sparse diagonal pivot"
    url: "https://github.com/SpiceSharp/SpiceSharp/commit/fcdb7294a20317518c8e9294901417859054fe2c"
  - id: "sparse-solver"
    title: "Retained sparse factorization on master"
    url: "https://github.com/SpiceSharp/SpiceSharp/blob/fcdb7294a20317518c8e9294901417859054fe2c/SpiceSharp/Algebra/Solve/LU/SparseSolver/SparseLUSolver.cs"
  - id: "transient"
    title: "Transient stepping, convergence and electrical solution"
    url: "https://github.com/SpiceSharp/SpiceSharp/blob/fcdb7294a20317518c8e9294901417859054fe2c/SpiceSharp/Simulations/Implementations/Time/Transient.cs"
  - id: "maintenance-generator"
    title: "Earlier external-assembly binding-context discovery correction"
    url: "https://github.com/SpiceSharp/SpiceSharp/commit/24c903c44bff0d83279f678f5f2628cfa19dfba1"
  - id: "development-solver"
    title: "Separate development-branch KLU-style solver with Claude credit"
    url: "https://github.com/SpiceSharp/SpiceSharp/commit/dc4d5e64bcf971829afc5d88ec740c057f9d2e91"
  - id: "branches"
    title: "Canonical master and development branch references"
    url: "https://api.github.com/repos/SpiceSharp/SpiceSharp/branches"
  - id: "releases"
    title: "Published releases remain separate from solver development"
    url: "https://github.com/SpiceSharp/SpiceSharp/releases"
---

### Scope and limits

Simulation covers in-process electrical analysis through C# circuits and extensible model behaviors. Circuit construction supplies simulation inputs; the reviewed core does not expose an independent schematic editor, sizing workflow or physical layout operation. The numerical path is conventional, with no reviewed model-driven decisions. [Library interface](#source-readme) · [Transient implementation](#source-transient).

### Implementation

The default `master` branch retains the sparse LU factorization path. Its June optimization passes the already located diagonal pivot to elimination instead of looking it up again. The KLU-style alternative was added separately on `development`; it is not integrated into `master` or a published release. Do not infer KLU availability from the canonical repository's activity checkpoint. [Retained solver](#source-sparse-solver) · [Development solver](#source-development-solver) · [Branch references](#source-branches) · [Releases](#source-releases).

### Maintenance evidence

The activity source is the actual first-parent `master` merge `fcdb7294a20317518c8e9294901417859054fe2c`, committed on June 16, 2026 UTC. The May 31 side-branch implementation is not substituted for that integration commit. Earlier maintenance on December 4, 2024 made the source generator discover binding contexts in referenced assemblies. August 6, 2026 solver work supports continued development separately from default-branch activity and released capability. [June merge](#source-activity) · [Earlier generator correction](#source-maintenance-generator) · [Separate solver work](#source-development-solver).

### Development provenance

The KLU-style solver commit explicitly credits Claude Opus 5, but that contribution remains on `development` outside the reviewed `master` implementation. Reviewed master documentation, commit credits and the sparse-pivot merge did not establish a qualifying retained AI contribution there, so `aiDevelopment` is omitted. This is a branch-specific evidence boundary, not a claim of exclusively human development. [Credited development commit](#source-development-solver) · [Master implementation](#source-sparse-solver) · [Branch references](#source-branches).

### Selection boundary

SpiceSharp adds an embeddable managed C# electrical solver with custom model behaviors. SpiceSharpParser supplies a separately useful netlist frontend and design helpers; those companion operations are not attributed to this core library. The stable branch has low-cadence technical maintenance, with additional solver development explicitly separated. Source review did not reproduce numerical accuracy, convergence or performance claims. [Core interface](#source-readme) · [Maintenance](#source-activity).
