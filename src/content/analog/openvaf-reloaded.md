---
name: OpenVAF-Reloaded
aliases: []
description: Verilog-A compiler producing OSDI 0.5 model libraries for compatible circuit simulators, shipped in v24.0.3mob with Salsa 0.29 incremental compilation and LLVM 18–23 support. Hidden-state diagnostics, VAMS-2023 event/filter parsing and crash fixes improve compilation, while monitored event controls still warn that events are not scheduled.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude- and Cursor-credited development implemented VAMS-2023 named events and jump statements across compiler representation, validation and lowering. The current lowering code retains these language-support paths.
  sources:
    - development-audit-implementation
    - development-audit-extension
    - development-audit-retained
  reviewedAt: '2026-12-21'
access: Public Rust/LLVM compiler; generated libraries require a simulator implementing the matching OSDI interface. Release v24.0.3mob requires Rust 1.95+ with Salsa 0.29, supports LLVM 18–23 and ships macOS ARM64 bundles pinned to LLVM 21 (Intel macOS dropped).
addedAt: '2026-09-05'
reviewedAt: '2026-12-26'
sources:
  - id: code
    title: Canonical public source repository
    url: https://github.com/OpenVAF/OpenVAF-Reloaded
    purpose: code
  - id: readme
    title: README at the reviewed default-branch revision
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/blob/fdf2522b70f42793f64b1c72f0195c96dea0cc19/README.md
  - id: activity
    title: Reviewed substantive default-branch update
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/fdf2522b70f42793f64b1c72f0195c96dea0cc19
  - id: interface
    title: OSDI 0.4 interface at the reviewed revision
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/blob/fdf2522b70f42793f64b1c72f0195c96dea0cc19/openvaf/osdi/header/osdi_0_4.h
  - id: development-audit-implementation
    title: Reviewed AI-attributed implementation
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/a7a9babae2239a13c3dab92256f69c3d4811b54c
  - id: development-audit-extension
    title: Reviewed coordinated implementation extension
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/59aeb49def4f755434178b6749a59a80be2edbdf
  - id: development-audit-retained
    title: Retained implementation at the reviewed repository head
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/blob/c73ac1ee6a70833da50a8739cd36228244d2b7a2/openvaf/hir_lower/src/stmt.rs
  - id: review-20261031-bounds
    title: Minimum of multiple timestep bounds with conditional regression
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/008babf9855f9e79a1e759b51e1b92451564b6c2
  - id: review-20261031-events
    title: Explicit warning for event controls without scheduling
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/4d33225bb851c700f2d3f12f3df8554422475f54
  - id: review-20261031-cache
    title: Target and code-generation settings in batch cache keys
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/9a75d3d3c2f730ce92b78ca4f67e98adc929297d
  - id: review-20261031-concurrency
    title: Unique batch intermediates and atomic final-library replacement
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/83c251f48cea442c9869c0cb6453dcd9e17d7dfd
  - id: review-20261103-integration
    title: Reconcile maintained compiler with upstream OSDI 0.5
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/2b5909bccd17b1cdc01a3ebced8ca7b3833c8a5c
  - id: review-20261103-interface
    title: Current OSDI 0.5 header
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/blob/2b5909bccd17b1cdc01a3ebced8ca7b3833c8a5c/openvaf/osdi/header/osdi_0_5.h
  - id: review-20261103-events
    title: Retained unscheduled-event lint on rewritten lineage
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/fae51c35c1bffee70770403257d4d06bae054269
  - id: va-models-corpus
    title: Related portable compact-model implementations
    url: https://github.com/dwarning/VA-Models
  - id: related-compiler-lineage
    title: Distinct OpenVAF-Reloaded/OpenVAF repository and OSDI branch documentation
    url: https://github.com/OpenVAF-Reloaded/OpenVAF
  - id: legacy-compiler-endpoint
    title: Former arpadbuermen/OpenVAF endpoint redirects to the distinct compiler repository
    url: https://github.com/arpadbuermen/OpenVAF
  - id: numerical-jacobian-fixes
    title: December 2 numerical, sensing-current and output-multiplicity corrections
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/0aad5faf43b3d3f8a79e20b9ea46b1a86c0baeb5
  - id: maintenance-current
    title: Salsa incremental compilation migration
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/c73ac1ee6a70833da50a8739cd36228244d2b7a2
  - id: strobe-fix
    title: Binary-format strobe simulator-crash repair
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/c66739cda1b9f84349efecd25f2d6271fd509ae5
  - id: hidden-state-warning
    title: Diagnostics for operators requiring hidden-state mode
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/51a6849cb6a8b3f50ff835d9f04829044dddfc73
  - id: release-v24-0-3mob
    title: Published OpenVAF-Reloaded v24.0.3mob release
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/releases/tag/v24.0.3mob
  - id: maintenance-v24-0-3mob
    title: Release packaging, LLVM 21 macOS ARM64 pinning and startup check script
    url: https://github.com/OpenVAF/OpenVAF-Reloaded/commit/041cb45b75d133da936a995e08a3a5c29741a0f4
---

### Scope and limits

Compiles Verilog-A models into dynamic libraries implementing the OSDI simulator API. The delivered model libraries serve conventional Simulation; electrical execution occurs in the host simulator, and host OSDI 0.5 compatibility remains separate from compiler generation. [Compiler documentation](#source-readme) · [OSDI 0.5 header](#source-review-20261103-interface) · [Historical OSDI 0.4 header](#source-interface).

The October 23 lowering change takes the minimum across multiple `$bound_step` calls instead of allowing the last call to overwrite an earlier tighter bound, with a conditional-call MIR fixture. Separately, the `unscheduled_event` lint still warns that `cross`, `above`, `timer` and `absdelta` event expressions are checked without participating in simulator event-time scheduling; the guarded body evaluates on each analog-block evaluation. Retained-state handling and named-event lowering do not supply missing event-time scheduling. [Bound and regression](#source-review-20261031-bounds) · [Diagnostic and fixtures](#source-review-20261031-events) · [Retained scheduling limitation](#source-review-20261103-events).

Batch-compiler corrections incorporate target/CPU/optimization/codegen settings in cache keys and use unique temporary artifacts with atomic final rename, reducing incorrect cache reuse and concurrent file collisions. Release `v24.0.3mob` drops Intel macOS release bundles while pinning macOS ARM64 bundles to LLVM 21 alongside LLVM 18–23 Rust dependency support. [Cache key](#source-review-20261031-cache) · [Concurrent output handling](#source-review-20261031-concurrency) · [Version 24.0.3mob release](#source-release-v24-0-3mob).

### Maintenance evidence

Tagged release `v24.0.3mob` (published 2026-12-26T01:12:57Z, the first numbered release since August `v24.0.2mob`) ships the `mob` development work into a published release: OSDI 0.5 output, Salsa 0.29 incremental compilation (Rust 1.95+), LLVM 18–23 Rust dependency support, macOS ARM64 release bundles pinned to LLVM 21, VAMS-2023 A.6.4/A.6.5 analog event/filter argument parsing, Laplace normalized complex-root fixes, HIR nested-call input preservation, small-signal reactive coupling preservation, Jacobian flags and hidden-state mode warnings, and batch artifact separation by simulation mode. The latest reviewed meaningful `mob` first-parent checkpoint is `041cb45b75d133da936a995e08a3a5c29741a0f4` (2026-12-25T22:30:45Z), updating the executable release-verification script `scripts/openvaf-check-fetch.sh` and release workflow for the `v24.0.3mob` tag. [Version 24.0.3mob release](#source-release-v24-0-3mob) · [Latest meaningful checkpoint](#source-maintenance-v24-0-3mob) · [Salsa migration](#source-maintenance-current) · [Crash fix](#source-strobe-fix) · [Hidden-state diagnostics](#source-hidden-state-warning).

Earlier December 2 numerical, sensing-current and output-multiplicity fixes, November OSDI 0.5 reconciliation on the rewritten `mob` lineage (`2b5909bccd17b1cdc01a3ebced8ca7b3833c8a5c`) and earlier October checkpoints establish sustained compiler maintenance across the year. [Correction and regressions](#source-numerical-jacobian-fixes) · [OSDI 0.5 reconciliation](#source-review-20261103-integration) · [Earlier default-branch checkpoint](#source-activity).

The verified default branch is `mob`, despite older `master` wording in historical README snapshots. First-parent committer counts are not verified push times, and generated libraries still require a host simulator supporting the emitted OSDI version. [Interface boundary](#source-readme) · [Current OSDI 0.5 header](#source-review-20261103-interface).

### Development provenance

Named-event declaration/trigger/detection and `break`/`continue`/`return` support span syntax, HIR, semantic diagnostics and control-flow lowering, with compiler/OSDI regression fixtures. Both credited replacements on the `mob` lineage are ancestors of the reviewed head, and `openvaf/hir_lower/src/stmt.rs` retains the executable lowering paths at `v24.0.3mob`. Attribution is within OpenVAF-Reloaded and is not borrowed from the separately cataloged `ngspice-openvaf-enhancements` repository. [Named events](#source-development-audit-implementation) · [Jump statements](#source-development-audit-extension) · [Retained lowering](#source-development-audit-retained).

### Selection boundary

Two repositories use similar names. This entry's Code remains `OpenVAF/OpenVAF-Reloaded` (repository ID 896282056), whose default branch is `mob` and whose `v24.0.3mob` release outputs OSDI 0.5. `OpenVAF-Reloaded/OpenVAF` is a distinct repository (ID 748163781): its default `master` documents OSDI 0.4, with OSDI 0.5 work on `mb-experimental`, and the old `arpadbuermen/OpenVAF` endpoint redirects there. Their histories and activity counts remain separate. [Catalog implementation](#source-code) · [Other lineage](#source-related-compiler-lineage) · [Former endpoint](#source-legacy-compiler-endpoint).

VA-Models supplies model implementations and compatibility notes. The compiler supplies the OSDI artifact path, not device calibration or guaranteed support for every example. [Model sources and examples](#source-va-models-corpus).
