---
name: "LiveHD"
aliases: []
description: "Incremental hardware compiler built on Language Neutral AST (LNAST) and LGraph representations supporting Slang-parsed SystemVerilog, Pyrope and Verilog code generation. It integrates ABC-backed logic synthesis, native LLVM JIT simulation, logical equivalence checking and staged placement and routing passes; upstream marks the Bazel-built toolchain as active beta."
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
  layout:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Opus 5.6 is credited as co-author on the December 26, 2026 commit resolving Verilog high-impedance and multi-writer shared nets across Slang lowering, unknown-bit synthesis and LEC mask alignment, retained in the reviewed default branch."
  sources:
    - ai-credited-shared-net
    - slang-release-retained
    - lec-release-align
  reviewedAt: '2026-12-26'
access: "Public BSD-3-Clause C++ compiler built with Bazel and integrated third-party dependencies including Slang, Yosys, ABC, OpenTimer and Mockturtle. Upstream flags LiveHD as active beta with evolving APIs."
addedAt: '2026-12-26'
reviewedAt: '2027-01-02'
sources:
  - id: code
    title: "Canonical LiveHD repository"
    url: "https://github.com/masc-ucsc/livehd"
    purpose: code
  - id: official
    title: "MASC LiveHD documentation"
    url: "https://masc-ucsc.github.io/docs/"
    purpose: official
  - id: activity
    title: "January 1 synthesis kernel, physical cache and unit/smoke test fixes"
    url: "https://github.com/masc-ucsc/livehd/commit/4bd2a89597bfa4c2c83b0d1e9a294c3fb34feb65"
  - id: maintenance-tshape-floorplan
    title: "January 1 T-shape floorplan, late routing/sizing and placement updates"
    url: "https://github.com/masc-ucsc/livehd/commit/79edffd8945eda4252388867e576df8a31a50bfa"
  - id: activity-202612
    title: "Split port launches by port period and yield on stuck timing paths"
    url: "https://github.com/masc-ucsc/livehd/commit/6954c011695349f630a89928865dfd22fb81a640"
  - id: ai-credited-shared-net
    title: "Resolve Verilog high-impedance and multi-writer shared nets across frontend, synthesis and LEC"
    url: "https://github.com/masc-ucsc/livehd/commit/f3a0373704655773d4c606b3b205b515fa5add04"
  - id: maintenance-cgen-sim
    title: "Handle combinational false loops in C++ simulation code generation"
    url: "https://github.com/masc-ucsc/livehd/commit/641a8bd00ee952eb333322f9f8d47374eb1f6049"
  - id: maintenance-yosys-integration
    title: "Integrate Yosys v0.6.0 into LiveHD dependencies"
    url: "https://github.com/masc-ucsc/livehd/commit/9fa39a199d20e56eab60dbedaabd2e90844732a3"
  - id: slang-release-retained
    title: "Retained Slang multi-writer net value and drive-mask lowering"
    url: "https://github.com/masc-ucsc/livehd/blob/416d3672a32182e3f779d1ded93dc182473af80f/inou/slang/slang_release.cpp"
  - id: synth-kernel
    title: "Fused synthesis kernel and unknown-choice optimization"
    url: "https://github.com/masc-ucsc/livehd/blob/416d3672a32182e3f779d1ded93dc182473af80f/lhd/lhd_kernel_synth.cpp"
  - id: sim-llvm-runtime
    title: "Native LLVM JIT RTL simulation runtime"
    url: "https://github.com/masc-ucsc/livehd/blob/416d3672a32182e3f779d1ded93dc182473af80f/sim/runtime/lhd_sim_llvm_rt.cpp"
  - id: lec-release-align
    title: "Retained logical equivalence mask alignment pass"
    url: "https://github.com/masc-ucsc/livehd/blob/416d3672a32182e3f779d1ded93dc182473af80f/pass/lec/release_align.cpp"
  - id: place-stages
    title: "Staged macro and standard-cell placement implementation"
    url: "https://github.com/masc-ucsc/livehd/blob/416d3672a32182e3f779d1ded93dc182473af80f/pass/place/place_stages.cpp"
  - id: lefdef-routing
    title: "LEF/DEF physical routing geometry and pin-access handling"
    url: "https://github.com/masc-ucsc/livehd/blob/416d3672a32182e3f779d1ded93dc182473af80f/inou/lefdef/routing_geometry.cpp"
---

### Scope and limits

Design covers the Language Neutral AST (`LNAST`) and `LGraph` hardware IRs with Slang-parsed SystemVerilog, Pyrope frontends and Verilog code generation. Synthesis covers fused synthesis, bitwidth inference, copy propagation, unknown-choice optimization and ABC technology mapping. Verification covers the native LLVM JIT RTL simulation runtime, assertion execution and logical equivalence checking (`LEC`) with witness reproduction. Layout covers staged macro and standard-cell placement, routing flow execution and LEF/DEF physical routing geometry and pin-access handling. All four stages are deterministic compiler and EDA passes with no runtime model-driven control (`ai: false`). Upstream marks LiveHD as active beta (`0.+`) with evolving APIs, and full builds depend on Bazel plus integrated third-party libraries (Slang, Yosys, ABC, OpenTimer and Mockturtle). [Canonical repository](#source-code) · [Documentation](#source-official).

### Implementation

LiveHD lowers SystemVerilog (via Slang) and Pyrope into `LNAST` and `LGraph`, then runs incremental compiler, optimization, synthesis, verification and physical-implementation passes over the shared graph database. The `lhd` driver exposes fused synthesis kernels, formal/LEC checking with multi-writer drive-mask alignment, LLVM JIT simulation and placement/routing backed by LEF/DEF physical geometry representations. [Slang lowering](#source-slang-release-retained) · [Synthesis kernel](#source-synth-kernel) · [LLVM simulation runtime](#source-sim-llvm-runtime) · [LEC mask alignment](#source-lec-release-align) · [Placement stages](#source-place-stages) · [LEF/DEF routing geometry](#source-lefdef-routing).

### Maintenance evidence

First-parent history on `master` records sustained high-cadence development through 2026 into January 2027. On January 1, 2027 UTC, `master` integrated T-shape floorplanning, late routing/sizing and placement updates (`79edffd8945eda4252388867e576df8a31a50bfa`) followed by first-parent commit `4bd2a89597bfa4c2c83b0d1e9a294c3fb34feb65` updating `lhd_kernel_synth.cpp`, `physical_cache` and unit/smoke tests, establishing the reviewed meaningful checkpoint. Earlier 2026 milestones include Yosys v0.6.0 integration (January 12, 2026 UTC), combinational false-loop support in C++ simulation code generation (June 30, 2026 UTC), and December 26, 2026 UTC multi-writer shared-net resolution (`f3a0373704655773d4c606b3b205b515fa5add04`) and timing port-launch splitting (`6954c011695349f630a89928865dfd22fb81a640`). Dates follow the reviewed first-parent UTC committer history. [Synthesis and cache fixes](#source-activity) · [T-shape floorplan and routing](#source-maintenance-tshape-floorplan) · [Yosys integration](#source-maintenance-yosys-integration) · [Combinational loop sim codegen](#source-maintenance-cgen-sim) · [Shared-net resolution](#source-ai-credited-shared-net) · [Timing port-launch split](#source-activity-202612).

### Development provenance

Reviewed 2026-12-26: **AI-ASSISTED**. Ancestor commit `f3a0373704655773d4c606b3b205b515fa5add04` (December 26, 2026 UTC, merged into `master`) carries a `Co-Authored-By: Claude Opus 5.6` trailer and implements executable C++ frontend, synthesis and LEC logic (`inou/slang/slang_release.cpp`, `pass/synth/unknown_choice.cpp`, `pass/lec/release_align.cpp`) retained in the reviewed `master` head. This attributes that credited contribution without attributing the broader compiler architecture or unrelated passes to AI. [Credited commit](#source-ai-credited-shared-net) · [Retained Slang lowering](#source-slang-release-retained) · [Retained LEC alignment](#source-lec-release-align).

### Selection boundary

LiveHD is distinct from `circt` (MLIR-based multi-dialect compiler infrastructure) and `yosys` (RTLIL synthesis suite): it centers on an incremental `LNAST`/`LGraph` compiler unifying Slang SystemVerilog and Pyrope with fused ABC synthesis, LLVM JIT simulation, built-in LEC and integrated placement/routing passes. Capabilities were verified from source files and tests rather than executing full Bazel synthesis or physical benchmarks locally. [Canonical repository](#source-code) · [Documentation](#source-official).
