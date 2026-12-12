---
name: "slang-ams"
aliases: []
description: "Verilog-A/AMS frontend derived from slang, with parsing, elaboration, discipline resolution, static diagnostics and AST/Python access for circuit and model understanding. It checks AMS source structure and semantics but does not numerically solve analog circuits or generate executable device models."
scope:
  design: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "An inherited upstream commit credits Claude Opus 5.5 for a parseGuess null-handling fix retained in slang-ams source/parsing/Parser.cpp. This attribution concerns the inherited fix and does not attribute the AMS extensions themselves to AI."
  sources: ["ai-change", "retained-parser"]
  reviewedAt: '2026-12-12'
access: "Public MIT source derived from slang; bundled standard headers retain separate Accellera provenance. The ams-v0.1.0 release is published."
addedAt: '2026-12-12'
reviewedAt: '2026-12-12'
sources:
  - id: code
    title: "Canonical ChunzhengLab slang-ams implementation"
    url: "https://github.com/ChunzhengLab/slang-ams"
    purpose: code
  - id: overview
    title: "AMS frontend capabilities, upstream lineage and compatibility limits"
    url: "https://github.com/ChunzhengLab/slang-ams/blob/1454b807f791ac79df07be7eb9d2cd16dbf9b3c5/README.md"
  - id: resolution
    title: "Hierarchical AMS discipline-resolution implementation"
    url: "https://github.com/ChunzhengLab/slang-ams/blob/1454b807f791ac79df07be7eb9d2cd16dbf9b3c5/source/ast/vams/VamsResolution.cpp"
  - id: ams-tests
    title: "Dedicated AMS compatibility regressions"
    url: "https://github.com/ChunzhengLab/slang-ams/blob/1454b807f791ac79df07be7eb9d2cd16dbf9b3c5/tests/unittests/vams/VamsSynopsysTests.cpp"
  - id: release
    title: "Published ams-v0.1.0 release"
    url: "https://github.com/ChunzhengLab/slang-ams/releases/tag/ams-v0.1.0"
  - id: activity
    title: "December 7 AMS package adaptation and regression during upstream merge"
    url: "https://github.com/ChunzhengLab/slang-ams/commit/1454b807f791ac79df07be7eb9d2cd16dbf9b3c5"
  - id: maintenance-earlier
    title: "December 6 AMS lexer adaptation and tests"
    url: "https://github.com/ChunzhengLab/slang-ams/commit/55c1627f1d53c1027a6c63553f32d667e1a2daa9"
  - id: ai-change
    title: "Inherited upstream parseGuess repair with Claude Opus 5.5 credit"
    url: "https://github.com/MikePopoloski/slang/commit/6ea0db699d0947bed17b278faad9e24cd2935a43"
  - id: retained-parser
    title: "Retained upstream parseGuess null-handling fix in slang-ams"
    url: "https://github.com/ChunzhengLab/slang-ams/blob/1454b807f791ac79df07be7eb9d2cd16dbf9b3c5/source/parsing/Parser.cpp"
relations: []
---

### Scope and limits

AMS parsing, elaboration and static checking support Analog Design through circuit/model understanding. Contributions and analog operators are processed as language constructs, not numerically solved. The frontend does not generate executable device models. Cadence extensions are unsupported, and the digital portion follows SystemVerilog rules rather than promising exact Verilog-2005 behavior. Runtime Design uses conventional compiler operations. [Capabilities and limits](#source-overview).

### Implementation

The canonical ChunzhengLab implementation adds natures/disciplines, contributions, analog constructs, paramsets, connect modules/rules, hierarchical discipline resolution, optional Synopsys compatibility, AMS diagnostics and AST/Python access. Dedicated AMS regressions accompany the resolution implementation; ams-v0.1.0 is a published release. [Source](#source-code) · [Resolution](#source-resolution) · [Regressions](#source-ams-tests) · [Release](#source-release).

### Maintenance evidence

The reviewed main first-parent history includes AMS lexer adaptations and tests on December 6, 2026 at 16:59:51 UTC, followed by AMS package adaptation and regression work on December 7 at 12:17:49 UTC. These merges contain AMS-specific compatibility work after the earlier implementation, beyond synchronization alone. The latter is the meaningful activity checkpoint, not evidence of electrical accuracy. [Earlier lexer work](#source-maintenance-earlier) · [Package checkpoint](#source-activity).

### Development provenance

Upstream commit 6ea0db699d0947bed17b278faad9e24cd2935a43 credits Claude Opus 5.5 for the parseGuess null-handling correction. Its ancestry and retention in slang-ams source/parsing/Parser.cpp were verified. Assisted development applies to this inherited executable fix; it does not attribute the AMS extensions themselves to AI. [Credited upstream fix](#source-ai-change) · [Retained parser](#source-retained-parser).

### Selection boundary

ChunzhengLab maintains a declared slang derivative that follows upstream but is not intended to merge back. Its independently maintained AMS elaboration and checking provide the distinct Analog operation; neither GitHub's non-fork status nor inherited digital functionality establishes independence by itself. The reviewed jwanLab fork has the same head and supplies no separate implementation choice. Reported compact-model and mixed-signal corpus results concern parsing/elaboration, and the catalog did not rerun those tests. [Lineage and corpus boundaries](#source-overview) · [AMS implementation](#source-resolution).
