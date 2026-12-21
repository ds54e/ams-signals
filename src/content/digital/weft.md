---
name: "Weft"
aliases: []
description: "Native digital waveform viewer with saved views, command-line window control, derived signals and protocol inspection. Its GPUI interface uses Wellen to load VCD, FST and GHW traces, presenting hierarchy and selected signals for interactive verification without running the design."
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is coauthor-credited on the array-path resolution repair and regression tests; the corrected signal-resolution logic remains in the reviewed main branch."
  sources:
    - array-resolution-credit
    - retained-signal-resolution
  reviewedAt: '2026-12-21'
access: "Public Rust/GPUI source under MIT or Apache-2.0; requires supported desktop build dependencies and externally generated waveform files."
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: "Canonical Weft repository"
    url: "https://github.com/lukad/weft"
    purpose: code
  - id: activity
    title: "Run every CI test binary after an earlier test failure"
    url: "https://github.com/lukad/weft/commit/f4829e37a51cbf2cba7658c181cbe4e599ca397e"
  - id: array-resolution-credit
    title: "Claude-credited correction of array and generated-scope selection"
    url: "https://github.com/lukad/weft/commit/e2f356742a0982a9f3814f2f439db000ebbd083b"
  - id: retained-signal-resolution
    title: "Retained hierarchy and array-element resolution"
    url: "https://github.com/lukad/weft/blob/c629ebfa00d93c4d8df369bbc6ef7267814e1084/crates/weft-core/src/model.rs"
  - id: waveform-loading
    title: "Wellen-backed waveform loading and signal retrieval"
    url: "https://github.com/lukad/weft/blob/c629ebfa00d93c4d8df369bbc6ef7267814e1084/crates/weft-core/src/formats/wellen.rs"
  - id: viewer-document
    title: "Waveform documents and displayed signal rows"
    url: "https://github.com/lukad/weft/blob/c629ebfa00d93c4d8df369bbc6ef7267814e1084/src/document.rs"
  - id: project-overview
    title: "Viewer features and setup"
    url: "https://github.com/lukad/weft/blob/c629ebfa00d93c4d8df369bbc6ef7267814e1084/README.md"
  - id: package-license
    title: "Package configuration and dual-license declaration"
    url: "https://github.com/lukad/weft/blob/c629ebfa00d93c4d8df369bbc6ef7267814e1084/Cargo.toml"
---

### Scope and limits

Weft provides conventional Verification through recorded-waveform inspection. VCD and FST support establish its digital workflow alongside GHW input; it does not run RTL simulation, synthesize designs or implement physical layout. [Waveform loading](#source-waveform-loading) · [Viewer overview](#source-project-overview).

### Implementation

Wellen supplies waveform parsing and lazy signal retrieval, while Weft connects hierarchy resolution to document rows and a native GPUI interface. Saved views, derived signals and command-line window control belong to this interactive viewer workflow. [Loader](#source-waveform-loading) · [Document integration](#source-viewer-document) · [Features](#source-project-overview).

### Maintenance evidence

After its December 2, 2026 launch, the December 10 repair corrected array-index and generated-scope selection with regressions. The December 14 meaningful checkpoint makes CI continue through every test binary after a failure; later version metadata and dependency updates are not promoted as substantive checkpoints. [Selection repair](#source-array-resolution-credit) · [CI maintenance](#source-activity).

### Development provenance

The array-path repair explicitly credits Claude with an Anthropic coauthor address and changes executable resolution logic and tests. The corrected model resolver remains integrated at the reviewed main-branch revision, supporting AI-assisted development without runtime AI. [Credited repair](#source-array-resolution-credit) · [Retained resolver](#source-retained-signal-resolution).

### Selection boundary

The independently usable native viewer adds window control and interactive inspection beyond its Wellen parser dependency. Its public history is short, although post-launch correctness repairs demonstrate follow-through; no independent GUI or performance validation was performed. [Viewer workflow](#source-project-overview) · [Package and licensing](#source-package-license).
