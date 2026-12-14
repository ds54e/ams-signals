---
name: "OpenTAP"
aliases: ["Open Test Automation Platform"]
description: "Extensible test sequencing engine for automated measurement and production test. Built-in SCPI steps send commands, retrieve instrument responses and publish results within test plans; additional instrument and DUT capabilities depend on installed plugins."
scope:
  test: { ai: false }
  control: { ai: false }
  acquisition: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.5 is credited for the integrated deferred-output correction in PR #2570, releasing results after the final verdict and preserving deferred exceptions. The correction remains in Engine/ResultProxy.cs."
  sources: [development-credit, development-retained]
  reviewedAt: '2026-12-14'
access: "MPL-2.0 for the core; plugins can have separate terms."
addedAt: "2026-11-24"
reviewedAt: '2026-12-14'
relations:
  - company: keysight
    kind: organization-named-in-source
    source: scpi-step
sources:
  - id: website
    title: "Project documentation"
    url: "https://opentap.io/"
    purpose: official
  - id: code
    title: "Canonical project source"
    url: "https://github.com/opentap/opentap"
    purpose: code
  - id: activity
    title: "December 11 streamed Git-pack reading for package versions"
    url: "https://github.com/opentap/opentap/commit/0e95bf8791ec96e4389d0c5734ed175cd76dad2e"
  - id: prior-activity
    title: "Reviewed implementation or test change"
    url: "https://github.com/opentap/opentap/commit/2f0da929d84edbc145e2f3352b9dcf3d98fdf172"
  - id: scpi-step
    title: "Built-in SCPI command, response and result step"
    url: "https://github.com/opentap/opentap/blob/172874ff9ea60f0fa6ec9be758b3eb644da9939e/BasicSteps/ScpiStep.cs"
  - id: artifact-race
    title: "November 11 asynchronous artifact-publication race correction"
    url: "https://github.com/opentap/opentap/commit/1ff61c6953f3293154474734e80852ff90ef945a"
  - id: artifact-retained
    title: "Retained atomic final-reader completion logic"
    url: "https://github.com/opentap/opentap/blob/172874ff9ea60f0fa6ec9be758b3eb644da9939e/Engine/TestPlanRun.cs"
  - id: package-versioning
    title: "November 11 managed package-version calculation integration"
    url: "https://github.com/opentap/opentap/commit/fd7f46928aa94e5bc17e66e5eb89a45d73c04e91"
  - id: related-openhtf-phases
    title: "OpenHTF dependency-linked Python test phase example"
    url: "https://github.com/google/openhtf/blob/9f7371af4e210fddbba1cd9afdd62700b57d74a2/examples/phase_graph.py"
  - id: deferred-verdict
    title: "PR 2570 deferred outputs and exception correction"
    url: "https://github.com/opentap/opentap/pull/2570"
  - id: package-streaming
    title: "PR 2593 streamed Git-pack reading"
    url: "https://github.com/opentap/opentap/pull/2593"
  - id: development-credit
    title: "Claude-credited executable correction"
    url: "https://github.com/opentap/opentap/commit/5d4ee87ed410a3761324c5694fcb68da38e0c43b"
  - id: development-retained
    title: "Retained credited implementation"
    url: "https://github.com/opentap/opentap/blob/0e95bf8791ec96e4389d0c5734ed175cd76dad2e/Engine/ResultProxy.cs"
---

### Scope and limits

The core provides sequencing and reporting. Driver behavior, hardware timing and coverage are properties of the installed instruments and plugins.

The [implementation checkpoint](#source-prior-activity) records a substantive upstream change. Repository activity does not establish hardware accuracy or an independent system validation.

Control and Acquisition are grounded in the same-repository SCPI step's command and query branches. It exposes the returned response and can publish matched values to result listeners, alongside optional verdict rules. This does not imply that all vendor drivers are bundled. [SCPI implementation](#source-scpi-step).

### Maintenance evidence

November 11, 2026 corrects asynchronous artifact publication to use the return value of the atomic reference-count decrement for last-reader stream disposal and completion signaling, rather than reading the shared count in a separate step. This is a test-result delivery correctness repair. The same day replaces the libgit2-based package versioning implementation with the managed calculator; the native library remains in test setup for constructing histories, not the production calculator. Later pipeline/build changes do not establish new instrument functionality. [Artifact correction](#source-artifact-race) · [Retained logic](#source-artifact-retained) · [Package maintenance](#source-package-versioning).

December 2 fixes deferred result delivery: outputs are released after the final verdict, and exceptions from deferred work are preserved. This corrects result/verdict ordering rather than instrument accuracy. The December 11 first-parent checkpoint adds streamed Git-pack reading for package-version calculation through PR #2593. These changes are separate from the older v9.34.0 release. [Deferred verdict correction, PR #2570](#source-deferred-verdict) · [Retained result handling](#source-development-retained) · [Current checkpoint](#source-activity) · [Package-version PR](#source-package-streaming).

Reviewed December 14, 2026. Source inspection only; no physical test, regression or instrument run was independently reproduced.

### Selection boundary

OpenTAP's built-in SCPI step exposes configurable command/query actions, response matching, verdict rules and result publication within its plugin-oriented test plans. OpenHTF instead defines Python test phases and plug interfaces; its parallel phase example is not a replacement for the OpenTAP step and plugin contracts. Retain both without treating a shared test-sequencing goal as equivalent instrument coverage. [SCPI step](#source-scpi-step) · [OpenHTF example](#source-related-openhtf-phases).

The Company relation records Keysight Technologies in the SCPI step's 2012-2019 copyright notice. This attribution is limited to the named source and does not establish a project-wide development or current maintenance role. [Copyright notice](#source-scpi-step).

### Development provenance

Claude Opus 5.5 is credited for the integrated deferred-output correction in PR #2570, releasing results after the final verdict and preserving deferred exceptions. The correction remains in Engine/ResultProxy.cs. [Credited implementation](#source-development-credit) · [Retained code](#source-development-retained).
