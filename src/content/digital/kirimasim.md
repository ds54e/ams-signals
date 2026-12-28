---
name: kirimasim
aliases:
  - KirimaSim
description: SystemVerilog simulator with a pinned slang frontend, serialized circuit IR, four-state VM and adaptive parallel native C++ execution. Releases through v0.7.5 add prebuilt Linux and macOS archives, SDF timing, DPI-C packaging, code coverage, multi-clock assertions, checkers, ref ports, inherited covergroups, expanded constraints and schematic inspection; broader UVM and VPI/cocotb remain supported subsets.
scope:
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: Codex GPT-6 is explicitly credited on the November 28 randsequence lowering repair and executable scheduler, dump and VPI regression additions. The reviewed main retains the statement-owned production lookup and scheduler tests.
  sources:
    - randsequence
    - randsequence-retained
    - scheduler-tests
  reviewedAt: '2026-11-28'
access: Public C++23 implementation (Apache-2.0 with LLVM exception); prebuilt Linux x86_64 and macOS arm64 binary archives ship with releases since v0.6.2 alongside documented native build and waveform dependencies.
addedAt: '2026-11-28'
reviewedAt: '2026-12-28'
sources:
  - id: code
    title: Canonical kirimasim simulator
    url: https://github.com/kurochan001/kirimasim
    purpose: code
  - id: readme
    title: Current execution tiers, validation and unfinished language features
    url: https://github.com/kurochan001/kirimasim/blob/883908cef85fbeb9065801af0ed43c9451f37913/README.md
  - id: activity
    title: December 12 executable archive setup action with version and checksum checks
    url: https://github.com/kurochan001/kirimasim/commit/883908cef85fbeb9065801af0ed43c9451f37913
  - id: randsequence
    title: Codex-credited statement-owned randsequence lowering
    url: https://github.com/kurochan001/kirimasim/commit/c61db05d36640fdbb8237894e2508c39e564e111
  - id: randsequence-retained
    title: Retained production identity resolution and explicit unsupported cases
    url: https://github.com/kurochan001/kirimasim/blob/883908cef85fbeb9065801af0ed43c9451f37913/src/front/lower_randsequence.cpp
  - id: scheduler-tests
    title: Retained four-state scheduling regression implementation
    url: https://github.com/kurochan001/kirimasim/blob/0106ed7d34f9864bb7b143fdc6418e38e63ad22e/tests/unit/scheduler_test.cpp
  - id: scheduler-maintenance
    title: November 28 observable equal-store scheduler, waveform and VPI regressions
    url: https://github.com/kurochan001/kirimasim/commit/70785f19b018e4c105f31d549970bbf981d834b5
  - id: native-tier
    title: November 22 native execution of eligible combinational RTL
    url: https://github.com/kurochan001/kirimasim/commit/859ebca565ba9814f5a5920f9aed1d71b5530bb3
  - id: benchmarks
    title: Maintainer-reported P3 performance measurements
    url: https://github.com/kurochan001/kirimasim/blob/0106ed7d34f9864bb7b143fdc6418e38e63ad22e/docs/BENCHMARKS.md
  - id: ai-policy
    title: Maintainer AI-development policy
    url: https://github.com/kurochan001/kirimasim/blob/0106ed7d34f9864bb7b143fdc6418e38e63ad22e/docs/spec/AI_POLICY.md
  - id: uvm-tests
    title: Related UVM conformance-test development and explicit oracle limitations
    url: https://github.com/kurochan001/kirimasim-uvm-tests/blob/4babfa4e343e33d5d35cb3632587baf74fe38256/README.md
  - id: language-tests
    title: Related SystemVerilog language tests
    url: https://github.com/kurochan001/kirimasim-tests
  - id: release-0-6-0
    title: December 6 v0.6.0 timing, SDF, module paths and charge-storage nets
    url: https://github.com/kurochan001/kirimasim/releases/tag/v0.6.0
  - id: release-0-6-1
    title: December 7 v0.6.1 lib-create DPI-C packaging release
    url: https://github.com/kurochan001/kirimasim/releases/tag/v0.6.1
  - id: p5-implementation-boundary
    title: December 5 P5 implementation evidence and remaining restrictions
    url: https://github.com/kurochan001/kirimasim/blob/main/docs/notes/p5-exit.md
  - id: ams-bridge
    title: Separate kirimasim-ams VPI electrical co-simulation workflow and limits
    url: https://github.com/kurochan001/kirimasim-ams/blob/533031e3006de679ade18dd5bfd6e4dc80c1927e/README.md
  - id: ams-implementation
    title: Implemented VPI synchronization, rollback and electrical bridge
    url: https://github.com/kurochan001/kirimasim-ams/blob/533031e3006de679ade18dd5bfd6e4dc80c1927e/src/bridge.cpp
  - id: fmi-boundary
    title: kirimasim-fmi mock-backed milestone and planned real integration
    url: https://github.com/kurochan001/kirimasim-fmi/blob/d5ee92c97ff485f94c7f5a209ece2ae0ce122bc5/README.md
  - id: slang-compatibility
    title: Downstream slang compatibility correction for integral type-argument hashing
    url: https://github.com/kurochan001/slang/commit/1340a98f4ff8bf99fbde96724772d7c2caace103
  - id: slang-ams-derivative
    title: Independent ChunzhengLab slang-ams derivative and frontend scope
    url: https://github.com/ChunzhengLab/slang-ams/blob/1454b807f791ac79df07be7eb9d2cd16dbf9b3c5/README.md
  - id: release-0-6-2
    title: Published kirimasim v0.6.2 with initial Linux and macOS binary archives
    url: https://github.com/kurochan001/kirimasim/releases/tag/v0.6.2
  - id: release-0-7-0
    title: Published kirimasim v0.7.0 with adaptive native worker parallelism
    url: https://github.com/kurochan001/kirimasim/releases/tag/v0.7.0
  - id: release-0-7-1
    title: Published kirimasim v0.7.1 with expression and FSM code coverage
    url: https://github.com/kurochan001/kirimasim/releases/tag/v0.7.1
  - id: release-0-7-2
    title: Published kirimasim v0.7.2 with shared native combinational functions and VPI expansion
    url: https://github.com/kurochan001/kirimasim/releases/tag/v0.7.2
  - id: release-0-7-3
    title: Published kirimasim v0.7.3 with top-module parameter overrides and PGO archives
    url: https://github.com/kurochan001/kirimasim/releases/tag/v0.7.3
  - id: gcc-library-compatibility
    title: December 25 GCC 13 and 14 standard library build compatibility fix
    url: https://github.com/kurochan001/kirimasim/commit/daee4355260aed2accda804da92ba8066d948436
  - id: vpi-name-order-checkpoint
    title: December 25 VPI test plugin fixed-order object name reading
    url: https://github.com/kurochan001/kirimasim/commit/ec6fd779672cf07da03a919d7151448070290525
  - id: release-0-7-4
    title: Published kirimasim v0.7.4 with multi-clock assertions, checkers, tagged unions and VPI expansion
    url: https://github.com/kurochan001/kirimasim/releases/tag/v0.7.4
  - id: vpi-dpi-instance-checkpoint
    title: Expose source-level DPI routine and instance metadata through VPI
    url: https://github.com/kurochan001/kirimasim/commit/1f1a93b42f035f4694383b31c2f0f1135319e12e
  - id: release-0-7-5
    title: Published kirimasim v0.7.5 with ref ports, inherited covergroups and expanded constraints
    url: https://github.com/kurochan001/kirimasim/releases/tag/v0.7.5
  - id: mailbox-array-checkpoint
    title: December 28 core frontend lowering for fixed-size arrays in mailbox messages
    url: https://github.com/kurochan001/kirimasim/commit/a10bce78e8c9c3356037988c174b635c364db0fb
---

### Scope and limits

Verification covers conventional SystemVerilog simulation through a pinned slang frontend, serialized SIR, a four-state VM and optional adaptive parallel native C++ execution (defaulting to single-threaded execution since `v0.7.0`). The internal representation does not establish a separate user-facing Design or Synthesis workflow. Supported UVM, constrained-randomization, DPI-C, assertion, coverage and VPI/cocotb paths remain implemented subsets rather than full IEEE SystemVerilog or UVM conformance, and broader interactive debug capabilities remain bounded. [Current execution and limits](#source-readme) · [v0.7.0 parallelism release](#source-release-0-7-0).

The December 5 P5 note originally recorded subset restrictions including asynchronous assertion accept/reject controls, recursive and multiply clocked properties, real coverpoints and selected VPI/UVM cases. Releases `v0.7.4` and `v0.7.5` resolve those assertion restrictions and expand testbench language support (`ref` ports, inherited covergroups, design functions and arrays in constraints, C-layout DPI-C structs and arbitrary event controls as property clocks), while passive module paths, real coverpoints and broader IEEE 1800 / UVM / VPI coverage remain bounded subsets without claiming complete LRM conformance. [P5 subset evidence](#source-p5-implementation-boundary) · [Timing release limits](#source-release-0-6-0) · [Library packaging](#source-release-0-6-1) · [v0.7.3 release](#source-release-0-7-3) · [v0.7.4 release](#source-release-0-7-4) · [v0.7.5 release](#source-release-0-7-5).

### Implementation

The simulator lowers supported SystemVerilog constructs into SIR, verifies and executes that representation, and can save it for later simulation. All execution tiers share the scheduler and value semantics. Z3-backed constrained randomization and the documented UVM-library workflow remain bounded verification capabilities. Unsupported randsequence forms are rejected explicitly. [Overview](#source-readme) · [Lowering implementation](#source-randsequence-retained).

Published `v0.6.0` adds timing checks, module paths, SDF annotation and charge-storage nets, including `trireg` charge, decay and charge sharing. Published `v0.6.1`, dated December 7, 2026, adds `lib-create` so supported designs can be packaged as shared or static libraries with a DPI-C wrapper for host simulation, documented with kirimasim and Verilator host checks rather than unrestricted embedding guarantees. [v0.6.0](#source-release-0-6-0) · [v0.6.1](#source-release-0-6-1).

Releases `v0.6.2` through `v0.7.5` (December 16–27, 2026) materially expand packaged execution and testbench verification features: `v0.6.2` introduced prebuilt `linux-x86_64` and `macos-arm64` archives with checksums; `v0.7.0` added adaptive worker parallelism in native simulation, streaming `kirimasim inspect` and coverage file hashes; `v0.7.1` added expression and FSM code coverage (`--code-coverage=expression,fsm`), gated `$past` and clocking-block `#1step` output skew; `v0.7.2` added shared generated native functions for static combinational islands, expanded VPI/DPI-C/assertion handling and `unr-targets` table export; `v0.7.3` added `-G` top-module parameter overrides, partial `randomize`, VPI system calls from class methods and ThinLTO/PGO macOS archives; `v0.7.4` added multi-clock assertions, checkers, `accept_on`/`reject_on`, recursive properties, `expect`, global clocking, tagged unions, user-defined nettypes, `interconnect`, `kirimasim inspect --schematic` and expanded VPI support; and `v0.7.5` added `ref` ports, inherited covergroups, design functions and `inside`/arrays in constraints, arbitrary-shape random arrays and structs, C-layout DPI-C struct arguments, any event control as a property clock, queue/associative-array elements in assertions, expanded VPI metadata and over 30 bug fixes. Author-reported `v0.7.5` testbench speedups cite 100–1,600× fewer host instructions for constrained `randomize()` (>16 random bits) and 84–97% fewer host instructions for 100k-entry queue and associative-array operations, while hardware-model speed was unchanged from `v0.7.4` (which reported 74–94% fewer host instructions on Ibex/CVA6 CoreMark and a 5,888-cell path-delay netlist). [v0.6.2](#source-release-0-6-2) · [v0.7.0](#source-release-0-7-0) · [v0.7.1](#source-release-0-7-1) · [v0.7.2](#source-release-0-7-2) · [v0.7.3](#source-release-0-7-3) · [v0.7.4](#source-release-0-7-4) · [v0.7.5](#source-release-0-7-5).

The separate `kirimasim-ams` VPI plugin implements the connection to electrical simulation through kirimaspice transient sessions, coordinating digital/analog updates, advancement, rollback and replay. Its reviewed limits include fixed analog steps, restricted signal mappings and electrical fixtures; it does not supply a native Verilog-AMS frontend in kirimasim. `kirimasim-fmi` remains an M0 mock-backed scaffold with real FMU loading and simulator integration planned. [Implemented AMS connection](#source-ams-bridge) · [Bridge code](#source-ams-implementation) · [FMI boundary](#source-fmi-boundary).

The pinned `kurochan001/slang` dependency is a temporary downstream compatibility fork carrying specific fixes, including integral type-argument hashing on its kirimasim branch. It is distinct from ChunzhengLab's independently maintained `slang-ams` derivative, whose AMS parsing and elaboration are not kirimasim capabilities. [Compatibility fix](#source-slang-compatibility) · [Independent AMS derivative](#source-slang-ams-derivative).

### Maintenance evidence

Release cadence and `main` commit history show continuous technical execution through December 28, 2026. Following the November 22 native-tier integration, November 28 randsequence/scheduler regressions and December 12 executable archive setup action, prebuilt Linux and macOS binary archives shipped from `v0.6.2` (December 16) through `v0.7.3` (December 25, with GCC 13/14 library compatibility and VPI test-plugin fixes) and `v0.7.4` (December 26, followed by VPI DPI/instance metadata commit `1f1a93b42f035f4694383b31c2f0f1135319e12e`). On December 27, 2026 UTC, **`v0.7.5`** shipped expanded testbench language, randomization, coverage, DPI-C and VPI capabilities, followed on December 28 by post-release `main` work including core C++ frontend lowering for fixed-size arrays in mailbox messages in commit `a10bce78e8c9c3356037988c174b635c364db0fb` (skipping a subsequent counts-only README update at HEAD). [Native tier](#source-native-tier) · [Lowering repair](#source-randsequence) · [Scheduler maintenance](#source-scheduler-maintenance) · [Scheduler tests](#source-scheduler-tests) · [Archive setup action](#source-activity) · [Initial binary archive release](#source-release-0-6-2) · [v0.7.3 release](#source-release-0-7-3) · [GCC compatibility fix](#source-gcc-library-compatibility) · [VPI test checkpoint](#source-vpi-name-order-checkpoint) · [v0.7.4 release](#source-release-0-7-4) · [VPI DPI and instance checkpoint](#source-vpi-dpi-instance-checkpoint) · [v0.7.5 release](#source-release-0-7-5) · [Mailbox array lowering checkpoint](#source-mailbox-array-checkpoint).

### Development provenance

The existing Codex GPT-6 credit on the randsequence repair and executable regression additions remains paired with its retained lowering and scheduler-test sources. This supports AI-ASSISTED development independently of conventional simulator runtime behavior; the broader maintainer policy is contextual evidence, not a substitute for those executable contributions. [Credited repair](#source-randsequence) · [Retained lowering](#source-randsequence-retained) · [Scheduler regressions](#source-scheduler-tests) · [AI policy](#source-ai-policy).

### Selection boundary

Retain the independently usable digital simulator. Hosting the separate electrical bridge does not by itself justify Analog membership, and companion test histories are not simulator activity. Maintainer-reported P2/P3 and release benchmarks cover fixed populations; they are not independent measurements or broad language-conformance claims. The separate UVM suite includes AI-reviewed oracles and open coverage/approval boundaries. Upstream tests and performance measurements were not independently executed for this review. [Canonical simulator](#source-code) · [Benchmarks](#source-benchmarks) · [UVM tests](#source-uvm-tests) · [Language tests](#source-language-tests) · [Bridge scope](#source-ams-bridge).
