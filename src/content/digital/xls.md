---
name: "Google XLS"
aliases: ["XLS"]
description: "High-level synthesis (HLS) infrastructure with DSLX and experimental C++ frontends targeting XLS IR. Optimization and scheduling drive Verilog/SystemVerilog code generation, while documented property proving and equivalence tools check hardware computations alongside interpreter and native execution."
scope:
  design:
    ai: false
  synthesis:
    ai: false
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Gemini is credited for implemented block-level MLIR operations and translation logic. The canonical XLS project retains the operations and round-trip translation code."
  sources: ["development-implementation-20261018", "development-retained-20261018"]
  reviewedAt: '2026-10-18'
access: "Public source implementation and rolling binary releases; the project documents experimental interfaces and build requirements."
addedAt: "2026-09-06"
reviewedAt: '2026-12-14'
relations:
  - company: google
    kind: organization-named-in-source
    source: code
sources:
  - id: "official"
    title: "Official XLS documentation"
    url: "https://google.github.io/xls/"
    purpose: "official"
  - id: "code"
    title: "Canonical Google XLS repository"
    url: "https://github.com/google/xls"
    purpose: "code"
  - id: "readme"
    title: "XLS architecture and scope at the reviewed revision"
    url: "https://github.com/google/xls/blob/1f1e152a856d223eaa474f01d67abd8e5ec727c7/README.md"
  - id: "cpp-frontend"
    title: "Experimental xlscc C++ frontend and supported subset"
    url: "https://github.com/google/xls/blob/1b53da61b4ada47576818851dc6a4018d81d1dcb/xls/contrib/xlscc/README.md"
  - id: "scheduling"
    title: "Pipeline scheduling, timing constraints and delay estimation"
    url: "https://github.com/google/xls/blob/1b53da61b4ada47576818851dc6a4018d81d1dcb/docs_src/scheduling.md"
  - id: "tools"
    title: "User-facing conversion, code generation, execution and proof tools"
    url: "https://github.com/google/xls/blob/1b53da61b4ada47576818851dc6a4018d81d1dcb/docs_src/tools.md"
  - id: "native-execution"
    title: "LLVM JIT and AOT execution of XLS IR"
    url: "https://github.com/google/xls/blob/1b53da61b4ada47576818851dc6a4018d81d1dcb/docs_src/ir_jit.md"
  - id: "property-proof"
    title: "DSLX property-proving command implementation"
    url: "https://github.com/google/xls/blob/1b53da61b4ada47576818851dc6a4018d81d1dcb/xls/dslx/prove_quickcheck_main.cc"
  - id: "ir-equivalence"
    title: "IR function and bounded-proc equivalence command"
    url: "https://github.com/google/xls/blob/1b53da61b4ada47576818851dc6a4018d81d1dcb/xls/dev_tools/check_ir_equivalence_main.cc"
  - id: "netlist-equivalence"
    title: "IR-to-netlist logical equivalence command"
    url: "https://github.com/google/xls/blob/1b53da61b4ada47576818851dc6a4018d81d1dcb/xls/tools/lec_main.cc"
  - id: "release"
    title: "Rolling binary release v0.0.0-10626-g1b53da61b"
    url: "https://github.com/google/xls/releases/tag/v0.0.0-10626-g1b53da61b"
  - id: "activity"
    title: "Implement __builtin_memcpy in the C++ frontend"
    url: "https://github.com/google/xls/commit/1b53da61b4ada47576818851dc6a4018d81d1dcb"
  - id: "activity-refresh"
    title: "Implement module-scoped configured values in DSLX library builds"
    url: "https://github.com/google/xls/commit/7b88d7d4e7b9afb85617d960336062cfe4462d96"
  - id: "activity-current"
    title: "Preserve external type references when cloning DSLX modules"
    url: "https://github.com/google/xls/commit/17f5c7a22148462b26c294eb61106689d2f5e548"
  - id: "development-implementation-20261018"
    title: "AI-credited executable implementation"
    url: "https://github.com/google/xls/commit/1e483a3edc45894c4535746c0ea6dccaaaad4866"
  - id: "development-retained-20261018"
    title: "Retained executable code at the reviewed canonical head"
    url: "https://github.com/google/xls/blob/50dffc8867c1f2d22786784825f5ca5eef7a4159/xls/contrib/mlir/IR/xls_ops.cc"
  - id: "activity-20261214"
    title: "Boolean simplification zero-width tautology correction"
    url: "https://github.com/google/xls/commit/df7a73daf7385d270a239602442b903d0893caf8"
  - id: "release-20261214"
    title: "December rolling binary release"
    url: "https://github.com/google/xls/releases/tag/v0.0.0-11443-g938f98bd2"
---

### Implementation

XLS is compiler infrastructure for high-level synthesis. DSLX is its Rust-inspired hardware dataflow language, with pure functions and communicating stateful procs. The experimental `xlscc` frontend uses Clang to translate a supported subset of C++. Both feed XLS IR; neither frontend is synonymous with the IR or the complete synthesis system. [Architecture](#source-readme); [C++ frontend](#source-cpp-frontend).

IR optimization precedes scheduling operations into clock-constrained pipeline stages and generating Verilog or SystemVerilog with the required registers and interfaces. Scheduling uses delay estimates and constraints. DSLX/IR interpreters and LLVM-based JIT/AOT execution let users evaluate computations on a host processor. Documented PPA examples pass generated hardware through downstream Yosys and OpenROAD; those tools provide technology synthesis and physical implementation. [Scheduling](#source-scheduling); [tools](#source-tools); [native execution](#source-native-execution); [downstream flow](#source-readme).

Verification is exposed to users: `prove_quickcheck_main` accepts a DSLX module and proves its selected quickcheck properties; `check_ir_equivalence_main` compares supplied IR functions, with proc comparisons bounded by an explicit activation count. `lec_main` checks XLS IR against a netlist using cell-library information and, for multistage pipelines, a schedule. These are usable proof/equivalence operations on hardware computations, beyond the compiler's own regression tests; they do not establish unrestricted whole-system verification. [Property prover](#source-property-proof); [IR equivalence](#source-ir-equivalence); [netlist equivalence](#source-netlist-equivalence).

### Maintenance evidence

The December 12, 2026 first-parent checkpoint repairs zero-width tautology handling in `xls/passes/boolean_simplification_pass.cc` and adds a regression. This is compiler correctness maintenance, not an expansion into Layout or runtime AI. [Implementation repair](#source-activity-20261214).

The reviewed December rolling binary release is `v0.0.0-11443-g938f98bd2`, with inspected head `938f98bd2df5ed89661d7a74f9d8cd4d6f792b4b`. Rolling binary availability remains separate from the meaningful repair checkpoint; experimental DSLX interfaces and build requirements still apply. [December release](#source-release-20261214) · [Project boundary](#source-readme).

### Scope and limits

Design covers hardware authoring and reusable IR transformations. Synthesis covers HLS optimization, pipeline scheduling and RTL generation. Verification is supported by the explicit property and equivalence tools above, rather than inferred from internal tests or the existence of an interpreter. Layout is omitted: the reviewed physical-design examples delegate placement and routing to OpenROAD. The reviewed workflows use conventional compilers and solvers, so all stage AI booleans are false; development provenance is assessed separately.

### Development provenance

Gemini is credited for implemented block-level MLIR operations and translation logic. The canonical XLS project retains the operations and round-trip translation code. This supports AI-assisted development. [AI-credited executable implementation](#source-development-implementation-20261018) · [Retained executable code at the reviewed canonical head](#source-development-retained-20261018).
