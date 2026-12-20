---
name: Vaporview
aliases: []
description: VS Code waveform viewer for inspecting VCD, FST and GHW traces through a WASM-backed parser and editor integration. Signal navigation and waveform inspection support RTL debugging; optional FSDB access depends on separate proprietary libraries.
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude is credited for repairing per-document waveform reader ownership. The integrated implementation retains a factory that isolates file-reader state for each document.
  sources:
  - development-credit
  - development-retained
  reviewedAt: '2026-12-20'
access: GPL-3.0 public source; requires VS Code. Optional FSDB support requires external proprietary libraries under their own terms.
addedAt: '2026-12-20'
reviewedAt: '2026-12-20'
relations: []
sources:
- id: code
  title: Canonical Vaporview implementation
  url: https://github.com/Lramseyer/vaporview
  purpose: code
- id: activity
  title: Latest reviewed meaningful first-parent implementation
  url: https://github.com/Lramseyer/vaporview/commit/e5701c35a7a2d326ea6f0a18506e243b026b16c8
- id: license
  title: GPL-3 license
  url: https://github.com/Lramseyer/vaporview/blob/1c7cc339293a943055ce991f620f3bbaa88692b7/LICENSE
- id: earlier-maintenance
  title: Earlier substantive implementation and maintenance
  url: https://github.com/Lramseyer/vaporview/commit/f140a4368389ac554c38f3db9de2ea7b6e8e34c2
- id: development-retained
  title: Per-document waveform reader and WASM integration
  url: https://github.com/Lramseyer/vaporview/blob/1c7cc339293a943055ce991f620f3bbaa88692b7/src/extension_core/wasm_handler.ts
- id: signal-parser
  title: WASM waveform parsing and signal encoding
  url: https://github.com/Lramseyer/vaporview/blob/1c7cc339293a943055ce991f620f3bbaa88692b7/src/wellen_parser/lib.rs
- id: release
  title: Published 1.6.1-release release
  url: https://github.com/Lramseyer/vaporview/releases/tag/1.6.1-release
- id: development-credit
  title: Claude-credited executable contribution
  url: https://github.com/Lramseyer/vaporview/commit/1eb33accb7ad2013a2804f97e6dfba745a315cec
---

### Scope and limits

Vaporview requires VS Code and supports waveform inspection rather than RTL generation or simulation. Optional FSDB access requires proprietary libraries whose rights are separate from the viewer license. Automation interfaces alone do not establish model-driven verification. [Reader integration](#source-development-retained) · [License](#source-license).

### Implementation

The extension loads waveform data and transfers signal changes through its WASM parser for interactive inspection. Read-only signal hierarchy and trace navigation establish conventional Verification. [Reader integration](#source-development-retained) · [Signal parser](#source-signal-parser).

### Maintenance evidence

Release 1.6.1 was published November 7, 2026 UTC. The November 19, 2026 UTC merge of PR #235 isolated readers by document to prevent shared-descriptor overwrite and double-close. On December 6, 2026 UTC, buffer preallocation and direct bit writes improved WASM signal encoding. The later lockfile-only head does not replace this implementation checkpoint. [Release](#source-release) · [Reader repair integration](#source-earlier-maintenance) · [Encoding optimization](#source-activity).

### Development provenance

Claude is explicitly coauthor-credited on the November 19 reader-lifetime repair. The contribution was merged into the canonical branch, and the refactored factory still creates per-document state. This supports AI-assisted development without implying runtime AI. [Credited repair](#source-development-credit) · [Retained factory](#source-development-retained).

### Selection boundary

Vaporview supplies an editor-integrated graphical workflow, distinct from the reusable Wellen parser and from standalone waveform viewers. [Extension implementation](#source-development-retained).
