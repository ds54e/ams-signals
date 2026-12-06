---
name: "GDSJam"
aliases: []
description: "Browser and desktop viewer for hierarchical GDSII/DXF geometry with layer controls, accelerated rendering and synchronized collaborative inspection. Local viewing processes files on the device, while collaboration uploads layouts to a server for sharing; the workflow supports physical-design review rather than RTL editing or signoff verification."
scope:
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "A Claude-credited commit changes the viewer's executable renderer selector to default to WebGL2 while retaining a Pixi fallback. It is integrated into main, and the reviewed head retains the selection logic."
  sources: ["dev-renderer","renderer"]
  reviewedAt: "2026-12-06"
access: "GPL-3.0-only source at the reviewed head. Browser viewing runs client-side; desktop builds require the web toolchain and Tauri/Rust. Collaborative sessions require server services and upload shared layouts."
addedAt: "2026-12-06"
reviewedAt: "2026-12-06"
sources:
  - id: "code"
    title: "Canonical GDSJam repository"
    url: "https://github.com/jwt625/gdsjam"
    purpose: code
  - id: "official"
    title: "Official GDSJam viewer"
    url: "https://gdsjam.com/"
    purpose: official
  - id: "overview"
    title: "Viewing, collaboration, desktop setup and data handling"
    url: "https://github.com/jwt625/gdsjam/blob/fc253fd1e1f2429c1534704ba0866b8b30f65522/README.md"
  - id: "renderer"
    title: "Retained renderer initialization and selection logic"
    url: "https://github.com/jwt625/gdsjam/blob/fc253fd1e1f2429c1534704ba0866b8b30f65522/src/lib/viewer/initializeViewerRenderer.ts"
  - id: "dev-renderer"
    title: "Claude-credited default-renderer selection change"
    url: "https://github.com/jwt625/gdsjam/commit/ab95d6e16fd311a872045bbe2ab841b4e4987e35"
  - id: "activity"
    title: "Unload inactive render scopes and add lifecycle regressions"
    url: "https://github.com/jwt625/gdsjam/commit/c5e0f8895d12f75ea43ac30ac5cbf0bcd0540c36"
  - id: "maintenance-earlier"
    title: "First-parent merge of viewer stability and collaboration repairs"
    url: "https://github.com/jwt625/gdsjam/commit/ee4e8bfb996ea90873440ef133fffc10ce32c417"
---

### Scope and limits

Layout covers hierarchical geometry inspection, layer visibility and shared viewing of implemented designs. Local viewing is client-side; collaboration temporarily uploads files to a server for sharing. Geometry review does not establish fabrication correctness or a complete physical-verification flow. [Features and privacy boundary](#source-overview).

### Implementation

The web application combines hierarchical layout parsing, accelerated rendering and synchronized session state. The desktop wrapper adds file watching and reload behavior. The reviewed initialization code selects WebGL2 by default with a Pixi fallback; these rendering and collaboration operations are conventional, not runtime AI. [Viewer architecture](#source-overview) · [Renderer selection](#source-renderer).

### Maintenance evidence

February 15, 2026 integration improves viewer stability and collaboration authentication. The August 8, 2026 first-parent main checkpoint unloads inactive render scopes and adds regressions preventing a previous document from reappearing. Later renderer work supports current implementation claims without replacing this verified activity checkpoint. [Earlier repairs](#source-maintenance-earlier) · [Activity checkpoint](#source-activity) · [Later renderer change](#source-dev-renderer).

### Development provenance

The renderer-selector commit explicitly credits Claude through an Anthropic co-author trailer. Its executable branch selects WebGL2 unless the Pixi fallback is requested; the commit is an ancestor of the reviewed main head and the pinned initializer retains that behavior. This bounded contribution supports AI-assisted development, independently of the conventional runtime. [Credited change](#source-dev-renderer) · [Retained code](#source-renderer).

### Selection boundary

Shared browser/desktop inspection of hierarchical GDS supplies a distinct workflow alongside desktop layout editors and headless renderers. Review covered public source, commits and operating-mode documentation; collaborative sessions and rendering performance were not independently exercised. [Workflow](#source-overview).
