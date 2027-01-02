---
name: "WaveCrux"
aliases: []
description: "Flutter waveform viewer and headless CLI/MCP query tool for inspecting VCD, FST, GHW and LXT/LXT2 digital simulation traces across desktop, web and mobile workflows. The open core bundles native Wellen reading, clean-room lxt2fst conversion, remote waveform tabs and deterministic stdio MCP read queries with no in-app LLM verdicts; commercial Pro overlays remain separate."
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
access: "Apache-2.0 open core requiring Flutter and Rust toolchains for source builds (standalone CLI and app binaries ship per platform); closed-source Pro/Enterprise overlays, including the bring-your-own-key AI overlay client, have separate commercial licensing."
addedAt: '2026-12-21'
reviewedAt: '2027-01-02'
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
  - id: release-2-0-0
    title: "WaveCrux v2.0.0 release (EDACrux 2.0)"
    url: "https://github.com/Ferrite-Engineering/wavecrux/releases/tag/v2.0.0"
  - id: maintenance-20270101
    title: "January 1 silent remote backend timeout fix on main"
    url: "https://github.com/Ferrite-Engineering/wavecrux/commit/cc56e033401a8ec2a0807f7fa9eaf8cbc578966e"
  - id: remote-backend-20270101
    title: "January 1 binary remote waveform backend and remote tabs"
    url: "https://github.com/Ferrite-Engineering/wavecrux/commit/97c2de6c743d610d9ffd85b53560f2a78a79985d"
  - id: headless-cli
    title: "Headless wavecrux CLI and stdio MCP server entrypoint"
    url: "https://github.com/Ferrite-Engineering/wavecrux/blob/cc56e033401a8ec2a0807f7fa9eaf8cbc578966e/bin/wavecrux.dart"
  - id: lxt2fst-crate
    title: "Clean-room native lxt2fst Rust conversion crate"
    url: "https://github.com/Ferrite-Engineering/wavecrux/blob/cc56e033401a8ec2a0807f7fa9eaf8cbc578966e/native/lxt2fst/Cargo.toml"
---

### Scope and limits

The reviewed open core provides conventional Verification through waveform loading, protocol decoding, headless CLI queries and deterministic stdio MCP read access (`wavecrux mcp --root` exposing `info`, `search`, `values`, `transitions` and `unknowns`). No language model decides verdicts inside WaveCrux: the headless MCP server performs deterministic waveform queries for external agents, while the open-core Flutter `AiModelClient` binding still defaults to `NoopAiModelClient` and the bring-your-own-key AI overlay client ships only in the closed-source Pro overlay. [Client boundary](#source-source-model-boundary) · [No-op provider](#source-noop-model-client) · [Headless CLI](#source-headless-cli) · [v2.0.0 release](#source-release-2-0-0).

### Implementation

Streaming VCD loading and the native Wellen provider supply VCD, FST and GHW waveform data across desktop, web (WebAssembly) and mobile targets, while the bundled clean-room `native/lxt2fst` Rust crate converts `.lxt` and `.lxt2` captures to cached FST at open time. The headless `bin/wavecrux.dart` CLI exposes the same five deterministic read/query commands with `--json` and over stdio MCP without a Flutter dependency. The conversion cache validates source identity, the binary remote waveform backend supports remote tabs, and the iOS plugin stages imports and retains pending delivery until Dart can receive files. [VCD loader](#source-streaming-vcd) · [Native reader](#source-native-waveform-provider) · [Clean-room lxt2fst](#source-lxt2fst-crate) · [Cache](#source-conversion-cache) · [Headless CLI](#source-headless-cli) · [File delivery](#source-retained-file-delivery).

### Maintenance evidence

The December 1, 2026 cache correction prevents equal-sized LXT and LXT2 sources from reusing the wrong waveform. December 13 repairs shared-file delivery and destructive self-copy cases; the December 14 checkpoint fixes executable Dart-version reporting and adds regressions. On December 29, 2026 UTC, `v2.0.0` (EDACrux 2.0) shipped the headless `wavecrux mcp` stdio server and standalone CLI alongside the open-core app. On January 1, 2027 UTC, `main` first-parent history landed the binary remote waveform backend and remote tabs (`97c2de6c743d610d9ffd85b53560f2a78a79985d`), followed by `cc56e033401a8ec2a0807f7fa9eaf8cbc578966e` ensuring a silent remote backend times out cleanly rather than showing a banner, establishing the reviewed `main` meaningful checkpoint. [Cache correction](#source-conversion-cache-identity) · [Import repair](#source-incoming-file-credit) · [Build information repair](#source-activity) · [v2.0.0 release](#source-release-2-0-0) · [Remote backend](#source-remote-backend-20270101) · [Timeout fix](#source-maintenance-20270101).

### Development provenance

The iOS incoming-file correction explicitly credits Claude with an Anthropic coauthor address. Its Swift delivery and Dart routing changes are integrated on main, and pending delivery and staged imports remain in the pinned plugin implementation. [Credited executable change](#source-incoming-file-credit) · [Retained implementation](#source-retained-file-delivery).

### Selection boundary

Desktop/mobile presentation and file integration distinguish the viewer from its shared Wellen parsing dependency. This listing covers the Apache-licensed open core, not every commercial product feature or a grant to proprietary conversion tooling. No mobile build or parser tests were run during review. [License](#source-project-license) · [Source-build boundary](#source-source-model-boundary).
