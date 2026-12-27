---
name: Zams
aliases:
  - zams
description: Rust analog, RF and mixed-signal circuit solver with SPICE/Spectre input, OSDI models, Verilog-AMS elaboration and gm/Id sizing workflows. Version 0.43.0 adds selectable transient sparse-LU and auto-pex ordering policies, recycled harmonic-balance RF drive sweeps, transient EMIR self-heating checks and modal ROM export; pre-1.0 CLI, platform and solver limits remain.
scope:
  design:
    ai: false
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: The project maintainer (ds54e) directly discloses AI-assisted development of zams's Rust solver implementation. The public repository and commit history do not separately carry per-commit AI attribution trailers.
  sources:
    - code
    - overview
  reviewedAt: '2026-12-12'
access: Apache-2.0 original source with Linux x86_64/aarch64 and Windows x64 CLI binaries. External models, PDKs, OpenVAF and co-simulation toolchains retain their own terms; specialized dbeta sizing needs a KT5-shaped deck.
addedAt: '2026-12-12'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: Canonical Zams implementation
    url: https://github.com/ds54e/zams
    purpose: code
  - id: overview
    title: Version 0.2.0 release scope, six-crate architecture and limitations
    url: https://github.com/ds54e/zams/blob/33c3ec7b8997f28349b838d805af37b39a8b4d8f/README.md
  - id: overview-v043
    title: Version 0.4.3 README, maturity table, OSDI 0.5 and Linux binary distribution
    url: https://github.com/ds54e/zams/blob/2090239bb6ebd5767d2e4da52e073b8226930f77/README.md
  - id: limits-v043
    title: Simulation limits, OSDI 0.5 fail-closed boundaries and benchmark caveats
    url: https://github.com/ds54e/zams/blob/2090239bb6ebd5767d2e4da52e073b8226930f77/docs/limits.md
  - id: changelog-v043
    title: Changelog covering v0.2.0 through v0.4.3
    url: https://github.com/ds54e/zams/blob/2090239bb6ebd5767d2e4da52e073b8226930f77/CHANGELOG.md
  - id: release-v043
    title: Zams v0.4.3 GitHub release and Linux binary artifacts
    url: https://github.com/ds54e/zams/releases/tag/v0.4.3
  - id: benchmarks-v040
    title: SHA-256-sealed 60-circuit open-PDK benchmark snapshot (v0.4.0)
    url: https://github.com/ds54e/zams/blob/2090239bb6ebd5767d2e4da52e073b8226930f77/docs/status.md
  - id: sizing
    title: Specialized dbeta SAR sizing implementation
    url: https://github.com/ds54e/zams/blob/33c3ec7b8997f28349b838d805af37b39a8b4d8f/crates/zams-cli/src/dbeta.rs
  - id: rescue
    title: Bounded rescue controller-policy search and RTL emission
    url: https://github.com/ds54e/zams/blob/33c3ec7b8997f28349b838d805af37b39a8b4d8f/crates/zams-cli/examples/rescue.md
  - id: ci
    title: Upstream public CI at the v0.2.0 implementation
    url: https://github.com/ds54e/zams/actions/runs/48959900309
  - id: ci-v043
    title: Upstream public CI passing at the reviewed v0.4.3 head
    url: https://github.com/ds54e/zams/actions/runs/49528525322
  - id: activity
    title: December 12 version 0.2.0 executable changes across 404 files
    url: https://github.com/ds54e/zams/commit/33c3ec7b8997f28349b838d805af37b39a8b4d8f
  - id: activity-v043
    title: December 15 version 0.4.3 executable release across 221 files
    url: https://github.com/ds54e/zams/commit/6d5f4d8ad12240ad13b635e1fb0ae067d737e8bf
  - id: initial-rc
    title: December 11 initial public release-candidate snapshot
    url: https://github.com/ds54e/zams/commit/1be44eee30709f5903832136f1af9f466b030861
  - id: activity-v090
    title: December 20 version 0.9.0 executable integration
    url: https://github.com/ds54e/zams/commit/8144ffc55ae4d0208668a3f45bbce0b9984cad18
  - id: changelog-v090
    title: Release progression and implemented simulator changes
    url: https://github.com/ds54e/zams/blob/8144ffc55ae4d0208668a3f45bbce0b9984cad18/CHANGELOG.md
  - id: cosim-v090
    title: Backend-specific co-simulation setup and limits
    url: https://github.com/ds54e/zams/blob/8144ffc55ae4d0208668a3f45bbce0b9984cad18/docs/cosim.md
  - id: limits-v090
    title: Current simulator and model limitations
    url: https://github.com/ds54e/zams/blob/8144ffc55ae4d0208668a3f45bbce0b9984cad18/docs/limits.md
  - id: benchmark-snapshot-v060
    title: December 17 version 0.6.0 benchmark snapshot retained at v0.9.0
    url: https://github.com/ds54e/zams/blob/8144ffc55ae4d0208668a3f45bbce0b9984cad18/docs/status.md
  - id: maintenance-current
    title: Version 0.11.0 solver and co-simulation integration
    url: https://github.com/ds54e/zams/commit/a412b5bbb98abf2be6eaf7861ae94bc2e11948e7
  - id: version-ten
    title: Version 0.10.0 companion-runner integration
    url: https://github.com/ds54e/zams/commit/bcdf55bf6ad16394cf219d69b27a06e5f60b5e0b
  - id: changelog-current
    title: Current release changes and experimental features
    url: https://github.com/ds54e/zams/blob/a412b5bbb98abf2be6eaf7861ae94bc2e11948e7/CHANGELOG.md
  - id: cosim-current
    title: Current companion-runner setup and backend limits
    url: https://github.com/ds54e/zams/blob/a412b5bbb98abf2be6eaf7861ae94bc2e11948e7/docs/cosim.md
  - id: limits-current
    title: Current solver and platform limits
    url: https://github.com/ds54e/zams/blob/a412b5bbb98abf2be6eaf7861ae94bc2e11948e7/docs/limits.md
  - id: status-current
    title: Retained December 17 version 0.6.0 benchmark snapshot
    url: https://github.com/ds54e/zams/blob/a412b5bbb98abf2be6eaf7861ae94bc2e11948e7/docs/status.md
  - id: incremental-preview
    title: Experimental transient-prefix reuse and checkpoint limits
    url: https://github.com/ds54e/zams/blob/a412b5bbb98abf2be6eaf7861ae94bc2e11948e7/docs/incremental_ams.md
  - id: adjoint-preview
    title: Checkpointed transient-adjoint preview limitations
    url: https://github.com/ds54e/zams/blob/a412b5bbb98abf2be6eaf7861ae94bc2e11948e7/docs/sens_checkpointed.md
  - id: release-current
    title: Zams version 0.11.0 release
    url: https://github.com/ds54e/zams/releases/tag/v0.11.0
  - id: release-v0152
    title: Zams version 0.15.2 release
    url: https://github.com/ds54e/zams/releases/tag/v0.15.2
  - id: maintenance-v0152
    title: Block-local DC solving and RF/RC timestep corrections
    url: https://github.com/ds54e/zams/commit/f491c9544b23843cc605acfccf82b8f0c3c13628
  - id: overview-v0152
    title: Current CLI and platform requirements
    url: https://github.com/ds54e/zams/blob/f491c9544b23843cc605acfccf82b8f0c3c13628/README.md
  - id: changelog-v0152
    title: Release progression through version 0.15.2
    url: https://github.com/ds54e/zams/blob/f491c9544b23843cc605acfccf82b8f0c3c13628/CHANGELOG.md
  - id: limits-v0152
    title: Current solver, checkpoint and backend boundaries
    url: https://github.com/ds54e/zams/blob/f491c9544b23843cc605acfccf82b8f0c3c13628/docs/limits.md
  - id: cosim-v0152
    title: Runner Protocol V2 and backend setup
    url: https://github.com/ds54e/zams/blob/f491c9544b23843cc605acfccf82b8f0c3c13628/docs/cosim.md
  - id: release-v0360
    title: Zams version 0.36.0 release
    url: https://github.com/ds54e/zams/releases/tag/v0.36.0
  - id: maintenance-v0360
    title: OSDI BSIM4 and post-layout RC transient integration
    url: https://github.com/ds54e/zams/commit/dd5dabfc27efb3dea0a6cbcff9091a987f05cab4
  - id: overview-v0360
    title: Version 0.36.0 overview and pre-1.0 compatibility notice
    url: https://github.com/ds54e/zams/blob/a2b674971ce90b9a8a11cda2e9e5275a49194e96/README.md
  - id: limits-v0360
    title: Version 0.36.0 solver, sweep and power-domain limits
    url: https://github.com/ds54e/zams/blob/dd5dabfc27efb3dea0a6cbcff9091a987f05cab4/docs/limits.md
  - id: changelog-v0360
    title: Release progression through version 0.36.0
    url: https://github.com/ds54e/zams/blob/a2b674971ce90b9a8a11cda2e9e5275a49194e96/CHANGELOG.md
  - id: release-v0430
    title: Zams version 0.43.0 release
    url: https://github.com/ds54e/zams/releases/tag/v0.43.0
  - id: maintenance-v0430
    title: Recycled harmonic-balance drive sweeps and auto-pex ordering policy
    url: https://github.com/ds54e/zams/commit/972eaa54aa91e2023e2c93064af3bc64dec5c44c
  - id: changelog-v0430
    title: Release progression through version 0.43.0
    url: https://github.com/ds54e/zams/blob/04d2c8a1d29d2d9a430e693bbc62da4386c3c26b/CHANGELOG.md
  - id: limits-v0430
    title: Version 0.43.0 solver, sweep and co-simulation limits
    url: https://github.com/ds54e/zams/blob/04d2c8a1d29d2d9a430e693bbc62da4386c3c26b/docs/limits.md
relations: []
---

### Scope and limits

Design covers gm/Id sizing-table extraction and specialized numerical sizing or bounded controller-policy search; the dbeta workflow expects a KT5-shaped deck and is not general analog synthesis. Simulation covers analog/RF solving and mixed-signal execution. DSPF/SPEF consumption and RC reduction do not supply Layout extraction. [Sizing](#source-sizing) · [Controller search](#source-rescue) · [Earlier v0.36.0 overview](#source-overview-v0360) · [Earlier scope](#source-overview-v0152).

Zams v0.43.0 remains pre-1.0, so CLI options, JSON schemas and runner protocols may still change between releases. Prebuilt Linux binaries require glibc 2.39. Foundry OSDI MOS transients using `.ic` or `uic` with ideal voltage supplies can still hit startup constraints; Zams recovers mixed-unit charge clamps and documents removing `.ic`/`uic` in favor of a short current pulse when rings fail to start. Pre-allocation caps enforce 1,000,000 sweep points, 100,000,000 `.tran` points and bounded power-FSM domain/sample sizes; unsupported typed Verilog-AMS or model behaviors fail closed under the solver contract. [Version 0.43.0 limits](#source-limits-v0430) · [Earlier v0.36.0 limits](#source-limits-v0360) · [Earlier limits](#source-limits-v0152).

Runner Protocol V2 supports four-state logic, real/wreal ports and Norton UDN contributions, and v0.43.0 adds binary V4 co-simulation stdio batches. Celox supports wide packed ports, while the standalone Veryl runner retains its 64-bit per-port limit. Legacy V1 remains two-state with 1–64-bit ports and rejects sampled X/Z. Raw bidirectional wires and VPI synchronization remain Xezim/Icarus features; availability is backend- and platform-specific. [Backend contract](#source-cosim-v0152) · [Version 0.43.0 limits](#source-limits-v0430).

MX disk checkpoints preserve limiter history and pending damping decisions from v0.15.0; regenerate older checkpoints. Coupled incremental execution reuses one prefix while the digital peer replays from zero, and `--verify-cold` provides a comparison path. Checkpointed transient adjoints still reject `--preset mx` and require memoryless OSDI devices, supporting fixed-grid terminal-voltage objectives rather than arbitrary adaptive startup modes. Opt-in chgtol/`--accuracy fast` can shift edge times and is unsuitable for timing signoff or nodes below 10 fF; changing charge tolerance invalidates reuse. [Version 0.43.0 limits](#source-limits-v0430).

### Implementation

Six Rust crates provide circuit IR, deterministic math, OSDI loading, Verilog-AMS elaboration, numerical solving and the CLI. Implemented analyses span operating point, DC, AC, transient, noise, stability, sensitivity, S-parameters and specialized periodic workflows, with maturity and compact-model limits varying by operation. [Architecture](#source-overview) · [Release progression through v0.43.0](#source-changelog-v0430).

Releases v0.12–v0.36.0 established the redesigned CLI, Xezim-first co-simulation, Runner Protocol V2, portable OSDI archives, zero-Python PDK installation, block-local SCC DC solving, PMIC/equivalence/SI/power-FSM studies, flight recording, `--reduced-newton auto`, 64-port Touchstone step export and OSDI BSIM4 post-layout RC transient refinements. Releases v0.37.0–v0.43.0 add RFIC/PA corner studies and settled-transient loop stability checks (`v0.39.0`), Track 2 mixed-signal/verification completion and post-layout Full-RC hardening (`v0.40.0`–`v0.42.0`), selectable transient sparse solver policies (`--sparse-lu-mode cross-stage|full|stale-lu-gmres`), `--ordering-policy amd|auto-pex|nd`, recycled harmonic-balance RF amplifier drive-level sweeps (`zams hb --drive-source ... --drive-amplitudes ...` with GCRO-DR subspace reuse), transient EMIR wire self-heating checks, binary V4 cosim stdio batches and modal ROM/SPRIM export (`v0.43.0`). [Release changes through v0.43.0](#source-changelog-v0430) · [Earlier v0.36.0 changelog](#source-changelog-v0360) · [Latest executable integration](#source-maintenance-v0430).

### Maintenance evidence

The latest reviewed meaningful `main` first-parent checkpoint is `972eaa54aa91e2023e2c93064af3bc64dec5c44c`, committed 2026-12-26T15:05:50Z, exposing recycled harmonic-balance RF drive sweeps and `--ordering-policy auto-pex` across nine Rust CLI and solver files. Version 0.43.0 was published at 2026-12-26T16:40:56Z from release-packaging commit `04d2c8a1d29d2d9a430e693bbc62da4386c3c26b`, which does not replace the executable checkpoint. This continues directly from the December 11 release candidate, December 12 v0.2.0, December 22 v0.15.2 and December 25 v0.36.0 (`dd5dabfc27efb3dea0a6cbcff9091a987f05cab4`) checkpoints. [Current commit](#source-maintenance-v0430) · [Version 0.43.0 release](#source-release-v0430) · [Earlier v0.36.0 checkpoint](#source-maintenance-v0360) · [Version 0.36.0 release](#source-release-v0360) · [Earlier v0.15.2 checkpoint](#source-maintenance-v0152) · [Initial candidate](#source-initial-rc) · [Earlier implementation](#source-activity).

All upstream benchmark figures—including author-reported SKY130 11-bit SAR ADC Full-RC `mx` speedup improvements over ngspice-47 KLU through v0.42.0 and historical v0.6.0 status snapshots—remain author-reported, version- and configuration-specific measurements. No simulation benchmark or silicon comparison was independently reproduced for this review. [Release changes through v0.43.0](#source-changelog-v0430) · [Historical snapshot](#source-status-current) · [Earlier CI](#source-ci-v043).

### Development provenance

The maintainer directly discloses AI-assisted development of the Rust solver implementation. The public repository does not separately supply per-commit attribution trailers, so this classification relies on that disclosure paired with the public implementation. Numerical sizing and conventional solving leave Design and Simulation AI flags false. [Implementation](#source-code) · [Initial overview](#source-overview).

### Selection boundary

Zams provides an independent Rust analog/RF/mixed-signal solver with compact-model loading, co-simulation and sizing workflows. Successive executable releases through v0.43.0 establish technical follow-through, while the concentrated December launch period leaves longer-term maintenance to future review. Benchmarks remain project-published and version-specific; a co-simulation adapter alone does not establish a separate Digital listing. [Current release](#source-release-v0430) · [Release progression](#source-changelog-v0430).
