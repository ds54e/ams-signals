---
name: Zams
aliases:
  - zams
description: Rust analog, RF and mixed-signal circuit solver with SPICE/Spectre input, OSDI models, Verilog-AMS elaboration and gm/Id sizing workflows. Version 0.11.0 adds prebuilt companion runners and experimental transient reuse/adjoints; model, backend, platform and objective limits constrain these operations.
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
reviewedAt: '2026-12-21'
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
relations: []
---

### Scope and limits

Simulation covers an implemented pure-Rust circuit solver and mixed-signal co-simulation. Design covers transistor `gm-id` sizing-table extraction alongside narrow experimental operations: `dbeta`/`synthesize` sizes a particular 61-MOS PSP103 SAR topology through bounded scaling and numerical optimization, while `rescue` searches a finite controller-policy space and emits RTL. These are not general analog synthesis. The `dbeta` sizing path expects a KT5-shaped deck; DSPF/SPEF import and RC reduction consume extracted networks and do not supply Layout extraction. [Current release scope](#source-overview-v043) · [Sizing code](#source-sizing) · [Controller workflow](#source-rescue).

External Rust runners execute bounded zero-delay RTL with packed 1–64-bit ports; sampled X/Z fails. That path does not support raw bidirectional wires, real ports, EEnet or VPI synchronization. VPI/1-fs synchronization and Verilator DPI remain Unix-only despite Windows CLI distribution. Unsupported OSDI behavior fails closed, and the `mx` path retains a floating-node charge-retention caveat. Conservative and accelerated presets, including opt-in paths, must be distinguished when interpreting performance. [Current limits](#source-limits-v090) · [Backend contract](#source-cosim-v090).

Incremental transient-prefix reuse and checkpointed adjoints are experimental. MX disk checkpoints retain a limiter-state caveat; `--verify-cold` is the documented verification path and restoration parity remains a future gate. Transient adjoints use a fixed grid and terminal-voltage objective, support `cx`/`ax`, reject `mx`, and do not establish adaptive stepping or general foundry-model sensitivities. [Incremental preview](#source-incremental-preview) · [Adjoint preview](#source-adjoint-preview) · [Current limits](#source-limits-current).

### Implementation

Six Rust crates (`zams-api`, `zams-detmath`, `zams-osdi`, `zams-vams`, `zams-solve` and `zams-cli`) provide the IR, deterministic math kernels, OSDI compact-model loader, Verilog-AMS parser/elaborator, sparse numerical solver and CLI. The established solver capabilities through `v0.4.3` include the following; later releases extend co-simulation as described below. Implemented analyses include `.op`, `.dc` (including `.dc list`), `.ac`, `.xf`, `.tran`, `.noise`, `.stb`, `.sens`, `.sp` (including Touchstone `.s1p`–`.s16p` and mixed-mode S-parameters), CLI `zams pz` pole-zero extraction, periodic shooting/Floquet, harmonic balance, periodic and transient flicker noise, mismatch projections (`dcmatch`, `acmatch`, `tranmatch`, `stbmatch`, `hbmatch`), Monte Carlo/PVT sweeps, `zams pdk install`/`doctor` for SG13G2 (PSP103) and SKY130 (ECL-2.0 Berkeley BSIM4 4.8.3), and SystemVerilog co-simulation (Icarus default or Xezim). OSDI `0.3`, `0.4` (official 352B descriptor) and fail-closed `0.5` loaders are implemented, alongside Verilog-AMS `thermal` discipline and named `branch` preservation for OpenVAF emission. [Canonical source](#source-code) · [v0.4.3 overview](#source-overview-v043) · [Changelog](#source-changelog-v043).

The project marks two-tone and autonomous `hb`/`pac`/`pxf`/`pnoise`/`floquet`, envelope analysis, OSDI 0.5 modules, diagnostic/design commands (`why`, `ledger`, `multiverse`, `rerun`, `forall`, `prove`, `margin`, `rescue`, `dbeta`) and advanced co-simulation paths (1 fs VPI synchronization, multi-island co-simulation, real-number/EEnet ports, cross-backend restore and FST export) experimental. Version 0.5.0 implements CLI `.tran ... UIC` with capacitor/inductor initial conditions and checkpoint restrictions. Lossy coupled-line transient analysis requires a shared modal basis, and `forall` offers bounded exhaustive checking rather than unrestricted formal proof. [Release maturity](#source-overview-v043) · [Simulation limits](#source-limits-v043) · [Changelog](#source-changelog-v043).

Version 0.11.0 follows v0.10.0 with Xezim 0.11.8 struct UDN drivers, MOS1 transient/AC charge alignment, experimental incremental transient-prefix reuse and checkpointed transient adjoints. Prebuilt Linux and Windows companion runners and `setup-zams` with `cosim-runners: true` supersede the source-only runner setup; `--digital-backend verilator` selects the implemented Verilator path. [Current integration](#source-maintenance-current) · [Previous release integration](#source-version-ten) · [Changelog](#source-changelog-current) · [Runner setup](#source-cosim-current).

### Maintenance evidence

The v0.11.0 B01 report gives 15.10× with six P-cores versus one-thread ngspice-47 KLU on one host and deck. Its 0.0 LSB compares five ADC samples; 0 ULP compares Zams waveforms across thread counts. The retained status document still labels measurements v0.6.0, captured December 17; these are not new v0.11.0 measurements. [Reported benchmark boundary](#source-status-current).

Public main first-parent history progresses from the December 11 release candidate (`v0.2.0-rc1`) and December 12 `v0.2.0` release through published GitHub releases `v0.3.0`, `v0.4.0`, `v0.4.1`, `v0.4.2` and **`v0.4.3`** (`6d5f4d8ad12240ad13b635e1fb0ae067d737e8bf`, December 15, 2026 at 08:33:47 UTC, changing 221 files with OSDI 0.5 loading, solver/front-end acceleration, Verilog-AMS updates and correctness fixes). A follow-up December 15 commit refreshes documentation and adds a doc-parity CI script (`scripts/check_docs.sh`) without advancing executable solver activity. Prebuilt Linux `x86_64` and `aarch64` tarballs with `SHA256SUMS` and the `setup-zams` GitHub Action ship with the releases. Commit dates are UTC committer dates. [Initial RC](#source-initial-rc) · [v0.2.0 checkpoint](#source-activity) · [v0.4.3 executable commit](#source-activity-v043) · [v0.4.3 release](#source-release-v043).

The current release is v0.11.0, integrated December 21, 2026. Version 0.10.0 supplies the preceding companion-runner integration. Native Windows x64 CLI binaries first shipped in v0.5.2. [Current integration](#source-maintenance-current) · [Previous integration](#source-version-ten) · [Release](#source-release-current).

### Development provenance

The project maintainer (`ds54e`) directly discloses AI-assisted development of Zams's Rust solver implementation. The public repository README and commit history do not separately record per-commit AI attribution trailers, so this label relies on direct maintainer disclosure paired with the canonical public implementation. Numerical sizing, finite search and conventional solver/co-simulation execution leave the Design and Simulation AI flags false. [Public implementation](#source-code) · [Initial overview](#source-overview) · [v0.4.3 scope](#source-overview-v043) · [Sizing operation](#source-sizing) · [Controller search](#source-rescue).

### Selection boundary

Zams is a substantial pure-Rust analog/RF/mixed-signal simulator with published Linux and Windows releases, OSDI compact-model loading, SystemVerilog co-simulation and `gm-id`/specialized design workflows. The `v0.4.0` SHA-256-sealed benchmark snapshot compares 60 unmodified SG13G2 and SKY130 circuits against `ngspice-47` KLU and `VACASK 0.3.4` with reported `0 ULP` 1T/20T determinism, and upstream Public CI passes at the reviewed `v0.4.3` head; those remain project-published simulation benchmarks and upstream CI records without measured silicon data or independent reproduction. Because public history still spans a concentrated multi-release December launch period, longer-term maintenance follow-through remains a future review item. The co-simulation adapter does not alone justify a separate Digital listing. [v0.4.3 scope](#source-overview-v043) · [Sealed open-PDK benchmark snapshot](#source-benchmarks-v040) · [v0.4.3 Public CI](#source-ci-v043) · [Earlier Public CI](#source-ci).

The status document retained at v0.11.0 identifies its measurements as a v0.6.0 snapshot captured December 17, 2026 UTC. Those simulation-to-simulation benchmarks are not new v0.11.0 measurements, measured silicon evidence or independently reproduced accuracy results. [Versioned benchmark snapshot](#source-status-current).
