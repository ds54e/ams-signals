---
name: Microsoft Kanagawa
aliases:
- Kanagawa
description: High-level hardware design language for HLS, using Wavefront Threading to express concurrency, synchronization and scheduling in an imperative program. A statically typed frontend and optimizing scheduler lower designs through CIRCT to SystemVerilog RTL, with libraries of composable hardware abstractions.
scope:
  design:
    ai: false
  synthesis:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Copilot is credited for implementing per-export SystemVerilog packages and qualified named-type references. The canonical compiler retains the implementation.
  sources:
  - activity-refresh
  - development-retained-20261018
  reviewedAt: '2026-10-18'
access: Public source language, compiler and libraries with stable and nightly distributions; compiler builds include CIRCT and documented dependencies.
addedAt: '2026-09-06'
reviewedAt: '2026-12-20'
relations:
- company: microsoft
  kind: developed-by
  source: paper
sources:
- id: paper
  title: Wavefront Threading Enables Effective High-Level Synthesis, PLDI 2024
  url: https://www.microsoft.com/en-us/research/publication/wavefront-threading-enables-effective-high-level-synthesis/
  purpose: paper
- id: code
  title: Canonical Microsoft Kanagawa repository
  url: https://github.com/microsoft/kanagawa
  purpose: code
- id: readme
  title: Kanagawa language and execution model at the reviewed revision
  url: https://github.com/microsoft/kanagawa/blob/ca35d677a20bd5b5e3fe54b4e3e88ddd17862c40/README.md
- id: language
  title: 'Current programming guide: types, state, concurrency and synchronization'
  url: https://github.com/microsoft/kanagawa/blob/98a2d8cbe16b74bf15a46c46a19b319c1a0bf78e/doc/programming-guide.md
- id: mapping
  title: Mapping threads, functions, loops and memory to hardware
  url: https://github.com/microsoft/kanagawa/blob/98a2d8cbe16b74bf15a46c46a19b319c1a0bf78e/doc/mapping-to-hardware.md
- id: architecture
  title: Compiler frontend, middle end, scheduler and backend architecture
  url: https://github.com/microsoft/kanagawa/blob/ca35d677a20bd5b5e3fe54b4e3e88ddd17862c40/doc/compiler-design-reference.md
- id: backend
  title: Current CIRCT lowering and SystemVerilog export implementation
  url: https://github.com/microsoft/kanagawa/blob/98a2d8cbe16b74bf15a46c46a19b319c1a0bf78e/compiler/cpp/circt_util.cpp
- id: build
  title: Build dependencies and compiler/library regression-test boundary
  url: https://github.com/microsoft/kanagawa/blob/ca35d677a20bd5b5e3fe54b4e3e88ddd17862c40/BUILDING.md
- id: release
  title: Kanagawa 1.3.1 stable release
  url: https://github.com/microsoft/kanagawa/releases/tag/v1.3.1
- id: activity
  title: Emit named type aliases in CIRCT IR and ESI interfaces
  url: https://github.com/microsoft/kanagawa/commit/98a2d8cbe16b74bf15a46c46a19b319c1a0bf78e
- id: activity-refresh
  title: Emit per-export SystemVerilog packages for named types
  url: https://github.com/microsoft/kanagawa/commit/a092594c061122572fc895ac8a98d61e356ca52b
- id: development-retained-20261018
  title: Retained executable code at the reviewed canonical head
  url: https://github.com/microsoft/kanagawa/blob/fc79ea428900bcf43a4f05ac17a3114812461c6b/compiler/cpp/circt_util.cpp
- id: website
  title: Official project website and documentation
  url: https://microsoft.github.io/kanagawa/library-docs/
  purpose: official
- id: circt-handle-migration
  title: CIRCT update and migration from inout values to SV handles
  url: https://github.com/microsoft/kanagawa/commit/4a2b1f2f0b00a6e1a4134cc6d2bbf3cc91334ec2
- id: release-v140
  title: Kanagawa v1.4.0 stable release
  url: https://github.com/microsoft/kanagawa/releases/tag/v1.4.0
---

### Scope and limits

Design covers authoring hardware behavior and reusable components. Synthesis covers optimization, hardware scheduling, pipelining and lowering to implementable RTL. The reviewed Verilator/CTest machinery tests the compiler and bundled library; it does not independently establish a general project-facing Verification stage. Generated RTL and downstream tool files do not establish Layout. [Compiler and test boundaries](#source-architecture); [build/test guide](#source-build).

Both runtime stage booleans are false. The reviewed type-alias and per-export package changes credit coding assistance for implemented type-emission support and correctness repairs. These bounded executable contributions support AI-assisted development. [Earlier type support](#source-activity); [package correction](#source-activity-refresh).

### Implementation

Kanagawa is an imperative hardware language with strong static typing, functions, classes, lambdas and closures. Wavefront Threading and its consistency model expose concurrency and synchronization to the program: threads progress through generated pipelines and FIFOs, carrying their context. The language supports explicit scheduling constructs and composable abstractions rather than requiring the compiler to recover all concurrency from sequential software. [Language goals](#source-readme); [programming guide](#source-language); [hardware mapping](#source-mapping); [project-authored paper](#source-paper).

The Haskell frontend parses, desugars and performs type inference before passing its typed AST through an FFI into the C++ ParseTree and middle end. C++ analysis, optimization, scheduling and pipelining prepare hardware IR. The current backend builds CIRCT/MLIR modules, lowers ESI, combinational, sequential and hardware operations, and exports SystemVerilog with runtime support and interface artifacts. CIRCT integration is implemented, including optional IR output; it is not a future replacement for the shipped compiler. [Architecture](#source-architecture); [lowering implementation](#source-backend).

### Maintenance evidence

The September 19, 2026 implementation placed each exported class’s named types in its own SystemVerilog package, preventing shared include guards from dropping required typedefs. The September 21, 2026 v1.3.1 release is an earlier distribution. [Project source](#source-readme) · [Package correction](#source-activity-refresh) · [Earlier release](#source-release).

On November 3, 2026 UTC, PR #149 updated CIRCT and migrated the backend from the retiring hw.inout representation to SV handles. Stable v1.4.0 was published later that day. Subsequent Actions changes and nightly publications do not replace this meaningful compiler checkpoint. [CIRCT migration](#source-circt-handle-migration) · [Current stable release](#source-release-v140).

### Development provenance

Copilot is credited for implementing per-export SystemVerilog packages and qualified named-type references. The canonical compiler retains the implementation. This supports AI-assisted development. [AI-credited executable implementation](#source-activity-refresh) · [Retained executable code at the reviewed canonical head](#source-development-retained-20261018).
