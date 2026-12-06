---
name: "kirimasim"
aliases: ["KirimaSim"]
description: "SystemVerilog simulator with a pinned slang frontend, serialized circuit IR, four-state VM and optional native C++ execution. Release v0.4.1 runs a minimal Accellera-UVM workflow with UVM_NO_DPI and Z3-backed randomization; development adds DPI-C, assertion, coverage and cocotb subsets with documented restrictions."
scope:
  verification: { ai: false }
  aiDevelopment: assisted
developmentEvidence:
  summary: "Codex GPT-6 is explicitly credited on the November 28 randsequence lowering repair and executable scheduler, dump and VPI regression additions. The reviewed main retains the statement-owned production lookup and scheduler tests."
  sources: ["randsequence","randsequence-retained","scheduler-tests"]
  reviewedAt: "2026-11-28"
access: "Public C++23 implementation (Apache-2.0 with LLVM exception); native build and selected waveform dependencies are documented."
addedAt: "2026-11-28"
reviewedAt: "2026-12-05"
sources:
  - id: code
    title: "Canonical kirimasim simulator"
    url: "https://github.com/kurochan001/kirimasim"
    purpose: code
  - id: readme
    title: "Current execution tiers, validation and unfinished language features"
    url: "https://github.com/kurochan001/kirimasim/blob/0106ed7d34f9864bb7b143fdc6418e38e63ad22e/README.md"
  - id: activity
    title: "November 28 observable equal-store scheduler, waveform and VPI regressions"
    url: "https://github.com/kurochan001/kirimasim/commit/70785f19b018e4c105f31d549970bbf981d834b5"
  - id: randsequence
    title: "Codex-credited statement-owned randsequence lowering"
    url: "https://github.com/kurochan001/kirimasim/commit/c61db05d36640fdbb8237894e2508c39e564e111"
  - id: randsequence-retained
    title: "Retained production identity resolution and explicit unsupported cases"
    url: "https://github.com/kurochan001/kirimasim/blob/0106ed7d34f9864bb7b143fdc6418e38e63ad22e/src/front/lower_randsequence.cpp"
  - id: scheduler-tests
    title: "Retained four-state scheduling regression implementation"
    url: "https://github.com/kurochan001/kirimasim/blob/0106ed7d34f9864bb7b143fdc6418e38e63ad22e/tests/unit/scheduler_test.cpp"
  - id: native-tier
    title: "November 22 native execution of eligible combinational RTL"
    url: "https://github.com/kurochan001/kirimasim/commit/859ebca565ba9814f5a5920f9aed1d71b5530bb3"
  - id: benchmarks
    title: "Maintainer-reported P3 performance measurements"
    url: "https://github.com/kurochan001/kirimasim/blob/0106ed7d34f9864bb7b143fdc6418e38e63ad22e/docs/BENCHMARKS.md"
  - id: ai-policy
    title: "Maintainer AI-development policy"
    url: "https://github.com/kurochan001/kirimasim/blob/0106ed7d34f9864bb7b143fdc6418e38e63ad22e/docs/spec/AI_POLICY.md"
  - id: uvm-tests
    title: "Related UVM conformance-test development and explicit oracle limitations"
    url: "https://github.com/kurochan001/kirimasim-uvm-tests/blob/78d162ef8a4376e9479fa8c725e79983b7be2386/README.md"
  - id: language-tests
    title: "Related SystemVerilog language tests"
    url: "https://github.com/kurochan001/kirimasim-tests"
  - id: release-0-4-1
    title: "December 4 kirimasim v0.4.1 minimal UVM and constrained-randomization release"
    url: "https://github.com/kurochan001/kirimasim/releases/tag/v0.4.1"
  - id: p5-implementation-boundary
    title: "December 5 P5 implementation evidence and remaining restrictions"
    url: "https://github.com/kurochan001/kirimasim/blob/main/docs/notes/p5-exit.md"
---

### Implementation

Published v0.4.1 (December 4, 2026) executes a minimal Accellera uvm-core 2020.3.1 workflow with `UVM_NO_DPI`: `run_test`, build/connect/run phases, objections and FIFO or analysis-port transactions. It also implements object constrained randomization using Z3 in the default build. The reported short-set results cover selected seeds, tiers and platforms; they are not full UVM qualification. [Published implementation and test boundary](#source-release-0-4-1).

The December 5 P5 exit note additionally documents implemented DPI-C calls/tasks, concurrent-assertion operators, functional-coverage bins/merging and VPI-backed cocotb integration. It describes a development candidate and conditions for a subsequent 0.5.0 tag, not a published 0.5.0 release. Keep v0.4.1 as the reviewed published boundary and distinguish the later implementation evidence. [Development evidence](#source-p5-implementation-boundary).

The simulator consumes SystemVerilog through pinned slang, lowers supported constructs into SIR, verifies and executes the representation, and can save it for later simulation. Its shared scheduler, four-state VM and optional native execution are a distinct simulator workflow. November 22 native-tier integration and November 28 randsequence lowering and scheduler-observation tests show technical follow-through. The public frontend code explicitly rejects unsupported randsequence forms rather than accepting them silently. [Overview](#source-readme) · [Native tier](#source-native-tier) · [Lowering](#source-randsequence-retained) · [Scheduler tests](#source-scheduler-tests).

### Scope and limits

Remaining restrictions in the December 5 notes include asynchronous assertion accept/reject controls, recursive and multiply clocked properties, real coverpoints, several VPI object/callback classes and UVM register-layer or long-set coverage. The cocotb comparisons also retain documented exclusions. Maintainer-reported matrices demonstrate implemented subsets; their results were not independently reproduced here. [Implemented subsets and exclusions](#source-p5-implementation-boundary).

Verification is conventional simulation, not a model-driven execution engine. The implementation is early and the verified internal representation is not classified as a separate user-facing RTL design or synthesis system. The maintainer reports P2/P3 benchmark results on fixed populations; these are not independent measurements or broad IEEE 1800 conformance claims. The UVM suite is a separate evolving companion: its documented cases include AI-reviewed oracles and open coverage/approval boundaries. Release v0.4.1 establishes execution of the minimal reference-library workflow above, not full UVM support. Related test histories are not counted as simulator activity. [Benchmarks](#source-benchmarks) · [UVM tests](#source-uvm-tests) · [Language tests](#source-language-tests).

The explicit Codex implementation credit and retained lowering and executable regression code support AI-ASSISTED development, independently of simulator runtime behavior. No upstream tests were independently executed for this review. [AI policy](#source-ai-policy) · [Credited implementation](#source-randsequence) · [Activity](#source-activity).
