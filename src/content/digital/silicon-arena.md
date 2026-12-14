---
name: "SiliconArena"
aliases: []
description: "RTL optimization benchmark that calls a supplied model to revise arithmetic kernels, then evaluates candidates with fixed Yosys synthesis and equivalence checks. Generic-cell scores support comparisons within the benchmark; they do not establish physical power, performance or area."
scope:
  design:
    ai: true
  synthesis:
    ai: false
  verification:
    ai: false
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for correcting interrupted model-stream handling, including StreamError processing. The executable correction remains in tools/oai_chat.py at the reviewed canonical revision."
  sources: [development-code, development-retained]
  reviewedAt: '2026-12-14'
access: "MIT public source; Python, Yosys and a configured model command are required for the model-driven benchmark."
addedAt: '2026-12-14'
reviewedAt: '2026-12-14'
relations: []
sources:
  - id: "code"
    title: "Canonical public implementation"
    url: "https://github.com/rtl-ai/silicon-arena"
    purpose: code
  - id: "activity"
    title: "Latest reviewed meaningful first-parent implementation"
    url: "https://github.com/rtl-ai/silicon-arena/commit/883be2802c67238f082a958a30c97c2a42e6b7b2"
  - id: "license"
    title: "MIT license"
    url: "https://github.com/rtl-ai/silicon-arena/blob/e85728d094403b9fabe4521c3c735b6cb2540727/LICENSE"
  - id: "model-loop"
    title: "Model-command RTL revision loop"
    url: "https://github.com/rtl-ai/silicon-arena/blob/e85728d094403b9fabe4521c3c735b6cb2540727/tools/byo_run.py"
  - id: "judge"
    title: "Deterministic synthesis and equivalence judge"
    url: "https://github.com/rtl-ai/silicon-arena/blob/e85728d094403b9fabe4521c3c735b6cb2540727/tools/fast_judge.py"
  - id: "release"
    title: "Release benchmark-v0.1.0"
    url: "https://github.com/rtl-ai/silicon-arena/releases/tag/benchmark-v0.1.0"
  - id: "development-code"
    title: "Claude-credited model-stream handling correction"
    url: "https://github.com/rtl-ai/silicon-arena/commit/9eb5c0c3225d8c44fb11a985f6a7a857f7b8887b"
  - id: "development-retained"
    title: "Retained model-stream exception handling"
    url: "https://github.com/rtl-ai/silicon-arena/blob/e85728d094403b9fabe4521c3c735b6cb2540727/tools/oai_chat.py"
---

### Implementation

The runner calls a supplied model command, extracts candidate RTL and feeds evaluation results into subsequent attempts. The judge performs fixed Yosys synthesis, generic-cell scoring and equivalence checking. Model decisions justify AI Design; synthesis and proof remain conventional. [Model loop](#source-model-loop) · [Judge](#source-judge).

### Scope and limits

The benchmark covers narrow arithmetic kernels. Generic logic counts do not establish routed timing, physical PPA, fabrication results or Layout capability. Published scores were not independently reproduced. Access is under MIT terms. [Judge](#source-judge) · [License](#source-license).

### Maintenance evidence

Portable benchmark v0.1.0 was released November 26, 2026. The December 12 first-parent checkpoint integrates an executable radix-4 dot-product implementation; later leaderboard publication does not advance the meaningful implementation checkpoint. [Release](#source-release) · [December implementation](#source-activity).

### Development provenance

Claude is credited on the December 3 stream-handling correction, retained in `tools/oai_chat.py`. This supports AI-assisted development for that executable contribution independently of runtime model use. [Credited correction](#source-development-code) · [Retained implementation](#source-development-retained).
