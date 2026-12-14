---
name: "KVIPS"
aliases: []
description: "Reusable SystemVerilog UVM and assertion-based verification IP with protocol checks and runnable feature tests. AXI5 sideband/parity checks and AHB burst regressions provide targeted coverage; simulator support and exercised protocol features vary."
scope:
  verification:
    ai: false
access: "MIT public source; compatible SystemVerilog/UVM simulation tools are required."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/kiranreddi/kvips"
    purpose: code
  - id: "activity"
    title: "Latest reviewed meaningful first-parent implementation"
    url: "https://github.com/kiranreddi/kvips/commit/fdae04b0f0e55b925ab25acc1ca7e80cae62084b"
  - id: "license"
    title: "MIT license"
    url: "https://github.com/kiranreddi/kvips/blob/fdae04b0f0e55b925ab25acc1ca7e80cae62084b/LICENSE"
  - id: "assertions"
    title: "AXI5 protocol assertion implementation"
    url: "https://github.com/kiranreddi/kvips/blob/fdae04b0f0e55b925ab25acc1ca7e80cae62084b/axi5/sv/assertions/axi5_if_sva.svh"
  - id: "tests"
    title: "Runnable AXI5 feature tests"
    url: "https://github.com/kiranreddi/kvips/blob/fdae04b0f0e55b925ab25acc1ca7e80cae62084b/axi5/examples/uvm_back2back/tb/axi5_feature_tests.svh"
  - id: "release"
    title: "Release v0.2.1"
    url: "https://github.com/kiranreddi/kvips/releases/tag/v0.2.1"
  - id: "ahb-fix"
    title: "AHB boundary-crossing regression"
    url: "https://github.com/kiranreddi/kvips/commit/6346f56b649b0f80ee4c798c5225f82ff2063de5"
---

### Implementation

KVIPS supplies reusable UVM verification assets and SVA protocol checks. Executable AXI5 assertions and back-to-back feature tests provide protocol-specific Verification beyond a general UVM runtime. No model-driven decision path is established. [Assertions](#source-assertions) · [Feature tests](#source-tests).

### Scope and limits

Simulator support and protocol coverage vary. Example benches and individual assertions do not establish complete protocol compliance or independent certification. No qualifying AI-development attribution was established in the supplied review. [Tests](#source-tests) · [License](#source-license).

### Maintenance evidence

Version v0.2.1 was released December 6, 2026; the same day's AHB work corrects INCR bursts crossing 1-KB boundaries and adds a regression. The December 10 first-parent checkpoint adds AXI5 sideband/parity verification and a third-party RTL bench. Those AXI5 additions are later default-branch code, not part of v0.2.1. [Release](#source-release) · [AHB correction](#source-ahb-fix) · [AXI5 checkpoint](#source-activity).
