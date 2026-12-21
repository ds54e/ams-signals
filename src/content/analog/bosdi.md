---
name: BOSDI
aliases: []
description: Rust/Python runtime for batched OSDI compact-model execution and JAX integration beyond a single circuit simulator. Unreleased canonical OSDI 0.5 layout support breaks compatibility with historical layouts; Python accepts scalar parameters, while real parameter arrays require the checked native API.
scope:
  simulation:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: A Claude Haiku 4.5-credited commit implements residual custom_jvp rules and executable regression tests. Its default-branch integration and retention of the implementation and tests were verified.
  sources:
    - ai-change
    - ai-integration
    - code
  reviewedAt: '2026-12-12'
access: Public MIT Rust/Python source; requires compatible OSDI model binaries and the documented runtime setup. JAX integration and external model artifacts have separate requirements.
addedAt: '2026-12-12'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: Canonical BOSDI runtime implementation
    url: https://github.com/gdsfactory/bosdi
    purpose: code
  - id: runtime-docs
    title: Pinned OSDI handle runtime and execution-context documentation
    url: https://github.com/gdsfactory/bosdi/blob/a0bf4b62c5ca14ca7031bca3c0bfce489d41adab/docs/handle-runtime.md
  - id: license
    title: BOSDI MIT license
    url: https://github.com/gdsfactory/bosdi/blob/main/LICENSE
  - id: activity
    title: November 27 checked delay groups and explicit runtime-context options
    url: https://github.com/gdsfactory/bosdi/commit/a0bf4b62c5ca14ca7031bca3c0bfce489d41adab
  - id: maintenance-earlier
    title: July 27 native loading and linking repair restoring Windows support
    url: https://github.com/gdsfactory/bosdi/commit/54179395ed8d38f7e29dfabed324944932c6331e
  - id: ai-change
    title: Claude Haiku 4.5-credited residual custom_jvp implementation and tests
    url: https://github.com/gdsfactory/bosdi/commit/159907ddf29a0225614cf1b7999214401b0b5a2d
  - id: ai-integration
    title: Default-branch integration of the credited residual differentiation work
    url: https://github.com/gdsfactory/bosdi/commit/af250aef1aaf7bd1f3e017e54405ba5a1a780b02
  - id: maintenance-current
    title: Canonical OSDI 0.5 layout integration
    url: https://github.com/gdsfactory/bosdi/commit/387ed025f054a66ecef3a231eeb9a0e1fd5eb704
  - id: release-current
    title: BOSDI version 0.1.11 native packaging repair
    url: https://github.com/gdsfactory/bosdi/releases/tag/v0.1.11
relations: []
---

### Scope and limits

BOSDI executes electrical compact models through OSDI, establishing Simulation. Batched evaluation, JAX integration and numerical differentiation do not establish runtime AI. Binary OSDI differentiation and experimental Verilog-A-to-JAX lowering have different capabilities; unrestricted parameter differentiation must not be claimed for the binary path. [Runtime contract](#source-runtime-docs) · [Implementation](#source-code).

### Implementation

The Rust/Python implementation exposes a standalone model runtime with handles, checked delay groups and explicit runtime-context options. It can serve simulator integrations while remaining independently usable for compact-model evaluation. Original project source is MIT licensed; model binaries and associated dependencies retain their own requirements. [Runtime documentation](#source-runtime-docs) · [Source](#source-code) · [License](#source-license).

### Maintenance evidence

December 21 PR 52 integrates an unreleased breaking change: `version="0.5"` selects the canonical layout and rejects historical OSDI 0.5 layouts across native, Python and Circulax loaders. Python remains scalar-parameter-only; real parameter arrays require the checked native API. This is distinct from v0.1.11, published December 19, which repairs standalone native-runtime packaging. [Layout integration](#source-maintenance-current) · [Packaged release](#source-release-current).

The main first-parent checkpoints cover separate periods: July 27, 2026 at 21:35:31 UTC restores Windows support through native loading/linking changes; November 27 at 15:16:21 UTC integrates checked delay groups and explicit runtime-context options. That November integration is an earlier meaningful activity checkpoint and records runtime engineering, not an AI capability or production qualification. [Earlier compatibility repair](#source-maintenance-earlier) · [Runtime checkpoint](#source-activity).

### Development provenance

Commit 159907ddf29a0225614cf1b7999214401b0b5a2d explicitly credits Claude Haiku 4.5 for residual custom_jvp rules and regression tests. The default-branch integration is separately pinned, and the reviewed canonical tree retains the implementation and tests. This supports assisted development for that contribution without attributing the entire runtime to AI. [Credited code and tests](#source-ai-change) · [Integration](#source-ai-integration) · [Retained source tree](#source-code).

### Selection boundary

Standalone compact-model execution provides a reusable operation beyond BOSDI's role as a Circulax dependency. Selection rests on the inspectable runtime and subsequent platform and execution-context maintenance. The catalog review did not build the runtime, rerun its regression tests or independently reproduce model results. [Runtime entry points](#source-runtime-docs) · [Maintenance](#source-activity).
