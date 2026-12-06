---
name: "Vyges GDS View"
aliases: ["vyges-gds-view","gds-view"]
description: "Headless Rust CLI and library for inspecting GDS/OASIS geometry through layer-filtered SVG and PNG rendering, selected windows and violation-marker overlays. Mask-aware coloring supports review of multipatterned layers, while supplied markers remain external findings rather than independently computed DRC or LVS results."
scope:
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude-credited commit changes the executable CLI loader to Library::load_any, enabling GDS/OASIS input dispatch. The commit is integrated into main, and the reviewed CLI retains that call."
  sources: ["dev-oasis","cli"]
  reviewedAt: "2026-12-06"
access: "Apache-2.0 Rust source; building requires the Rust toolchain and shared Vyges layout/geometry dependencies. Rendering is headless; violation coordinates must come from another tool."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: "code"
    title: "Canonical Vyges GDS View repository"
    url: "https://github.com/vyges-tools/gds-view"
    purpose: code
  - id: "overview"
    title: "Headless rendering workflow and inspection limits"
    url: "https://github.com/vyges-tools/gds-view/blob/d5decd5b52d9eb9b33f63b4952a26036c47d0e69/README.md"
  - id: "cli"
    title: "Retained format dispatch, windows, masks and output controls"
    url: "https://github.com/vyges-tools/gds-view/blob/d5decd5b52d9eb9b33f63b4952a26036c47d0e69/src/main.rs"
  - id: "dev-oasis"
    title: "Claude-credited OASIS input dispatch implementation"
    url: "https://github.com/vyges-tools/gds-view/commit/99f779b099899a2577b715c0ebcb08dd62403aeb"
  - id: "activity"
    title: "Add mask-aware SVG and PNG visualization"
    url: "https://github.com/vyges-tools/gds-view/commit/330fab3d0c7b657077988edf90f2afd9a66979d5"
  - id: "maintenance-earlier"
    title: "Add bounded-window PNG rendering"
    url: "https://github.com/vyges-tools/gds-view/commit/8c8b3be5d4db490f2b87ffab312df828fa3811a3"
---

### Scope and limits

Layout covers inspection of implemented geometry through rendered artifacts. The viewer accepts externally supplied violation markers; it neither computes those violations nor establishes DRC/LVS correctness. Its headless rendering operation does not require an interactive editor or display server. [Inspection boundary](#source-overview) · [CLI](#source-cli).

### Implementation

The CLI loads GDS or OASIS through the shared layout library, flattens a selected top cell and emits SVG or bounded PNG output. Layer filters, window coordinates, mask mapping and marker overlays control the visual result. These are conventional geometry and raster/vector rendering operations. [Retained implementation](#source-cli).

### Maintenance evidence

July 18, 2026 work adds selected-window PNG rendering so individual layout regions can be inspected. The November 8, 2026 first-parent main checkpoint adds per-mask coloring and legend entries for multipatterned layers in SVG and PNG. [Window rendering](#source-maintenance-earlier) · [Mask visualization](#source-activity).

### Development provenance

The OASIS-dispatch commit explicitly credits Claude through an Anthropic co-author trailer and replaces the GDS-only load call with executable format dispatch. It is an ancestor of the reviewed main head, whose CLI retains Library::load_any. This supports AI-assisted development for the integration change without attributing the underlying parser dependency to AI. [Attributed diff](#source-dev-oasis) · [Retained loader](#source-cli).

### Selection boundary

The reusable contribution is automated layout-review imagery for reports and CI, separate from a parser library or the Vyges extraction engine. Source review establishes the controls and implementation; rendering performance and external violation accuracy were not independently tested. [CLI workflow](#source-cli) · [Project boundary](#source-overview).
