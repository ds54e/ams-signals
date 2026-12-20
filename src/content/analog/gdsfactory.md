---
name: GDSFactory
aliases: []
description: Parametric chip-layout generation, hierarchical composition and electrical or photonic routing. Stable v9.51.0 includes an optional model-hosted component-design skill; the Rust-based v10 prerelease changes the core and APIs, with no equivalent shipped AI workflow established in its reviewed tree. Electromagnetic solvers and commercial extensions remain separate integrations.
scope:
  layout:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: Claude is credited on the executable Path.plot() restoration in commit ea2f072630d9039a4a04b00cd06a64712e74fdf4, integrated through PR 5214. The implementation remains in python/gdsfactory/path.py at the reviewed v10 head.
  sources:
    - development-credit
    - development-retained
  reviewedAt: '2026-12-20'
access: Stable v9 uses kfactory/KLayout and suitable PDK definitions. The Rust-based v10 prerelease requires Python 3.12 or later; its Rust core is MIT/Apache-2.0 dual-licensed, Python is MIT, and vendored components retain their notices.
addedAt: '2026-10-22'
reviewedAt: '2026-12-20'
sources:
  - id: code
    title: Canonical public implementation
    url: https://github.com/gdsfactory/gdsfactory
    purpose: code
  - id: readme
    title: Project overview at the reviewed revision
    url: https://github.com/gdsfactory/gdsfactory/blob/727e64e67753810da456a9b8fcd9bfc09939c36b/README.md
  - id: implementation-1
    title: Electrical pad-routing implementation
    url: https://github.com/gdsfactory/gdsfactory/blob/727e64e67753810da456a9b8fcd9bfc09939c36b/gdsfactory/routing/add_electrical_pads_top.py
  - id: implementation-2
    title: Electrical routing examples
    url: https://github.com/gdsfactory/gdsfactory/blob/727e64e67753810da456a9b8fcd9bfc09939c36b/docs/notebooks/04_routing_electrical.py
  - id: implementation-3
    title: Historical model-hosted component-design skill
    url: https://github.com/gdsfactory/gdsfactory/blob/727e64e67753810da456a9b8fcd9bfc09939c36b/.agents/skills/gdsfactory-component-designer/SKILL.md
  - id: activity
    title: 'Reviewed meaningful change: Feat/extrude config (#4898)'
    url: https://github.com/gdsfactory/gdsfactory/commit/8b6fe0ae8db7eac245a9b67d1fece75fc8d3aa6a
  - id: development-retained-20261022
    title: Retained executable contribution at the reviewed head
    url: https://github.com/gdsfactory/gdsfactory/blob/727e64e67753810da456a9b8fcd9bfc09939c36b/gdsfactory/samples/16_component_sequence2.py
  - id: website
    title: Official project website and documentation
    url: https://gdsfactory.github.io/gdsfactory/
    purpose: official
  - id: activity-review-20261115
    title: Restore PDK layer indexes on reactivation
    url: https://github.com/gdsfactory/gdsfactory/commit/596617d115aaddda8424888b34b685f5a9750c9e
  - id: implementation-review-20261115
    title: Retained PDK layer-restoration implementation
    url: https://github.com/gdsfactory/gdsfactory/blob/946864e77860dbe1ab81135e597b5d499af2f93e/gdsfactory/pdk.py
  - id: tests-review-20261115
    title: PDK reactivation and geometry-preservation regressions
    url: https://github.com/gdsfactory/gdsfactory/blob/946864e77860dbe1ab81135e597b5d499af2f93e/tests/test_pdk.py
  - id: release-review-20261115
    title: Published stable GDSFactory v9.51.0
    url: https://github.com/gdsfactory/gdsfactory/releases/tag/v9.51.0
  - id: skill-release-review-20261115
    title: Component-designer skill at the stable release commit
    url: https://github.com/gdsfactory/gdsfactory/blob/d3b218d916fe8d8601c46ff49edf9e32bca65cef/.agents/skills/gdsfactory-component-designer/SKILL.md
  - id: helper-release-review-20261115
    title: Executable component-visualization helper at the stable release commit
    url: https://github.com/gdsfactory/gdsfactory/blob/d3b218d916fe8d8601c46ff49edf9e32bca65cef/.agents/skills/gdsfactory-component-designer/scripts/visualize_component.py
  - id: spacing-repair
    title: December 19 spacing-repair geometry write-back integration
    url: https://github.com/gdsfactory/gdsfactory/commit/8c4416d4a27fb13a402eb511bae540ea73db50cf
  - id: v10-overview
    title: Rust core, persistent projects and v10 migration requirements
    url: https://github.com/gdsfactory/gdsfactory/blob/8c4416d4a27fb13a402eb511bae540ea73db50cf/README.md
  - id: v10-prerelease
    title: GDSFactory v10.0.0rc3 prerelease
    url: https://github.com/gdsfactory/gdsfactory/releases/tag/v10.0.0rc3
  - id: development-credit
    title: Claude-credited Path plotting restoration
    url: https://github.com/gdsfactory/gdsfactory/commit/ea2f072630d9039a4a04b00cd06a64712e74fdf4
  - id: development-retained
    title: Retained executable Path plotting implementation
    url: https://github.com/gdsfactory/gdsfactory/blob/8c4416d4a27fb13a402eb511bae540ea73db50cf/python/gdsfactory/path.py
---

### Scope and limits

The exposed operations support Layout. The AI prefix describes the optional implemented model-hosted workflow or the explicitly evaluated AI task. It does not classify the conventional checker or numerical engine as AI.

The earlier meaningful checkpoint was the November 12 PDK reactivation repair (`596617d115aaddda8424888b34b685f5a9750c9e`), reviewed from its implementation and regressions. The later material-card commit was the raw head of that earlier capture. [Implementation activity](#source-activity-review-20261115).

Review was static: public implementation and published tests/documentation were inspected. No external EDA, model/API benchmark, foundry qualification or numerical-accuracy experiment was independently rerun.

The optional AI Layout classification remains grounded in the published v9.51.0 component-designer skill and helper. That skill and the earlier provenance sample are absent from the reviewed v10 tree, so the v9 workflow does not establish AI Layout capability in v10. Rust uses a choice of MIT or Apache-2.0, Python uses MIT, and vendored notices apply separately. [Stable workflow](#source-skill-release-review-20261115) · [Stable helper](#source-helper-release-review-20261115) · [Current architecture](#source-v10-overview).

### Implementation

The core contains electrical-pad/routing operations. A released component-designer skill specifies model-driven component generation, visualization and iterative modification, establishing optional AI Layout for that component workflow. It does not establish AI Simulation or attribute GDSFactory+ or gsim solvers to the core. The reviewed v10 development line replaces kfactory/KLayout with a Rust core and persistent project storage; Python and PDK/component APIs change. Version v10.0.0rc3 was published December 18, 2026, separately from stable v9.51.0. [Architecture and migration](#source-v10-overview) · [Prerelease](#source-v10-prerelease).

[Project overview](#source-readme); [Electrical pad routing](#source-implementation-1); [Electrical routing examples](#source-implementation-2); [Historical component skill](#source-implementation-3).

### Maintenance evidence

The PDK reactivation repair restores layer-enum indexes, relocates foreign layers with their shapes, merges duplicate registrations and temporarily unlocks cells before restoring their lock state. Published regressions cover occupied, swapped, missing and duplicate layer registrations and retained geometry; they were inspected, not executed. Switching to a different PDK still clears cached cells, so this repair does not promise that existing components survive a PDK switch. [Implementation](#source-implementation-review-20261115) · [Regressions](#source-tests-review-20261115).

The stable v9.51.0 tag and reviewed main have diverged; these development fixes are not attributed to that release. The tagged source already contains the component-designer skill and its executable visualization helper: the model chooses component parameters and modifications, while the helper invokes the library and renders geometry. This supports the existing optional AI Layout classification, independently of development attribution or generic AI configuration files. It adds no AI Simulation claim. [Stable release](#source-release-review-20261115) · [Released task workflow](#source-skill-release-review-20261115) · [Executable helper](#source-helper-release-review-20261115).

The latest meaningful first-parent checkpoint is the December 19, 2026 at 09:47:12 UTC integration of PR 5206. It repairs spacing-repair geometry write-back in the Rust core so success cannot be reported while the exported gap remains, with a spacing regression. This post-prerelease change is separate from the December 18 rc3 publication and stable v9.51.0. [Geometry repair](#source-spacing-repair) · [Prerelease](#source-v10-prerelease).

### Development provenance

The earlier Claude-credited component-sequence sample documents v9 history but is absent from the reviewed v10 tree. Fresh evidence is the December 19, 2026 UTC Claude-credited restoration of `Path.plot()`, integrated through PR 5214 and retained in `python/gdsfactory/path.py`. This supports AI-assisted development without establishing a v10 runtime AI workflow. [Historical credit](#source-activity) · [Historical sample](#source-development-retained-20261022) · [Current credited implementation](#source-development-credit) · [Retained plotting code](#source-development-retained).
