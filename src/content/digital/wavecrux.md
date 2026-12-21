---
name: "WaveCrux"
aliases: []
description: "Flutter waveform viewer for inspecting digital simulation traces through desktop and mobile file workflows. The open core combines streaming VCD loading, native waveform readers and conversion caching; source builds provide no model client, and some formats require separately available converters."
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is coauthor-credited on the iOS shared-file delivery repair, including executable Swift and Dart logic; pending delivery and staged imports remain in the reviewed source."
  sources:
    - incoming-file-credit
    - retained-file-delivery
  reviewedAt: '2026-12-21'
access: "Apache-2.0 open core requiring Flutter and platform build dependencies; proprietary waveform converters and downloadable product tiers have separate access requirements."
addedAt: '2026-12-21'
reviewedAt: '2026-12-21'
sources:
  - id: code
    title: "Canonical WaveCrux repository"
    url: "https://github.com/Ferrite-Engineering/wavecrux"
    purpose: code
  - id: activity
    title: "Report the running Dart version in application build information"
    url: "https://github.com/Ferrite-Engineering/wavecrux/commit/fa42e2eb509f58b1f5201befa653f59f2377c4f1"
  - id: conversion-cache-identity
    title: "Require the original source identity for waveform conversion cache hits"
    url: "https://github.com/Ferrite-Engineering/wavecrux/commit/8ca19687189dea8187b24ef4b040908d27c52c0c"
  - id: incoming-file-credit
    title: "Claude-credited repair of iOS shared-file delivery and import races"
    url: "https://github.com/Ferrite-Engineering/wavecrux/commit/e12d44026b4bb3ed6004d14fb42c5b9d8ec5cc92"
  - id: retained-file-delivery
    title: "Retained iOS pending delivery and staged file imports"
    url: "https://github.com/Ferrite-Engineering/wavecrux/blob/fa42e2eb509f58b1f5201befa653f59f2377c4f1/ios/Runner/IncomingFilePlugin.swift"
  - id: streaming-vcd
    title: "Streaming VCD waveform loading"
    url: "https://github.com/Ferrite-Engineering/wavecrux/blob/fa42e2eb509f58b1f5201befa653f59f2377c4f1/lib/services/waveform/streaming_vcd_service.dart"
  - id: native-waveform-provider
    title: "Native Wellen waveform provider"
    url: "https://github.com/Ferrite-Engineering/wavecrux/blob/fa42e2eb509f58b1f5201befa653f59f2377c4f1/lib/services/waveform/wellen_provider_io.dart"
  - id: conversion-cache
    title: "Waveform conversion cache source validation"
    url: "https://github.com/Ferrite-Engineering/wavecrux/blob/fa42e2eb509f58b1f5201befa653f59f2377c4f1/lib/services/waveform/lxt2fst_cache.dart"
  - id: source-model-boundary
    title: "Source-build AI client availability"
    url: "https://github.com/Ferrite-Engineering/wavecrux/blob/fa42e2eb509f58b1f5201befa653f59f2377c4f1/docs-site/docs/ai-assistant.md"
  - id: noop-model-client
    title: "No-op model client in the open implementation"
    url: "https://github.com/Ferrite-Engineering/wavecrux/blob/fa42e2eb509f58b1f5201befa653f59f2377c4f1/lib/core/providers/ai_model_client_provider.dart"
  - id: project-license
    title: "Apache license for the open core"
    url: "https://github.com/Ferrite-Engineering/wavecrux/blob/fa42e2eb509f58b1f5201befa653f59f2377c4f1/LICENSE"
---

### Scope and limits

The reviewed open core provides conventional Verification through waveform loading and inspection. Its model provider supplies NoopAiModelClient, and the source-build documentation explicitly excludes a model client; downloadable product AI is not attributed to this implementation. External converters and product tiers may need separate access. [Client boundary](#source-source-model-boundary) · [No-op provider](#source-noop-model-client).

### Implementation

Streaming VCD loading and the native Wellen provider supply waveform data. The conversion cache validates source identity, while the iOS plugin stages imports and retains pending delivery until Dart can receive files. [VCD loader](#source-streaming-vcd) · [Native reader](#source-native-waveform-provider) · [Cache](#source-conversion-cache) · [File delivery](#source-retained-file-delivery).

### Maintenance evidence

The December 1, 2026 cache correction prevents equal-sized LXT and LXT2 sources from reusing the wrong waveform. December 13 repairs shared-file delivery and destructive self-copy cases; the December 14 meaningful checkpoint fixes executable Dart-version reporting and adds regressions. [Cache correction](#source-conversion-cache-identity) · [Import repair](#source-incoming-file-credit) · [Build information repair](#source-activity).

### Development provenance

The iOS incoming-file correction explicitly credits Claude with an Anthropic coauthor address. Its Swift delivery and Dart routing changes are integrated on main, and pending delivery and staged imports remain in the pinned plugin implementation. [Credited executable change](#source-incoming-file-credit) · [Retained implementation](#source-retained-file-delivery).

### Selection boundary

Desktop/mobile presentation and file integration distinguish the viewer from its shared Wellen parsing dependency. This listing covers the Apache-licensed open core, not every commercial product feature or a grant to proprietary conversion tooling. No mobile build or parser tests were run during review. [License](#source-project-license) · [Source-build boundary](#source-source-model-boundary).
