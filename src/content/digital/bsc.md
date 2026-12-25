---
name: "Bluespec Compiler"
aliases:
  - "BSC"
  - "BSV"
  - "Bluespec SystemVerilog"
description: "Compiler and cycle-accurate C++ simulator for Bluespec SystemVerilog and Bluespec Haskell hardware descriptions. It checks guarded atomic actions, schedules concurrent rules into synthesizable Verilog RTL, and compiles Bluesim simulation binaries with Tcl control; logic synthesis and physical layout remain external."
scope:
  design:
    ai: false
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude Fable 5 is co-credited for removing incoherent-match recording from the typechecker's ATF cache and adding executable cache-hit regression tests. The canonical main head retains the TCMisc.hs fix."
  sources:
    - development-incoherent-atf-fix
    - development-incoherent-atf-retained
  reviewedAt: '2026-12-25'
access: "Public Haskell and C++ source under BSD-3-Clause, with documented third-party notices including STP. Building from source requires GHC and C++ build tools; logic synthesis and physical implementation require external EDA tools."
addedAt: '2026-12-25'
reviewedAt: '2026-12-25'
sources:
  - id: code
    title: "Canonical Bluespec Compiler repository"
    url: "https://github.com/B-Lang-org/bsc"
    purpose: code
  - id: activity
    title: "September 2026 Bluespec Classic unary negation parser implementation and test"
    url: "https://github.com/B-Lang-org/bsc/commit/8b1d3e7cc0bc607096b2b7e82a7829ceb768ac6b"
  - id: maintenance-typecheck-subst
    title: "June 2026 typechecker predicate substitution propagation fix"
    url: "https://github.com/B-Lang-org/bsc/commit/429e85a68fb034b6b5d071356230da83c34548f9"
  - id: compiler-driver
    title: "Compiler driver orchestrating rule scheduling, Verilog generation and Bluesim"
    url: "https://github.com/B-Lang-org/bsc/blob/d0ecddfd19e5b39f9d27427b7f865fbcdb14642e/src/comp/bsc.hs"
  - id: rule-scheduler
    title: "Rule scheduler and conflict-graph synthesis pass"
    url: "https://github.com/B-Lang-org/bsc/blob/d0ecddfd19e5b39f9d27427b7f865fbcdb14642e/src/comp/ASchedule.hs"
  - id: verilog-backend
    title: "Synthesizable Verilog RTL backend"
    url: "https://github.com/B-Lang-org/bsc/blob/d0ecddfd19e5b39f9d27427b7f865fbcdb14642e/src/comp/AVerilog.hs"
  - id: bluesim-kernel
    title: "Bluesim C++ cycle-accurate simulation kernel"
    url: "https://github.com/B-Lang-org/bsc/blob/d0ecddfd19e5b39f9d27427b7f865fbcdb14642e/src/bluesim/kernel.cxx"
  - id: bluesim-api
    title: "Bluesim C++ runtime kernel API header"
    url: "https://github.com/B-Lang-org/bsc/blob/d0ecddfd19e5b39f9d27427b7f865fbcdb14642e/src/bluesim/bluesim_kernel_api.h"
  - id: bluetcl-interface
    title: "Interactive Tcl control interface for Bluesim"
    url: "https://github.com/B-Lang-org/bsc/blob/d0ecddfd19e5b39f9d27427b7f865fbcdb14642e/src/bluetcl/bluesim.tcl"
  - id: development-incoherent-atf-fix
    title: "Claude Fable 5 co-authored typechecker ATF cache fix and regression tests"
    url: "https://github.com/B-Lang-org/bsc/commit/941eecfe1bf583ce717a10965a0bcb6f6b3b8773"
  - id: development-incoherent-atf-retained
    title: "Retained incoherent-match cache omission in typechecker source"
    url: "https://github.com/B-Lang-org/bsc/blob/d0ecddfd19e5b39f9d27427b7f865fbcdb14642e/src/comp/TCMisc.hs#L399-L410"
---

### Scope and limits

Design covers compiling Bluespec SystemVerilog (BSV) and Bluespec Haskell (BH) guarded-atomic-action specifications through typechecking, rule conflict analysis, scheduling and synthesizable Verilog RTL generation. Verification covers compiling designs into standalone C++ Bluesim cycle-accurate simulation executables with VCD waveform probing and Tcl-scripted control (`bluetcl`). Both stages remain purely deterministic without runtime ML or LLM logic. Logic synthesis, technology mapping and physical implementation are outside BSC and rely on downstream EDA tools. [Canonical repository](#source-code).

### Implementation

The Haskell compiler driver orchestrates front-end parsing, static elaboration, rule scheduling (`ASchedule`) and code generation to either synthesizable Verilog (`AVerilog`) or C++ Bluesim models. The Bluesim C++ kernel and runtime API execute compiled hardware models cycle-accurately and expose interactive simulation control through `bluetcl`. Condition analysis uses deterministic SMT/STP-backed checks rather than model-driven decisions. [Compiler driver](#source-compiler-driver) · [Rule scheduler](#source-rule-scheduler) · [Verilog backend](#source-verilog-backend) · [Bluesim kernel](#source-bluesim-kernel) · [Bluesim API](#source-bluesim-api) · [Bluetcl interface](#source-bluetcl-interface).

### Maintenance evidence

Canonical `main` history demonstrates sustained multi-period technical maintenance across 2026. In June 2026, a typechecker repair propagated learned substitutions to sibling functional-dependency predicates during partial proviso reduction, fixing spurious signature-mismatch errors. In September 2026, the latest reviewed meaningful commit on September 17 at 16:05:39 UTC implemented unary negation in Bluespec Classic (`.bs`) parser modules with executable regression coverage; the later October 3 head commit is a macOS CI workflow adjustment and is not promoted as the meaningful implementation checkpoint. [June typechecker fix](#source-maintenance-typecheck-subst) · [September parser checkpoint](#source-activity).

### Development provenance

First-parent `main` history includes a July 14, 2026 commit explicitly carrying a `Co-Authored-By: Claude Fable 5` trailer and session reference. The diff removes an erroneous `recordATFs s_final` call from the incoherent instance-match branch of `sat` in `TCMisc.hs` so context-dependent resolutions are not persisted into `.bo` package caches, and adds executable typechecker regression tests. Inspection of the reviewed canonical `main` head confirms the fix and explanatory comment remain retained. This supports `AI-ASSISTED` development provenance independently of BSC's deterministic compiler and simulator execution. [Credited fix](#source-development-incoherent-atf-fix) · [Retained source](#source-development-incoherent-atf-retained).

### Selection boundary

BSC adds the canonical open-source rule-based guarded-atomic-action HDL compiler and integrated cycle-accurate C++ simulator alongside structural and functional HDL generators such as Chisel, SpinalHDL, Amaranth, Clash, Hardcaml, ROHD, Spade and Veryl. Source files, diffs and git history were inspected statically; the compiler and regression suite were not built or executed locally. [Canonical repository](#source-code) · [Reviewed checkpoint](#source-activity).
