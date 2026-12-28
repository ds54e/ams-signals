---
name: wavepeek
description: Stateless CLI for hierarchy, signal, Boolean-condition, real/ASCII-string and protocol-event queries on a single RTL waveform dump, with a bundled agent skill. Native builds read VCD, FST and uncompressed GHW, while optional Linux x86_64 source builds add FSDB, SHM, WLF, VWDB and WDB readers; it does not compare dumps or verify protocol compliance.
scope:
  verification:
    ai: true
access: Public Apache-2.0 source and prebuilt binaries supporting VCD, FST and uncompressed GHW; optional FSDB, SHM, Questa WLF, Xcelium VWDB and Vivado WDB readers require Linux x86_64 GNU source builds with compatible vendor reader libraries.
addedAt: '2026-11-16'
reviewedAt: '2026-12-28'
sources:
  - id: official
    title: Official project website
    url: https://kleverhq.github.io/wavepeek/
    purpose: official
  - id: code
    title: Canonical public implementation
    url: https://github.com/kleverhq/wavepeek
    purpose: code
  - id: readme
    title: Reviewed workflow and access boundaries
    url: https://github.com/kleverhq/wavepeek/blob/a4451a222e2971404cce574d89fcfb991b160521/README.md
  - id: activity
    title: Reviewed first-parent integration of substantive implementation
    url: https://github.com/kleverhq/wavepeek/commit/c5db17bb852bae9dd2a44563512268a100253e90
  - id: implementation
    title: Reviewed implementation and validation change
    url: https://github.com/kleverhq/wavepeek/commit/2bc7a5fe711b7e43ec093ee8a511481867ddc623
  - id: retained
    title: Current implementation at review
    url: https://github.com/kleverhq/wavepeek/blob/a4451a222e2971404cce574d89fcfb991b160521/skills/wavepeek/SKILL.md
  - id: skill-bundle
    title: Packaged executable skill distribution
    url: https://github.com/kleverhq/wavepeek/blob/a4451a222e2971404cce574d89fcfb991b160521/src/skill.rs
  - id: review-20261128-activity
    title: November 26 multidimensional selector correction
    url: https://github.com/kleverhq/wavepeek/commit/e55d1f417117344ef2171deba3c40beba23cd358
  - id: review-20261128-selection
    title: Retained multidimensional path spelling
    url: https://github.com/kleverhq/wavepeek/blob/c77432cf201d10d45983a0ce4554c92507f5d2db/src/waveform/selection.rs
  - id: review-20261128-path-tests
    title: Retained path-selection regressions
    url: https://github.com/kleverhq/wavepeek/blob/c77432cf201d10d45983a0ce4554c92507f5d2db/tests/path_style_cli.rs
  - id: review-20261128-readme
    title: Current command and reader boundaries
    url: https://github.com/kleverhq/wavepeek/blob/c77432cf201d10d45983a0ce4554c92507f5d2db/README.md
  - id: review-20261128-skill
    title: Current bundled query workflow
    url: https://github.com/kleverhq/wavepeek/blob/c77432cf201d10d45983a0ce4554c92507f5d2db/skills/wavepeek/SKILL.md
  - id: review-20261128-format-tests
    title: November 27 cross-format smoke and verification changes
    url: https://github.com/kleverhq/wavepeek/commit/3d087c5c6b2bb0eb482934e9ee3cae7d2843c691
  - id: related-waveq
    title: Indexed query and comparison alternative
    url: https://github.com/IshaanDugar/waveq/blob/eeb88e9045244e4816d18b0aa3d4ca1688baf0a1/README.md
  - id: related-wavetools
    title: File extraction and comparison alternative
    url: https://github.com/hudson-trading/wavetools/blob/ebbd304b6c62bc7390a3f8d06c0b699e0e8dcbfb/README.md
  - id: release-4-0-0
    title: Published wavepeek v4.0.0 with GHW, optional vendor readers and real or string queries
    url: https://github.com/kleverhq/wavepeek/releases/tag/v4.0.0
  - id: release-4-0-1
    title: Published wavepeek v4.0.1 with FSDB enum-wire fix and Git build metadata
    url: https://github.com/kleverhq/wavepeek/releases/tag/v4.0.1
  - id: maintenance-20261217
    title: December 17 CLI version commit metadata for untagged Git builds
    url: https://github.com/kleverhq/wavepeek/commit/889ced39e9ff9eade90b0cf40bec3d356e8b202f
  - id: readme-v4-0-1
    title: Wavepeek v4.0.1 command, format and optional reader documentation
    url: https://github.com/kleverhq/wavepeek/blob/6da68f3ab4ba583200d8cccd0398d4a2db3b3f57/README.md
---

### Scope and limits

Verification covers stateless single-dump RTL waveform inspection, Boolean condition checking, AMBA and generic event extraction, and a bundled model-hosted agent skill that guides debug sampling and evidence interpretation, supporting AI Verification while the CLI itself executes deterministically. Wavepeek is not an interactive GUI/TUI viewer, does not stream live simulator sessions, does not compare separate waveform dumps and does not verify full protocol compliance. [Workflow boundaries](#source-readme) · [v4.0.1 documentation](#source-readme-v4-0-1) · [Skill distribution](#source-skill-bundle).

### Implementation

Each CLI invocation opens a waveform dump, executes a query (`info`, `scope`, `signal`, `value`, `change`, `property`, `extract`) and emits text, JSON or JSONL output. The binary embeds its skill package (`wavepeek skill`) rather than relying on external prompt snippets. Release `v4.0.0` expanded native builds to read uncompressed GHW (1 fs resolution) alongside VCD and FST, added optional Linux x86_64 GNU source-build readers for Questa WLF, Xcelium VWDB directories and Vivado WDB (alongside FSDB and SHM), added real and ASCII string sample queries with `value_kind` JSON metadata, defaulted output paths to SystemVerilog spelling and introduced `$signal("path")` explicit path addressing in expressions. Release `v4.0.1` fixed FSDB enum/wire signal-ID sharing and added short commit metadata to `--version` for untagged Git builds. [v4.0.0 release](#source-release-4-0-0) · [v4.0.1 release](#source-release-4-0-1) · [Bundled skill](#source-retained) · [Current skill workflow](#source-review-20261128-skill).

### Maintenance evidence

Canonical `main` history records ongoing technical follow-through from November into December 2026. Earlier checkpoints fixed multidimensional unpacked-array selector spelling and added cross-format smoke and identity checks. In December 2026, `v4.0.0` (December 4) shipped the GHW, WLF/VWDB/WDB, real/ASCII string and `$signal("path")` expansions, followed on December 17 by `v4.0.1` and substantive commit `889ced39e9ff9eade90b0cf40bec3d356e8b202f` exposing untagged Git commit hashes in CLI version output (skipping the subsequent release version-bump commit at HEAD). [Initial integration](#source-activity) · [Implementation change](#source-implementation) · [November path fix](#source-review-20261128-activity) · [Retained path code](#source-review-20261128-selection) · [Path tests](#source-review-20261128-path-tests) · [Format checks](#source-review-20261128-format-tests) · [v4.0.0 release](#source-release-4-0-0) · [December 17 CLI checkpoint](#source-maintenance-20261217).

### Development provenance

Reviewed repository history does not establish qualifying credited AI-authored executable commits retained on canonical `main`, so no AI-ASSISTED provenance label is applied. [Canonical repository](#source-code).

### Selection boundary

Retain the listing for stateless single-dump waveform queries across open and optional vendor formats paired with its packaged debug skill. WaveQ instead persists a selective SQLite index for bounded offline property checks and cross-run queries, while wavetools focuses on file transformation and waveform comparison. Optional proprietary readers remain dependent on local vendor SDKs; upstream builds and vendor-reader runs were not independently reproduced for this review. [Prior command boundaries](#source-review-20261128-readme) · [v4.0.1 boundaries](#source-readme-v4-0-1) · [WaveQ](#source-related-waveq) · [wavetools](#source-related-wavetools).
