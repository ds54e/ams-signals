---
name: VeriPower
description: "Coding-agent workflow for RTL, UVM testbenches, bounded concurrent simulation regressions, lint/CDC, synthesis and timing/power analysis. Stage skills guide model decisions while scripts track per-test results; supported host adapters require separately configured commercial EDA tools and libraries."
scope:
  design:
    ai: true
  synthesis:
    ai: true
  verification:
    ai: true
  aiDevelopment: assisted
developmentEvidence:
  summary: "Claude is credited for implementing duplicate clock-name rejection and structured specification-tool failures. The canonical project retains the executable validation and regression tests."
  sources: ["development-implementation-20261018", "development-retained-20261018"]
  reviewedAt: '2026-10-18'
access: Public agent workflow, scripts and host adapters; Synopsys tools, appropriate libraries/licenses and a supported model host are separate requirements.
addedAt: '2026-10-18'
reviewedAt: '2026-12-14'
sources:
- id: code
  title: Canonical public implementation
  url: https://github.com/chipweaver/veripower
  purpose: code
- id: readme
  title: Project workflow and operating boundaries at the captured revision
  url: https://github.com/chipweaver/veripower/blob/ca5b17e6ce97fab4401ce37390a83c86475683fe/README.md
- id: activity
  title: 'refactor: make VeriPower host-neutral and release 0.2.6'
  url: https://github.com/chipweaver/veripower/commit/6f764c1295e4eb0e1e05daaaea5637c424172054
- id: implementation-1
  title: 'Released implementation: skills/synthesis/SKILL.md'
  url: https://github.com/chipweaver/veripower/blob/ca5b17e6ce97fab4401ce37390a83c86475683fe/skills/synthesis/SKILL.md
- id: implementation-2
  title: 'Released implementation: skills/simulation-triage/SKILL.md'
  url: https://github.com/chipweaver/veripower/blob/ca5b17e6ce97fab4401ce37390a83c86475683fe/skills/simulation-triage/SKILL.md
- id: "development-implementation-20261018"
  title: "AI-credited executable implementation"
  url: "https://github.com/chipweaver/veripower/commit/bfe1ab9b26863c3788bcb357f3ed8d51bdc8a8a5"
- id: "development-retained-20261018"
  title: "Retained executable code at the reviewed canonical head"
  url: "https://github.com/chipweaver/veripower/blob/ca5b17e6ce97fab4401ce37390a83c86475683fe/skills/specification/scripts/spec/constraints.py"
- id: "activity-20261214"
  title: "Bounded concurrent simulation regressions"
  url: "https://github.com/chipweaver/veripower/commit/af5723f141102d8d8d86de1deff94b8a0ddb0736"
- id: "regression-pr"
  title: "Bounded concurrency and per-test results in PR #58"
  url: "https://github.com/chipweaver/veripower/pull/58"
- id: "release"
  title: "Release v0.2.15"
  url: "https://github.com/chipweaver/veripower/releases/tag/v0.2.15"
---

### Implementation

RTL and verification skills direct model authoring and diagnosis. The synthesis skill also directs adaptation of DC scripts, clock constraints and report interpretation, supporting AI Synthesis beyond RTL-only optimization. The stage scripts execute fixed tools and record verdicts. PrimeTime timing/power analysis does not establish routed Layout. The selected host-neutral integration changes runtime adapters and workflow delivery; benchmark outcomes are not reproduced here. [Project workflow](#source-readme) · [Implementation](#source-implementation-1).

### Scope and limits

Host adapters deliver the workflow through supported model hosts; users must configure the applicable host-native integration. Synopsys tools, libraries and licenses remain external requirements. User-selected memory import is workflow context, not an additional semiconductor verification engine or a basis for a Synopsys company relation. [Project workflow](#source-readme) · [Current release](#source-release).

### Maintenance evidence

The December 7, 2026 first-parent checkpoint implements bounded concurrent simulation regressions in `run_vcs_regression.sh`, with per-test results and regression tests through PR #58. Parallel execution is bounded rather than unrestricted. [Checkpoint](#source-activity-20261214) · [PR #58](#source-regression-pr).

Version v0.2.15, released December 13, adds user-selected memory import through host-native mechanisms. That release feature remains distinct from the December 7 executable activity checkpoint and from simulation/proof capabilities. [Release](#source-release).

### Development provenance

Claude is credited for implementing duplicate clock-name rejection and structured specification-tool failures. The canonical project retains the executable validation and regression tests. This supports AI-assisted development. [AI-credited executable implementation](#source-development-implementation-20261018) · [Retained executable code at the reviewed canonical head](#source-development-retained-20261018).
