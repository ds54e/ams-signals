---
name: Zams
aliases:
- zams
description: Rust analog, RF and mixed-signal circuit solver with SPICE/Spectre input, OSDI models, Verilog-AMS elaboration and gm/Id sizing workflows. Version 0.15.2 builds on a redesigned CLI and Xezim-first co-simulation with solver corrections and portable model installation; platform, backend and experimental sensitivity limits remain.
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
reviewedAt: '2026-12-22'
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
relations: []
---

### Scope and limits

Design covers gm/Id sizing-table extraction and specialized numerical sizing or bounded controller-policy search; the dbeta workflow expects a KT5-shaped deck and is not general analog synthesis. Simulation covers analog/RF solving and mixed-signal execution. DSPF/SPEF consumption and RC reduction do not supply Layout extraction. [Sizing](#source-sizing) · [Controller search](#source-rescue) · [Current scope](#source-overview-v0152).

Prebuilt Linux binaries require glibc 2.39. Foundry OSDI MOS transients using `.ic` or `uic` with ideal voltage supplies can fail startup constraints; the documented ring-oscillator workaround omits `.ic` and uses a short current pulse. Unsupported model behavior remains bounded by the documented solver contract. [Platform requirements](#source-overview-v0152) · [Startup limits](#source-limits-v0152).

Runner Protocol V2 supports four-state logic, real/wreal ports and Norton UDN contributions. Celox supports wide packed ports, while the standalone Veryl runner retains its 64-bit per-port limit. Legacy V1 remains two-state with 1–64-bit ports and rejects sampled X/Z. Raw bidirectional wires and VPI synchronization remain Xezim/Icarus features; availability is backend- and platform-specific. [Backend contract](#source-cosim-v0152) · [Current limits](#source-limits-v0152).

MX disk checkpoints preserve limiter history and pending damping decisions from v0.15.0; regenerate older checkpoints. Coupled incremental execution reuses one prefix while the digital peer replays from zero, and `--verify-cold` provides a comparison path. Transient adjoints still use a fixed grid and terminal-voltage objectives, support cx/ax rather than mx, and reject adaptive stepping and specified startup modes. Opt-in chgtol/`--accuracy fast` can shift edge times and is unsuitable for timing signoff or nodes below 10 fF; changing charge tolerance invalidates reuse. [Checkpoint and accuracy limits](#source-limits-v0152).

### Implementation

Six Rust crates provide circuit IR, deterministic math, OSDI loading, Verilog-AMS elaboration, numerical solving and the CLI. Implemented analyses span operating point, DC, AC, transient, noise, stability, sensitivity, S-parameters and specialized periodic workflows, with maturity and compact-model limits varying by operation. [Architecture](#source-overview) · [Current implementation](#source-overview-v0152).

Versions 0.12–0.15.2 introduce a redesigned 17-command CLI, Xezim-first co-simulation, Runner Protocol V2, portable OSDI archives and zero-Python PDK installation. Version 0.15.0 adds OSDI `$simparam`, DcopCache, nested homotopy, Celox 0.17.0 and coupled incremental sweeps. Version 0.15.2 adds block-local SCC DC solving, TICER MaxTau early exit, RF/RC timestep corrections and opt-in charge-tolerance acceleration. [Release changes](#source-changelog-v0152) · [Executable integration](#source-maintenance-v0152).

### Maintenance evidence

The latest reviewed meaningful main first-parent checkpoint is `f491c9544b23843cc605acfccf82b8f0c3c13628`, committed 2026-12-22T03:40:31Z. Version 0.15.2 was published at 2026-12-22T04:33:26Z; later documentation commits do not replace that executable checkpoint. This follows the December 11 release candidate, December 12 v0.2.0 and subsequent solver, model and co-simulation maintenance. [Current commit](#source-maintenance-v0152) · [Release](#source-release-v0152) · [Initial candidate](#source-initial-rc) · [Earlier implementation](#source-activity).

Historical benchmark snapshots and upstream CI remain evidence only for their identified versions and configurations. In particular, the status snapshot retained at v0.11.0 labels its measurements v0.6.0, captured December 17; it is not a fresh v0.15.2 accuracy or speed result. No simulation benchmark or silicon comparison was independently reproduced for this review. [Historical snapshot](#source-status-current) · [Earlier CI](#source-ci-v043).

### Development provenance

The maintainer directly discloses AI-assisted development of the Rust solver implementation. The public repository does not separately supply per-commit attribution trailers, so this classification relies on that disclosure paired with the public implementation. Numerical sizing and conventional solving leave Design and Simulation AI flags false. [Implementation](#source-code) · [Initial overview](#source-overview).

### Selection boundary

Zams provides an independent Rust analog/RF/mixed-signal solver with compact-model loading, co-simulation and sizing workflows. Successive executable releases establish technical follow-through, while the concentrated December launch period leaves longer-term maintenance to future review. Benchmarks remain project-published and version-specific; a co-simulation adapter alone does not establish a separate Digital listing. [Current release](#source-release-v0152) · [Release progression](#source-changelog-v0152).
