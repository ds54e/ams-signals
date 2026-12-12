---
name: "zams"
aliases: []
description: "Rust analog/mixed-signal circuit solver with DC, AC, transient, noise, stability, sensitivity, S-parameter and harmonic-balance analyses, OSDI models, Verilog-AMS elaboration and SystemVerilog co-simulation. Design operations are specialized KT5 SAR sizing and finite controller-policy synthesis. Advanced paths remain experimental, and public history spans the December 11 release candidate and December 12, 2026 version 0.2.0."
scope:
  design: { ai: false }
  simulation: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "The project maintainer (ds54e) directly discloses AI-assisted development of zams's Rust solver implementation. The public repository and commit history do not separately carry per-commit AI attribution trailers."
  sources: ["code", "overview"]
  reviewedAt: '2026-12-12'
access: "Apache-2.0 original source; external models, PDK inputs and toolchains retain their own terms. OSDI compilation uses OpenVAF, co-simulation needs a supported SystemVerilog host, and specialized sizing expects a separately available KT5-shaped deck."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical zams implementation"
    url: "https://github.com/ds54e/zams"
    purpose: code
  - id: overview
    title: "Version 0.2.0 release scope, six-crate architecture and limitations"
    url: "https://github.com/ds54e/zams/blob/33c3ec7b8997f28349b838d805af37b39a8b4d8f/README.md"
  - id: sizing
    title: "Specialized dbeta SAR sizing implementation"
    url: "https://github.com/ds54e/zams/blob/33c3ec7b8997f28349b838d805af37b39a8b4d8f/crates/zams-cli/src/dbeta.rs"
  - id: rescue
    title: "Bounded rescue controller-policy search and RTL emission"
    url: "https://github.com/ds54e/zams/blob/33c3ec7b8997f28349b838d805af37b39a8b4d8f/crates/zams-cli/examples/rescue.md"
  - id: ci
    title: "Upstream public CI at the reviewed implementation"
    url: "https://github.com/ds54e/zams/actions/runs/48959900309"
    purpose: results
  - id: activity
    title: "December 12 version 0.2.0 executable changes across 404 files"
    url: "https://github.com/ds54e/zams/commit/33c3ec7b8997f28349b838d805af37b39a8b4d8f"
  - id: initial-rc
    title: "December 11 initial public release-candidate snapshot"
    url: "https://github.com/ds54e/zams/commit/1be44eee30709f5903832136f1af9f466b030861"
relations: []
---

### Scope and limits

Simulation covers an implemented circuit solver and supported mixed-signal execution. Design is narrow: `dbeta`/`synthesize` sizes a particular 61-MOS PSP103 SAR topology through bounded common scaling and numerical optimization, while `rescue` searches a finite controller-policy space and emits RTL. These are not general analog synthesis. The sizing path expects a KT5-shaped deck; its setup script verifies an existing KT5 archive when present but does not establish download or provisioning. DSPF/SPEF import and RC reduction consume extracted networks and do not supply Layout extraction. [Release boundary](#source-overview) · [Sizing code](#source-sizing) · [Controller workflow](#source-rescue).

### Implementation

Six Rust crates provide the host/solver API, sparse numerical solver, OSDI loader, Verilog-AMS parser and typed elaboration, deterministic math kernels and CLI. Implemented analyses include DC, AC, transient, noise, stability, sensitivity, scattering parameters, periodic shooting and harmonic balance, with statistical variation, waveform operations, RC-network import/reduction and SystemVerilog co-simulation. OSDI 0.3/0.4 loads compiled compact models; Verilog-A compilation uses external OpenVAF. [Canonical source](#source-code) · [Architecture and analysis support](#source-overview).

The project marks two-tone and autonomous harmonic balance, envelope analysis, mismatch projections, solver flicker noise and pole-zero extraction experimental. Experimental co-simulation paths include 1 fs VPI synchronization, multiple analog islands, real-number/EEnet ports, cross-backend restore and FST export. Pole-zero extraction is a Rust API without a CLI `.pz` card; CLI periodic noise is limited to white sources, and lossy coupled-line transient analysis requires a shared modal basis. `forall` offers bounded exhaustive checking, not unrestricted formal proof of analog behavior. [Maturity and numerical limits](#source-overview) · [Bounded design workflow](#source-rescue).

### Maintenance evidence

The available public main first-parent chronology begins with the release-candidate snapshot on December 11, 2026 at 00:34:10 UTC. Version 0.2.0 follows on December 12 at 09:43:03 UTC in a substantial executable commit changing 404 files. This is more than a version bump, but both checkpoints belong to the initial release cycle; no earlier separate maintenance checkpoint was established. Internal cycle labels do not demonstrate separate public maintenance periods, and no GitHub Release objects or public issue history supplied additional chronology. These are UTC committer dates. [Initial RC](#source-initial-rc) · [0.2.0 activity](#source-activity).

### Development provenance

The project maintainer (`ds54e`) directly discloses AI-assisted development of zams's Rust solver implementation. The public repository README and commit history do not separately record per-commit AI attribution trailers, so this label relies on direct maintainer disclosure paired with the canonical public implementation. Numerical sizing, finite search and conventional solver/co-simulation execution leave the Design and Simulation AI flags false. [Public implementation](#source-code) · [Release scope](#source-overview) · [Sizing operation](#source-sizing) · [Controller search](#source-rescue).

### Selection boundary

This is an explicit editorial inclusion of a substantial solver with independently usable electrical analyses and specialized design operations at an initial public release-cycle stage. Its short chronology leaves sustained public follow-through unestablished and warrants later maintenance review. The co-simulation adapter and controller examples do not alone justify a separate Digital listing. Public CI succeeded at the reviewed head, but that is upstream execution evidence; numerical benchmarks and advanced analysis accuracy were not independently reproduced. [Implementation scope](#source-overview) · [Public chronology](#source-activity) · [Upstream CI](#source-ci).
